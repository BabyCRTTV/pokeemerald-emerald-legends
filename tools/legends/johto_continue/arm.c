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
        { FlagSet(FLAG_LEGENDS_STORY_NORTH_REPORT); FlagSet(FLAG_LEGENDS_KANTO_BLAINE_WON); }
        VarSet(VAR_LITTLEROOT_INTRO_STATE, 9); VarSet(VAR_LITTLEROOT_RIVAL_STATE, 4);
        VarSet(VAR_BIRCH_LAB_STATE, 5);
        CreateMon(&gParties[B_TRAINER_PLAYER][0], SPECIES_TREECKO, 25, 32, OTID_STRUCT_PLAYER_ID);
        gPartiesCount[B_TRAINER_PLAYER] = 1;
        u32 scene=b[1];
        static const u16 maps[]={MAP_LEGENDS_JOHTO_ROUTE29, MAP_LEGENDS_JOHTO_ROUTE30,
            MAP_LEGENDS_JOHTO_ROUTE31, MAP_LEGENDS_JOHTO_ROUTE31, MAP_LEGENDS_JOHTO_ROUTE30};
        static const u8 x[]={35,17,17,8,16};
        static const u8 y[]={14,4,20,9,27};
        u16 map=maps[scene];
        LegendsClockSetManual(12,0); RtcCalcLocalTime();
        LegendsSetSeasonMode(LEGENDS_SEASONS_PLAYTIME);
        LegendsSetPlaytimeSeason(LEGENDS_SUMMER);
        LegendsJournalInit(FALSE);
        SetWarpDestination(MAP_GROUP(map),MAP_NUM(map),-1,x[scene],y[scene]);
        WarpIntoMap(); b[4]=1; SetMainCallback2(CB2_LoadMap); return;
    }
    SaveMapView();
    b[6]=gSaveBlock1Ptr->mapView[MAP_OFFSET_W * MAP_OFFSET_H];
    b[5]=TrySavingData(SAVE_NORMAL);
    b[4]=1;
    gMain.callback2=(MainCallback)b[3];
}
