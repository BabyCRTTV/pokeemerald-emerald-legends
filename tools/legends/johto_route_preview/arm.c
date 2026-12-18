// Private fixture and observations only; production events/movement stay unaltered.
#include "global.h"
#include "main.h"
#include "new_game.h"
#include "overworld.h"
#include "event_data.h"
#include "fieldmap.h"
#include "field_player_avatar.h"
#include "pokemon.h"
#include "script.h"
#include "task.h"
#include "save.h"
#include "config/overworld.h"
#include "constants/maps.h"
#include "constants/flags.h"
#include "constants/vars.h"
#include "constants/species.h"
#include "legends_seasons.h"
#include "legends_journal.h"
#include "rtc.h"
#include "legends_clock.h"
void qa(void)
{
    volatile u32 *b = (u32 *)0x0203ffc0;
    if (b[0] == 0)
    {
        NewGameInitData();
        gSaveBlock2Ptr->playerName[0] = 0xBB;
        gSaveBlock2Ptr->playerName[1] = 0xFF;
        gSaveBlock2Ptr->optionsTextSpeed = 2;
        FlagSet(FLAG_SYS_POKEMON_GET); FlagSet(FLAG_SYS_POKEDEX_GET);
        FlagSet(FLAG_HIDE_MAP_NAME_POPUP); FlagSet(FLAG_RESCUED_BIRCH);
        FlagSet(FLAG_SET_WALL_CLOCK); FlagSet(FLAG_RECEIVED_RUNNING_SHOES);
        FlagSet(FLAG_SYS_GAME_CLEAR);
        if (b[1]) { FlagSet(FLAG_LEGENDS_STORY_NORTH_REPORT); FlagSet(FLAG_LEGENDS_KANTO_BLAINE_WON); }
        VarSet(VAR_LITTLEROOT_INTRO_STATE, 9); VarSet(VAR_LITTLEROOT_RIVAL_STATE, 4);
        VarSet(VAR_BIRCH_LAB_STATE, 5);
        CreateMon(&gParties[B_TRAINER_PLAYER][0], SPECIES_TREECKO, 25, 32, OTID_STRUCT_PLAYER_ID);
        gPartiesCount[B_TRAINER_PLAYER] = 1;
        u32 scene=b[1];
        u16 map=scene==1?MAP_ROUTE106:
                scene==2?MAP_LEGENDS_KANTO_ROUTE10:
                scene==3?MAP_LEGENDS_KANTO_ROUTE4:
                scene==4?MAP_ROUTE116:
                scene==7?MAP_LEGENDS_JOHTO_ROUTE30:MAP_LEGENDS_JOHTO_ROUTE31;
        const u8 x[]={8,48,8,19,47,13,8,17,17};
        const u8 y[]={9,18,21,7,10,9,9,4,20};
        LegendsClockSetManual(12,0); RtcCalcLocalTime();
        LegendsSetSeasonMode(LEGENDS_SEASONS_PLAYTIME);
        LegendsSetPlaytimeSeason(scene==6?LEGENDS_SPRING:LEGENDS_SUMMER);
        LegendsJournalInit(FALSE);
        SetWarpDestination(MAP_GROUP(map),MAP_NUM(map),-1,x[scene],y[scene]);
        WarpIntoMap(); b[4]=1; SetMainCallback2(CB2_LoadMap); return;
    }
    s16 x,y; PlayerGetDestCoords(&x,&y);
    b[5]=gSaveBlock1Ptr->location.mapGroup;
    b[6]=gSaveBlock1Ptr->location.mapNum;
    b[7]=MapGridGetMetatileIdAt(x,y-2);
    b[8]=MapGridGetMetatileIdAt(x,y-3);
    b[9]=MapGridGetCollisionAt(x,y); b[10]=x-7; b[11]=y-7;
    b[12]=ScriptContext_IsEnabled();
    b[14]=LegendsGetActiveSeason(); b[13]=gLocalTime.hours;
    b[15]=OW_FLAG_NO_COLLISION && FlagGet(OW_FLAG_NO_COLLISION);
    b[4]=1; gMain.callback2=(MainCallback)b[3];
}
