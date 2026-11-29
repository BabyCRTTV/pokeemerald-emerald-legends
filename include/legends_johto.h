#ifndef GUARD_LEGENDS_JOHTO_H
#define GUARD_LEGENDS_JOHTO_H

void LegendsJohtoMarkSavedScenery(void);
bool32 LegendsJohtoUsesNativeLayout(void);
const u16 *LegendsJohtoGetConnectionTiles(const struct MapLayout *from, const struct MapLayout *to);
bool32 LegendsJohtoRestoreLegacyScenery(void);

#endif
