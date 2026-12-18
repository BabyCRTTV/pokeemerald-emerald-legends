// Use native SaveMapView and TrySavingData on an instrumented copy only.
// Test old and re-saved batteries through normal Continue in the untouched Release.
#include <mgba/flags.h>
#include <mgba/core/core.h>
#include <mgba/core/log.h>
#include <mgba-util/vfs.h>
#include <assert.h>
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>

static void quiet(struct mLogger *l,int c,enum mLogLevel v,const char *f,va_list a){}
static struct mLogger logger={.log=quiet};
static struct mCore *c;
static color_t *video;
static unsigned mainAddr, callback, overworld, sb, party;
static unsigned box(int n){return c->busRead32(c,0x0203ffc0+4*n);}
static void frames(int n){while(n--) c->runFrame(c);}
static void input(int mask, int duration){
    c->setKeys(c,mask); frames(duration); c->setKeys(c,0);
}
static void command(int n){
    unsigned previous=c->busRead32(c,mainAddr+4);
    c->busWrite32(c,0x0203ffc0,n);
    c->busWrite32(c,0x0203ffd0,0);
    c->busWrite32(c,0x0203ffcc,previous);
    for(int i=0;i<1000&&!box(4);i++){
        c->busWrite32(c,mainAddr+4,callback);
        frames(1);
    }
    assert(box(4));
}
static void capture(int scene,int stage,const char *tag){
    char path[128];
    snprintf(path,sizeof(path),"view-%d-%d-%s.rgba",scene,stage,tag);
    FILE *f=fopen(path,"wb");
    assert(f&&fwrite(video,4,240*160,f)==240*160);fclose(f);
}
static void saveAs(int i,int stage){
    if(stage==0){
        command(1);
    printf("Save stage %d fixture %d status %d marker %x\n",stage,i,box(5),box(6));
    assert(box(5)==1&&box(6)==(stage==0?0x4a06:0x4a07));
    }else{
        // The last three rows are Save, Option and Exit. Start on row zero.
        input(8,3); frames(100);
        for(int step=0;step<3;step++){input(64,3);frames(35);}
        capture(i,stage,"menu");
        input(1,3);frames(190);
        capture(i,stage,"confirm");
        input(1,3);frames(180);
        input(1,3);frames(500);
        capture(i,stage,"saved");
        unsigned ptr=c->busRead32(c,sb);
        printf("Current view marker %04x\n",c->busRead16(c,ptr+0x34+210*2));
    }
    void *data=NULL; size_t n=c->savedataClone(c,&data);
    assert(n==131072&&data);
    char path[128];snprintf(path,sizeof(path),"controlled-%d-%d.sav",i,stage);
    FILE *f=fopen(path,"wb");assert(f&&fwrite(data,1,n,f)==n);
    fclose(f);free(data);
}
static void check(int scene,int stage,const char *tag,int map,int x,int y){
    unsigned p=c->busRead32(c,sb);
    int group=c->busRead8(c,p+4),actual=c->busRead8(c,p+5);
    int px=c->busRead16(c,p),py=c->busRead16(c,p+2);
    int count=c->busRead8(c,party);
    capture(scene,stage,tag);
    printf("stage %d fixture %d %s map %d.%d pos (%d,%d) party %d\n",stage,scene,tag,group,actual,px,py,count);
    assert(group==77 && actual==map && count==1);
    if(x>=0)assert(px==x&&py==y);
}
int main(int argc,char **argv){
    assert(argc==9);setbuf(stdout,NULL);mLogSetDefaultLogger(&logger);
    int stage=atoi(argv[2]);
    mainAddr=strtoul(argv[3],0,0);callback=strtoul(argv[4],0,0)|1;
    overworld=strtoul(argv[5],0,0)|1;sb=strtoul(argv[6],0,0);party=strtoul(argv[7],0,0);
    int i=atoi(argv[8]);
    const int maps[]={7,9,10,10,9},x[]={35,17,17,8,16},y[]={14,4,20,9,27};
    const int button[]={32,64,128,64,128},end[]={7,10,9,97,8};
    c=mCoreFind(argv[1]);assert(c&&c->init(c));mCoreInitConfig(c,NULL);
    mCoreConfigSetDefaultIntValue(&c->config,"skipBios",1);c->loadConfig(c,&c->config);
    video=calloc(240*160,sizeof(color_t));c->setVideoBuffer(c,video,240);
    struct VFile *rom=VFileOpen(argv[1],O_RDONLY);assert(rom&&c->loadROM(c,rom));
    if(stage==0){
        c->reset(c);frames(500);
        c->busWrite32(c,mainAddr,0);c->busWrite32(c,0x0203ffc4,i);
        command(0);frames(480);
    }else{
        char path[128];snprintf(path,sizeof(path),"controlled-%d-%d.sav",i,stage==3?2:0);
        struct VFile *save=VFileOpen(path,O_RDWR);
        assert(save&&c->loadSave(c,save));c->reset(c);frames(300);
        for(int n=0;n<12&&c->busRead32(c,mainAddr+4)!=overworld;n++){
            input(1,3);frames(300);
        }
        frames(220);
        if(c->busRead32(c,mainAddr+4)!=overworld)capture(i,stage,"failure");
        assert(c->busRead32(c,mainAddr+4)==overworld);
    }
    check(i,stage,"continue",maps[i],x[i],y[i]);
    if(stage==0||stage==2)saveAs(i,stage);
    else{
        input(button[i],i==3?58:156);frames(350);
        check(i,stage,"after",end[i],-1,-1);
        if(i==0)assert(c->busRead16(c,c->busRead32(c,sb))<35);
    }
    c->deinit(c);free(video);return 0;
}
