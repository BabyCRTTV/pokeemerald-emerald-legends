import sys, pathlib, subprocess, hashlib, json
from PIL import Image
P=pathlib.Path
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def sym(p):
    rows=subprocess.check_output(['arm-none-eabi-nm',p],text=True).splitlines()
    return {a[2]:int(a[0],16) for s in rows if len(a:=s.split())==3}
old=sys.argv[1]=='old'
root=P('tools/legends/johto_continue')
out=P('build/johto-save-replay').resolve()
out.mkdir(parents=True,exist_ok=True)
run=subprocess.check_call
rom=P('pokeemerald.gba' if old else 'pokeemerald-release.gba').resolve()
elf=rom.with_suffix('.elf')
source=rom.read_bytes()
version=P('VERSION').read_text().strip()
assert version==('0.0.101' if old else '0.0.102')
print(version,sha(rom),flush=True)
symbols=sym(elf)
if old:
    run(['arm-none-eabi-gcc','-iquote','include','-iquote','.', '-DMODERN=1','-DEMERALD',
        '-mthumb','-mcpu=arm7tdmi','-mabi=apcs-gnu','-Os','-ffreestanding','-fno-builtin',
        '-fno-jump-tables','-nostdlib','-Wl,-Ttext=0x09f80000','-Wl,--entry=qa',
        '-Wl,--just-symbols='+str(elf),root/'arm.c','-o',out/'arm.elf'])
    run(['arm-none-eabi-objcopy','-O','binary',out/'arm.elf',out/'arm.bin'])
    payload=(out/'arm.bin').read_bytes()
    assert len(payload)<65536 and set(source[0x1f80000:0x1f80000+len(payload)])=={255}
    private=out/'private.gba'
    private.write_bytes(source[:0x1f80000]+payload+source[0x1f80000+len(payload):])
run(['cc',root/'check.c','-lmgba','-o',out/'check'])
errors=[]
for i in range(5):
    for stage in ([0] if old else [1,2,3]):
        argv=[out/'check', private if old else rom, str(stage), hex(symbols['gMain']),hex(sym(out/'arm.elf')['qa']) if old else '0']+[hex(symbols[n]) for n in ['CB2_Overworld','gSaveBlock1Ptr','gPartiesCount']]+[str(i)]
        result=subprocess.run(argv,cwd=out,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
        print(result.stdout,flush=True)
        (out/f'{stage}-{i}.log').write_text(result.stdout)
        if result.returncode:errors.append((stage,i));break
for raw in out.glob('*.rgba'):
    Image.frombytes('RGBA',(240,160),raw.read_bytes()).convert('RGB').save(raw.with_suffix('.png'))
    raw.unlink()
assert source==rom.read_bytes()
if old:private.unlink()
evidence=dict(version=version,game_sha256=sha(rom),errors=errors,scenes=['Route 29','Route 30 north','Route 31 south','Dark Cave','Route 30 south'],
    method='Controlled 0.0.101 Debug fixtures, native flash saves. Unmodified 0.0.102 Release Continue, walking and Start menu save, then another Continue and walk.',
    files={p.name:sha(p) for p in sorted(out.iterdir()) if p.suffix in ('.log','.png','.sav')})
(out/(version+'.json')).write_text(json.dumps(evidence,indent=2))
assert not errors,errors
