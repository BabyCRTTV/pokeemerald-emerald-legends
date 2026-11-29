"""Audit day-identical tile cells and run the shipped C DNS color mixer."""
from pathlib import Path
from PIL import Image
import json,struct,sys,subprocess,tempfile,ctypes
R=Path(__file__).resolve().parents[1];sys.path.insert(0,str(R/'tools/legends'))
import build_night_lights as art
out=R/'data/tilesets/legends_lights';assets=list(out.iterdir())+list((R/'src/data/tilesets').glob('*.h'))+[R/'src/graphics.c']
assets.extend((R/'data/tilesets/secondary').glob('legends_johto_edge_*/*'))
def snapshot(p):
 # Codec compression and Git's .pal CRLF checkout policy are not artwork.
 # Require identical indexed pixels/palette and canonical palette text.
 if p.suffix=='.png':
  im=Image.open(p);pal=im.getpalette() or []
  return (im.mode,im.size,im.tobytes(),tuple(pal+[0]*(768-len(pal))))
 if p.suffix=='.pal':return p.read_text()
 return p.read_bytes()
before={str(p):snapshot(p) for p in assets};art.main()
after={str(p):snapshot(p) for p in assets}
assert before==after,('Non-reproducible light assets',[p for p in before if before[p]!=after[p]])
m=json.loads((out/'manifest.json').read_text())
for name,f in m['families'].items():
 native=R/'data/tilesets/primary'/name;im=Image.open(native/'tiles.png');lit=Image.open(out/(name+'_tiles.png'))
 a=art.words(native/'metatiles.bin');b=art.words(out/(name+'_metatiles.bin'));changed={c['metatile']*8+c['cell'] for c in f['cells']}
 assert all(x==y for i,(x,y) in enumerate(zip(a,b)) if i not in changed),'An unlit roof/path/wall changed'
 palettes=[art.palette(native/'palettes'/f'{i:02}.pal') for i in range(7)];newpal=art.palette(R/next(x['day'] for x in m['secondary'] if x['family']==name))
 reserved={c['tile'] for c in f['cells']};used={e&1023 for e in a}
 for s in m['secondary']:
  if s['family']==name:used.update(e&1023 for e in art.words(R/s['metatiles']))
 assert not (reserved&used),'Light art overwrote a live tile'
 assert not reserved&set(range(416,512)),'Light art overlaps animation DMA'
 for cell in f['cells']:
  x=art.tile(im,cell['source_tile']);y=art.tile(lit,cell['tile']);p=palettes[cell['source_palette']]
  for yy in range(8):
   for xx in range(8):
    old=x.getpixel((xx,yy));new=y.getpixel((xx,yy))
    if cell.get('overlay'):
     assert not new or old, 'Overlay created an opaque native transparent pixel'
    else:assert bool(old)==bool(new),'Transparent cell changed'
    if new:assert p[old]==newpal[new],(name,cell,'Daytime RGB changed')
 flags={int(l) for l in Path(str(R/next(x['day'] for x in m['secondary'] if x['family']==name)).replace('.pal','.pla')).read_text().splitlines() if l and not l.startswith('#')}
 assert flags=={0}|{i+1 for i,c in enumerate(f['colors']) if c['light']}
 assert 0 in flags
 # Each storefront sign spans two cells. Its red lettering emits light while
 # the gray face, border and drop shadow receive the ordinary outdoor tint.
 sign_ids = {0x42, 0x43, 0x62, 0x63} if name == 'general' else {0x40, 0x41, 0x60, 0x61}
 signs = [cell for cell in f['cells'] if cell['kind'] == 'sign']
 assert {cell['metatile'] for cell in signs} == sign_ids
 if name == 'general_frlg':
  legacy_palette = art.palette(out/'general_frlg.pal')
  legacy_flags = {int(v) for v in (out/'general_frlg.pla').read_text().splitlines() if v.isdigit()}
 for cell in signs:
  pixels = art.tile(lit, cell['tile'])
  for value in set(pixels.getdata()) - {0}:
   red, green, blue = newpal[value]
   assert (value in flags) == (red > green + 30), (name, cell['metatile'], value)
   if name == 'general_frlg':
    # Custom Kanto cities load the shared day bank, with different window slots.
    assert legacy_palette[value] == newpal[value]
    assert (value in legacy_flags) == (value in flags)
 # Local facade variants can carry either half of the original painted sign.
 # Audit the metatiles actually compiled, including Fallarbor's cliff atlas.
 sign_entries = {c['source_palette'] << 12 | c['source_tile']: f['palette'] << 12 | c['tile']
                 for c in signs}
 for secondary in (s for s in m['secondary'] if s['family'] == name):
  path = secondary['metatiles']
  original = art.words(R/path)
  runtime = art.words(R/m['redirects'].get(path, path))
  for i, entry in enumerate(original):
   if entry & 0xf3ff in sign_entries:
    assert runtime[i] == sign_entries[entry & 0xf3ff] | (entry & 0xc00), (path, i)
 # The field pulse selects the RGB555 rose ink from each actual night bank.
 expected_ink = {i+1 for i,c in enumerate(f['colors']) if c['light'] and c['rgb'][0] > c['rgb'][1]+30}
 for secondary in (s for s in m['secondary'] if s['family'] == name):
  night = R/secondary['night']
  enabled = {int(v) for v in night.with_suffix('.pla').read_text().splitlines() if v.isdigit()}
  pulse = {i for i,(r,g,b) in enumerate(art.palette(night)) if i in enabled and r>>3 == 31 and b>>3 > g>>3}
  assert pulse == expected_ink, (name, secondary['symbol'], pulse)
 # Walls and sign borders remain ordinary tinted colors in the same palette.
 assert len(flags - {0}) <= len(f['colors'])
