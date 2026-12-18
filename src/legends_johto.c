#include "global.h"
#include "fieldmap.h"
#include "legends_johto.h"
#include "pokemon.h"
#include "constants/event_objects.h"

#if !IS_FRLG
#define JOHTO_VIEW_MARKER_INDEX (MAP_OFFSET_W * MAP_OFFSET_H)
#define JOHTO_VIEW_REVISION 0x4A06
#define JOHTO_MEADOW_VIEW_REVISION 0x4A07
#define JOHTO_REDESIGN_PREVIEW_LAYOUT_START 956
STATIC_ASSERT(JOHTO_VIEW_MARKER_INDEX < ARRAY_COUNT(gSaveBlock1Ptr->mapView), JohtoViewMarkerFits);

struct JohtoResumeTable
{
    const u16 *positions;
    u8 width;
    u8 height;
};

#include "data/legends_johto_resume.h"

struct JohtoSeam
{
    const struct MapLayout *from;
    const struct MapLayout *to;
    const u16 *tiles;
};

#include "data/legends_johto_seams.h"

static u16 JohtoViewRevision(u8 mapNum)
{
    switch (mapNum)
    {
    case MAP_NUM(MAP_LEGENDS_JOHTO_ROUTE29):
    case MAP_NUM(MAP_LEGENDS_JOHTO_ROUTE30):
    case MAP_NUM(MAP_LEGENDS_JOHTO_ROUTE31):
        return JOHTO_MEADOW_VIEW_REVISION;
    default:
        return JOHTO_VIEW_REVISION;
    }
}

static void MoveResumedActor(struct ObjectEvent *actor, struct Coords16 pos, u8 elevation)
{
    if (!actor->isPlayer && actor->localId != LOCALID_FOLLOWING_POKEMON)
        return;
    pos.x += MAP_OFFSET;
    pos.y += MAP_OFFSET;
    actor->initialCoords = actor->currentCoords = actor->previousCoords = pos;
    actor->currentElevation = actor->previousElevation = elevation;
}
#endif

void LegendsJohtoMarkSavedScenery(void)
{
#if !IS_FRLG
    if (gSaveBlock1Ptr->location.mapGroup == MAP_GROUP(MAP_LEGENDS_JOHTO_NEW_BARK_TOWN))
        gSaveBlock1Ptr->mapView[JOHTO_VIEW_MARKER_INDEX] = JohtoViewRevision(gSaveBlock1Ptr->location.mapNum);
#endif
}

bool32 LegendsJohtoUsesNativeLayout(void)
{
#if !IS_FRLG
    return gSaveBlock1Ptr->location.mapGroup == MAP_GROUP(MAP_LEGENDS_JOHTO_NEW_BARK_TOWN);
#else
    return FALSE;
#endif
}

bool32 LegendsJohtoRestoreLegacyScenery(void)
{
#if !IS_FRLG
    const struct MapLayout *layout = gMapHeader.mapLayout;
    u16 oldLayout = gSaveBlock1Ptr->mapLayoutId;
    u8 mapNum = gSaveBlock1Ptr->location.mapNum;
    if (!LegendsJohtoUsesNativeLayout() || mapNum >= ARRAY_COUNT(sJohtoResumeTables))
        return FALSE;
    gSaveBlock1Ptr->mapLayoutId = gMapHeader.mapLayoutId;
    u16 savedRevision = gSaveBlock1Ptr->mapView[JOHTO_VIEW_MARKER_INDEX];
    if (savedRevision == JohtoViewRevision(mapNum))
        return FALSE;
    // These routes retained every coordinate. Discard only the old cached
    // scenery, particularly the Emerald tile IDs on the former Route 30.
    if (savedRevision == JOHTO_VIEW_REVISION)
        return TRUE;

    struct Coords16 pos = gSaveBlock1Ptr->pos;
    // The visual review build already uses the same scenery in a private layout range.
    if (oldLayout != JOHTO_REDESIGN_PREVIEW_LAYOUT_START + mapNum
     || (u32)pos.x >= layout->width || (u32)pos.y >= layout->height)
    {
        const struct JohtoResumeTable *table = &sJohtoResumeTables[mapNum];
        u32 x = (u32)pos.x < table->width ? pos.x : 0;
        u32 y = (u32)pos.y < table->height ? pos.y : 0;
        u16 location = table->positions[table->width * y + x];
        pos = (struct Coords16){location & 0xFF, location >> 8};
    }
    gSaveBlock1Ptr->pos = pos;
    u8 elevation = UNPACK_ELEVATION(layout->map[pos.y * layout->width + pos.x]);
    for (u32 i = 0; i < OBJECT_EVENTS_COUNT; i++)
    {
        MoveResumedActor(&gSaveBlock1Ptr->objectEvents[i], pos, elevation);
        MoveResumedActor(&gObjectEvents[i], pos, elevation);
    }
    return TRUE;
#else
    return FALSE;
#endif
}

const u16 *LegendsJohtoGetConnectionTiles(const struct MapLayout *from, const struct MapLayout *to)
{
#if !IS_FRLG
    for (u32 i = 0; i < ARRAY_COUNT(sJohtoSeams); i++)
        if (sJohtoSeams[i].from == from && sJohtoSeams[i].to == to)
            return sJohtoSeams[i].tiles;
#endif
    return NULL;
}

void LegendsJohtoMakeWildMonShiny(void)
{
    u8 shiny = TRUE;
    SetMonData(&gEnemyParty[0], MON_DATA_IS_SHINY, &shiny);
}
