#include <mgba/flags.h>
#include <mgba/core/core.h>
#include <mgba/core/log.h>
#include <mgba-util/vfs.h>
#include <assert.h>
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
static void quiet(struct mLogger *l,int c,enum mLogLevel v,const char *f,va_list a) {}
static struct mLogger logger={.log=quiet};
static struct mCore *c; static color_t *video; static unsigned mainAddr,callback;
static unsigned box(int n){return c->busRead32(c,0x0203ffc0+n*4);}
static void frames(int n){while(n--)c->runFrame(c);}
static void key(unsigned k){c->setKeys(c,k);frames(3);c->setKeys(c,0);frames(42);}
// A three-frame tap may only turn the avatar. Hold long enough to start one real step.
static void walk(unsigned k){c->setKeys(c,k);frames(12);c->setKeys(c,0);frames(42);}
static void command(int n){unsigned previous=c->busRead32(c,mainAddr+4);c->busWrite32(c,0x0203ffc0,n);c->busWrite32(c,0x0203ffd0,0);c->busWrite32(c,0x0203ffcc,previous);c->busWrite32(c,mainAddr+4,callback);for(int i=0;i<1000&&!box(4);i++){frames(1);if(!box(4))c->busWrite32(c,mainAddr+4,callback);}assert(box(4));}
static void snapshot(void){command(1);}
static void capture(const char *out,const char *name){char p[4096];snprintf(p,sizeof(p),"%s/%s.rgba",out,name);FILE *f=fopen(p,"wb");assert(f&&fwrite(video,4,240*160,f)==240*160);fclose(f);}
int main(int argc,char **argv){
 assert(argc==5);setbuf(stdout,NULL);mLogSetDefaultLogger(&logger);mainAddr=strtoul(argv[3],0,0);callback=strtoul(argv[4],0,0)|1;
 c=mCoreFind(argv[1]);assert(c&&c->init(c));mCoreInitConfig(c,NULL);mCoreConfigSetDefaultIntValue(&c->config,"skipBios",1);c->loadConfig(c,&c->config);
 video=calloc(240*160,sizeof(color_t));c->setVideoBuffer(c,video,240);struct VFile *f=VFileOpen(argv[1],O_RDONLY);assert(f&&c->loadROM(c,f));


 const int scenes[]={0,3,5,6};
 for(int q=0;q<4;q++){
  int i=scenes[q];
  c->setKeys(c,0);c->reset(c);frames(500);
  c->busWrite32(c,mainAddr,0);c->busWrite32(c,0x0203ffc4,i);
  command(0);frames(480);snapshot();
  printf("%02d start %d.%d (%d,%d) top %03x door %03x collision %d script %d season %d hour %d noclip %d\n",i,box(5),box(6),box(10),box(11),box(8),box(7),box(9),box(12),box(14),box(13),box(15));
  if (i!=5) assert(box(7)==0x0a9 && box(8)==0x07c);
  assert(!box(15));
  int roundTrip = i==0 || i==6;
  int length = roundTrip?850:(i==3?72:222);
  // The interior arrival tile is a ladder. Walk two squares into the cave,
  // then return to the ladder to exercise the reciprocal warp.
  for(int frame=0;frame<length;frame++){
   unsigned pad=0;
   if(i==5){
    if(frame>=24 && frame<180)pad=32;
   }else if(frame>=12 && frame<15)pad=64;
   if(roundTrip && frame>=92 && frame<150)pad=64;
   if(roundTrip && frame>=366 && frame<393)pad=128;
   if(roundTrip && frame>=460 && frame<511)pad=64;
   c->setKeys(c,pad);frames(1);
   char name[64];snprintf(name,sizeof(name),"cave-%02d-%03d",i,frame);capture(argv[2],name);
   if(frame==345||frame==438){
    snapshot();printf("%02d interior %d.%d (%d,%d) noclip %d\n",i,box(5),box(6),box(10),box(11),box(15));
    assert(box(5)==77 && box(6)==97 && !box(15));
   }
  }
  snapshot();
  printf("%02d end %d.%d (%d,%d) collision %d script %d season %d hour %d noclip %d\n",i,box(5),box(6),box(10),box(11),box(9),box(12),box(14),box(13),box(15));
  if (roundTrip) assert(box(5)==77 && box(6)==10 && box(10)==8 && box(11)==8 && !box(9) && !box(12) && !box(15));
 }
 c->deinit(c);free(video);return 0;
}