for g in m['glass_palettes']:
 assert art.palette(R/g['native'])==art.palette(R/g['palette'])
 assert set(g['lights'])=={8,9,10}
# Exercise the real mixer, including night tint and dawn/day interpolation.
source=(R/'src/palette.c').read_text().split('#define DEFAULT_LIGHT_COLOR')[1].split('// Apply weighted average')[0]
source='#define DEFAULT_LIGHT_COLOR'+source
pre='''
#include <stdint.h>
typedef uint8_t u8;typedef uint16_t u16;typedef uint32_t u32;typedef int32_t s32;typedef uint8_t bool8;
#define RGB2(r,g,b) ((r)|((g)<<5)|((b)<<10))
#define RGB2GBA(r,g,b) RGB2((r)>>3,(g)>>3,(b)>>3)
struct BlendSettings {u32 blendColor;u8 coeff;bool8 isTint;};
'''
class Blend(ctypes.Structure):_fields_=[('blendColor',ctypes.c_uint32),('coeff',ctypes.c_uint8),('isTint',ctypes.c_uint8)]
with tempfile.TemporaryDirectory() as d:
 p=Path(d);(p/'mix.c').write_text(pre+source);subprocess.run(['cc','-Wall','-Werror','-shared','-fPIC',str(p/'mix.c'),'-o',str(p/'mix.so')],check=True)
 fn=ctypes.CDLL(str(p/'mix.so')).TimeMixPalettes;day=Blend(0,0,0);night=Blend(116|(116<<8)|(157<<16),10,1)
 for name,f in m['families'].items():
  rgb=art.palette(R/next(x['day'] for x in m['secondary'] if x['family']==name));flags={int(l) for l in Path(str(R/next(x['day'] for x in m['secondary'] if x['family']==name)).replace('.pal','.pla')).read_text().splitlines() if l and not l.startswith('#')}
  colors=[(r>>3)|((g>>3)<<5)|((b>>3)<<10)|(0x8000 if i in flags else 0) for i,(r,g,b) in enumerate(rgb)]
  src=(ctypes.c_uint16*16)(*colors);dst=(ctypes.c_uint16*16)(*colors)
  fn(1,src,dst,ctypes.byref(day),ctypes.byref(day),256)
  assert list(dst)[1:]==[c&0x7fff for c in colors[1:]],'Daytime lights alter native colors'
  fn(1,src,dst,ctypes.byref(night),ctypes.byref(night),256)
  for i in range(1,len(f['colors'])+1):
   channels=lambda c:(c&31,(c>>5)&31,(c>>10)&31)
   original=channels(colors[i]);actual=channels(dst[i])
   if i in flags:assert sum(actual[:2])>=sum(original[:2]),(name,i,'Dark light')
   else:assert all(x<=y for x,y in zip(actual,original)),(name,i,'Unlit cell brightened')
  dawn=(ctypes.c_uint16*16)(*colors);fn(1,src,dawn,ctypes.byref(day),ctypes.byref(night),128)
  for i in range(1,16):assert all(min(x,y)<=z<=max(x,y) for x,y,z in zip(channels(colors[i]),channels(dst[i]),channels(dawn[i])))
for family in ('general','general_frlg'):
 text='\n'.join((R/f).read_text() for f in ('src/graphics.c','src/data/tilesets/graphics.h','src/data/tilesets/legends_kanto.h'))
 assert 'data/tilesets/legends_lights/'+family+'_tiles.png' in text,('Unwired runtime art',family)
assert 'data/tilesets/legends_lights/*.pla' in (R/'Makefile').read_text()
print('Window/sign cells: native daytime RGB, isolated night emission, free tile/palette slots, dawn blending and reproducible assets passed')
