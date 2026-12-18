# Development handoff

## Johto and Kanto cave entrances · December 18, 2026 · Fifth preview only

Model GPT-6 · The owner accepted the Route 31 Mt. Moon treatment and requested a regional review. Kept that map intact, fitted the rock around 14 more Johto mouths and synchronized 12 adjacent views. Retained Blackthorn’s pale stone doorway, Mt. Ember’s volcanic approaches, both open Ice Path connections and Kanto’s existing cliffs. [Debug evidence and production paths](qa/johto-kanto-cave-entrances.json) cover build 57434d84 and 27 successful mGBA approaches. Pending owner review. Carry the listed layouts on top of the fourth preview’s game changes if approved. Exclude the workflow and capture fixtures. Check Release, crossings and old battery saves before publishing.

## Mt. Moon entrance on Route 31 · December 18, 2026 · Fourth preview only

Model GPT-6 · The owner requested Mt. Moon after declining the Granite Cave entrance. This supersedes the third preview. Restored all three Viridian edge assets to master and matched the Route 4 doorway and ledge using the common Kanto terrain. The 48×48 center matched all 2,304 pixels in Debug mGBA. Both spring and summer ladder round trips returned to Route 31 (8,8). [Evidence](qa/johto-routes-29-31-preview.json). Pending owner review. If approved, use the fourth preview's Route 31 layout and both incoming projections with the remaining route and scenery changes from preview two. Exclude the Granite Cave assets and all preview tooling. Release and older battery checks remain open.


## Dark Cave exterior · December 18, 2026 · Third preview only

Model GPT-6 · The prior Route 31 doorway used the normal Kanto 0xA9 under plain rock. Mt. Moon and Rock Tunnel use 0x7C above it. The owner requested a standard entrance, so the preview uses Route 106 Granite Cave’s two blocks in the existing Johto cliff palette. Both spring and summer mGBA round trips returned to (8,8) from the interior ladder. [Evidence](qa/johto-routes-29-31-preview.json). Await owner review. If approved, include all three Viridian edge tileset files listed in the entrance record alongside the prior route changes below. No preview tooling goes to master.

## Johto Routes 29–31 · December 17, 2026 · Second preview only

Model GPT-6 · Rebuilt Dark Cave’s exterior with fitted grass edges. Review of the first preview exposed a one-frame tileset swap at the 30–31 crossing despite correct movement. A transfer delay still flashed and was reverted. Route 30 now uses the neighboring FRLG terrain, preserving its paths and encounter footprints. A route-specific marker drops obsolete cached scenery without relocating the player. Johto checks and 20 Debug mGBA walks passed. [Preview evidence](qa/johto-routes-29-31-preview.json). Pending owner approval. For release, carry the route maps, Route 30 border and layout entry, seven projections and src/legends_johto.c to current master. Exclude the preview workflow and fixtures. Verify native old battery Continue and resave on Route 30 and perform release checks before shipping.

## Message in a Bottle, recipe shopping and DexNav · December 17, 2026

Model GPT-6 · Owner requested completion and publication of drafts #111, #112 and #121. Integrated against dbec6815. Preserved Johto’s Faye and Oren flags and Elm graphics by moving the bottle to 0x4CC/0x4CD and 0xE07. Appended map objects and specials after existing entries. The tagged recipe pin starts at SaveBlock3 offset 1384. Updated the current guide without changing encounter distributions. Host checks passed for recipe and save sectors, Bag migration, flag and graphics ownership, 304 seasonal tables and the wiki reader. Leak detection was unavailable under ptrace. The historical layout regression requires the exact four-byte tail. Published v0.0.101 via #134. Both builds passed shared mGBA checks and both decoders. Candidate and production patches matched, and Pages verified 21 files including both patch CRCs. Feature-specific playthroughs were on the original drafts. [Release evidence](qa/dewford-shopping-dexnav-v0.0.101.json).

## Goldenrod roof trim and camera crossing · December 3, 2026

Model GPT-6 · Brought the existing [Goldenrod art draft](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/130) forward to v0.0.99. Gold trim continues up to the five slate roofs. The mGBA replay exposed stale roof tiles when walking from Goldenrod into Radio Square. Normal and no-object-refresh camera updates now share a full redraw on Johto's projected crossings. The work uses the existing map positions, door geometry and save format. Debug and Release both compiled and loaded six controlled batteries through normal Continue. The Radio Square crossing worked both ways, with both eave strips matching the city view pixel for pixel. Release also verified both directions on Route 34 and the Bike Shop entrance and exit. The Johto, seasonal, night-lighting and Debug Quickstart checks passed. The owner approved publication on December 3. Published v0.0.100. The candidate and production patches matched byte for byte, and both BPS decoders reproduced the verified native ROMs. The local v0.0.100 Release replay loaded eight controlled v0.0.99 batteries and rechecked the Goldenrod and New Bark crossings and Bike Shop door. Verified 21 live site files, including both patches. [Release evidence](qa/goldenrod-roof-trim-v0.0.100.json). [Approved PR #130](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/130) · [Local draft verification](qa/goldenrod-roof-trim-v0.0.99.json).

## Birch’s opening Field Requests dialogue · December 1, 2026

Model GPT-6 · Removed the starter scene’s optional field-research pitch. Birch introduces Field Requests once in the Pokédex scene, after the grant enables the Pokédex. The starter nickname and Route 103 prompt retain their original flow. Field Requests, story flags, gifts, and the save layout retain their existing behavior. Added a focused regression for the order. Published v0.0.99. Both lab scenes passed with controller input in mGBA. Candidate and production patches matched byte for byte and passed both decoders. Verified 21 live site files. [Release evidence](qa/birch-dialogue-v0.0.99.json).

## Winter grass and nurse gift · November 30, 2026

Model GPT-6 · Removed the winter step effect that substituted bare ground for standard tall grass. Kept the seasonal sprite palette, rustle and native encounter behavior. Moved the Grooming Kit into the shared Pokémon Center nurse conversation. The unused system flag at 0x91C records a successful claim, and existing Bag or PC kits adopt the claim during a nurse conversation. An unsuccessful gift can be retried. The Trainer Hill and Trainer Tower nurses retain their regular services. The change uses the existing save layout and retains the current Porymap and New Bark revisions. Prepared v0.0.98 with matching game, website, patcher and guide versions. Published v0.0.98. Walking back out of the tested Route 101 tile preserved its winter grass pixels. Native input reached the first nurse gift in Oldale, Viridian and Cherrygrove. A second Center skipped the gift, and the claim survived save and reload. Existing kits in the Bag and PC skipped the gift as well. Candidate and production patches matched byte for byte, four v0.0.97 saves passed production Release Continue and resave checks, and 21 live site files matched the verified release. [Release evidence](qa/winter-grooming-v0.0.98.json).

## Porymap uploads to the main project · November 30, 2026

**GPT-6 · Shared project updates and release verification.** Version 1.2 saves the owner's Porymap edits and makes a versioned commit to `master` using their GitHub access. The next game feature starts from that source. Uploads apply map deltas to the current GitHub tip in an isolated index, preserve existing map IDs and advance the game's version labels and changelogs. The usual production workflow builds and verifies both patches before promotion. An isolated Git remote verified the update, a rejected-push retry and reopening the exact updated source. Version 1.2.1 fixed a lifetime error in Porymap's ordered JSON serializer that could exhaust memory when Upload saved a changed map. [Editor source and build](../windows/porymap/Readme.md).

## Porymap for Emerald Legends · November 29, 2026

**GPT-6 · Source-compatible editing and verified publication.** The portable Porymap companion uses native Legends map, layout and tileset source. File opens the owner's last uploaded branch or the latest official source. Uploads use `porymap-edits/` review branches. When the owner asks to continue from their edits, use their branch link or look up the newest timestamped upload if they gave no link. Compare that branch's map and tileset changes with current `master` before reconciling them. The editor test covered map editing and reopening, failed-push retry and successive uploads while preserving staged files. The in-editor patcher reproduced the published v0.0.96 ROM byte for byte with the supplied clean Emerald ROM. The Windows build passed on GitHub Actions. Its versioned release and update manifest publish independently from the game. Finish any in-flight game patch publication before committing editor updates because the game job binds its verification to the complete source snapshot. [Editor source and build](../windows/porymap/Readme.md). [Editor page](https://babycrttv.github.io/pokeemerald-emerald-legends/porymap/).

## New Bark Town path touch-up · November 29, 2026

Model GPT-6 · The owner approved the stock-tile revision. Restored the original road layout and used existing corners, edges and complete trees to fix local joins, the ground behind roofs, and two clipped canopies. The east camera projection matches the new roof underlay. Collision, elevation, route entrances, and map events retain their original values. The approved map passed local mGBA traversal in both directions across Route 29 and Route 27 West, all three doors, and four v0.0.96 Continue, save, and reload cases. The release uses v0.0.97 across the ROM, download page, patcher, and changelogs. The LegendsDex encounter and portrait source pins remain current for their unchanged data. Published v0.0.97. The successful production publisher retry reused the verified patch artifact, and the public Release and Debug patches matched the candidate byte for byte. Four v0.0.96 saves passed Continue, save and reload against the exact production Release build. Verified 21 live site files, including both patches, and checked the restored Porymap page against its source. [Release evidence](qa/new-bark-v0.0.97.json). [Approved New Bark changes](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/131).

## Approved Johto field art · November 29, 2026

Model GPT-6 · Used Legends’ Viridian and Pallet approaches and Hoenn’s Littleroot and Petalburg as art references. The first pass gives New Bark a continuous dirt road into Route 27, reshades roofs in New Bark, Cherrygrove, Azalea and Goldenrod, fits new planks to the Cherrygrove dock, and adds stonework at the Violet and Ecruteak towers. Rounded Hoenn canopies and meadow details sit alongside the existing Kanto trees. The changes are native layouts and tilesets across eight overworld maps. Every edited block retains its collision and elevation bits and metatile attributes. The matching camera projection was updated at the New Bark coast road. Map IDs, event positions, doors, borders and save formats were preserved. Debug and Release built locally. Native controller input crossed the Route 27 join both ways and entered Elm’s Lab. Four pre-change v0.0.95 fixtures passed Release Continue, in-game resave and reload at New Bark, Cherrygrove, Violet and Goldenrod. The owner approved this art direction on November 29 for publication and as the standard for future Johto work. Prepared v0.0.96. Goldenrod’s matching city buildings now follow the approved slate roof design with warm gold façades. The LegendsDex encounter and portrait source pins retain their reviewed data. The Radio Square camera projection retains Goldenrod’s new façades and roofs across the north road. The production v0.0.96 patches matched the reviewed candidate byte for byte and passed both independent decoders. The public Pages deployment and its 21 live files were verified. [v0.0.96 release evidence](qa/johto-field-art-v0.0.96.json). [Approved art and release PR #129](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/129).

## Native Johto integration · November 28, 2026

Model: GPT-6 | Reasoning: recover the reviewed build as editable map, event and engine source. Imported all 117 layouts, preserving the opening 47 map IDs and adding the later 70 maps, 23 trainer parties and 36 encounter tables. Native code handles the 76 projected terrain joins and migrates saves from the earlier layouts. The project checks cover map reachability, reciprocal warps, bounds, migration destinations, trainer gates and encounter slots. The original visual-review build reproduced from its two archived patches, with final SHA-256 `ae263a3164ea9102ceecae0dd35408050856b6c8aae75124924efda9c94037ad`. Debug and Release compiled. An mGBA fixture rendered every map and walked the Goldenrod Radio Square–Route 35 and Ecruteak–Route 37 joins with controller input. Debug Quickstart ran on an unmodified build. The original trainer victory bits were recovered before the candidate checkpoint. The v0.0.95 candidate passes native Continue, in-game resave and a second Continue for four controlled earlier-layout batteries. Both BPS decoders reconstructed the exact v0.0.95 Debug and Release ROMs from clean Emerald. The wiki adds two numbered walkthrough chapters and 53 Johto encounter tables. 

The full Johto journey merged to `master` and shipped in v0.0.95. Candidate and production BPS files matched byte for byte and both decoders reproduced the verified native ROMs. The exact production Release bytes loaded, migrated, saved, and reloaded all four older-layout battery fixtures in mGBA. Pages verified 21 live files, including both BPS patches. An independent public recheck also matched the Johto map image to Git. Native coverage includes every map render, representative transitions and trainer battles, and the four save paths. A full Johto playthrough remains available for follow-up design review. [Merged PR #128](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/128) · [Production build](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/46210273044) · [Pages deployment](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/46211842634).

## Inland Johto shorelines · November 25, 2026

Model GPT-6 · Repaired bank joins on eight Johto maps, rejoined the water beneath Sprout Tower’s bridge and restored a tree canopy on Route 34. The three prior battery saves continued and walked on the reapplied Release. Surf, dismounting and the bridge approaches passed on controller input. Draft PR #128 carries the changes for owner review. [Matched in-game views and build hashes](qa/johto-opening/README.md#inland-johto-shorelines).

## Goldenrod Radio Square and the Plain Badge · November 25, 2026

Model GPT-6 · Opened the north avenue from South Market into Radio Square. The studio plays a field recording, and Gym Leader Cass awards Johto’s third badge. Both entrances, the badge sequence, persistence and an older Goldenrod save passed native checks. The three new maps are on draft PR #128 for owner review. Route 35 and National Park are the next unopened stretch. [Native views and patch checks](qa/johto-opening/README.md#goldenrod-radio-square-and-the-plain-badge).

## Johto Apricorn trees · November 25, 2026

Model GPT-6 · Redrew the shared Apricorn tree with grouped leaves, three hanging fruits and a forked trunk. All 24 placements use the new artwork. Native collision checks covered Azalea, Goldenrod and Route 30. The revised preview is on draft PR #128 for owner review. [In-game comparison and patch checks](qa/johto-opening/README.md#johto-apricorn-trees).

## Ilex Forest, Route 34 and southern Goldenrod · November 25, 2026

Model GPT-6 · Extended the approved Azalea trail through Ilex Forest to Route 34 and Goldenrod’s South Market. The shrine, shared Day Care, two shops, bike exchange, nurse and Fly landing are playable in draft PR #128. A battery save made beside the old Azalea tree line crossed the new exit on the reapplied Release. Goldenrod Gym and the northern districts are the next unfinished part of the journey. [Native gameplay and verification](qa/johto-opening/README.md#west-from-azalea-to-goldenrod).

## Johto timber shading · November 25, 2026

Model GPT-6 · Reshaded the pier and bridge planks using Dewford’s board spacing and the existing Johto timber tones. Matched walking footage and noon and night captures cover Cherrygrove, Violet and Route 32. Both patch decoders and the older save check passed. The artwork is on draft PR #128 for review. [Comparison and patch hashes](qa/johto-opening/README.md#timber-shading-on-johto-crossings).

## Johto trainer visibility · November 25, 2026

Model GPT-6 · Fixed terrain drawing above the player on bridge decks, cobblestones and lower scenery edges. A matched controller replay showed the trainer crossing all four reported surface types. All 23 sampled ground and frontage positions displayed the entire reference sprite, and Elm’s overhanging roof retained its depth. Both native patches and the old-save lab entrance passed. [Native captures and patch hashes](qa/johto-opening/README.md#trainer-visibility-on-johto-terrain). Draft PR #128 is ready for review.

## Johto paths and borders · November 25, 2026

Model GPT-6 · The owner approved the four towns’ art direction. Aligned doorsteps and crossings to the approved facades, connected the Route 32 trail to Union Cave and corrected the shoreline collision and scenery beyond the map edge. All 20 road lanes passed in both directions. A save from the previous preview resumed one tile south of the new cave sign and could walk out. Both BPS decoders reproduced Debug and Release. Draft PR #128 carries the playable touch-up for review. [Matched gameplay and verification](qa/johto-opening/README.md#paths-entrances-and-map-borders).

## Johto town art review · November 25, 2026

Model: GPT-6 | Draft PR #128 has new town and route art for owner review. New Bark mixes an original gabled cottage with Elm’s stepped lab wing. Cherrygrove has a continuous beach, Violet has a lantern-lined tower crossing, and Azalea has planted orchard rows. The round trip, 19 entrances, 185 controller contact checks, matched indoor captures and three battery saves from the previous preview passed. Continue repairs positions covered by new scenery. [The six comparisons and native build evidence](qa/johto-opening/README.md#towns-shorelines-and-woods).

## Johto building and collision revision · November 25, 2026

Model: GPT-6 | Rebuilt the foundations, shadows and door animations of the opening Johto towns. The wall footprints now follow the buildings, with room to walk beneath the projecting eaves. The controller checks covered 150 individual approaches, 19 entrances in both directions and the full 32-transition return journey. An original Johto preview save continued into the revised Release and passed the lab entrance and exit. Day and night checks confirmed that Cherrygrove’s storefront signs use the shared lighting palette. The revised build and visual comparison are in draft PR #128 for owner review. [Matched screenshots and verification](qa/johto-opening/README.md#revised-buildings-and-collision).

## Johto first quarter · gameplay preview

The first two Johto badges are in draft PR #128, based on the Chosen One candidate. Viridian’s west road reaches New Bark, Cherrygrove, Violet and Azalea. The full return walk, seven trainer battles, Elm’s survey, a v0.0.94 battery save and the reapplied Release patch passed local checks. The gameplay tour and patch are ready for owner review. [Chapter route and verification](qa/johto-opening/README.md) · [Draft PR #128](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/128).

## The Chosen One preview (22 November 2026)

Nineteen monks give one plate each across Hoenn. Once all nineteen gifts have been accepted, a twentieth monk appears near Birch’s lab in Littleroot and offers the Azure Flute. The combined candidate includes the November expansion update. It preserves Legends’ Casual move hints and captured-item handling. The owner is reviewing the gameplay preview. The current public game is v0.0.94. [Placements and verification](qa/chosen-one-preview.md).

## v0.0.94 seasonal weather and grotto entrances published

Model: GPT-6 | Published the approved seasonal ice weather and occupied grotto animations through PR #125. Updated the weather guide and walkthrough Chapters 2, 7 and 10. The combined mGBA build exercised all four forecasts, indoor cleanup, wild battle weather and each grotto’s discovery, flee, cooldown and renewal behavior. Legacy active visitors and cooldowns carry forward. A legacy ready room records discovery on its next visit.

Candidate and production Debug and Release patches recreated matching native targets. Pages run 44971363877 deployed v0.0.94. All 21 checked public files and the updated wiki articles matched the reviewed bytes. [Publication verification](qa/seasonal-weather-grotto-release-v0.0.94.json) · [Weather feature verification](qa/seasonal-ice-weather.json).

## v0.0.93 field environments published

Model: GPT-6 | The owner approved the low crossbar and field-environment changes for release. Integrated the approved Route 114, Lilycove, Continental Vault and Kanto changes onto v0.0.92. Published through PR #122 and Pages run 44762542006. Verified both public patches against matching candidate and production builds, and checked all 22 live files. Updated walkthrough Chapters 7, 20 and 27 and the LegendsDex game version. [Release verification](qa/field-environment-release-v0.0.93.json). [Field verification](qa/field-environment-review.md) · [Stillwater gameplay capture](qa/stillwater-approved-crossbar.png).

## v0.0.92 published and verified (19 November 2026)

Model: GPT-6 | Owner approved the storefront lights, six board quests and seasonal route encounters together. Combined PRs 118–120, reviewed Chapters 1–3 and the encounter guide, and updated LegendsDex. Candidate and production native and patch checks passed with identical targets. Pages run 44479140182 deployed the combined release. All 22 critical live files matched, including the walkthrough, LegendsDex and both patch downloads. [Release evidence](qa/town-notices-and-routes-v0.0.92.json).

## Remaining numbered-route encounters (18 November 2026)

Model: GPT-6 | Added four-season Surf rosters to the eleven remaining Hoenn and four remaining Kanto route water tables. Route 130 gained Mirage Island grass visitors with Wynaut at 70%. Kanto Route 21 South has no grass on the map. Across sixteen methods, the original residents, levels, map layouts and rates are preserved. The source census is 573 unique directly catchable species during normal play (565 before), or 576 with external island events. Run `python3 tools/legends/count_catchable.py` to reproduce it. The production resolver/DexNav host regression, 304-table wiki reader, snapshot rollback tests and terrain discovery for 564 scenarios passed. The LegendsDex snapshot is marked as a preview.
## Town-specific storefront lettering · PR 118

Model: GPT-6 | Reviewed outdoor tilesets for copies of the standard sign glyphs. Dewford, Fallarbor, Pacifidlog, Rustboro, Sootopolis and Saffron used local facade cells with ordinary nighttime colors. The lighting generator now gives those glyphs the approved pulse on their original layers. The palette and regeneration test checks local copies in the compiled asset paths. The Fallarbor baseline changed only at the two sign cells. No map or save edits. This revision has asset-level verification; earlier emulator captures cover the preceding revision.

## Wooden quest boards · draft PR 119 (18 November 2026)

Model: GPT-6.2 Astra | Replaced the three quest board signs with a wooden frame, two pinned notices and two feet over the original grass or paving. Verified all three boards by day and night in mGBA. The Oldale acceptance and payment, all six reward checks, asset regeneration and both native builds passed. [Visual comparison](qa/missive-boards/wooden-notice-boards.png). Awaiting visual approval.

## Hoenn town notice boards · gameplay preview (18 November 2026)

Model: GPT-6.2 Astra | Added six local jobs at three Poké Marts on top of the stronger sign pulse. Each board has two signed notices and a sighting from its neighboring route's active encounter table. The Quest Log uses appended IDs 65–70 and separate native flags. Returning a notice makes it available again. The named NPC validates the delivery and sends the one-time reward to PC item storage. Existing clerk and story scripts keep their normal roles. [Gameplay preview and verification](qa/missive-boards/README.md). Draft for review.

## Stronger storefront sign pulse · draft PR 118 (18 November 2026)

Model: GPT-6.2 Astra | Increased peak dimming from 12.5% to 25% at the owner's request. The full cycle takes 1,024 frames (17.1 seconds). Debug and Release built. Compared 65 synchronized Debug mGBA frames per storefront per time of day in Oldale, Viridian and Vermilion. Every daytime frame matched the prior pulse. All nighttime differences fell within the sign, and each cycle returned to its starting color. [Revised real-time preview](qa/storefront-signs/slow-pulse.gif). Awaiting visual approval.

## Very slow storefront sign pulse · draft PR 118 (18 November 2026)

Model: GPT-6.2 Astra | The owner liked the static lettering and requested a very slow pulse. The night glow now eases down by at most one eighth and back over 1,024 frames (17.1 seconds). The field renderer uses the composited sign colors so weather still applies. Debug and Release built. In Debug mGBA, a full cycle at six storefronts in Oldale, Viridian and Vermilion returned to its starting colors. Palette comparisons every 16 frames confined the pulse to the sign ink at night. The midday frames matched the preceding revision. The regenerated palette regression passed. [Original real-time mGBA loop](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/blob/df6d032b8ddd433ab21a11cbf7c79f7e2bb745f7/docs/qa/storefront-signs/slow-pulse.gif). Awaiting approval of the animation.

## Storefront sign lighting preview (18 November 2026)

Model: GPT-6.2 Astra | Restricted the night glow to the original painted letters on Hoenn and Kanto Pokémon Center and Poké Mart signs. Added the missing Kanto Mart light cells and preserved the shared palette used by custom Kanto cities. The asset regeneration and native color-mixer regression passed. Debug and Release compiled. In Debug mGBA, all six midday storefront frames matched the v0.0.91 baseline pixel for pixel in Oldale, Viridian and Vermilion. At 23:00 every changed pixel fell within the corresponding 16×8 sign. [Day and night comparison](qa/storefront-signs/preview.png). Awaiting visual approval before publication.

## v0.0.91 Grooming Kit published and verified (18 November 2026)

**Model: GPT-6 | Reasoning: match the candidate and production builds to the approved eight-pixel controls and verify the live download bytes.**

PR #117 shipped the first-visit Pokémon Center gift and three-stage bath. The walkthrough and Pokémon interactions guide cover the kit. Native checks included the Center welcome followed by the Poffin Maker. Candidate and production matched source trees, ROM hashes and BPS hashes. Floating IPS and the browser decoder each reconstructed both targets. Pages run `44397735221` deployed the release. Live verification matched all 22 files, including both patch downloads and the wiki updates. [Release evidence](qa/grooming-kit-v0.0.91.json).

## Eight-pixel Grooming Kit cues · draft PR 117

Model: GPT-6.2 | Redrew both action buttons and the mirrored brush arrows on one 8×8 tile each. Wailord completed the bath in Debug and Release mGBA. Comparing the five Release prompt states against the previous build confined the visual changes to the input row. Publication awaits owner approval.

## Compact Grooming Kit cues · draft PR 117

Model: GPT-6.2 | Reduced the visible A and B caps from 16 to 12 pixels, tightened their label spacing and drew mirrored standalone direction arrows. Wailord passed the bath in Debug and Release mGBA. Pixel comparisons against the preceding Release captures for brush left, brush right, rinse, dry and completion showed differences only within the bottom prompt row. Awaiting publication approval.

## Grooming Kit button cues · draft PR 117

Model: GPT-6.2 | The owner approved the basin and requested darker input cues before publication. Localized the button art to the bath prompt row, with mirrored gold D-pad arrows and separately colored A and B buttons. Wailord completed the bath in Debug and Release mGBA. The control panel matched between builds in both brush directions, rinse, dry and completion. Publication awaits owner approval.

## Grooming Kit basin correction · draft PR 117

Model: GPT-6.2 | The owner approved the interface conditional on correcting the bottom of the tub. Closed the porcelain underbody, inset the feet and shortened the floor shadow. The Wailord completion-frame pixel diff is confined to the lower basin and shadow. Wailord completed lather, rinse and towel dry in both native builds. Debug checked the friendship gain and early exit. Release reopened the saved kit through Continue and returned to the field after completion.

## Grooming Kit interface revision · draft PR 117

Model: GPT-6.2 | Rebuilt the bath with layered room artwork, a species-aligned waterline, animated wash tools, native button glyphs and Emerald's dialogue frame. Debug mGBA exercised Mudkip, Wailord and Joltik through every stage, cancel, completion reward and Center revisit. Release mGBA loaded the saved kit through Continue and completed the Mudkip bath. Awaiting visual review.

## Grooming Kit gameplay preview

Model: GPT-6.2 | The first visit to a Pokémon Center lobby offers a reusable kit after existing map events. Bag and PC ownership prevent repeat gifts and a full bag can retry on re-entry. Appended item 948 fits the existing item history bitmap. The selected party member gains one friendship point on completing the three interactive stages. Debug mGBA verified the Oldale gift, registered kit, party selection, all bath stages, completion reward, early exit and revisit. Release mGBA reopened the battery through Continue and completed the bath with the registered kit. Item history and legacy save layout regressions passed. Preview awaiting owner review.

## v0.0.90 Hoenn Postcards published and verified

Model: GPT-6.2 Astra. PR #116 shipped the Oldale photographer, 16 scenic signs and the approved full-screen Postcard Case in Release and Debug. The walkthrough lists every sign and LegendsDex displays v0.0.90. Candidate and production built the same tree and produced identical patches and ROM hashes. Both decoders reconstructed the tested builds. Verified 22 public files, including both patches, the browser patcher and the player guides. [Release evidence](qa/hoenn-postcards-v0.0.90.json).

## Hoenn Postcards photo revision · draft PR 116

Model: GPT-6.2 Astra. All sixteen postcard prints now use 224 × 112 scenery from the compiled game’s field compositor, with viewpoints chosen per landmark. The case dedicates an indexed background to the print and a separate layer to its caption. Printed scenery is LZ77-compressed in ROM and uploaded on page changes. The photographer, sign scripts, item IDs and 52-byte album layout are unchanged. Debug mGBA exercised all sixteen sign captures and saved the album. The Release build reopened and paged through the collection with normal Continue and registered-item input. Visual review pending.

## Hoenn Postcards gameplay preview

Model: GPT-6.2 Astra | Reasoning: reuse scenic signs and store each fixed view with its partner, season, and time in the former 52-byte Dex padding. Existing save offsets and item IDs are preserved. Oldale gives the Field Camera and Postcard Case, with retryable item grants. Sixteen signs keep their original messages and offer a photo. Debug mGBA verified the approach, gifts, all 16 captures and saving. An unmodified local Release build reopened the complete collection through Continue and the registered Case. Draft for visual review.

## Wiki 1.9.12 Crafting pictures (18 November 2026)

**Model: GPT-6.2 Sol | Reasoning: use the shipped item sprites as visual labels in the existing Crafting tables.**

The Crafting guide shows the native item icons for all 34 recipes and three portable cooking tools. The source sprites come from the shipped cooking graphics, with palette index zero made transparent for the wiki. The reader and browser checks cover the picture count, source dimensions and compact layout.

## Wiki 1.9.11 Crafting and home shortcuts (18 November 2026)

**Model: GPT-6.2 Sol | Reasoning: reuse the home shortcut style and document the cooking menus from the shipped recipe table.**

Pokémon Interactions uses the existing home shortcut dimensions and lavender treatment. Crafting follows it and opens a searchable, shareable guide covering kitchens, all three portable stations, the Food pocket, and the shipped 18 meals and 16 drinks. Recipe ingredients, station availability and buff values were checked against v0.0.89 source. The existing reader test passed and the browser suite checks the redesigned shortcuts and guide across five viewport widths.

## v0.0.89 walk-to-Surf and coastal encounters published and verified (18 November 2026)

**Model: GPT-6.2 Sol | Reasoning: bind the approved Surf behavior and wiki to the verified public patch pair and exact site bytes.**

PR #113 released the automatic Surf hop after the Balance Badge, the shoreline footprint cleanup, and seasonal Surf rosters on Hoenn Routes 115 and 118 and Kanto Routes 12 and 13. The written wiki, walkthrough and LegendsDex reflect the new behavior and encounter tables. Candidate and production shared tree `4271367c060163d73228c79e39d277499ff56d45` and produced identical Debug and Release targets and patches. Floating IPS and the browser decoder each verified both targets. Pages run `44247575805` deployed the release alongside the wiki changes. Live verification matched 22 files, including the published patches, article text, walkthrough and LegendsDex data. [Release record](qa/walk-to-surf-v0.0.89.json) · [Preview evidence](qa/walk-to-surf-preview.json).

## Walk-to-Surf and four coastal seasonal tables (17 November 2026)

**Model: GPT-6.2 Sol | Reasoning: keep shoreline collision and progression gates, then enter the existing Surf effect directly from D-pad movement.**

Walking onto passable water now starts Surf after the Balance Badge. The player takes a short hop onto the Surf creature and continues with the held D-pad direction. The manual field action and dismount still use their existing inputs. The wardrobe renderer resolves palette substitutions per pose to reduce stalls during the sprite switch. Hoenn Routes 115/118 and Kanto Routes 12/13 have seasonal Surf tables with their original slot levels and rates. The draft LegendsDex data includes all four rosters and retains the current sprite atlas source pin.

The local Debug and Release builds passed focused mGBA 0.10.5 gameplay checks. The Route 115 release capture used a normal Continue and held D-pad input. Both baseline gates, return to land, the manual prompt, custom hair and boots, and 32 compiled seasonal/DexNav cases passed. The hop revision starts on the shoreline frame in the default outfit and releases controls 16 frames later. The custom hair and boots fixture adds 11 frames before launch. A capture review traced the white flash to the deep-water landing splash drawn over the rider. The automatic mount now suppresses that splash and restores the prior landing-effect setting when the hop ends. The owner identified a second artifact from the final footprint on the mixed sand-and-water tile. Surf takeoff now skips that print. mGBA verified the approach prints and prints after dismount, and Release hop timing matched the earlier capture. Draft only. Candidate patch checks and wiki promotion belong to the release step. [Preview evidence](qa/walk-to-surf-preview.json).

## v0.0.88.2 pause menu opening fix published and verified (17 November 2026)

**Model: GPT-6 | Reasoning: keep the pause menu tilemap hidden while the corresponding graphics are prepared and verify the release bytes.**

The owner approved the opening-flash fix and timing. Focused mGBA 0.10.5 comparisons verified the versioned Release and Debug builds in the seven- and eight-entry menus and with a tracked quest. The first visible frame was complete in every case, at frame 8 or frame 11 with a tracked quest. Journal page switching and Save cancel passed. PR #110 merged as `8c2cb1e145f16c5cfcfa2bebd84cf97c7532df89`. Candidate and production shared tree `abfa713c57def6bafd1c6ff2607c38a31cd3c05b` and produced identical ROMs and BPS patches. Two independent decoders reconstructed both variants. Pages run `44127972570` deployed v0.0.88.2 and live verification matched all 21 expected files, including both downloads. [Release record](qa/pause-menu-opening-v0.0.88.2.json).

## v0.0.88.1 Casual first-encounter matchup badges published and verified (16 November 2026)

**Model: GPT-6 | Reasoning: verify the first-encounter badge in both variants and bind published patches to the approved release tree.**

Casual shows move matchup badges on a species' first encounter, including before receiving the Pokédex. Focused mGBA fixtures verified Wrap, Acid and Astonish against unseen Sentret in both variants, with a Normal comparison and native Release Continue. The owner approved publication. PR #109 merged as `a1f45beccf9093fc0c09ee99fe5ab49071fdb0fc`. Candidate and production shared tree `87b1357b9f7d009b34d0ae6328352ec36c0df3d7`, passed the native gates and reconstructed both patches with two independent decoders. Pages run `44020309954` deployed v0.0.88.1 and live verification matched all 21 expected files, including both patches. [Release record](qa/casual-first-encounter-v0.0.88.1.json).

## v0.0.88 cooking and Casual difficulty published and verified (16 November 2026)

**Model: GPT-6 | Reasoning: assemble the owner-approved draft with the current production tree and synchronize the release labels.**

PR #108 shipped the approved cooking preview, Oats, Ginger, Peach and four recipes, chair and item-art polish, Normal and Casual difficulty, four Casual assists, and the color-coded matchup badges. Release preparation updated the version and synchronized the project, in-game and site labels. The title-options fixture and native save-layout regression were updated to exercise the approved difficulty byte. Candidate and production matched tree `ade52f3b319a6705c393f64a0b468bc36b6a6615`, passed their native gates and independently reconstructed both patch targets. Production merged as `acfb2c69c117c5aa0ffaf87a420a2d0926644d04`. Pages run `43993120366` deployed v0.0.88 and checked all 21 expected public files, including both BPS patches. [Release record](qa/cooking-casual-v0.0.88.json).

## Casual move matchup badges (16 November 2026)

**Model: GPT-6.1 Sol | Reasoning: draw a beveled badge inside the existing Fight panel and use the battle text palette's free entries.**

Added green Super effective, blue Effective, amber Resisted, red No effect, purple Status move, and slate target prompts in Casual. Native mGBA verified the badge colors and text bounds, target changes and cancel in doubles, and returning from Move Info. The Normal panel matched the prior draft pixel for pixel. The owner approved the badge design after reviewing the mGBA screenshots on 16 November. The work remains in draft pending release. [Preview evidence](qa/casual-matchup-badges-preview.json).

## Casual mode assists (16 November 2026)

**Model: GPT-6.1 Sol | Reasoning: reuse the native type, Quest Log, and battle recovery paths so the assists follow the existing Casual option.**

Casual adds plain-language matchups to the Fight panel, updating when the player changes targets in doubles. Blackouts take half the usual money. SELECT opens the next-step hint from the tracked quest's detail page. A Gym Leader loss offers an immediate retry with the original party and Bag. Declining continues through the ordinary blackout. No save layout changes.

Debug mGBA verified Claydol and Xatu targeting, the Stone Badge hint, a Route 102 blackout at 40 versus 20, Roxanne retry restoration after actual Potion use, decline, a victory after retry with the Stone Badge and prize, and the Normal Gym loss flow. Difficulty, Options, and Quest Log host regressions passed. Draft only. [Preview evidence](qa/casual-assists-preview.json).

## Casual and Normal difficulty (16 November 2026)

**Model: GPT-6.1 Sol | Reasoning: layer a saved Casual option over native move scoring and final battle rewards.**

Options → Adventure now lets the player choose Normal or Casual at the title screen and in the field. Casual gives opposing trainers a 15% chance to pick a lower-scored legal move when one is available. Predictions, allied AI, link and recorded battles, and Palace move groups keep their established rules. Casual grants 5% more battle EXP and 10% more trainer prize money after existing modifiers. Normal uses the established behavior.

A formerly reserved SaveBlock2 byte stores the selection. Legacy zero and unknown values read as Normal. Native mGBA verified toggling, an actual field save and Continue, matched Route 102 wins, and 1,000 controlled trainer choices in each mode. The host test checks the chance boundary and unusable moves. Draft only. [Preview evidence](qa/difficulty-preview.json).

## Oats, Ginger, and Peach cooking batch (16 November 2026)

**Model: GPT-6.1 Sol | Reasoning: add three pantry ingredients and four recipes through the shared shop and recipe tables, preserving existing item IDs.**

Poké Marts stock Oats (₽35), Ginger (₽45), and Peach (₽60). Kitchens offer Peach Oatmeal, Ginger Fried Rice, Iced Peach Tea, and Ginger Tea. The Mess Kit makes both meals, the Steel Canteen makes Iced Peach Tea, and the Percolator makes both teas. Each recipe uses one unit of four ingredients and grants a ten-minute buff.

Native mGBA verified the three purchases, one recipe at each cooking station, all four food buffs, and the approved Treat Case in the Bag. IDs 939–945 extend the item-history tail by one byte and preserve all earlier offsets. The legacy sector's cleared tail and the item-history, save-sector, Bag, and Nightmare host checks passed. The owner approved all three ingredients and four recipes after visual review. Held in draft for additional development. [Preview evidence](qa/cooking-room-polish-preview.json).

## Cooking preview and bedroom chair polish (16 November 2026)

**Model: GPT-6.1 Sol | Reasoning: use the same recipe table for browsing and crafting, and isolate the original chair's full upholstery.**

Kitchens and Mom's three portable tools now show the highlighted recipe's native icon, required quantities, and timed buff on the right. Missing ingredients are red. The cooking prompt goes directly to Yes/No and declining restores the highlighted recipe. Both bedroom layouts recolor the seat and entire backrest together. Smoothed Butter and Egg silhouettes, updated Treat Case art, and fitted its description in the Bag. Item IDs, recipes, buff data, and save layouts were preserved.

The Debug ROM passed focused mGBA menu, transaction, buff, art and bedroom pixel checks, plus the host Bag and bedroom regressions. The owner approved the chair and Butter/Egg sprites, and requested more room in the recipe panel and three new Treat Case options. The revised recipe browser uses a taller window with 14-pixel ingredient rows, a separated buff section, and room for eight recipe rows. Replayed the native cooking checks after the resize. The owner approved the updated cooking menu, selected the Berry Satchel shape, and requested a tan palette. At the owner's request, mirrored the Tan Satchel's outline, flap, carry loop, clasp, and shading around its centerline. Every pixel matched its left-right counterpart. The 24 × 24 sprite and original tan palette passed the native graphics converters. The owner approved the symmetrical Tan Satchel after reviewing the Bag mockup and asked to continue development before publishing. Future sprite work should favor symmetry where it fits the object. The branch remains in draft. Captured the final icon in the native Bag during the Oats, Ginger, and Peach review. [Preview evidence](qa/cooking-room-polish-preview.json).

## v0.0.87 Kanto seasonal encounters published and verified (16 November 2026)

**Model: GPT-6.1 Sol | Reasoning: diversify the remaining sparse Kanto routes using their existing grass and coastal encounter slots.**

**Model: GPT-6.1 Sol | Reasoning: version the approved Kanto expansion and publish matching game and wiki data through the existing release gates.**

After the owner requested a larger batch, added 144 distinct seasonal visitors across 18 encounter methods on 17 numbered Kanto maps. Routes 6–18 and Route 21 North have two grass visitors per season at 20% and 10%. Routes 19–20 and both halves of Route 21 have two Surf visitors per season at 30% and 5%. Every original resident and the native slot levels and encounter rates are preserved. Route 17 uses the existing Cycling Road grass. Route 21 South gains coastal encounters. Existing grotto species were excluded from the selection.

The review LegendsDex and Kanto walkthrough are pinned to gameplay source `a023c35039bfe2de23ed3b4388bc22a9343d4690`. The seasonal table regression validated all 224 ordinary tables and the wiki can import older snapshots without stale variants. Native terrain fixture discovery succeeded for all 468 seasonal scenarios. PR #107 passed the 468-case mGBA encounter and DexNav suite, exercising 119,808 native wild generations. The owner approved publication on 16 November. PR #107 merged as `d652a4c05a58149072a290e456dc38f1bb5d6d4f`. Candidate and production ROM hashes matched, both independent decoders reconstructed both patches, and production Release Continue and all 468 native seasonal encounter and DexNav cases passed. Pages run `43820394715` deployed v0.0.87. The direct live check matched all 21 expected files, including both BPS patches, LegendsDex, and Kanto walkthrough data. [Release record](qa/kanto-encounters-v0.0.87.json).

## v0.0.86 Cooking and Kanto Encounters published and verified (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: publish approved cooking and extend seasonal grass into the first four numbered Kanto routes using the existing game and wiki resolvers.**

The owner approved cooking preview `de70e2bd` for publication and requested more route encounters before release. Added 32 all-day seasonal visitors across Routes 1–4 in Kanto. Each grass table retains all original residents, their native slot levels, rate 21, and a combined 70% resident share. No change to fishing, Surf, grotto data, artwork, or save layouts. LegendsDex and the existing Kanto walkthrough now cover the visitors. The atlas and both portrait sheets match the previous deployed bytes.

Local Debug mGBA passed 322 native encounter and DexNav scenarios, including 34 new Kanto cases and all six pantry recipes with their buff and missing-ice checks. [Release evidence](qa/cooking-kanto-v0.0.86.json). PR #106 merged as `281652d520178ec3ac9a640c5f52f721139c6bf7`. Candidate and production builds and both patch decoders matched byte for byte. Pages run `43806600850` deployed the release. All 21 public assets, including both BPS patches and the wiki data, matched their expected hashes.

## Rice, garlic, lemon, and vanilla recipes (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: put the approved ingredients into varied meals and drinks, using the existing recipe transaction and timed effects.**

Added Garlic Rice Pilaf, Tomato Rice, Lemon Shortbread, and Vanilla Pudding to kitchens and the Mess Kit. Kitchens also make Iced Lemonade and Vanilla Latte, which can be prepared in the Steel Canteen and Percolator respectively. The lemonade requires Ice Cubes and uses the approved tapered cup. IDs 933–938 append within the existing item-history bitmap. The Bag and save layouts remain compatible.

Bought the four ingredients, verified all six cooking transactions and effects in mGBA, and confirmed that missing ice leaves other supplies intact. Bag, item-history, and save-sector tests passed. [Preview evidence](qa/pantry-recipes-preview.json). Review branch only.

## Lemon outline and Poké Mart coverage (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: remove the lone lemon outline pixel and activate the two reachable Kanto marts without changing the shared shop stock or warp data.**

The owner approved Lemon, Garlic, Rice, and Vanilla, flagged one protruding lemon pixel, and asked whether the ingredients are stocked at every Poké Mart. Removed the bottom pixel. All standard counters use one INGREDIENTS list. Lavender Town and Fuchsia City were reachable but had empty counters, so both now use the existing Kanto clerk at the standard counter. Verified all four purchases in Oldale, Lavender, and Fuchsia in mGBA. The Kanto foundation test checks the two new clerks and passed the existing map and progression checks. [Preview evidence](qa/lemon-and-mart-stock-preview.json). Review branch only.

## Lemon, Garlic, Rice, and Vanilla ingredients (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: extend the shared Poké Mart ingredients list and append IDs within the existing item-history layout.**

The owner approved the corrected carrot and requested more ingredients. Added Lemon (₽40), Garlic (₽35), Rice (₽45), and Vanilla (₽70) to INGREDIENTS, using a lemon fruit, garlic bulb, open sack of rice, and vanilla pods for the native icons. These are ingredient items for future recipes. Purchased all four at Oldale and checked prices and the Bag in mGBA. The Bag, item-history, and save-sector tests passed. [Preview evidence](qa/additional-cooking-ingredients-preview.json). Review branch only.

## Carrot outline correction (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: make the emoji-inspired carrot contour a consistently dark single-pixel border.**

The owner accepted the emoji-inspired carrot and flagged the thicker left outline. Matched the outline around the full existing silhouette and checked the revised Carrot in the native Bag after purchasing it in Oldale. [Preview evidence](qa/carrot-outline-preview.json). Review branch only.

## Emoji-inspired Carrot redraw (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: use the owner's carrot emoji reference for the silhouette, then redraw it at Emerald's native item scale.**

Redrew Carrot with the emoji's rounded leaf cluster, broad shoulder, and long tapered root. Used warm outline and highlight colors and kept the short root marks. Bought Carrot in Oldale and checked the redrawn icon in the native Bag. [Preview evidence](qa/emoji-carrot-preview.json). Review branch only.

## Carrot detail pass (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: restore recognizable ridges and a small shoulder highlight to the carrot, using a narrow low-contrast shadow.**

The owner approved the onion and requested more carrot detail. Added short carrot ridges, a small shoulder highlight, and a leaf accent. Verified a purchase and the revised icon in the native Bag. [Preview evidence](qa/carrot-detail-preview.json). Review branch only.

## Onion and carrot finish pass (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: add curved papery skin detail to the onion while simplifying the carrot to one orange fill and restrained shadow marks.**

The owner asked for more onion dimension and texture and less shading on the carrot. Retained both outlines. Added fine skin lines and a warmer highlight to Onion. Removed Carrot's bright rim and split shading, leaving a narrow shaded edge and two small marks. Purchased both in Oldale and checked the revised icons in the native Bag. [Preview evidence](qa/onion-carrot-icon-preview.json). Review branch only.

## Spiced cooking icon revisions (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: clean up the ingredient silhouettes and reduce the visual detail in the iced cup.**

The owner approved the four meal icons, Eggnog, and Spiced Cider. Smoothed Apple's contour, simplified Carrot's shading, rounded Onion's bulb, and removed the visible ice blocks from Iced Cinnamon Brew. Retained the approved tapered cup and verified the Percolator still deducts Ice Cubes. Reviewed all four revised icons in the native Bag. [Preview evidence](qa/spiced-cooking-icon-revisions.json). Review branch only.

## Spiced cooking preview (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: reuse the existing cooking transaction and fit more recipes into the scrollable menus without changing saved data.**

Added Carrot, Onion, Apple, and Cinnamon to Poké Mart INGREDIENTS. Kitchens and the Mess Kit make Carrot Soup, Onion Tart, Apple Pancakes, and Potato Hash. Kitchens and the Steel Canteen also make warm Eggnog and Spiced Cider. Kitchens and the Percolator make Iced Cinnamon Brew using Ice Cubes and the approved tapered cup shape. All seven effects last ten minutes. Item IDs 918–928 fit the existing item-history bitmap. The kitchen recipe list now scrolls.

Bought the four ingredients and verified all seven recipes, their exact deductions, Food icons, EAT or DRINK actions, and buff amounts in mGBA. Verified that a second iced brew without Ice Cubes left inventory intact. Host Bag, item history, and sector-layout tests passed. [Preview evidence](qa/spiced-cooking-preview.json). Review branch only. Full publication gates remain pending approval.

## v0.0.85 Portable Cooking published and verified (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: release the owner-approved cumulative cooking preview, preserving its sprites, encounter source, and battery layout.**

The owner approved the cooking preview at `e1a216418c26172e521c3d6d19a0eb76d7c2e0b9` for publication. The candidate includes Mom's portable gear, twelve new Mart ingredients, eight Percolator brews, Tomato Flatbread, and Buttered Potatoes. The recipe, Bag, and buff interactions are covered by the preview receipts below. Item IDs 893–917 append within the existing item-history bitmap. The packed bag, saved meal records, and map layouts did not change. Updated the game labels, patcher, download links, and all changelogs.

PR #105 merged as `03efbd4498c5dd6c67e5ec0a319ab646dc6e35e2`, with the same tree as the candidate. Candidate and production native QA passed. Floating IPS and the browser decoder reconstructed both matching ROMs from the canonical clean base. Pages run `43783812868` published the verified downloads, and the live verifier matched all 21 expected files. [Release evidence](qa/portable-cooking-v0.0.85.json).

## Tomato Flatbread and Buttered Potatoes preview (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: use three new ingredients across two familiar meals and append the recipes without moving item or save fields.**

Added Tomato, Cheese, and Potato to Poké Mart INGREDIENTS. Kitchens and the Mess Kit offer Tomato Flatbread from Flour, Water, Tomato, and Cheese for +15% trainer prize money, and Buttered Potatoes from Potato, Butter, and Salt for −10% wild encounters. Both effects last ten minutes. The new plate sprites leave a visible rim around each serving.

Bought all three ingredients in Oldale, cooked the flatbread from the adjacent kitchen tile and the potatoes with the Mess Kit, and verified ingredient deductions, EAT, and both buffs in mGBA. [Preview evidence](qa/tomato-flatbread-potatoes-preview.json). Review branch only.

## Ice Cubes sprite redesign (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: distinguish the recipe ingredient through larger faces, pale bevels, and a clearly smaller second cube.**

Redrew the Ice Cubes icon with a large cube above a smaller cube at the lower right. Used a light frosted palette and checked the shared contours at 24 pixels. [Preview evidence](qa/ice-cubes-redesign-preview.json). Review branch only.

## Ice Cubes ingredient and iced-drink art reference (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: give Ice Cubes a standard ingredient slot and retain the confirmed portable-cup silhouette for future recipe art.**

Added Ice Cubes for ₽20 to Poké Mart INGREDIENTS. The owner identified the Hojicha Tea cup as the approved starting shape for future iced drinks, with the ice, fill, and highlights adapted to each drink. Recorded the exact sprite in AGENTS.md.

Verified the Oldale Mart purchase, money and quantity change, and the native Bag rendering in mGBA. Bag, cooking, item history, and save layout checks passed. [Preview evidence](qa/ice-cubes-preview.json). Review branch only.

## Tea and coffee sprite outline polish (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: remove unsupported outline pixels across shared icon shapes while preserving structural corners and material details.**

Cleaned the rim and base of the Black Tea and Hojicha Leaves cartons and the bases of the Milk Coffee, Matcha Latte, and Hojicha Latte mugs. The owner approved the Hojicha Powder tin's outline as the reference and asked to retain purposeful corners and folds. Recorded that preference in AGENTS.md, including checking shared shapes before recoloring them for variants.

Rebuilt the ROM, checked all five revised icons in the native Bag at normal size and under nearest-neighbor enlargement, and repeated the Hojicha purchase and all eight Percolator recipes in mGBA. [Preview evidence](qa/tea-coffee-sprite-outline-preview.json). Review branch only.

## Hojicha and Percolator brews preview (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: give each coffee and tea ingredient a matching brew while preserving item IDs and the established cooking transaction.**

Added Hojicha Powder and Hojicha Leaves to Poké Mart INGREDIENTS. Expanded the Percolator with Matcha Latte, Brewed Oolong, Brewed Black Tea, Black Coffee, Hojicha Latte, and Hojicha Tea alongside Milk Coffee and Sweet Tea. The scrolling recipe menu shows the supplies and ten-minute effect before brewing. All eight drinks go in the Food pocket and use DRINK.

In mGBA, purchased both Hojicha ingredients, brewed and drank all eight recipes, checked exact deductions and buffs, and verified missing-supply refusal and menu cancellation. Bag, cooking, item history, and save layout checks passed. [Preview evidence](qa/hojicha-percolator-preview.json). Review branch only.

## Oolong and Coffee icon revision (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: clean up the pouch silhouette and keep the Coffee beans visible inside their packaging.**

Removed the isolated point beneath the Oolong Tea pouch and redrew Coffee as an open bag of whole roasted beans. Recorded the owner's preference for purposeful sprite outlines in AGENTS.md. Rebuilt the native ROM, repurchased all four coffee and tea ingredients in Oldale, and verified the revised icons in the Bag. [Preview evidence](qa/coffee-tea-icon-revision.json). Review branch only.

## Coffee and loose-leaf tea ingredients preview (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: give the new ingredients distinct silhouettes and append their IDs to preserve existing inventory.**

Added Matcha Powder, Oolong Tea, Black Tea, and Coffee to Poké Mart INGREDIENTS. Oolong and Black Tea are loose-leaf varieties. Coffee represents whole roasted beans, alongside the existing Coffee Grounds used to brew Milk Coffee. This preview adds the ingredients and their Bag icons.

Verified all four purchases in Oldale Town and inspected each Bag icon and description in mGBA. The host checks passed for Bag capacity, item history, and save layouts. [Preview evidence](qa/coffee-tea-ingredients-preview.json). Review branch only.

## Portable cooking gear preview (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: reuse the cooking transaction and Mom's farewell without moving save fields.**

The owner selected the original Steel Canteen, Classic Camp design B Mess Kit, and original Percolator. Mom gives all three during the first-departure Running Shoes scene. Players who already received the shoes can collect the gear from Mom at home.

The Steel Canteen prepares Hot Cocoa, the Mess Kit prepares the existing meals, and the Percolator brews Milk Coffee and Sweet Tea. Poké Marts stock Coffee Grounds and Tea Leaves under INGREDIENTS. Verified the gift, all three field menus, DRINK behavior, Bag persistence, and ordinary kitchen cooking in mGBA. [Preview evidence](qa/portable-cooking-preview.json). Review branch only.

## v0.0.84 Cooking and Meal Buffs published and verified (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: publish the approved cooking system and exact final sprites while preserving player saves and encounter data.**

The owner approved the final wider Butter Omelet plate and revised Cocoa Powder tin, completing approval of the cooking preview at `7602bc1e35902ea9b21eb2baef0f9c0f6578d85e`. The release adds nine ingredients and seven recipes, distinct EAT and DRINK actions, and an Active Buffs screen for up to three ten-minute bonuses. Nearby kitchen appliances use the native one-tile interaction. Updated the game and site version labels, patcher, and changelogs. The encounter data and LegendsDex source pin are unchanged.

Published PR #104 as `cfef4bcfe626cf3b4776a204f1b21c7ffa39228e`. Candidate and production native checks and both clean-base BPS decoders passed with matching ROM hashes. A controlled v0.0.83 battery continued in v0.0.84 with its Bag and PC items, badge, money, and location intact. The staged site expectations matched all 21 live files, including both patches. [Release evidence](qa/cooking-meal-buffs-v0.0.84.json).

## Omelet plate and cocoa tin revision (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: size the plate to the portion and keep the tin's rim and base aligned.**

The owner approved the cooking work and art in the previous preview except for the Butter Omelet plate and Cocoa Powder tin. Widened the plate and lowered the existing omelet pixels by one row to expose the rim. Redrew Cocoa Powder with a centered rolled lid, curved label, and shaded base. Recorded the approved Egg Drop Soup bowl as the base for similar liquid dishes.

Confirmed the two revisions in the native Bag and rechecked the approved soup bowl on the same build. [Preview evidence](qa/cooking-meals-preview.json). Review branch only.

## Prepared meal icons and ingredient alignment preview (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: give each item room to read at 24 pixels and align features that share a physical axis.**

Redrew all seven prepared item icons, removed the serving ware from the Butter pat, and centered the Cocoa Powder lid and base on the tin. Recorded the ingredient and centerline preferences in AGENTS.md.

Checked the native sprite format and centered Cocoa Powder, soup bowl, and Egg Custard silhouettes. Verified both corrected ingredients and all seven prepared items in the actual Bag in mGBA. [Preview evidence](qa/cooking-meals-preview.json). Review branch only.

## Remaining cooking ingredient icons preview (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: use material-specific highlights and shadows that stay legible on the native item grid.**

The owner approved the Flour, Sugar, and Milk direction as the ongoing standard for item and food icons. Redrew Butter, Egg, Water, Salt, Pepper, and Cocoa Powder with the same native-style lighting and depth. Recorded the Fresh Water and Soda Pop reference in AGENTS.md.

Verified all nine ingredients with native Bag selection in mGBA and captured them as one gallery. [Preview evidence](qa/cooking-meals-preview.json). Review branch only.

## Flour, Sugar, and Milk icon preview (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: build distinct shaded packaging planes that read clearly at the native item size.**

The owner set Emerald's Fresh Water and Soda Pop sprites as the quality reference for cooking icons. Redrew Flour and Sugar as folded packets and Milk as a folded-top carton. Added shaded gussets, top and side planes, and small material highlights. Verified the three designs and both reference icons in the same Bag view using the compiled ROM. [Preview evidence](qa/cooking-meals-preview.json). Review branch only.

## Cooking icon, drink, and appliance interaction preview (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: preserve native silhouettes and limit appliance interaction to the tile directly ahead.**

Hot Cocoa now offers DRINK with drink-specific success and fullness text. Refined highlights and shaded faces on all nine ingredient and seven prepared-item sprites using the native-format 24px icon silhouettes. Shortened the soup's Bag description to fit the text area.

Walkable cabinet-base tiles no longer let the player reach across an extra tile. Solid fronts retain the standard adjacent interaction. In mGBA, confirmed the range in Mauville, Fuchsia, and Littleroot, cooked an omelet from the adjacent tile, and checked drink/food actions, fullness, and all sixteen icon renders. [Preview evidence](qa/cooking-meals-preview.json). Review branch only.

## Hot Cocoa, Egg Custard, and Active Buffs preview (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: add three-ingredient recipes without moving item IDs or save fields and redraw the existing Bag background under the icon frame.**

Added Milk, Sugar, and Cocoa Powder to Poké Mart INGREDIENTS. Hot Cocoa gives +2 walking friendship per gain, and Egg Custard gives +15% battle experience. Both last ten minutes. The kitchen shows all seven recipes in a two-column menu. The item icon frame disappears on the Active Buffs row and panel and returns on item selection.

Verified buying, cooking, consuming, and opening both new buffs through normal mGBA controls. Checked the icon frame with both Bag designs and reran the earlier cooking, timer, and battery Continue flow. Host checks covered all seven recipes and save offsets. [Preview evidence](qa/cooking-meals-preview.json). Review branch only.

## Cooking menu and Food pocket preview polish (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: keep the leading Food action distinct from the actual inventory slots.**

Moved Active Buffs to the first Food row and gave it a gold highlight in both Bag designs. Menu actions and sorting use the underlying item IDs after the extra row. Renamed the Poké Mart option to INGREDIENTS and updated kitchen guidance. Butter now describes its use in cooking.

The mGBA preview verified the revised Mart and Food menus, empty Food access, sorting, eating, expiration and battery Continue. The host Bag and item-history checks passed. [Preview evidence](qa/cooking-meals-preview.json). Review branch only.

## Five meals and timed buffs preview (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: make cooking atomic and append meal state without shifting published inventory or flag offsets.**

Normal Poké Mart menus offer a separate Cooking Supplies list with Butter, Egg, Water, Salt, Pepper, and Flour. Kitchens list five recipes and show ingredients and effects before confirming. Ingredients come from Items and meals go into Food. Butter Omelet increases catch odds, Pancakes boosts battle experience, Flatbread boosts trainer winnings, Egg Drop Soup reduces ordinary wild encounters, and Crackers increases positive walking friendship gains. Each meal lasts ten minutes of game time. Three independently timed slots stack, including repeat meals. Active Buffs is a field Bag row with a live countdown.

The previous item-history bitmap stays at 110 bytes. Meal timers and an extended item-history array append after the Poffin data. Native tests covered purchase, cooking, buff limit, expiration, re-eating, and battery Continue. Host checks covered all recipes, full Bag handling, reserved save offsets, and prior Bag readers. [Preview evidence](qa/cooking-meals-preview.json). Await owner review.

## Cooking and Food pocket v0.0.83 published and verified (15 November 2026)

**Model: GPT-6.1 Sol | Reasoning: ship the approved Bag artwork and preserve the tested battery migration.**

The owner approved the cooking preview and left Food pouch for publication. Both Bag designs retain their prior frame pixels and display the new left pouch for Food, with Berries on the right. No food items or recipes ship in this part. Updated the game and site version displays, patcher, and changelogs. Encounter data and the LegendsDex source pin remain unchanged.

Published PR #103 as 191272ac87c98fe3f592be1a0c9a70109b0716df. Candidate and production builds passed normal Continue and independent BPS checks. The two decoder receipts matched. The live verifier matched all 21 site files, including both patches. [Release evidence](qa/cooking-food-pocket-v0.0.83.json).

## Cooking prompt and Food pocket preview (14 November 2026)

**Model: GPT-6.1 Sol | Reasoning: reuse the native furniture interactions and preserve the packed Bag offsets.**

Sinks, kitchenette counters and refrigerators use their flavor dialogue before the meal prompt. Yes explains that ingredients are not available yet. No closes the prompt. The Food pocket uses the existing shared stack pool and ships empty. The LPC4 writer uses the two bytes previously reserved for alignment. The LPC3 reader validates its original checksum before clearing those bytes, while LPC2 and original native inventory migration paths remain intact.

Native build and mGBA checks passed in the Mauville apartment, Littleroot, and Fuchsia. Verified the Food pocket, existing apartment interactions, old v0.0.82 Continue with existing Bag/PC items, and current native save/reload. The Food animation now opens a left pouch on both Bag designs, adapted from the right Berry pouch. Existing frame pixels and palettes are unchanged. Verified both designs cycling through all six pockets in game. [Preview evidence](qa/cooking-food-pocket-preview.json). Review branch only.

## Apartment rentals v0.0.82 published and verified (14 November 2026)

**Model: GPT-6.1 Sol | Reasoning: ship the approved charcoal laptop pixels and preserve the rental behavior verified in mGBA.**

The owner selected option 2, Charcoal Workstation, and authorized publication. Stored the exact selected atlas in the game. Both rentals retain the approved table palette, layouts, and one-time payments. Updated the v0.0.82 game and public version displays and changelogs. Encounter tables and the existing LegendsDex source pin remain unchanged.

Published PR #102 as \`4ec98eeb2f0931c511c3dd9b6db6db346d11b8b1\`. Candidate and production builds and both clean-base BPS decoders passed with identical decoder receipts. GitHub Pages deployed the verified patches, and the live verifier matched all 21 critical files. [Release evidence](qa/apartment-rentals-v0.0.82.json).

## Apartment laptop and matching desk preview (14 November 2026)

**Model: GPT-6.1 Sol | Reasoning: make the laptop silhouette readable and use the dining table palette.**

Reshaped both laptop sprites with a lower widescreen lid and a tapered keyboard. Used the existing dining table palette and furniture outline for the desktop, rim, apron, and legs. Map positions, interaction, and save data remain unchanged. The prior preview was authorized for publication, then the owner requested this art revision and a screenshot. The revised preview is available for visual review.

The native build and mGBA rental and battery scenarios passed, including laptop power cycling and storage. [Evidence](qa/apartment-laptop-desk-preview.json).

## Apartment laptop placement and furniture depth (14 November 2026)

**Model: GPT-6 | Reasoning: align the workstation with existing furniture and animate its complete silhouette.**

Moved the Cove Lily laptop from (6,2) to (7,2), directly beside its existing bookcase; updated its interaction event. Enlarged both apartment laptops into two vertically stacked metatiles with a deeper wooden desktop, recessed drawer, shaded side and feet, using existing palette colors. Mauville retains its workstation location because its approved room has no bookcase. Both screen halves follow the native PC flicker/on/off cycle. Existing IDs and saved data remain stable.

Native build and mGBA rental suite passed, including a new controller check at the moved Lilycove workstation and upper-screen on/off assertions. Reviewed both rooms in actual ROM captures. [Evidence](qa/apartment-laptop-placement.json). Review branch, not published; production Release/BPS gates remain.

## Apartment laptop and lobby door assembly repair (14 November 2026)

**Model: GPT-6 | Reasoning: repair furniture contact and imported wall underlays, preserving room geometry.**

Reassembled both laptop states into one continuous silver laptop and wooden desk with visible legs, using existing building palette colors. Replaced only the Mauville lobby door assembly with matching native ceiling/wall strips and a teal frame. Six new primary metatiles retain the original door assembly attributes; existing metatile and map IDs remain stable. No script, warp, rent, save, or room-layout changes. Native build and mGBA rental suite passed, including door gating/entry, payment, laptop storage and power states, reentry, and battery Continue. Inspected actual room and locked-door captures; recorded an updated rental walkthrough. [Evidence](qa/apartment-laptop-door-repair.json). Review branch only; production Release/BPS gates remain for publication.

## Apartment attendants and laptop revision (14 November 2026)

**Model: GPT-6 Astra | Reasoning: make the transaction visible and restore complete native tile assemblies.**

Replaced the furniture rent triggers with visible attendants at the same interaction positions in both lobbies. Locked doors and the exterior sign direct players to the attendants. Added the new motel receptionist to older saved object templates during Continue. Restored the missing upper row of the native Mauville roof, retaining the door and facade. Both apartment terminals now depict hinged laptops with keyboard bases on the existing desks. Approved private room layouts and rent amounts remain intact.

Native build and mGBA controller verification passed: locked doors, cancel, insufficient funds, exact payments, independent tenancy, reentry without charge, healing, laptop storage/on-off art, decor, and normal battery Continue. Revised rental walkthrough recorded. The legacy motel object-template migration was code-reviewed, not separately exercised with a pre-apartment battery save. Review branch only.

## Hoenn apartment roof and PC polish (14 November 2026)

**Model: GPT-6 | Reasoning: preserve the facade footprint and keep both desktop terminal states on the native wood floor.**

Added angled end caps and a continuous ridge to the Mauville Hills roof. Both apartments now use the same desk-mounted terminal with a floor-matched tile and a working screen animation. The roof artwork is limited to the new building. Rent, room entrances, and persistent flags are untouched. The mGBA rental suite passed again, and a single 41-second MP4 captured both controller-driven rental and entry sequences. [Evidence](qa/apartment-rentals-polish.json). Review branch.

## Hoenn apartments preview (14 November 2026)

**Model: GPT-6 | Reasoning: gate private doors on independently saved payments and preserve existing event indices.**

Added a furnished Cove Lily Motel studio for a one-time ¥2,200 and a Mauville Hills apartment for ¥3,100. The notices are at the motel's ground-floor cabinet and the Mauville Hills lobby desk. Both private doors require their own payment. Rooms support followers, party rest, the standard PC, and an optional room-specific decoration. Existing map groups, layouts, and public warp lists keep their indices. Four previously unused flag bits record rent and decoration without extending the save format.

Verified purchase, doors, room features, and save/Continue in mGBA. [Preview evidence](qa/apartment-rentals-preview.json). Review branch awaiting visual approval and production release gates.

## v0.0.81 A Day Off in Hoenn published and live verified (13 November 2026)

**Model: GPT-6 | Reasoning: preserve approved art and native map IDs, and bind the deployed files to the verified Release and Debug builds.**

Published PR #101 as `de0d5d2e7f75e1325a890dd7569c6d61c9ad99c3` with gray skipping pebbles at Route 102 and Dewford, the Petalburg Woods play sign, and the Route 113 wash pail. Candidate and production native checks and both clean-base patch decoders passed. Production project, wiki, Android, and Windows checks passed. The gated Pages deployment completed. Its immediate verifier reported mismatched patcher.js bytes. A fresh recheck matched all 21 critical deployed files and both BPS hashes and CRCs. [Release evidence](qa/day-off-v0.0.81.json).

Adjusted the grotto baseline assertion to account for the one appended Woods play sign, made the Release Continue harness accept optimized symbol aliases, and made the Wyrmtide fixture select Briney and his boat by local ID. The exercises remain enabled. Normal Release Continue verified restoring the Route 102 prop on a synthetic older map object list. The historical owner-save matrix remains incomplete.

## A Day Off in Hoenn skipping-stone art (13 November 2026)

**Model: GPT-6 | Reasoning: give the skipping stones distinct, flat silhouettes readable on grass and sand.**

Drew three separated gray pebbles using the native NPC 4 palette. Preserved the approved pail and sign, world positions, activity scripts and save behavior. Reviewed actual mGBA frames at Route 102 and Dewford. [Build and capture evidence](qa/day-off-in-hoenn-preview.json). Review branch only.

## A Day Off in Hoenn activity props (13 November 2026)

**Model: GPT-6 | Reasoning: make the interaction discoverable through scenery and preserve Continue on maps with newly appended objects.**

The owner requested an object to interact with. Added flat stone piles at the Route 102 pond and on Dewford's northeast shore, a wooden play sign in the Petalburg Woods clearing, and a water pail outside the Route 113 Glass Workshop. Facing a prop and pressing A opens its activity with an active walking Pokémon, or explains how to try it if the follower is unavailable. The A interaction on the follower uses the ordinary dialogue path. Existing map objects retain their indices and the layout binaries are untouched. Continue fills only a missing Day Off template on the four maps, without changing the save format.

[Build, controller and Continue evidence](qa/day-off-in-hoenn-preview.json). Review branch only. Full production verification and publication follow visual approval.

## A Day Off in Hoenn preview (13 November 2026)

**Model: GPT-6 | Reasoning: extend native follower interactions and use each location's existing terrain, effects, and story context.**

Added Play at the Route 102 pond, on Dewford's shore, and in the Petalburg Woods clearing, plus Wash outside the Route 113 Glass Workshop. Players face the walking Pokémon and press A. Water and shy follower reactions differ, Grass followers have a camouflage reveal, and Fire followers get a damp cloth. Local dialogue and existing signs explain where to try the actions. Hide-and-seek presents two guesses and restores the follower on a hit, miss, or cancellation. The activities are repeatable and cosmetic. No serialized structures, persistent IDs, map geometry, assets or quest/encounter progression were edited.

Local Debug and Release built. mGBA controller verification passed ten targeted cases including Talk and Cancel, with genuine in-game captures. The follower host regression and shared-build provenance tests passed. Added the focused mGBA suite to the existing private native workflow. [Build and capture evidence](qa/day-off-in-hoenn-preview.json). This is a v0.0.80-based review branch. Await visual approval and the full release gates before publication.

## v0.0.80 berry palettes published and live verified (13 November 2026)

**Model: GPT-6 | Reasoning: preserve the approved native artwork, validate the integrated Bag release, and bind live downloads to verified production builds.**

Published PR #100 as `b5af03f03b00fd7303abaeac1b3d062d6de00c43`; verified Release/Debug patches were committed at `b785f9c3c672427993e16716505b488acf99e95e`. Both candidate and production builds, all 28 berry growth-stage/season scenes, existing native regressions, and independent BPS decoders passed. Project/wiki/Android/Windows checks passed. Gated Pages run 43433210064 deployed the release; a fresh recheck matched all 21 critical live files including both patches. [Bound evidence](qa/berry-palettes-v0.0.80.json).

The initial candidate stopped in the test setup, before any palette assertion: repeated NewGameInitData inside an active field was unsuitable for independent scenes. Fresh emulator boots isolated the fixtures; all checks passed locally and in candidate/production CI. No game logic was changed for that test repair. The shipped fix only resolves berry NPC palette tags instead of stale registry positions. Preserved native art, growth/harvest rules, seasonal scenery, shared Bag and save layouts. No further publication approval is outstanding.

## v0.0.80 approved berry palette repair (13 November 2026)

**Model: GPT-6 | Reasoning: integrate the approved visual fix with the shipped Bag expansion and verify the combined release.**

Owner approved publication of the native berry-plant preview. Integrated the tag-based NPC palette lookup onto v0.0.79 without altering Bag storage, saves, native sprite pixels or seasonal scenery. Added all seven growth stages across four seasons to the shared native CI run; the controlled fixture uses the reserved diagnostic mailbox adopted by the Bag release. Prior approved captures and 28 native checks are retained in [the preview receipt](designs/berry-palette-repair/README.md). Synchronized v0.0.80 titles, patcher, site, Dex version and three changelogs. Candidate/production gates, patch reconstruction and live publication are pending; do not treat this entry as release completion.

## v0.0.79 shared Bag published and live verified (12 November 2026)

**Model: GPT-6 | Reasoning: verify existing battery migration and bind both public patches to the candidate and production game builds.**

Released PR #98 at `8090a7d3f8a2ec0d1623d24c4b67bec58d5d3039` with 1,152 shared stacks across all five pockets and up to 999 items per stack. The LPC3 writer retains both prior readers. Verified the full Bag in battle, high-index menu selection, old/current flash saves, and normal Release Continue → in-game Save → reset → Continue with a battery from the actual v0.0.78 build. Its inventory, Treat Case item and all 40 Poffins were preserved. The integrated candidate also synchronized the title version and moved private emulator mailboxes above production game RAM. Fixed a battle crash from Electric Terrain temporary allocations by using the existing lossless zero-scratch encoding for all four active terrain backgrounds. Decoded tiles matched the original bytes.

Candidate and production native/project gates passed. Both clean-base decoders matched the native Release and Debug binaries. The verified patches were committed at `ca290b32495595093cfaddb4b50882cf9840dae2`; gated Pages run 43374162739 deployed them, and a fresh live check matched 21 critical files including both BPS downloads. [Release evidence and limits](qa/shared-bag-v0.0.79.json). The authentic historical owner-save matrix remains incomplete.

## Wiki 1.9.9 centered Pokémon Interactions home shortcut (12 November 2026)

**Model: GPT-6 | Reasoning: keep the owner's approved shortcut hierarchy, minimize text width, and visually align mobile cards.**

The homepage guide button now reads “Pokémon Interactions.” Its title and right arrow are one centered, responsive inline group instead of a left-stretched title and detached far-right arrow. The full guide remains titled “Interacting with Your Pokemon,” and all three nested category accordions, 25 Poffin pictures, 14 Pokéblocks, and 68 Berries are unchanged. Cache-busted the wiki script to make the new label appear promptly. Reader and five-viewport browser checks assert short text, centered arrow grouping, horizontal fit, navigation, and the pre-existing guide contents. No game/save/graphics changes.

## Wiki 1.9.8 dedicated interaction guide shortcut (12 November 2026)

**Model: GPT-6 | Reasoning: follow the owner's clarified navigation hierarchy without disturbing verified game sprite art, recipes, or other wiki sections.**

Replaced the home-page “Interacting with Your Pokemon” main `<details>` accordion with one full-width, accessible navigation link styled as a button immediately beneath Walkthrough. Activating it opens the existing `?page=interacting-with-your-pokemon` article, which contains the three individually expandable Poffins, Pokéblocks, and Berries category buttons. No treatment content, recipe catalogues, sprites, visual palettes, maps, encounter data, ROM version, or saves were altered. Updated reader and mobile/fold/desktop Playwright regressions to check that only the button appears on the home page, that it navigates properly, that all nested catalogues and images remain functional, and that returning home works.

Art accuracy note: the transparent 5×5 atlas embeds the original first 64×64 frame of `graphics/poffin/served.png` and applies the exact `src/legends_poffin_case.c` GBA crust/sprinkle palette indices. It accurately reproduces the game's *plated feeding-screen Poffin* at web pixel scaling, not the separate unplated cooking screen or a screenshot of each individual recipe. The real Treat Case still names only five dominant flavors.

## Wiki 1.9.7 transparent Poffin sprinkles and all cross-mixes (12 November 2026)

**Model: GPT-6 | Reasoning: reuse genuine shipped game pixels and actual recipe logic; do not invent additional item types.**

Switched wiki Poffin imagery from plain miniature icons to the first frame of the native sprinkled/plated feeding art. In a compact 5×5 SVG atlas, each of the 25 pictures embeds the original game's byte-identical compressed pixels, with palette index zero transparent, crust colors from game palette indices 9/10 and secondary sprinkles from index 15. The wiki lists five real dominant Poffin names plus all 20 possible dominant/secondary visual flavor combinations, with berry-order recipe examples and their Contest condition effects. Two-berry mixes retain their dominant-flavor name in the Treat Case; extra flavor values are not new inventory item types. The main collapsed section, the three category buttons, 14 Pokéblocks, 68 berries, original artwork and all ROM/save/encounter content remain unchanged.

Regression tests now check 25 atlas tiles and their exact game palette values, alpha, byte-identical compressed pixel data, all 20 combinations, and responsive browser rendering. Publication status is tracked separately from the source commit.

## Wiki 1.9.6 illustrated interactions (12 November 2026)

**Model: GPT-6 | Reasoning: preserve the shipped catalogues and reuse native artwork in a touch-friendly nested guide.**

The existing home-page “Interacting with Your Pokemon” shortcut is now a collapsed expandable main section beneath Walkthrough. Poffins, Pokéblocks and Berries are separate expandable buttons. Opening a category immediately displays its entire illustrated catalogue and effects (five, fourteen, and 68 entries); individual entries no longer require a further tap. The dedicated article shares these three buttons. Berry sprites, Poffin art and Pokéblock art are copied from the game source as native Git blobs into the wiki’s own assets. Existing effects and game mechanics are unchanged. No gameplay, maps, encounter data or saves were edited.

Verification: static checks of category counts, content preservation, closed-by-default accordions, image mappings and source-file integrity; verify committed tree and deployment status after the write.

## Wiki 1.9.5 treat and berry catalogues (12 November 2026)

**Model: GPT-6.1 Sol | Reasoning: document the full item lists and effects from the shipped game source.**

Added native expandable entries to the existing interactions guide for five Poffin types, fourteen Pokéblock colors, and 68 berry slots including the legacy e-Reader entry. Berry flavor values come from the berry table. Contest treat effects distinguish dominant flavors from fixed effects. Reader regression checks catalogue placement and counts.

## Wiki 1.9.4 Pokémon interactions (12 November 2026)

**Model: GPT-6.1 Sol | Reasoning: match the existing wiki navigation and document shipped mechanics.**

Added “Interacting with Your Pokemon” immediately below Walkthrough, with Poffins, Pokéblocks, and berries. The guide uses the v0.0.78 game source and is ready for future playing and washing sections. Existing reader and encounter regressions passed.

## v0.0.78 Poffins published and live verified (12 November 2026)

**Model: Codex | Reasoning: preserve approved native visuals and saves, verify candidate and production artifacts, and confirm actual deployed bytes.**

Published the approved Poffin machines, D-pad cooking, first-use Treat Case gift, independent 40-treat display and custom feeding. PR #99 merged as `a717b26ce7ce3096893e834c24d8d8d64e539723`; verified patches committed at `6ac4ff974cbdb3e6cc55429c6fd50359e6167692`. Candidate and production builds/native gameplay, both independent BPS decoders, project/wiki checks, Android/Windows companion builds and gated Pages deployment passed. All 21 critical live files matched reviewed hashes, including both BPS downloads. [Bound release evidence and limits](qa/poffins-v0.0.78.json). [Approved game captures](designs/poffin-kitchen/README.md).

SaveBlock3 preserves its 1032-byte prefix and appends 324 bytes (40 native eight-byte treat records plus signature), total 1356. Sector tests model ARM alignment; native compile assertions lock the widths. Controlled earlier-build battery migration and normal unmodified Release Continue passed. The authentic historical-owner-save matrix remains incomplete. Existing maps, wardrobe and seasonal features were retained. Bag-capacity work remains separate.

Updated older test assumptions for private sprite registrations and append-only headers. The Nightmare victory fixture now uses a fresh legal counter after the escape; real battle/quest rules and the independent blackout test remain unchanged. Do not revisit approved artwork or repeat successful game builds for this documentation-only closeout.

## Separate Treat Case review (12 November 2026)

**Model: Codex | Reasoning: independent treat storage, first-use reward, native feeding visuals and append-only save compatibility.**

Completed the owner’s follow-up on `feature/poffin-kitchen`: first machine interaction grants TREAT CASE (item 876); portable 40-Poffin list with flavor art/stats; Bag and registered SELECT entry; separate plated-Poffin feeding with bites and Pokémon reaction. Preserved approved cooking art and maps. SaveBlock3 appends 324 bytes at offset 1032; old preview Poffins migrate once while ordinary Pokéblocks remain. Native controller checks, Debug/Release builds, sector-tail/codec tests and a real older-build synthetic battery Continue → migrate → save → reset → Continue passed. [Screenshots, animation, hashes and limitations](designs/poffin-kitchen/README.md).

Review only, version remains 0.0.77. Awaiting review of the new visuals; do not publish yet. Release patch/CI gates, integration with any newer master/bag-capacity work and the authentic historical-owner-save matrix are outstanding. No ROMs, ELFs or saves belong in the commit.

## Poffin Kitchen preview (6 November 2026)

**Model: Codex | Reasoning: preserve existing save records and adapt directional stirring to GBA input.**

Working branch based on 0.0.77. Added the Poffin Maker to 46 Center maps plus the Ever Grande League lobby. Map objects are appended, with private graphics ID 0x0E02. One or two berries cook into a flavored Poffin stored and fed through the existing contest-treat system. No new save fields, flags, or persistent variables. Verified native cooking, mixed flavors, feeding, battery round trip, cancellation, and static walkable approaches. See the [game captures, native QA, and limits](designs/poffin-kitchen/README.md). Awaiting visual review before release. Keep separate from the bag capacity work and reconcile newer master before release.

## Full-capacity battle memory repair under verification (6 November 2026)

**Model: Codex | Reasoning: verify the advertised maximum in battle, where menu heap competes with battle state.**

An additional native full-pool probe (1,149 Item stacks plus the existing Key Item, Balls and Berry stacks) reproduced a Debug out-of-memory screen when opening Bag in battle. The earlier600-stack field test did not cover this heap peak. Replaced one formatted name allocation per owned row with one reusable scratch name, formatted by the existing item-print callback immediately before ListMenu draws that row. IDs and menu geometry remain unchanged; existing TM/berry/name formatting is reused. Maximum list storage is now the ID/pointer array plus35 bytes of names rather than roughly40KB of names. The production-C sanitizer regression enforces this memory bound and rejects the old per-row allocation negative control.

The established Eon native fixture now fills the complete shared pool and opens/closes Bag during every battle-outcome case, checking the real Bag callback before continuing. This remains within the original14 native gates and one private Debug/Release pair. All six full-pool Debug battle/outcome/partner/native-flash cases passed and the rendered names/quantities were reviewed. Updated Release and final CI verification remain pending at this checkpoint; PR98 carries the live completion status. Public v0.0.77 remains unchanged.

## Shared bag focused native verification passed (6 November 2026)

**Model: Codex | Reasoning: finish the actual native failures before another full integration gate.**

Both native game builds match CI849bf415 byte-for-byte: Debug dcc112424fc9c861798adc3fc391af98f489a6a6e8355517f3542e4c5ba059ca; Release0391e334d40b8c53aeb0c0e3a1910740a599f8ded89dc019c397b8dfcd070066. Debug now passes all wardrobe/palette/flash checks and actual slot599 selection; all six Eon choice/outcome cases and partner battles/flash checks pass with the completed-field-return acknowledgement.

The normal Release test then exposed a private-fixture ABI assumption: native ARM APCS places Bag.slots at offset12 and rounds sizeof(Bag) to4620, while its Python/raw-memory checks assumed offset10. The game already used C members correctly. Fixtures now read the compiler-reported offset; host sanitizer mocks also use the actual native alignment. Corrected the controller sequence to close the pause menu restored after leaving the Bag before opening Save. Normal unmodified Release passes both current600-stack and format-identical LPC2 legacy450-stack Continue → select → Save → reset → Continue, preserving all five pocket counts and quantities. No game/art/map/save-ID changes in these fixture fixes. Failure logs/frames now survive exceptions. [Preflight evidence and explicit limits](qa/shared-bag-reserve.json).

Final full candidate project/native/dual-decoder gates remain required; PR98 records their latest run and completion state. Keep the public v0.0.77 download unchanged until separately authorized publication.

## Shared bag resume: large-list bounds repaired (6 November 2026)

**Model: Codex | Reasoning: inspect the retained failure before rebuilding and cover the actual shared menu helpers.**

Resumed PR98 at c6b3a409. Verified artifact13529145918 (SHA256 310fd68a81739b14b9f2123d07a486ece1e5ca52ef4bff8376a1fa6b12f01268): all wardrobe/palette and flash checks passed; the new slot599 selection assertion failed. Traced this to SetCursorWithinListBounds and SetCursorScrollWithinListBounds accepting u8 totalItems, truncating601 to89. Widened only their count arguments to u16. Production-C ASAN/UBSAN tests now cover totals257–1153 and exact slot599 reopening; the old-signature negative control fails. Existing shared-capacity, migration and relocation checks still pass.

The Eon fixture also treated inBattle=false as completed field return, although CB2_EndWildBattle still schedules field rebuilding. Its private status now acknowledges the actual CB2_Overworld callback; the host waits for that before another save/battle. No battle rules changed. Focused native failure logs and frames are retained on error. Native/full gate results remain pending; keep draft and public v0.0.77 unchanged. PR98 retains the latest run and completion status.

## Shared bag reserve implementation, native verification pending (6 November 2026)

**Model: Codex | Reasoning: remove per-pocket capacity maintenance while respecting GBA memory and published saves.**

Owner requested larger capacity for Key Items, Berries, healing and every other normal bag pocket, with room for future additions. Replaced five fixed partitions (450 combined slots) with a1,152-stack pool that all five pockets borrow automatically; stacks remain999. Healing remains in Items. Retained the published native SaveBlock1/SaveBlock3 layouts, item IDs, PC150 slots, challenge rules, heap size and approved art/maps. Wider runtime menu counts/positions/swap sentinel support indexes above255; name/list buffers allocate for owned stacks instead of the full reserve. Existing Wally and link backups preserve the full shared inventory. Multi-stack removal now subtracts the requested amount once and releases empty slots; total counts use32 bits.

New packed magicLPC3 retains the oldLPC2 reader for v0.0.43–v0.0.77 and the original fourteen-box native reader. Migration preserves the entire Pokemon prefix, encrypted quantities, all450 old bag entries and PC contents, then saves in the new format. Malformed lengths, unsupported sizes, allocation and packed-capacity failures refuse rather than silently empty a bag. No flags/vars or persistent IDs were reserved.

Production-C sanitizer checks passed for each pocket at1,152, shared reuse/full refusal, sorting/swapping, high indices, multi-stack quantity conservation, both published inventory migrations and save/reload. Existing codec and all28 sector/rotation/item-history checks passed. Local LeakSanitizer was disabled only because this executor cannot inspect /proc under ptrace; address/undefined sanitizers stayed enabled. Candidate b0d0019d passed full Debug/Release builds (260,816/260,820 bytes EWRAM), Quickstart, project checks and both independent clean-base BPS decoders in run42261990085. Existing Eon native flash/load checks preserved Bag/season, but its third battle fixture reopened the wandering Old Man dialogue at Route11010,11; the retained no-menu capture confirms the input collision. Moved only the private fixture starting position from10,10 to13,10, away from NPC reach. The next Eon run42264706821 passed its flash checks but lost the quick-ball menu after a battle. Traced the actual dynamic-pocket regression: MoveSaveBlocks_ResetHeap recalculated pocket pointers before copying the relocated inventory lengths, then encrypted using stale offsets. Rebuild pointers after the copy. The production-C regression now executes that actual relocation and re-encryption routine six times across five pockets; the fix passes and an explicit pre-fix negative control fails its pointer invariant. Native five-pocket flash/high-index selection plus normal Release old/current Continue→Save→reset→Continue tests remain pending on the corrected candidate. PR98 retains current gate status and evidence. [Design and verification scope](features/shared-bag-reserve.md). Keep this feature on its review branch until native evidence passes; publicv0.0.77 remains unchanged.

## Walkthrough scope corrected to27 chapters (6 November 2026)

**Model: Codex | Reasoning: follow the owner’s established walkthrough format and audit encounter inputs.**

Owner clarified that update the wiki means walkthrough and encounters/LegendsDex, not reference-only updates or a New in section. Removed the unrequested homepage section. Promoted the existing Wyrmtide and Darkrai articles to numbered chapters26/27, keeping their IDs/links; added chapter cards, Previous/Next and location-selector entries, and linked from Chapter25. Existing chapter paging now covers27 chapters. Updated browser/reader regressions and script cache key. Focused local navigation tests passed; full CI/companion/Pages verification follows automatically.

Audited all200 changed paths from the encounter snapshot68073255 through current source: wild tables, seasonal headers, grotto rosters and species families are unchanged. Retained their verified source/art pins; Regidrago/Darkrai scripted encounter levels and retry rules are covered in chapters26/27. No ROM, patch, encounters, artwork or save changes. AGENTS now retains the owner’s exact meaning of wiki updates.

## Wiki quest visibility repaired (6 November 2026)

**Model: Codex | Reasoning: diagnose actual reader navigation instead of assuming content publication implies visibility.**

Owner reported no visible wiki changes. The two new articles used categories absent from the reader’s fixed seven-category menu, and the homepage lacked visible update links. Moved Wyrmtide/Darkrai into Exploration, added two homepage cards labeled New in v0.0.77, corrected the project-site Darkrai link from unsupported article= to page=, and bumped the reader script URL. Wiki revision1.9.2. Added reader regressions for homepage cards and Exploration listing; local focused navigation/deep-link checks passed. Required full CI, companion and Pages/live checks follow. No ROM, patches, encounter data or artwork changed.

## v0.0.77 wiki refresh (6 November 2026)

**Model: Codex | Reasoning: refresh player navigation and stale summaries against published quest source.**

Owner requested the wiki update after publication. Updated nine articles: welcome, walkthrough index, Quest Log, implemented status, Wing Survey, Regigigas chapter, finale chapter, Wyrmtide and Darkrai. Corrected the source-verified65 quests (26 main/39 side), removed obsolete seasonal-preview claims and connected the optional Regigigas/report → Regidrago → Darkrai chain. Added Darkrai objectives, safe exits and retry/revisit guidance. Wiki revision1.9.1 retains earlier chapter provenance and all encounter/art source pins. No game, map, sprite, save, patch or version change.

Internal article targets and quest totals were checked before committing. Required project/wiki/companion checks and gated Pages/live verification follow automatically; unchanged game evidence remains valid. This entry records implementation scope, not a claim that pending publication gates passed.

## v0.0.77 Darkrai published and live verified (6 November 2026)

**Model: Codex | Reasoning: preserve approved local tile fixes and close the authorized release with bound production evidence.**

Owner approved the final room and authorized publication of all Darkrai work. PR97 merged at5780b68f with the exact candidate tree. Released When Morning Never Comes after capture/defeat of Regidrago: Elias’s call, Mira’s slumber, Lunar Wing investigation, dream bedroom/city/shore, level80 Darkrai, awakening/report, safe exits/revisits and all retry outcomes. The original room floor and approved bed/foreground remain intact; only the bedside underlay and requested continuous top shadow were corrected. AGENTS retains the lesson: inspect surrounding materials, match existing underlays/palettes and scope repairs to the reported cells.

All61 local/CI project checks, wiki/companion gates, candidate and production Debug/Release builds,14 bound native receipts and both independent clean-base BPS decoders passed. Production binaries equal the candidate exactly. Verified patches published at97198210. Pages42177612958 promoted the complete924-file snapshot, passed deployed-byte/patch-CRC checks, and a fresh independent21-file live verification also passed. Windows1.0.34 published; Android retains its existing signed1.0.9 APK and receives the updated remote wiki. [Single release record, hashes and live evidence](qa/nightmare-v0.0.77.json).

This closeout changes documentation only; unchanged game evidence remains valid. No authentic historical-owner-save matrix, uninterrupted natural full-story or Pizza Boy claim. Preserve current owner Porymap edits, approved Wyrmtide/player/bedroom art, wardrobe, seasons and earlier features.

## v0.0.77 Darkrai approved for publication (6 November 2026)

**Model: Codex | Reasoning: retain explicit visual approval and prepare one versioned release with existing safeguards.**

Owner approved the final room at d1af3c6b and explicitly requested publication of all completed Darkrai work. The approved bedside-only floor repair and continuous top shadow are protected. AGENTS was reviewed; its standing rules retain native assemblies, matching underlays/palettes, scoped repairs and approved foregrounds. VERSION, menu labels, all three changelogs, website/browser patcher and new wiki quest guide are synchronized to v0.0.77. Encounter inputs are unchanged from the verified immutable wiki snapshot; its source-keyed art/profiles remain intact with the new release compatibility label. No art regeneration or additional game logic.

Candidate and production Debug/Release/native/dual-decoder checks, patch publication and gated Pages/live verification remain required. Do not write to production during the guarded patch publisher; use the ignored release checkpoint until it finishes. [Single release record](qa/nightmare-v0.0.77.json). Prior quest/game/save and final-room evidence remain linked there with their actual limits.

## Darkrai top-row shadow completed (6 November 2026)

**Model: Codex | Reasoning: extend the existing shadow only where requested.**

Owner approved the bedside floor repair at39460778, then requested the existing top-row shadow continue across the gap above the bed. Changed only three0x223 cells to native0x224 in Home and dream Bedroom. The original authoring helper already specifies this continuous row. All other layout words, tilesets, palettes, bed/furniture/sprite pixels, actors, scripts, collision/elevation and saved state remain unchanged.

Build, focused source check and native mGBA bed/wing/chair/safe-wake/resolved-revisit passed. Matched capture comparison confines every changed pixel to the48x16 shadow gap above the bed; all other pixels equal the approved frame. One refreshed capture replaces the existing preview. [Bound evidence](designs/nightmare/bed-fix/verification.json). Keep PR97 draft; publicv0.0.76 unchanged. Candidate gates remain required before release.

## Darkrai bedside-only floor correction (6 November 2026)

**Model: Codex | Reasoning: restore the original room and limit the repair to the reported bedside mismatch.**

Owner rejected the broader floor replacement. Restored the pre-redesign room layouts and original palettes byte-exact from0a30deaa. Only the lower-layer floor backgrounds of native bed-side metatiles0x2d2/0x2d4 now match the existing GenericBuilding0x223 pattern. Two private tiles retain the exact bed-frame pixels. All other metatiles, original floor, wall, furniture, Mira, actors, scripts, collision and dream color scheme remain unchanged. No save-state or progression changes.

Build, focused source/palette checks, idempotent generation and native mGBA bed/wing/chair/safe-wake/resolved-revisit checks passed. Compared against the original matched capture: exactly400 changed background pixels, confined to the two16x16 bedside cells; every other pixel is identical. One refreshed genuine capture replaces the preview. [Bound source/ROM/pixel receipt](designs/nightmare/bed-fix/verification.json). PR97 remains draft awaiting review; publicv0.0.76 unchanged. This supersedes the rejected whole-room floor replacement below. Candidate gates remain required before release.

## Darkrai room surroundings repaired (6 November 2026)

**Model: Codex | Reasoning: inspect surrounding terrain and baked-in furniture backgrounds; preserve the accepted bed foreground.**

Owner clarified the issue is around the bed, not the bed itself. Earlier passes focused too narrowly on the bed. The surrounding floor repeated heavy horizontal strips, the bedside tiles carried mismatched wall-shadow backgrounds, and the north-wall contact shadow had a gap. Two private room tileset wrappers now use exact native BrendansMaysHouse0x201 wood pixels, with matching floor under the existing furniture and a continuous back-wall contact shadow. Only eight otherwise unused private tile slots and unused loaded palette12 are needed. Native bed/frame foreground, Mira artwork, chair/plant foreground, behavior/collision/elevation, actors, scripts, warps, IDs and all shared/owner assets remain intact. Dream palette12 follows the existing private cold transform.

Debug and the focused final-ROM native bed/wing/chair/safe-wake/resolved-revisit checks passed. Exact native wood RGB, all unchanged foreground layers/attributes, unchanged Mira art, idempotent pinned authoring and seasonal palette regressions passed. Reused prior unchanged battle/save evidence; no repeated local full battles or multi-panel exports. One refreshed native capture replaces the existing preview. [Bound source/ROM/native receipt](designs/nightmare/bed-fix/verification.json). Current candidate gates are required before release; PR97 stays draft and publicv0.0.76 unchanged. This correction awaits visual review.

## Darkrai bed wall-context correction (6 November 2026)

**Model: Codex | Reasoning: distinguish furniture from neighboring room-context tiles, preserve the working quest.**

Owner correctly identified the wall tiles around the bed. The prior three-row assembly mistakenly included native wall-context0x2ca..2cc as a headboard. Removed only those three cells above the bed in each room, restoring matching wood floor. The complete native two-row bed, sleeping portrait, bedside paths, chair and every script/warp/ID remain unchanged. AGENTS now requires checking furniture in original map context, rather than inferring whole objects from neighboring atlas rows.

Debug, focused assembly/source checks and the final-ROM native bed regression passed: sleeping interaction, Lunar Wing entry, chair, safe wake and resolved side revisit. One refreshed genuine capture replaces the previous bed preview. [Updated bound evidence](designs/nightmare/bed-fix/verification.json). The preceding d037fa8a candidate passed project checks and shared Debug/Release/native verification. This small correction has its own new candidate gates; no extra local battles or progression boards were generated. Keep PR97 draft and publicv0.0.76 unchanged; corrected bed awaits review.

## Darkrai bed corrected, one capture requested (6 November 2026)

**Model: Codex | Reasoning: complete native furniture and correct sprite layering with focused functional verification.**

Owner approved the quest visuals and requested the bed fix, one capture only, and working interactions. Replaced the mistaken two-cell floor/left-edge selection with the complete native three-column headboard/pillow/sheet/footboard in Home and dream Bedroom. Native side underlays match the wood; feet/right approaches and wake position remain open. Moved the nearby chair and its dialogue target to6,3. Pillow elevation4 reveals the sleeping head above the opaque native bedding, and its original native pixels sit3px higher on the pillow. No shared artwork, persistent IDs, quest scripts, original maps, wardrobe or seasonal changes.

Debug build and focused source/assembly checks passed. Full native capture/defeat/flee/loss/report/door/flash/Continue progression passed on the corrected layouts. After only the final portrait alignment, a focused final-ROM native run passed sleeping interaction, Lunar Wing entry, moved chair, safe wake and resolved side revisit. One genuine240x160 frame is presented at exact4x scale; prior progression boards retain their historical source. [Bed receipt and capture](designs/nightmare/bed-fix/verification.json). Added a reusable bed-only native mode to avoid repeating unrelated battles for portrait-only changes.

Previous candidate42164957135 passed shared Debug/Release/native/decoder verification. Project run42164957128 exposed a shallow-checkout fixture issue: pinned baseline missing. The workflow now fetches that exact baseline before the existing comparison; no tests weakened. Updated candidate gates are pending. Keep PR97 draft and publicv0.0.76 unchanged; corrected bed awaits visual approval. [Current quest evidence](qa/nightmare-quest.json).

## Darkrai nightmare quest implemented, native visual review ready (5 November 2026)

**Model: GPT-6 (Codex) | Reasoning: complete the approved personal mystery and prove progression with actual compiled-game inputs and captures.**

Owner requested When Morning Never Comes after capture or defeat of Regidrago, plus progression visuals. Branch codex/darkrai-nightmare starts at publicv0.0.76 /2b99c655. Elias calls once after eight safe outdoor steps. His daughter Mira sleeps in a new complete native Lilycove home; the Mt Pyre caretaker provides a real Lunar Wing Key Item while retaining the Cleanse Tag grant. An empty dream bedroom, deserted city, Mira's echo and a wrong door lead to the complete native moonless shore and level80 Darkrai. Capture or defeat wakes Mira; report to Elias completes appended quest64. Defeat preserves later capture; the bed offers safe exits and post-quest revisits. Private palettes/guarded water battle background match the setting. Darkrai has a full temporary silhouette footprint and a clear approach, restored after capture.

Local Debug, allocation/production-C/ID/native-assembly/save-width and seasonal palette checks passed. Native mGBA tested the call, real house and both exit lanes, investigation, actual wing/Cleanse Tag grants, decline/entry, dream/echo/shore walking, Darkrai capture/defeat/escape/blackout, awakening/report, post-quest revisit, both shore exits, cleared caught footprint and flash persistence. A controlled older-style Lilycove wall-position save passed actual flash/load/Continue relocation with walking afterward. All old serialized offsets remain intact. [Single bound verification record](qa/nightmare-quest.json), [quest guide](features/when-morning-never-comes.md).

All61 host checks passed, with journal progression extended explicitly to65 quests while preserving130 achievements and saved tracking behavior. The final gallery contains11 ordered panels from22 fresh native frames, with exact3x RGB scaling verified. [Native progression gallery](designs/nightmare/README.md). Candidate Release/independent-patch gates are next. This remains an unshipped review with new visuals awaiting owner approval. Keep master/publicv0.0.76 unchanged. No authentic historical-owner-save matrix, natural full-story, Release-emulator or Pizza Boy claim. Preserve every approved Wyrmtide/player/seasonal/wardrobe asset and later Porymap edits.

## v0.0.76 Wyrmtide published and live verified (5 November 2026)

**Model: GPT-6 (Codex) | Reasoning: ship the explicitly approved result and verify actual downloads.**

Owner authorized public inclusion of all approved cave work. PR #89 merged at a1337576; current v0.0.75 Eon/save, seasonal, wardrobe and publishing protections were retained. The approved Wyrmtide layouts and native art remain byte-exact. The released feature includes Briney's voyage, permanent party-Regigigas seal, four descending cave chambers, fitted entrances/stairs/complete exit rocks, rare cave dragons, distinct inscriptions and the larger cave-only Regidrago. Wiki guide, encounter tables and source-keyed metadata are synchronized to immutable game checkpoint68073255.

Candidate and production Debug/Release builds, native Wyrmtide and shared regressions,13 bound native receipts and both independent clean-base BPS decoders passed. Verified patches were published at897ed752. Pages run42143262886 promoted the complete895-file snapshot with all project/wiki/Android/Windows production gates matched; its post-deployment verifier and a separate fresh21-file live verification passed, including both BPS hashes/footer CRCs. [Single release evidence, source/build/artifact hashes and live receipt](qa/wyrmtide-v0.0.76.json). Publicv0.0.76 is available on the project download/patcher page.

A documentation checkpoint during production correctly tripped the full tracked-input publication fingerprint. Restored only those two documents, preserving the checkpoint in history, and retried only the publisher; no rebuild or weakened guard. Process guidance now defers production-head documentation checkpoints until the publisher completes. This final closeout changes documentation only and reuses unchanged game evidence. Android retains its existing manually signed APK and reads the updated remote wiki; no newly signed APK claim. Authentic historical-owner-save, natural full-story, physical browser picker and Pizza Boy coverage remain incomplete. Preserve later Porymap edits and all owner-approved art.

## Final visual approval and retained design lessons (5 November 2026)

**Model: GPT-6 (Codex) | Reasoning: preserve explicit final approval and turn the native-art lessons into standing project guidance.**

Owner explicitly approved the complete exit rocks at2300d6df, saying this is the result they had been looking for, and requested the lessons be retained and applied to future in-game edits. The chamber, interior entrances/exits, larger Regidrago, cave encounters and inscription revisions are now visually approved. Preserve this accepted baseline and subsequent owner Porymap edits.

AGENTS now names the [approved whole-rock gallery](designs/wyrmtide/whole-exit-rocks/README.md) alongside the accepted terrace-depth/stair-fit references. Standing lessons: use complete native silhouettes with intact tops/sides/bases; use matching materials/palettes/floor underlays; assemble every cap/join and continuous tread; convey height with coherent rims/faces/shadows; verify the complete result in the actual compiled game and walk every visible passage lane. Cropped wall caps are unsuitable as freestanding rocks.

Documentation/approval only. Tested game/art and prior native/build receipts remain exact, so no build or gameplay tests were repeated. Visual approval does not publish or merge the feature: keep PR #89 draft and existing current-master/release/BPS verification work outstanding. Public v0.0.75 remains unchanged.

## Whole exit rocks, cropped-cap correction (5 November 2026)

**Model: GPT-6 (Codex) | Reasoning: correct the actual cropped silhouettes, retain complete native rock art and preserve approved gameplay.**

Owner identified that the compact side rocks at c7179c3b were still cut off. The previous half-width wall-cap construction caused this. Replaced both contextual definitions0x3ca/3cb with all eight words of the complete native Cave0x202 rock, retaining its rounded top, full sides/base and native lighting. No cropping or added mirroring. Stair/recess, every layout/collision/elevation word, warp, attribute, script, encounter table, Pokémon artwork and graphics IDs remain exact. Only those two existing metatile definitions plus their authoring metadata changed. Other prior approvals carry forward; this rock correction awaits review.

Debug, existing focused progression/art/roster/text/whole-rock guards and full native Wyrmtide walking/exit/return/quest/party-gate/retry/capture/flash/report/wild-encounter tests passed. Native upper-mouth and larger-Regidrago frames remain RGB exact; matched exit differences are confined to the two rock positions. Whole definitions match native0x202 byte-for-byte. The helper reproduced exactly from pinned source and refused changed owner inputs before writing. AGENTS explicitly requires complete silhouettes/bases for freestanding rocks and prohibits cropped wall caps as standalone rocks.

[Full context, detail and matched comparison](designs/wyrmtide/whole-exit-rocks/README.md), [bound source/native receipt](qa/wyrmtide-whole-exit-rocks.json). Source, guards and verified captures are committed together. Keep PR #89 draft; public v0.0.75 unchanged. This remains the unshipped v0.0.70 Wyrmtide Debug review. Prior Release/LTO/clean-compiler-setup limits and current-master/release/BPS reconciliation remain outstanding before shipping; no new release-readiness or historical-owner-save/natural-full-story/Release/Pizza Boy claim.

## Targeted lower exit cleanup and remaining approval (5 November 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: preserve the approved interior and correct only the pictured exit's material and bulky rim.**

Owner approved all interior/encounter/lore/larger-Regidrago changes at 5645e36c except the pictured lower stairwell. Retain those approvals; this remaining exit revision awaits review. No publication instruction.

Replaced the grey Cave0x306 checker at the foot with native brown Cave0x206 recess. Compact symmetric returns use the inner8px of native0x218 on matching floor; only the left stone is mirrored. Existing tread pixels and south-arrow behavior remain exact. Changed only0x3c7 within the old metatile prefix, appended0x3ca/3cb and replaced two flank IDs per descent map. All collision/elevation words, warps, scripts, encounter tables, graphics IDs/palettes and other approved terrain/art are exact. The sanctuary shares the corrected central recess. No new pixel art or palette.

Debug, focused source guards and full native Wyrmtide walking/doors/gates/inscriptions/retry/capture/flash/report/wild encounters passed on ROM6f6bc32823b949f2fdec32575c32d67eaef4918ebb2826690b06415a9d0a0408. Native upper-mouth and larger-Regidrago captures remain RGB exact; a matched exit image differs only within48×16px. The pinned helper reproduced byte-exact and refused changed inputs before writing. Sixteen other prior approved game/harness inputs were hash-verified unchanged.

[Actual native exit/context/comparison](designs/wyrmtide/exit-cleanup/README.md), [bound source/QA receipt](qa/wyrmtide-exit-cleanup.json). Source, tests and review exports are committed together. Keep PR #89 draft; public v0.0.75 and prior Release/LTO/compiler-setup limitations are unchanged. This is an unshipped v0.0.70 Debug review, not Release/BPS readiness or a natural full-story/historical-owner-save/Release/Pizza Boy playthrough. Preserve later Porymap edits and reconcile with current master/current release gates before publishing.

## Interior feedback, encounters and larger Regidrago (5 November 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: preserve explicit approval, clarify native passages, add cave ecology and readable lore without shifting saved IDs.**

Owner approved the prior stairwell/walkthrough at f4e6cae2, then requested interior entrance/exit touchups, rare dragon plus regular cave encounters, a much larger Regidrago and distinct middle inscriptions, with images for review. New revisions await review; no publication instruction.

Game source ea8fef3e fits all four upper returns with complete native Seafloor Cavern arch/caps/shade over the accepted treads. Two free8px cells extend only the native inner column, keeping curved edges once. Lower flights disappear into native cave shade and use south-arrow exits; Heart return is consistent. Warp coordinates/indices/aliases and every collision/elevation word across all five layouts remain exact. Accepted terrace flights/depth, water and island are protected. Explicit authoring rejects changed inputs and reproduces the assets/layouts byte-exact from approved pins.

Four appended encounter tables use native rate8 and cave species, with dragons totaling5% per room (4%/1%), levels48–61 by depth. No Heart encounters; existing tables/header indices remain stable. Dedicated cave-only64×64 Regidrago reuses existing detailed front art/normal palette; native32px follower and all Pokémon source assets remain unchanged. Graphics ID0x0E00/palette0x1176 preserve native/dynamic/player enums. Anchor moved down one tile for inscription clearance. Previously decorative Threshold/Tidal carvings are readable; Deep lore is distinct. First shore, first cave and final text remain exact.

Debug, unmodified title SELECT Quickstart, focused progression/native-art/flags/topology/rosters/text, appearance and wardrobe checks passed. Full native call/voyage/party-egg-fainted seal gate/stairs/doors/lore/retry/capture/flash/report passed. Both upper lanes and south exits worked. Actual walking triggered battles on every floor, with compiled species/levels and cave battle environment verified. Controlled native generation from the live4% slot supplied the Bagon preview. Larger sprite resolves64×64/2048 bytes while follower remains32px. Project CI42131155521 passed at identical game/harness source.

[Fresh native image gallery](designs/wyrmtide/interior-feedback/README.md), [bound source/build/QA receipt](qa/wyrmtide-interior-feedback.json). Exact RGB scaling/crops were verified. ROM bf5e3670080379c2655d4c375a2e3cec336a2dc6caf29cc838b7c97d5b5000dc. Closeout adds gallery exports/builder and receipts, and restores the temporary branch source trigger; tested game/harness files stay exact.

Prior clean Release job42125621400 was cancelled during compiler installation; the local LTO internal compiler failure remains unresolved. No new Release/BPS readiness, natural full-story, authentic historical-owner-save, Release-emulator or Pizza Boy claim. Keep PR #89 draft and public v0.0.75 unchanged. This remains the old v0.0.70 feature branch: reconcile with current master and current save/art/workflow protections, then verify current Release/BPS gates before publication. Sync public wiki encounter rosters when this feature actually ships; do not advance published source pins for this unshipped review. Preserve subsequent Porymap edits.

## Upper return stairs and complete chamber walkthrough (5 November 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: accepted native stair assembly, two functional return lanes and continuous real-game proof.**

Owner requested the wider design for the small upper stairwell and a complete chamber tour. Starting from approved 9625cb0d, appended four native metatiles combining accepted wide tread pixels with Sealed Chamber canopy/caps. All four upper returns are two columns wide. Original warp indices0/1 stay exact; alias2 at(9,3) returns to warp0's destination. Only adjacent cell(9,2) becomes walkable per room. No new pixel art/palettes, persistent IDs, scripts or save structures. Approved wider terrace flights, fitted banks/depth, water, island and Heart remain protected. Authoring helper checks every input hash before writing and requires --apply. AGENTS retains the new lesson: every visible lane of a widened entrance must work, with stable original warp indices and native checks on both sides.

Game source checkpoint 55b4268f passed local Debug, focused Wyrmtide/native-art/flag/topology and night-light checks, native title SELECT Quickstart and full mGBA Wyrmtide walking/story/party-gate/retry/capture/flash/report tests. Both upper lanes passed real controller walking. Heart RGB remains exact; pool animation passes. Project CI 42125621166 passed at identical game source. Final harness/media project CI42126628788 also passed at a6068ae1. Standard Release/default-LTO CI42125621400 is pending at closeout, still installing its compiler. Local GCC13.2.1 failed internally in lto1 (also with a larger stack); optimization was not disabled. Record the clean CI outcome when available; Release/patch readiness is not verified. Removed the temporary Release workflow and restored the branch source trigger; the original snapshot job continues independently. The requested implementation and Debug walkthrough are complete.

[Upper stair gallery](designs/wyrmtide/upper-stairwell/README.md), [bound QA](qa/wyrmtide-upper-stairwell.json), [walkthrough provenance](qa/wyrmtide-walkthrough.json). The continuous125.855 s movie starts outside the opened cave, crosses every descent, reads depth/final inscriptions and ends at sleeping Regidrago before battle. Actual Debug mGBA 0.10.2 footage/native audio, with one controlled setup before recording and status-only private fixture queries during it; no resets/scene/party/flag edits while filming. Silent drafts were rejected: mCoreLoadConfig now maps the emulator's real volume correctly. Final AAC peak -7.7 dB; exact RGB chapter PNGs and SHA-bound movie proof are retained. [Watch/download video](https://chatgpt.com/library?file_id=libfile_17a61f47ee68819187e58bf0c91787cd&account_id=personal).

This is v0.0.70 plus unshipped Wyrmtide review, not public v0.0.75. Keep PR #89 draft; no merge/publication. Reconcile this older feature branch with current master and current save/art/workflow protections before new release and independently applied BPS gates. No authentic historical-owner-save, natural full-story or Release-emulator/Pizza Boy claim. Preserve subsequent Porymap edits.

## Terrace approval and upper return-stair inspection (5 November 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: preserve explicit visual approval, generalize native terrain lessons and explain the actual warp.**

Owner approved the terrace-depth result at `ed361352` and asked that the knowledge carry into future work. AGENTS now names the approved terrace-depth/stair-fit galleries as standing quality references, building on the existing native-material, complete-cap, continuous-tread, loaded-palette and motion-preview rules. Carry this accepted baseline forward; no publication instruction was given.

Owner then identified the small upper staircase shown at the start of the walking clip and asked how it functions. It is Descent4's upper return warp at `(8,3)`, leading to Descent3's bottom warp1 at `(11,20)`. Walking north onto it triggers the normal cave floor transition; it is also the arrival point when entering this landing from the preceding room. The wide flights traverse the current room; this narrow stair links rooms. All four return pairs and surface exit already passed native walking QA.

[Unobstructed close-up/context](designs/wyrmtide/upper-stair-review/README.md) reuse verified native frame `30-descending-00.png` from Debug ROM `e705d98267de46954e91bdd85e981234c1d10569c15ef7b3113115cadf42fcad`. [Crop/source receipt](qa/wyrmtide-upper-stair-inspection.json). No game or fixture changed, so earlier build/native receipts remain applicable. Public v0.0.75 and the old-branch/current-master release limitations are unchanged.

## Wyrmtide terrace depth — visual review (5 November 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: native rim/face lighting and contact shadows with accepted geometry retained.**

Owner accepted the fitted stair banks and requested a clearer impression of height/downward travel. From `f707ff4c`, added native warm rim highlights, deeper vertical faces and short contact shadows under bank feet/final risers. Six rock variants and two floor-shadow cells append to the sibling, using unused loaded banks7/8 and4 unused8px tiles1008–1011. All accepted tread pixels, bank silhouettes, fitted joins and stair coordinates remain exact; all four layouts normalize to the accepted geometry/movement words. Water, Heart/island, all other palette wiring, warps/scripts/IDs and saved data remain protected.

Source `ad731de350e49aeed830fde05e97cc594aa81e49` passed Debug compilation, unmodified Quickstart, source/night-light guards and full actual native Wyrmtide walking/story/doorway/gates/retry/capture/flash/report QA. Heart RGB remains exact and pool animation passes. An actual southward walk supplies24 sampled frames; the GIF is decoded and compared with every original at exact2× scaling and native colors. [Gallery](designs/wyrmtide/terrace-depth/README.md), [bound receipt](qa/wyrmtide-terrace-depth.json). Compiled-map offsets bind the capture source to Debug ROM `e705d98267de46954e91bdd85e981234c1d10569c15ef7b3113115cadf42fcad`.

[Source CI42096385738](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/42096385738) and [standard Release CI42096385990](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/42096385990) passed on the same source with default LTO. All14 Release inputs were verified, accounting for `.gitattributes` CRLF palette checkout normalization; canonical/raw hashes are recorded. Local Release was not repeated after its earlier compiler crash. Temporary CI setup was removed on closeout. The gallery helper affects only exported review media.

Owner subsequently approved these lighting/shadows and requested the lessons be retained for future work. Retain the accepted stair/bank geometry and prior Heart/shore/entrance decisions. Captures are v0.0.70 plus unshipped Wyrmtide Debug fixtures; public v0.0.75 is unchanged. Reconcile this older branch with current master and current candidate/BPS gates before publication. No new Release Wyrmtide playthrough, historical-owner-save, natural full-story, Pizza Boy or release-readiness claim.

## Wyrmtide stair side joins — visual review (5 November 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: complete native bank end caps around retained stair artwork.**

Owner liked the tread artwork but identified uncapped side gaps in its placement. From `c144f78b`, repaired 28 neighboring solid rock cells around all seven ordinary flights: native right-facing0x20A/21A pairs on the left bank and left-facing0x208/218 on the right bank. Stair cells/pixels, all collision/elevation bits, water, entrance, approved Heart, shared/sibling assets, scripts/warps/IDs and saved data remain exact. The bounded helper validates all four baseline maps before any write, protecting later Porymap edits. Source guards require both complete native cheek pairs.

Source `437d194798508653a68f6e4ed2f03f7d18bcc334` passed local Debug build, normal unmodified Quickstart and the full native Wyrmtide walking/quest/doorway/inscription/party/egg/fainted/retry/capture/flash/report suite. Water animation and exact approved-Heart RGB checks passed. Before/after pixel comparisons prove all treads/landings exact, with differences confined to the adjacent rock strips. Exact compiled map bytes and offsets bind the committed source to Debug ROM `042d5eea96626eceabc736f267ae6ac8cbbeaa8d0ffd1ca12772cc7e5df61a1f`. [Actual mGBA gallery](designs/wyrmtide/stair-fit/README.md), [full receipt](qa/wyrmtide-stair-fit.json).

[Source CI42090761704](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/42090761704) passed. A local `lto1` internal compiler crash interrupted Release linking; [clean standard Release CI42090947236](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/42090947236) passed with unchanged default LTO at workflow-only successor `2c60919dee6933a420155c26e183e1692c9aaa9e`, verifying the same map blobs and Release ROM `6c2c04b284c06af2174f8234ce2c9816dcca7aec01eb087d7906bdf9cf08a00f`. Temporary CI setup was removed after success. Local sources were restored by verified canonical Git blob hashes before authoring; obsolete scratch prototypes remain superseded.

New bank joins await visual review; retain the liked tread design and prior Heart/shore/entrance decisions. Captures are v0.0.70 plus unshipped Wyrmtide Debug fixtures; public v0.0.75 remains unchanged. Reconcile this older branch with current master and current candidate/BPS gates before publication. No new Release Wyrmtide playthrough, authentic historical-owner-save, natural full-story, Pizza Boy or release-readiness claim.

## Wyrmtide continuous stone stairs — visual review (5 November 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: native tread assembly, complete landings and unchanged physical stair/warp behavior.**

Owner explicitly requested correction of the remaining ladder-like stairs after the water improvement. From `792873f1`, replaced repeated complete narrow flights with eight sibling modules: native Cave 0x204 tread/edge pixels, Cave 0x201 floor landings, outer edges only and four risers instead of eight. Palette6 uses existing stone shades (indices1→2,2→3,7→6). Appended tiles976–1007 and metatiles0x3B1–0x3B8; all older art/definitions remain exact. Only 48 existing stair cells across Descent1–4 changed. Collision/elevation bits, warp coordinates/behavior, scripts, saves, improved water, approved island and Heart remain unchanged. The authoring helper refuses changed baseline hashes.

Compiled source `09452e99120eae4ea691dba3e32f248ea9a1f1e8`; guard-only successor `4364c3fe`. [Native run42086012859](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/42086012859) passed Debug/Release builds, full Debug Wyrmtide walking/quest/warp/retry/capture/animation QA and existing Debug/Release Continue checks. Project42086328363 passed all source/art guards; capture-recovery42087907321 verified the archive digest, original PNG hashes and scaled derivations. Final evidence and real frames are linked in [the stair gallery](designs/wyrmtide/stair-review/README.md) and [bound receipt](qa/wyrmtide-stair-review.json). Source checks validate allocation, native tread gradients, matching floor strips and warp topology. An initial guard incorrectly limited native gradient rows to two colors; corrected the guard without changing art/game code. Native QA retains the full quest/entrance/retry/capture checks and adds close views of the ordinary/wide flights plus an exact approved-Heart RGB assertion.

Local execution remained unavailable. Read-only authoring CI produced hash-verified canonical source blobs; native CI compiled the committed files and supplied actual mGBA captures. Captures are v0.0.70 plus unshipped Wyrmtide Debug fixtures. The temporary authoring/capture workflows and review-only push triggers were removed after verification. Earlier scratch prototypes remain obsolete; use committed source.

New stair visuals await review; carry prior Heart/shore/entrance approvals and the improved water forward. Public v0.0.75 remains unchanged. This older branch still requires reconciliation with current master and current candidate/BPS gates before publication. No authentic historical-owner-save, natural full-story, Release Wyrmtide playthrough, Pizza Boy or release-readiness claim.

## Wyrmtide interior water — completed visual review (5 November 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: native animated water, loaded palette isolation and complete shoreline joins.**

Owner approved the Heart, shore and physical entrance, then requested the remaining interior water repair. From `ac7508d8`, reduced Descent2's pool from 5×5 to 4×4, joined its lower-left rock ledge and appended nine contextual water/rim metatiles using existing native pixels. Four distinct RGB555 shades come from vanilla General/Cave palettes. A private sibling palette uses loaded, previously unused bank11; native night/day slots5/12 and all other runtime palette references remain exact. No shared artwork, other layouts, sprites, events, IDs, warps or save structures changed. Approved Heart RGB capture remains exact.

Final compiled game source `733d93908d203f2ded6b8d182c98269232349472`: Debug/Release builds, full native Wyrmtide routes/gates/retries/capture/entrance QA, actual water animation pixel-change check and existing Debug/Release Continue smoke checks passed in [native run42077224680](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/42077224680). Palette/source guards subsequently passed at `6ff1dc82` in run42077581017; only the guard test and recovery workflow changed after the compiled source. [Actual mGBA gallery](designs/wyrmtide/water-review/README.md), [bound verification receipt](qa/wyrmtide-water-review.json).

Local execution was unavailable; committed-source CI builds and hash-verified native artifacts supplied the reviewed frames. Earlier scratch palettes12/13 and provisional lighting manifests are obsolete: bank13 is outside the field loader; never restore those prototypes. Canonical binary Git hashes exposed and corrected a transport-transcoded map before final verification. The authoring helper refuses changed baseline hashes. Temporary branch triggers and artifact-recovery workflow were removed after success.

Water visuals await owner review. Carry the approved Heart/shore/entrance forward. Public v0.0.75 remains unchanged; captures are v0.0.70 plus unshipped Wyrmtide Debug fixtures. Reconcile this older branch with current master and its protections before current candidate/BPS gates and any publication. No historical-owner-save, natural full-story, Release Wyrmtide playthrough or release-readiness claim.

## Wyrmtide physical entrance verified (5 November 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: verify visible seal opening and physical map-warp entry independently of dialogue.**

Owner requested assurance of a cave entrance. The existing seal reveals the native doorway at `(16,9–10)` when a real party Regigigas answers; no game/art/map changes were needed. Extended the native fixture to walk into the opened doorway, step off the arrival/return warp tile, then walk back out. Both paths and the full existing Wyrmtide suite passed on the exact previously verified Debug ROM. [Opened entrance capture](designs/wyrmtide/terrain-review/Entrance-Open.png), [bound native receipt](qa/wyrmtide-entrance-check.json). The fixture initially tried to retrigger the arrival tile without stepping off; corrected that fixture, preserving normal engine behavior. Approved Heart, new visual-review status and public v0.0.75 are unchanged. This is verification, not publication.

## Wyrmtide shore and descent consistency — review (5 November 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: complete vanilla terrain assemblies, protected approved chamber and native walking verification.**

Owner approved the refined Regidrago Heart, then identified remaining island/entrance inconsistencies and requested vanilla plus ROM-hack references, especially Emerald Crest. Starting from `ee19ec85`, changed only the Isle and four descent layouts. Restored shore caps under an edge tree and boulder, moved vegetation wholly inland, replaced the stretched cliff/columns with vanilla Desert Ruins rock geometry and shortened the interior stair flights. The final landing now uses a dry procession. The approved Heart map and its native chamber capture remain exact; all shared art/palettes/tilesets, scripts/events, persistent IDs, dimensions, warps and serialized data remain unchanged. AGENTS records the standing reference preference. [Audit, reference scope and gallery](designs/wyrmtide/terrain-review/README.md).

Debug, focused existing source/allocation/art/topology checks, full native Wyrmtide walking/story/retry/capture/flash/report QA and unmodified Quickstart passed on the same final ROM. Actual stair routes cross 6/4/6/6 cells; the gallery's one-flight geometry is explicitly reflected in the fixture. Tests exposed a sideways stair entry and then an isolated depth-tablet approach during iteration; corrected the surrounds, added a source reachability assertion and reran full native QA successfully. [Machine receipt](qa/wyrmtide-terrain-review.json).

New shore/descent visuals await review; the Heart approval carries forward. Public v0.0.75 is unchanged; this remains the old v0.0.70 Wyrmtide feature branch. Do not merge it over current master. Reconcile with current master and its current release/save/workflow protections before Release/current patch gates and any publication. No Release readiness, historical-owner-save or full-story claim. Preserve subsequent Porymap edits; the review helper rejects changed baseline hashes before writing.

## Regidrago cave polish — visual review (5 November 2026)

**Model: GPT-6 (Codex) | Reasoning: native Regi-room composition, bounded map edits and actual emulator review.**

Resumed PR #89 at `761ac235`; live master is `c09ff3fc` / public v0.0.75. Replaced only five Wyrmtide cave layout binaries: native Sealed Chamber perimeter assemblies, a narrower dry Heart with integrated rear inscription, retained seven-stone focal arrangement and clear approach. Removed the Heart pools, columns and stair terrace. Island, shared art/palettes/sprites, scripts/events/quest gates, dimensions, warp coordinates, IDs and serialized data remain exact. Authoring script refuses baseline hash mismatches before touching any layout, preserving later Porymap edits.

Debug build, focused source/topology/allocation checks and full native Wyrmtide story/walking QA passed after the final footprint adjustment. [Actual emulator comparison](designs/wyrmtide/cave-polish/Before-After.png), [gallery and limits](designs/wyrmtide/cave-polish/README.md), [machine receipt](qa/wyrmtide-cave-polish.json). Captures are v0.0.70 plus unshipped Wyrmtide Debug fixtures, not the current published release. New visuals await owner review. No release readiness/publication claim: reconcile this old feature branch with current master while retaining current workflow/save/art protections, then run current candidate gates after approval. Do not replace current master with this old branch or regenerate owner maps. Earlier native and patch receipts remain historical.

## Wyrmtide terrain-border repair (22 October 2026)

**Model: GPT-6 (Codex) | Reasoning: context-aware tile backgrounds, complete native shoreline families and palette continuity.**

Owner clarified that the main design defect is hard tile cutoffs where a tile's border/background does not match its environment. Treat this as a durable mapping preference (added to AGENTS.md). The issue is terrain continuity; preserve the current layout while fixing these joins. Review base is 40929da4 on draft PR #89; master remains 7cf9a7bf/v0.0.70. No new owner Porymap edits were present.

Rebased the shore columns onto General sand and removed the cave-floor matte surrounding the native inscription rocks. Replaced the pool's unrelated dry-rock corners with the complete native General enclosed-pond outline, using the actual Cave 0x201 floor and existing Cave stone shades around animated water. Restored the brown Cave 0x204 stair palette. Eight contextual pool cells append at 0x3A0–0x3A7; existing identifiers, warps, collision footprints, quest logic and save layout remain unchanged. Only the three affected pool layouts and isolated Wyrmtide sibling assets are repaired; original shared pixels/animations remain exact. The asset-only authoring helper requires an explicit refresh and does not write maps.

Debug compilation (GCC 13.2.1), full native mGBA quest/walking/inscription/retry/capture/save-flag/report tests, unmodified Quickstart and focused source/lighting/native-art integrity checks passed. [Native before/after](designs/wyrmtide/edge-review/Native-Border-Comparison.png), [composition detail](designs/wyrmtide/edge-review/Tile-Border-Comparison.png), [receipt/limits](qa/wyrmtide-edge-review.json). Original shared artwork and all pool collision/elevation words remain exact. Release/BPS candidate CI is pending; no release-readiness claim. Visual review remains pending; this is not publication authorization for the revised art.

## Wyrmtide renewed design review (22 October 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: native Hoenn terrain grammar, restrained ruin composition and playable stair architecture.**

Owner superseded the pending publication with another design pass and requested previews. PR #89 remains unmerged at a7a10b49; master remains the published v0.0.70. Reverted only this session's uncommitted v0.0.71 release metadata; retained the lighting-generator integration repair. No owner map edits have arrived on the branch. New visual revisions require review before publication. Retain the previous design gallery as history and preserve subsequent owner Porymap work.

Rebuilt the shore with a Dewford sibling, exact native palms, a coherent pink-rock Regi facade, two columns and three low inscription ledges. Eight new metatiles copy existing Cave pixels into free sibling cells; every native Dewford referenced pixel/animation and all original shared artwork remain exact. The native Cave sibling now borrows Cave 0x396 stair geometry/palette at 0x39E/39F. Thick Sealed Chamber walls and retaining banks guide walking through four distinct landings; the final room centers the dragon among seven worn stones. Updated only the facade-opening metatiles in the event script; quest gates, saves, map dimensions, IDs and warp endpoints remain intact. Night generator preserves sibling primary references and native Dewford light wiring.

Debug/Release builds, unchanged Debug Quickstart, focused source/lighting checks and full native quest/walking/retry/capture/flash/report QA passed. Four descending routes cross 9/6/9/7 stair cells under real input. [New gallery](designs/wyrmtide/hoenn-review/Wyrmtide-Redesign.png), [island source-tile overview](designs/wyrmtide/hoenn-review/Island-Layout.png), [receipt and limits](qa/wyrmtide-hoenn-review.json). Native frames are controlled Debug mGBA fixtures; no authentic historical owner save, natural full-story or Release-emulator playthrough is claimed. Initial review source saved as cfe4bf16 on PR #89; its project CI passed (39759041846). Follow-up made nine decorative stones solid and verified actual walking/reading at both depth inscriptions and the final inscription; matching Debug/Release builds, unmodified Quickstart and full native suite passed again. Latest source and receipt are committed together. Visual approval and release publication remain pending; master is still 7cf9a7bf (v0.0.70).

## v0.0.71 Wyrmtide publication authorized (21 October 2026)

**Model: GPT-6.1 Sol (Codex) | Reasoning: authorized publication, native validation and owner mapping handoff.**

Owner explicitly requested publication of the current Wyrmtide version so they can make manual Porymap map/tileset edits. This authorizes shipping the current visuals; it does not imply aesthetic satisfaction. Preserve all subsequent owner edits and do not regenerate Wyrmtide layouts. Porymap opens the source project folder, not the compiled GBA. Maps are LegendsWyrmtide_Isle (76/4), Descent1–4 (76/5–8) and Heart (76/9).

Prepared v0.0.71 version labels, all changelogs, site and patcher. Prior redesign candidate passed both independently decoded patches; project CI exposed the light generator treating the outdoor sibling as a separate palette owner. Added a checked alias to its unchanged Cave graphics/palettes, retaining its existing night wiring and all artwork. No map or quest change. Release candidate builds/checks, merge, automatic patch publication and actual live download verification remain in progress. AGENTS.md reviewed; existing owner-edit protection applies.

## Wyrmtide island and tomb redesign — visual review (21 October 2026)

**Model: GPT-6 Astra | Reasoning: native environmental composition, varied descent geometry and actual walking access.**

Owner requested a stronger island/tomb design. Reworked the six unshipped maps into a stepped coastal headland with a raised ruin court and complete tablet monuments; four distinct descent layouts (Maker's Hall, drowned gallery, memorial switchback, twin-shaft procession); and a raised Regidrago dais between pools beneath an inscribed headstone. Replaced repeated ladder-looking treads with existing native stone-step pixels with Cave’s sandstone palette, appended to the sibling Cave tileset. Native Cave definitions/pixels and existing owner art stay exact. No quest scripts, persistent IDs, flags, save structures, encounter outcomes or published version changed. New Wyrmtide layout dimensions/warps retain their values; Isle now uses its sibling tileset too.

Expanded native walking QA to navigate the shore, all three clue approaches, seal, every descent in both directions, and the final dais. This caught a palm blocking the eastern route; moved it and verified actual walking. Full native call/voyage/gate/egg/fainted/flash/retry/KO/catch/report/return checks pass on the redesigned Debug ROM. Source checks protect exact borrowed pixels/palettes and all old identifiers. [Native gallery](designs/wyrmtide/astra-redesign/Wyrmtide-Redesign.png), [receipt and limits](qa/wyrmtide-redesign.json). Debug and Release builds and unmodified Debug Quickstart passed. Saved source `a6db6a7d33589c50f64067336ee194a5199e1591`; candidate project/native/patch runs are linked in the receipt and still in progress at this checkpoint. Earlier patch receipts apply only to the preceding design. PR #89 remains a draft. Owner visual approval is required before publication under AGENTS.md; no approval is needed to continue this authorized refinement.

## Wyrmtide Isle — unshipped story review (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: post-Regigigas event dependencies, original Briney travel, append-only identifiers and native visual review.**

Owner requested an unexpected unknown-number Pokenav call from Mr. Briney after Regigigas, an island west of Dewford, tablet clues, a party-Regigigas seal, a long stair descent and sleeping Regidrago. Implemented Wyrmtide Isle, four stair landings and the Heart, using existing native art. The call waits until the existing Weather Institute report and Regigigas-calmed flags, then eight safe outdoor steps. Briney's new Dewford contact appears only when his original counterpart is absent. Native old coastal and S.S. Tidal state remains unchanged. The seal requires a real party Regigigas (fainted allowed; eggs/boxed excluded), then stays open. Lv75 Regidrago supports escape/defeat retries and capture once; Briney's report completes appended side quest 63.

Review branch `codex/wyrmtide-isle` is based on published `7cf9a7bfcb515ad33b4840ce38cd7d2e88008b8d`. This is a visual/story review, not a release: VERSION stays 0.0.70 and public downloads remain unchanged. No existing map-layout or tileset binary changed. All previous map/layout/section/quest IDs, including MAPSEC_NONE, retain their values; seven audited unused flags 0x493–0x499 are appended aliases. No save structure/var allocation changes. Dewford Continue repairs only the two new cached NPC templates, preserving existing permanent moves and deferring spawn if occupied. Generator refuses to overwrite existing review layouts without explicit `--refresh-review`.

Debug and Release compiled. Production-C allocation/gate, journal and save-sector checks passed. Full native mGBA interaction QA passed: actual call/voyage; old Dewford cache flash/load repair retaining native NPCs; no-maker/egg/fainted seal; every stair warp in both directions; escape/KO/rematch/capture; native flash progress; no duplicate capture; report and return voyage. Unmodified Debug Quickstart passed. [Native receipt and limits](qa/wyrmtide-native.json). Review [PR #89](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/89), verified source `7279100bcaed27904e83dcb8da69dba0c5ed6373`: project `39654935442`, full native mGBA `39654935424` and candidate patches `39654935625` all passed. The journal expansion exposed an old exact-63 test; it now pins every original definition and permits appended side quests. Both BPS patches were applied against SHA1 `f3ae088181bf583e55daf962a92bb46f4f1d07b7` with Floating IPS and independently with the actual browser decoder. Downloaded candidate patches/receipt and verified both target hashes exactly match the native-tested local Debug/Release builds. [Patch receipt](qa/wyrmtide-patches.json). The final documentation checkpoint changes no tested game source. [Design](features/wyrmtide-isle.md). No publication approval has been requested for these new visuals.

## Staged site promotion — activated and verified (28 October 2026)

**Model: GPT-6 (Codex) | Reasoning: promote one coherent Pages snapshot behind matching production evidence, retaining the live release on incomplete gates.**

Owner authorized optimization three after shared builds at `42af9d92`. PR #96 merged as `4783be9cb550cbd338b3ed0f3803a0531cce8c5b`, exactly matching reviewed tree `fdaf510aa4e0ad5bd7632fbd353a49bc8a52b7fd`. Added `pages.yml` / `stage_site.py`: exact production Git-input matching for project/native-patch/wiki/apps, safe verified patch-archive/native/decoder binding, consistent site/Dex/APK metadata, a complete hash-recorded Pages artifact, serialized promotion, stale-head/run-attempt guards, retained diagnostics and actual live-byte checks. Existing native builds and all candidate/production game gates remain unchanged. Corrected only the changelog's stale v0.0.72 header/description to its existing v0.0.75 content. [Design/results/limits](qa/site-promotion-2026-10-28.md), [machine evidence](qa/site-promotion-2026-10-28.json).

Sixteen site fixtures, thirteen shared-build, eight public-verifier and ten patcher/counter tests passed, followed by full candidate project `40733020853` / site fixtures `40733021049` and production project `40733477714`. Initial promotion `40733477736` correctly held for incomplete production checks. Completion-triggered stage `40733791196` passed; downloaded both real artifacts, checked ZIP digests and every one of 732 TAR files against its recorded bytes/SHA256/Git blob. No ROM, ELF, save or link entered the artifact. All five gate inputs matched, retaining the previously verified native/patch/wiki/app evidence only for identical relevant inputs; no new game compilation was needed.

**Pages Source is now GitHub Actions**, saved and refreshed through the permitted browser fallback because the connector has no settings operation. Activation/deploy run `40734313847` passed. Downloaded/verified actual live-result artifact `12835244008`; all 21 critical HTTP files, both patch CRCs and the live publication manifest passed and match the inspected snapshot. Settings identifies the custom publisher as the deploying workflow; [proof](qa/pages-source-2026-10-28.jpg). **Optimization three is active; all three authorized optimizations are complete.** Final QA/handoff documentation publishes through the same gated path; inspect the latest workflow evidence for that later snapshot.

Game v0.0.75, ROM/BPS bytes, approved art/maps/wardrobe, saves and seasonal behavior remain unchanged. No guaranteed total-session speedup: this change removes manual release coordination and partial frontend/download promotion. One Pages snapshot is the boundary, not old client caches or external Windows Release assets; existing current-pair cleanup and companion signing/rebuild policies remain. Interrupted staging, retries and stale-state failures have fixtures; deliberately failed real deployments, release races and identical-snapshot live no-op were not exercised. Existing owner-save/Pizza Boy/full-story limits and Wyrmtide/wiki backlogs remain separate. Preserve the new publisher and prior optimizations; wait for the owner's next development instruction.

## Shared native/patch builds — published and verified (28 October 2026)

**Model: GPT-6 (Codex) | Reasoning: remove duplicate compilation while preserving immutable build identities, all native/decoder gates and a patch-only publication boundary.**

Owner authorized optimization two after verified seasonal parallelism at `72bf6b8c`. PR #95 merged as `fc99a7c1d567a0a7ef3a7298d88fde49e22984b4`, exactly matching reviewed tree `6c3c1ef0f216ec54dcb5c88941f754251604c5d9`. The release workflow now calls one read-only reusable native job, building Debug/Release once each. Unchanged native checks share those immutable binaries with canonical-base/Floating IPS/browser-decoder verification. Only verified BPS/receipt files reach the separate guarded write-enabled publisher. Manual native runs remain available; AGENTS records the durable single-private-build and patch-only-handoff rule. [Design/results/limits](qa/shared-build-2026-10-28.md), [full machine evidence](qa/shared-build-2026-10-28.json).

Thirteen new guard tests and existing project regressions passed. Candidate project `40645226428` / combined native-patch `40645226595` passed; its publisher correctly skipped. Production project `40646959733`, combined native-patch-publisher `40646959764` and Pages `40646958669` passed. Downloaded both artifacts from each phase and verified archive digests, twelve native receipts, canonical base, both decoders, unchanged ROM/ELF hashes and exact published v0.0.75 BPS hashes. All 288 seasonal cases / 73,728 creations and existing Debug/Release checks passed. No artifact contains a ROM, ELF or save. Production publisher passed its guards and confirmed the existing patches are current; eighteen fresh live web/data/art/guide/download checks passed. **Optimization two is complete and active.**

Four Legends compilation passes per phase are now two; private candidate/production jobs took 795s/789s. Shared-runner CPU contention increased seasonal execution versus the isolated first-optimization benchmark, so no fixed overall speedup is claimed. The no-op publisher is verified; changed-patch push, deliberate race and publisher-only retry were not live-tested. Game v0.0.75, approved assets/maps/wardrobe, saves, seasonal behavior and patch bytes remain unchanged. Preserve existing fixture/playthrough limits. Atomic frontend promotion and candidate-to-production evidence reuse remain outside scope; wait for the owner's next instruction. Do not redo completed optimization or game work.

## Seasonal QA parallelism — published and verified (28 October 2026)

**Model: GPT-6 (Codex) | Reasoning: isolate emulator state, enforce exact coverage and compare against a full serial reference before claiming speedup.**

Owner authorized the first larger optimization only, after verified maintenance at `94afb7d6`. Added at most four CPU-capped native worker processes with disjoint global scenario ranges and private outputs. All 288 scenarios / 73,728 creations, ARM callback, native assertions, frame waits, original ordered log and capture locations remain. Failed/missing/duplicate cases, missing captures, timeouts and worker failures reject QA and retain diagnostics. Serial mode remains available. [Focused QA](qa/seasonal-qa-parallel-2026-10-28.md), [machine status](qa/seasonal-qa-parallel-2026-10-28.json).

Nine worker-control tests, Python syntax, YAML and whitespace checks passed. Implementation `062386c4602a8a6493f99e953efc264557f2f6d1` passed project `40638470413`, full native Debug/Release `40638470262` and Pages `40638470184`. Downloaded artifact `12794889546` and verified its ZIP digest, source/harness hashes, all cases/creations in both modes, exact native logs and all 453 raw capture matches; independently compared all 453 extracted PNG pairs as RGB bytes. Serial execution took 301.079s versus 135.855s with four workers: 2.216× throughput / 54.88% less time (165.224s saved). This is emulator execution, not an entire-session speedup; initial CI included the extra full serial reference and slower dependency setup. Normal future runs omit the reference and retain --jobs 1. Both game ROM hashes exactly match published v0.0.75; all existing Eon/boat/grotto/wardrobe checks passed. AGENTS rules remain applicable; no new durable rule is required. **This first optimization is complete and active.**

Game v0.0.75, source/assets/maps/wardrobe/seasons/saves and patches are unchanged. Build sharing and publication redesign are not part of this change; wait for the owner's next instruction after completing this first optimization.

## Development process maintenance — published and verified (28 October 2026)

**Model: GPT-6 (Codex) | Reasoning: measure repeated work, preserve verification strength and make release closeout resumable.**

Owner requested process optimization without lowering Legends quality. Audited published v0.0.75 at `7819b69e`, live Actions and related source/policies. Native production job took 14m52s: 7m06s building, 5m04s seasonal/DexNav, 26s Eon battles and 10s Eon Release Continue. Patch workflow separately rebuilt both variants; host checks took only 55s. Nine preceding failed Eon native run windows total about 50 minutes; inspect fixture/runtime diagnostics before another remote iteration. [Measured findings, deferred work and limits](qa/development-process-2026-10-28.md), [timings](qa/development-process-2026-10-28.json).

Added PR-only cancellation for obsolete native/project/wiki runs, with workflow-specific and per-master-commit groups retaining production gates. All existing build/test commands and candidate/production gates remain. Added reusable live-publication verifier with eight HTTP/CLI regressions; all eight passed locally, followed by a fresh successful 18-file v0.0.75 public recheck. Workflow YAML, Python syntax and diff whitespace reviewed. Updated AGENTS and [the development procedure](DEVELOPMENT-PROCESS.md) for scoped history, immutable evidence reuse, fixture-first failure diagnosis, bounded polling and durable checkpoints; corrected stale current QA/save pointers without expanding historical-save claims.

Native/build sharing, parallel seasonal groups, candidate-to-production evidence promotion, dependency caching and companion rebuild policy changes are documented follow-ups, not implemented or claimed faster. No game source, artwork, maps, saves, version or patch bytes changed. The workspace briefly disconnected after local tests; it recovered with the prepared files intact, and their exact Git blob hashes were retained before connected-tool publication.

Maintenance commit `4b8eaa7a118701d1e6d9651eb7fb35de8c4573f4` passed project `40635448507` (including the eight verifier tests), full native Debug/Release `40635448486`, wiki/browser `40635448307` and Pages `40635448150`. Confirmed the entire existing workflow content is byte-for-byte retained after removing only the new concurrency block and verifier-test step. Existing game/patch evidence remains applicable because all game, build and native harness inputs are unchanged. Final closeout changes documentation/evidence only; no game-version bump or new patch publication is needed.

**Maintenance is complete.** Future optimization should measure native seasonal parallelism/build sharing and enforce complete provenance before any candidate-to-production reuse. The audit also records atomic site/patch promotion as a release-coordination follow-up. These larger changes and companion rebuild policy changes remain unimplemented. Game v0.0.75 stays published; broader historical-owner-save/Pizza Boy/story and Wyrmtide/wiki backlogs remain separate.

## v0.0.75 both Eon roamers — published and verified (27 October 2026)

**Model: GPT-6 (Codex) | Reasoning: preserve native save offsets and first-roamer identity; unlock an independent partner only after an actual battle.**

Owner requested the opposite Eon after encountering the TV-selected one, preserving both chances after catch/defeat. Starting from verified published v0.0.74 `7a0f61c8`, retained the one-element native serialized array and added a 40-byte signed/versioned/checksummed SaveBlock3 tail at 992. Two runtime roamers use an accessor in roaming, Repel and habitat consumers. Actual battle return unlocks the opposite level-40 Eon once; each keeps native HP/status/identity and independent removal. Removed unused premature TV initialization and guarded repeated imported calls. [Rules/legacy seen-flag proxy](features/eon-roamers.md), [QA](qa/eon-roamers-v0.0.75.md).

Candidate `762bb9297f4a7f567048bd784b710778f4ad2893` passed project `40626940648`, browser `40626940562`, Android `40626940603`, native `40626940595` and both-build/canonical-base/independent Floating IPS/browser decoder `40626940570`. Downloaded native artifact `12790038503` and verified archive digest and both native ROM hashes. All six actual Debug Eon battle scenarios passed: both TV choices, first escape/capture/trapped KO, partner capture, independent removal and actual flash round-trips preserving original native identity/HP/status, prior 992-byte prefix, party, Bag and season. Ten normal unmodified Release title/Continue fixtures passed with exact native first-roamer and signed partner hashes/state, no RAM writes. Existing 288 seasonal scenarios / 73,728 creations and normal Release boat/wardrobe/grotto checks passed. Both candidate BPS files match independently reconstructed native targets. [Native/patch receipt](qa/eon-roamers-v0.0.75-native.json).

Native fixture requirements: snapshot the prefix after normal save routines update journal/clock state; restore the field callback before scheduling a battle; give the controlled level-100 fixture all badges under met-level obedience rules, trap the Eon using hidden-ability Gothitelle with legal Shadow Ball and use explicit Fight cursor reset/confirmation inputs. Earlier failed fixture attempts did not justify changing normal game fleeing or art. The roaming state-machine source is unchanged since `238436e7`. A related Psychic Terrain decompression failure was traced to a 12,152-byte temporary allocation exceeding the live contiguous heap. Only that existing image’s encoding changed to supported BASE_ONLY fastSmol; canonical gbagfx/compressor/decoder checks and native gameplay confirmed identical decoded pixels with zero temporary decode heap. No source PNG, palette, tilemap or global heap capacity changed.

PR #94 merged as `e86df95e44cf71521f205fef21168c0df7aa5af9`, with the exact reviewed tree `22a5291d3aa9a1788696958ffacd510ab00c700a`. Production project `40628689748`, browser `40628689620`, Android `40628689517`, Windows `40628689486`, both-build/canonical-base/independent Floating IPS/browser decoder `40628689473` and native mGBA `40628689606` all passed. Downloaded production native artifact `12791361254`, verified its SHA256 `41f3fd63c558d97e40c0b1fbcdeeff519c6b6be4cd3e6a7cdf2565ce905f57e8`, all six Debug Eon battle/flash cases, ten normal unmodified Release Continue fixtures, all 288 seasonal scenarios / 73,728 creations and existing normal Release boat/wardrobe/grotto checks. Both production ROM hashes exactly match the independently decoded candidate targets.

Automatic patch commit `6bdfa65334c9b68f991bee052fd4d4c3e0a57198` and Pages `40629591178` passed; retained Windows manifest `07f2b6df`. Fresh actual live Release/Debug BPS and manifest match the independently decoded candidates and production-native targets exactly; source/patch CRCs passed. Fifteen live web/data/art/guide files match committed Git blobs. LegendsDex 1.6.2 is live for game 0.0.75 with 1,028 species / 160 maps; ordinary source/art remain pinned to `c7f99550` because they are unchanged. [Production/public receipt](qa/eon-roamers-v0.0.75-public.json).

**v0.0.75 is published and verified; no publication blocker remains. Do not redo this feature or earlier completed releases.**

Controlled fixtures are not authentic historical-owner saves, native Release Eon hunts, a full story/balance playthrough or Pizza Boy testing. The unchanged full TV cutscene was reviewed rather than replayed; setup invoked the production InitRoamer entry point with each option. Legacy seen-flag backfill is a documented compatibility proxy restricted to absent/invalid extension initialization; current valid profiles require the actual first roaming battle. Maps, approved artwork, wardrobe, seasonal tables and serialized native layout/IDs/readers remain protected. AGENTS records the durable fixture obedience/trapping/menu/failure-capture requirements. Preserve separate Wyrmtide #89 visual approval and old conflicting wiki #56 backlog.

## v0.0.74 Routes 132–134 — published and verified (27 October 2026)

**Model: GPT-6 (Codex) | Reasoning: preserve current-maze navigation and Sealed Chamber access while appending native Surf variety.**

Owner requested the next encounter set after verified v0.0.73 at `67b44111`; live history, VERSION and Actions confirmed that completed release. Prepared twelve Surf tables / 24 distinct aquatic visitors on Routes 132–134. Native residents/slot levels/weights/rate 4 and committed-season/all-day behavior remain. All 124 prior arrays and 262 native scenario identities are protected exactly. Currents/map collision/warps, Route 134 Dive/underwater data, Sealed Chamber Dig/first-Wailord/last-Relicanth/one-time door requirements, Feebas fishing tiles, approved art/wardrobe/sprites and save layouts/IDs are unchanged. New wild rosters exclude Wailord/Relicanth/Feebas; no migration. [Rosters](features/seasonal-encounters.md), [source receipt](qa/seasonal-routes-v0.0.74-source.json), [QA](qa/seasonal-routes-v0.0.74.md).

Candidate `e6956546` passed project 40603769592, browser 40603769605, Android 40603769648, native 40603769671 and both-build/canonical-base/independent Floating IPS/browser decoder 40603769655. Downloaded verified archives, matched both decoded targets to native Debug/Release ROM hashes and passed all 288 cases / 73,728 real creations. Existing normal Release Continue/boat/wardrobe/grotto checks passed. All 262 previous scenarios retain exact identity. Of 411 previous frames, 407 are pixel-identical; four Route 130 captures differ only in native icon animation poses, confined to existing icon cells with all other pixels/text/layout exact. Original sprite assets/factory/callback and native palette/VRAM/two-pose geometry checks remain protected. Do not claim all 411 screenshots are identical or alter accepted animations to force matching capture ticks. Inspected actual new Routes 133/134 and differing Route 130 captures. [Detailed native/patch/animation receipt](qa/seasonal-routes-v0.0.74-native.json). LegendsDex 1.6.2 is synced at game source `c7f99550`, with all approved art, species/maps and grotto provenance retained.

PR #93 merged as `9c33aafaf87a0bb3f6c60248e47c37b39199f5c0`, with the exact reviewed tree. Production project `40606365967`, browser `40606365981`, Android `40606365980`, Windows `40606365993`, both-build/canonical-base/independent Floating IPS/browser decoder `40606366127` and native mGBA `40606366007` all passed. Downloaded production native artifact `12780814150`, verified its archive digest, both ROM hashes, all 288 scenarios / 73,728 real creations and compared all 453 candidate encounter frames: 452 are RGB-identical; one Route 130 capture differs only in native icon animation phase, with all other pixels exact. Both actual captures were visually inspected. Normal unmodified Release Continue/boat/wardrobe/grotto checks passed. The comparison against v0.0.73 remains 407 exact frames plus four existing native animation-phase differences; no animation/art/layout was changed to force capture equality.

Automatic patch commit `f4d0b71f2926d0d0b66967a1f96c10d50c5523b2` and Pages `40607524394` passed. Fresh actual public Release/Debug BPS and manifest match independently decoded candidates and production-native targets exactly; BPS source/patch CRCs passed. Fourteen actual live web/data/art files match verified Git blobs. LegendsDex 1.6.2 is live for game 0.0.74 at source `c7f99550`: 136 ordinary seasonal tables / 34 methods, with approved art/species/maps/grotto provenance retained. [Production/public receipt](qa/seasonal-routes-v0.0.74-public.json).

**v0.0.74 is published and verified; no publication blocker remains. Do not redo these routes or earlier completed releases.** All numbered Hoenn routes 101–134 now have a selected seasonal grass/Surf method; other methods retain native data. Future encounter expansion should first inspect untouched locations/methods and their related dependencies. Preserve owner map-editor changes. Authentic historical-owner saves, uninterrupted story/balance, native Release seasonal hunts and Pizza Boy remain separate limits. Wyrmtide #89 visual approval and old conflicting wiki #56 remain separate backlog. AGENTS.md reviewed; no new durable rule needed; routine encounter previews remain waived when approved art/UI are unchanged.

## v0.0.73 Routes 127–131 — published and verified (27 October 2026)

**Model: GPT-6 (Codex) | Reasoning: preserve native rare-resident slots and related island/story access, require real gameplay and independently reconstructed patches, then verify exact public bytes.**

PR #92 merged as `924f424dc7c6538fa11ddd1175ae6577f144e52d`; its tree exactly matched reviewed head `aa9ef92c`. Added twenty Surf tables / 36 distinct visitors across Generations 1–9 on Routes 127–131, repeating no earlier seasonal/grotto species. Route 129 retains all four residents and Wailord at 1%, so it receives one 30% seasonal visitor; other routes use 30%/5% visitors and 65% residents. All 104 previous arrays, native slot levels/rate 4 and 220 earlier native scenario identities remain exact. Fishing/Dive, Mirage Island Wynaut/berry/appearance, Sky Pillar access/layout, Marine Cave/weather, Route 128 story/Seafloor Cavern, maps/tilesets, approved art/wardrobe/sprites and save layouts/IDs are unchanged; no migration. [Rosters](features/seasonal-encounters.md), [source compatibility](qa/seasonal-routes-v0.0.73-source.json), [QA](qa/seasonal-routes-v0.0.73.md).

Candidate `845a3ab0` passed project/browser/Android/native and both-build/canonical-base/independent Floating IPS/browser decoder checks. Downloaded native artifact 12754665300 and patch artifact 12755206106; verified their archive/patch/ROM hashes, all 262 scenarios / 67,072 actual creations and exact RGB equality of all 345 earlier encounter frames to v0.0.72. Inspected actual Route 129/131 Summer and phone-browser captures. Existing Debug interactions and unmodified Release Continue/boat/wardrobe/grotto checks passed. [Detailed candidate native/patch receipts](qa/seasonal-routes-v0.0.73-native.json). Actual-C/source, historical importer, related field-request/season/save-sector and reader checks passed. LegendsDex 1.6.1 at game source `1989230f` retains approved art/species/maps/grotto provenance and adds only the five intended Surf methods.

Production project `40550544552`, browser `40550544709`, Android `40550544551`, Windows `40550544361`, both-build/dual-decoder `40550545726` and full native `40550544165` all passed. Production job logs confirm the same Debug ROM hash, all 262 scenarios / 67,072 creations and normal Release Continue/boat/wardrobe checks. Production artifact `12757076072` is retained; its payload was not re-extracted after the local workspace went offline. The 345-frame pixel comparison refers to the inspected candidate. This limit is explicit in [the production/public receipt](qa/seasonal-routes-v0.0.73-public.json).

Retained Windows manifest `390837b2`. Automatic patch commit `63c49464e4909980894d3fb94a8e4933afa7112f` and Pages `40551558725` passed. Before the workspace interruption, fresh actual Release/Debug BPS downloads and manifest matched independently decoded candidates/native-tested targets exactly, with BPS CRCs passed; fourteen actual live web/data/art files matched verified Git blobs. **v0.0.73 and LegendsDex 1.6.1 are published and verified; no publication blocker remains. Do not redo these routes or earlier completed releases.**

AGENTS.md reviewed; no new durable rule. Routine encounter preview approval remains waived while art/UI stay unchanged. Authentic historical-owner saves, uninterrupted story/balance, native Release seasonal hunts and Pizza Boy remain separate limits. Wyrmtide #89 visual approval and old conflicting wiki #56 remain separate backlog. For a future encounter batch, inspect native methods on Routes 132–134 and their current/Sealed Chamber dependencies first; preserve all owner map-editor changes.

## v0.0.72 Routes 122–126 — published and verified (27 October 2026)

**Model: GPT-6 (Codex) | Reasoning: preserve native encounters and dependent events, then verify production/native results and exact public bytes before closing publication.**

Owner requested more encounters on untouched routes and has not made TileForge edits yet. PR #91 merged as `8c66f2feeaab160cc1dfb9f91912a37de61cda0a`. Added twenty seasonal tables / forty distinct visitors spanning Generations 1–9: Route 123 grass and Routes 122/124/125/126 Surf. Preserved all 84 earlier arrays, original residents, native per-slot levels/weights/rates and all-day committed-season behavior. Fishing/Dive, field surveys, story/HM gates, maps/tilesets, approved artwork, wardrobe, sprites, saved data and persistent identifiers are unchanged; no migration is required. Preserve future owner map-editor changes.

Candidate and production gates passed. Production project `40454180005`, build/canonical-base/independent Floating IPS and browser BPS decoder `40454180035`, native mGBA `40454180106`, wiki/browser `40454179939`, Android `40454179972` and Windows `40454180029` all succeeded. Downloaded production native artifact `12711253636` and verified its archive digest, both ROM identities, all 220 seasonal scenarios / 56,320 actual creations and pixel equality of all 279 prior encounter frames against the durable v0.0.71 baseline hashes. Existing Debug interactions and unmodified Release Continue/boat/wardrobe/grotto gates passed. [Focused QA](qa/seasonal-routes-v0.0.72.md), [candidate native detail](qa/seasonal-routes-v0.0.72-native.json), [production/public receipt](qa/seasonal-routes-v0.0.72-public.json).

Automatic patch commit `05d7a306b4d6b9d4295b033d144bf15e67d43dee` and Pages `40457988628` succeeded. Both fresh actual public Release/Debug BPS downloads match the independently decoded candidate hashes and production manifest; BPS source/patch CRCs passed and target hashes match native-tested ROMs. Fourteen live web/data/art files match committed Git blobs. LegendsDex 1.6.0 is live for game 0.0.72 at source pin `a64354e3`: 104 ordinary seasonal tables / 26 methods, with approved art, prior data and complete grotto supplement retained. **Publication is complete; no v0.0.72 publication blocker remains. Do not redo these routes or the v0.0.71 landing repair.**

AGENTS.md reviewed; existing preservation/waiver rules suffice. Routine user-facing encounter previews remain waived when art/UI are unchanged. New native seasonal interactions use private Debug instrumentation; no native Release seasonal-playthrough, authentic historical-owner-save, full-story/balance or Pizza Boy claim is made. Wyrmtide PR #89 visual approval, old conflicting wiki PR #56 and those broader playtests remain separate unfinished work. A future encounter batch should inspect actual unmodified native methods beyond Route 126 and related event dependencies before selecting scope.

## v0.0.71 return landing — published and verified (27 October 2026)

**Model: GPT-6 (Codex) | Reasoning: preserve approved game inputs, require real Debug/normal Release interactions and verify the exact published bytes.**

Owner requested finishing and publishing. PR #90 merged as `ab52786d11e709014240520451c05d9d2cef5f24`; its tree exactly matched the reviewed head. The Mt. Ember return now lands on clear Cinnabar `(21,8)` beside the existing sailor. Maps/tilesets, approved artwork, wardrobe, seasons, saves/readers/IDs, progression and rewards are unchanged. All v0.0.71 metadata/cache keys and changelogs are synchronized to October 27. AGENTS.md reviewed; no new durable rule needed.

Candidate checks, both native builds/canonical-base/two BPS decoders, actual Debug boat interactions and unmodified Release normal Continue/return/walking/reboarding passed. Production project `40448115913`, builds/BPS/dual-decoder `40448115841` and native `40448115945` also passed. Retained native artifacts and exact target/image hashes were checked; actual Release return/reboarding captures were inspected. Release uses private current Debug-generated battery fixtures with controller inputs/read-only observations, avoiding optimized private function injection. [Detailed QA, hashes, native/public receipts and limits](qa/ember-return-v0.0.71.md).

Automatic patch commit `15e147a4a3c2d4969285fdee42188a4bceafe790` and patch Pages `40449056949` passed. Fresh live Release/Debug BPS, manifest, homepage, changelog and patcher HTML/JS matched committed/verified bytes; patch CRCs passed. Both published targets exactly match native-tested production ROMs and independently decoded candidates. **Publication is complete; no v0.0.71 publication blocker remains.** Do not redo this repair. Authentic historical saves, uninterrupted story/balance, rare outfit corruption and Pizza Boy remain separate limits; Wyrmtide visual approval and older conflicting wiki PR #56 remain separate backlog. Private QA ROMs/saves were not distributed.

## v0.0.71 checkpoint — Release native gate waiting on CI setup (26 October 2026)

**Model: GPT-6 (Codex) | Reasoning: retain verified Debug/patch evidence while withholding publication until normal Release interactions pass.**

Current project `40445792342` and both-build/canonical-base/dual-decoder patch `40445792347` passed. Prior actual Debug boat and broader native checks passed; exact patches/target hashes, artifact provenance, test-only corrections and limits are in [the focused checkpoint](qa/ember-return-v0.0.71.md). New normal-Continue Release testing is committed in `b7a111ad`; no production game/art/save inputs changed. At 03:55 UTC, native `40445792327` was still installing compiler/mGBA packages after more than ten minutes, before the new tests. Local dependencies are unavailable. Resume by inspecting this run, retrying only a failed setup if necessary, and requiring actual Debug fixtures/Release interactions plus matching native target hashes before merge/publication. Do not mistake a successful build or decoder for this missing gameplay result.

PR #90 remains unmerged; public v0.0.70 and both freshly hash-verified downloads are intact. Preserve concurrent edits. After native success, complete expected-head merge, merged workflows, automatic patch/Pages publication and actual live byte verification. Wyrmtide visual approval, the conflicting older wiki proposal and broader historical-save/Pizza Boy/story/balance work remain separate. AGENTS.md reviewed; no new durable policy needed.

## Release boat QA uses normal Continue — candidate pending (26 October 2026)

**Model: GPT-6 (Codex) | Reasoning: validate optimized Release behavior through its supported save/Continue path rather than depend on private LTO function names.**

Combined `3f60da69` passed project `40444532680` and Debug mGBA boat decline/accept, clear-ground return, walking, outbound-gate retention and reboarding. Its broader native Debug grotto/battle/flash/Living Hoenn/seasonal/DexNav/bedroom/wardrobe checks also passed. Artifact `12708046192` retains the actual frames and receipt; Debug ROM is `cf9e5925781e6f2ecd7f5b98d2b251e3b25cf290b9b86fab5c74b1f53943a000`. Inspected its actual Cinnabar return frame. The same job's Release ROM compiled, but the private injection runner stopped before gameplay because LTO did not preserve `Task_HandleYesNoInput` under that exact name; this is not a Release gameplay failure or pass.

Replaced that Release-only harness path in `b7a111ad`: the existing Debug fixture callback performs real native saves before interaction, cloning two private current-format battery fixtures with/without outbound gates. New release.py/release.c boots the unchanged Release ROM through normal title/Continue and uses real buttons plus read-only position, flags, result and field-lock observations for the same boat scenarios. It resolves unique LTO data aliases where necessary, checks the ROM hash before/after and records fixture provenance/limits. Private saves/ROMs are excluded from uploaded artifact globs; only frames, receipts and logs are retained. Production scripts/assets/metadata/ROM inputs are unchanged. Python syntax review passed; new Debug fixture creation and Release interaction results are still pending in CI `40445792327`. Project `40445792342` and patch `40445792347` also need final verification.

Earlier patch run `40444532795` passed both builds, canonical clean Emerald identity, Floating IPS reconstruction and the independent browser decoder; artifact `12708191242` contains candidate patches and hashes. Before merge/publication, require successful current native Debug/Release results and patch checks, compare native and decoded target hashes, preserve any concurrent edits, then verify automatic patch commit, Pages and actual live bytes. VERSION/public master remain 0.0.70 until that verified release. No new game source/artwork/save format or durable AGENTS.md rule changed; authentic historical saves, full progression and Pizza Boy remain outside this controlled QA.

## Resumption audit and native input correction (26 October 2026)

**Model: GPT-6 (Codex) | Reasoning: distinguish a fixture-input failure from production event behavior; preserve live concurrent work and approved assets.**

Fresh repository audit confirmed public master `7cf9a7bf`, VERSION 0.0.70, successful production builds/native/project/Pages workflows and the separate Windows companion release. Both actual live BPS downloads matched the v0.0.70 SHA256 manifest; homepage/changelog/patcher HTML and JS matched the pinned Git blobs. Read AGENTS.md and the complete handoff. Reran all 57 focused Kanto/postgame tests successfully. PR #90's prepared v0.0.71 source `3edbb5f8` passed project checks `40443200727`; native Quickstart passed with Debug ROM `cf9e5925781e6f2ecd7f5b98d2b251e3b25cf290b9b86fab5c74b1f53943a000`.

Native run `40443200736` failed at the first ordinary movement assertion, before any boat dialogue: the three-frame Up tap left the avatar at `(28,47)` instead of `(28,46)`. Artifact `12707700599` records collision=0, script=0 and noclip=0. Corrected only the private host input in `dca0a003`: use the existing harness convention of a twelve-frame hold for actual walking, retaining short menu/facing taps and every position/collision/progression assertion. Production game source and ROM inputs did not change. This is not a native boat-pass claim; fresh Debug/Release focused interaction results are required. Local compiler/mGBA packages remain unavailable; use CI, inspect its detailed logs/receipts and compare the independently decoded BPS target hashes with native ROM hashes before publication. Do not publish or merge merely because compilation/Quickstart succeeds.

The existing checkout was changing during this audit; preserve its additional edits (including the patcher script cache key) and check the live PR head before writes/merges. Wyrmtide PR #89 at `761ac235` has since passed project `39772437214`, patch `39772437250` and native `39772437313`; latest visual approval is still pending, so keep it separate. PR #56 remains an older conflicting wiki proposal. Broader historical-save fixtures, uninterrupted progression/balance, unresolved rare outfit corruption and Pizza Boy playtests remain unfinished. No new durable AGENTS.md rule was needed.

## Approved v0.0.71 return landing publication — in progress (26 October 2026)

**Model: GPT-6 (Codex) | Reasoning: apply explicit publication approval and verify native return interactions before release.**

Owner approved publishing the Mt. Ember landing repair. Prepared v0.0.71 labels, all three changelogs, README, site and patcher. Added a private native mGBA harness to the existing Debug/Release workflow for actual sailor decline/accept, return warp, collision-enabled walking and reboarding, with and without outbound gates. It changes no production game source beyond the approved destination and version labels. Local dependency installation failed because the package mirror was unavailable, so native results must come from CI. PR #90 remains unmerged pending the versioned candidate checks, native harness, independently verified patches and live deployment. Earlier 57 host checks passed; no claim yet that the new native scenarios passed. Preserve maps/tilesets/saves and published v0.0.70 files until verified publication.

## Mt. Ember return landing repair — review candidate (26 October 2026)

**Model: GPT-6 (Codex) | Reasoning: resolve script warps against actual map collision and preserve owner geometry.**

Resumed from published v0.0.70 at `7cf9a7bf`. Found the boat return targeted blocked Cinnabar `(20,9)` (`0x0433`), also a self-targeting closed-door warp. Changed only that script destination to clear `(21,8)` (`0x30D0`), beside the existing sailor with matching elevation and a clear north path. No maps/tilesets, saves, IDs, story gates, version or published downloads changed. A new geometry/decline/return-state regression failed before the repair and passed after it; all 57 focused Kanto/postgame tests and diff whitespace checks passed. [Evidence, impact and limits](qa/ember-return-2026-10-26.md).

Candidate remains unshipped. Local native compiler/mGBA dependencies are absent; candidate CI builds/BPS/native smoke and a focused actual boat-return/walk/reboard emulator test remain pending. Do not equate the new host checks with uninterrupted gameplay or historical-save coverage. AGENTS.md reviewed; no new durable rule needed.

## v0.0.70 grotto variety — published (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: disjoint species ownership across seasons, generated pool width and save identity preservation.**

Owner requested more rare encounters in each grotto with no repeats between grottos. Expanded all twelve seasonal pools from five to eight slots (22/18/16/12/10/9/7/6%); 77 distinct species overall, 40 added. Leafshade owns Piplup; Stillwater owns Dratini and Frigibax; Rainroot owns Dreepy. Replaced their other-room appearances with Larvitar, Tirtouga, Skrelp and Finizen. Seasonal repeats inside one grotto remain intentional. Generator rejects cross-room sharing and derives the engine pool width. Levels, saves, visitor identities, room IDs, all maps/tilesets and capture/defeat-only 4,500-step renewal remain unchanged. Existing active visitors removed from a room's new pool remain valid until resolved, then future visitors use the new pool.

Synced game/Options/site/patcher and all three changelogs for v0.0.70. LegendsDex 1.5.0 includes matching grotto rows/profiles and published supplement provenance; the ordinary v0.0.67 source/atlas pin remains unchanged. Updated profile cache key. Prior v0.0.69 patch and native workflows completed successfully; the earlier wiki promotion was absent remotely, so this update carries the current grotto data directly rather than recovering stale files.

Candidate `994a632f0012339c2e11f9cd9331aef51e100dbf` in PR #88 passed project `39613150336`, wiki/browser `39613150355` (retried transient npm ECONNRESET), patch `39613150329`, native mGBA `39613150455` and Android `39613150392`; labels skipped. The metadata gate caught old title/Options labels, fixed in that candidate. Local Debug/Release ROM hashes match both independently decoded candidate patches exactly. Production-C all-roll/outcome checks, old off-pool visitor persistence, canonical/C/wiki agreement, protected geometry, compatible sector tests, Quickstart, real native battles/flash and four Release Continue fixtures passed. Inspected the phone browser screenshot. [Focused receipts and limits](qa/grotto-variety-v0.0.70.json).

PR #88 merged as `b739cfc046427c2a7a7b69d05bd3e4839df86275`; final QA/badge checkpoint changed no tested game source. Automatic Release/Debug patch commit `b138727a8c758f371b43d00e93b9c10f83a1099d` published successfully. Main patch `39615239996`, native `39615239610`, project `39615239694`, wiki `39615241117`, Android `39615239723`, Windows `39615240184` and final patch Pages `39616672415` all passed. Use cache-busting query parameters for GitHub API status verification; cached URLs temporarily retained older queued/in-progress snapshots.

Downloaded both actual live BPS files and verified their published SHA256 values against the independently decoded candidate patches: Release `875eadec7289125596dfd8411d945ad338fb5bb0f85bf22afbd4f636ea03217b`, Debug `1b1bd8b687e3a6889d1874bae182af2c60490daa81b85314669062333e5cd360`. Their target ROMs exactly match the native-tested local builds. Live site/patcher/changelogs show v0.0.70; live LegendsDex badge, supplement/profile provenance, all 96 seasonal slots and 77 disjoint species verified. Ordinary catalogue and approved art/source pin remain exact. Game source/assets/version/build instructions match the tested candidate. AGENTS.md reviewed: no new durable owner rule needed. No publication work remains for this release; broader historical-save/Pizza Boy/full-story limits remain unchanged.

## Owner Porymap edit protection (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: retain owner-authored map and tileset changes across sessions.**

Owner will make occasional Porymap edits, usually tilesets, and announce them. Added the standing preservation rule to AGENTS.md: do not overwrite these edits during routine work; only an explicit request or verified functional break permits a targeted repair, with an explanation to the owner. No game or artwork files changed. Publication continuity remains in [the v0.0.69 checkpoint](qa/grotto-publication-v0.0.69.md); the automatic patch commit is now `f051c1042baac5ee652e47c66e3052a7a8ce6951`, but final workflow/live/wiki verification still needs completion. The previous local upload manifest is absent after workspace restoration; recover prepared blobs from the remote object database or recreate the matching wiki promotion from current source.

## Approved v0.0.69 publication — in progress (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: apply explicit owner approval, synchronize release metadata and verify the actual published patches before claiming completion.**

Owner: “Ok, please publish. Approved.” Implementation `6b200593e15db7a643de247eb4bbb2fba79efa3c` passed project, wiki, native mGBA, candidate Release/Debug patch verification and companion workflows; labels were skipped. Prepared v0.0.69 labels, all three changelogs, README, site and browser patcher. No new gameplay, art or save changes were added. Existing [native/save evidence and limits](qa/grotto-encounters.md) apply. AGENTS.md was reviewed; no new durable policy was needed.

Publication remains in progress: verify versioned candidate checks, merge PR #87, allow automatic Release/Debug patch publication and Pages deployment, promote the matching wiki supplement and verify the actual live files. This entry does not assert that publication finished. The previous interrupted metadata upload did not advance the branch; resume uses the verified live 6b200593 source.

## Rare grotto encounters and LegendsDex polish (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: preserve approved scenery, isolate append-only state and verify actual battle/flash/Continue paths.**

Owner requested plain cliff above Rainroot (Route 119, earlier message said 129), Sevii chip shortening, removal of “Updated on request”, Grotto region filter, rare visitors and renewal after 4,500 steps only after capture/defeat. Implemented all three real visitor battles and seasonal 30/25/20/15/10% rare pools. Each room keeps its exact BoxPokemon until resolved; fleeing/loss/season changes/revisits do not replace it. Independent cooldowns use the native step counter (including running/cycling/Surf), with no banked steps before resolution. The two requested Route 119 cliff cells changed; all other approved looks and access remain protected.

SaveBlock3 appends a separately signed 276-byte extension at 716, total 992; original offsets/IDs/storage/sectors remain intact. Missing/invalid tail initializes only the new feature. Continue/On Resume handling prepares the visitor before restored sprites are recreated, including older review saves. Native temp flag 5 is local visibility only; no persistent var/flag reservation. Canonical JSON generates both C and the three LegendsDex supplements; the original 157-map v0.0.67 source pin/catalogue/atlas remain exact, with separate hashed review provenance. The profile and reader script cache revisions were updated.

Debug/Release builds, production-C state/outcome/boundary tests, native mGBA escape/KO/capture and real flash round-trips, four unmodified Release Continue fixtures, twelve seasonal world scenes, three entrance paths, Quickstart, existing save/journal/Adventure/seasons/geometry checks and focused four-width browser/reader regressions passed. [QA, previews, hashes and limits](qa/grotto-encounters.md). Historical authentic saves, full-PC refusal, full progression and Pizza Boy remain unverified; item-ball prop remains unchanged. Draft PR #87 is still unshipped; public VERSION v0.0.68, patches and downloads are unchanged. Implementation saved as `54480ce0f0d896d1cab8511039cada559fe255d6`. The first remote project run exposed Pillow being installed after the grotto art check; moved its existing pinned install before that check. CI reruns remain separate from the passed local evidence. No new durable owner policy was needed.

## Grotto visuals explicitly approved; location gallery (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: record owner approval and show the exact current locations/visuals without changing gameplay or approved art.**

Owner: “Excellent work, approved.” This approves the final smoothed custom cliff recess and the current grotto visuals; preserve all three interiors, entrances and working landing. Locations verified in current source: Leafshade in southern Petalburg Woods beside the lower Trainer Tips sign (interaction `(12–13,31)`, approach `(13,32)`); Stillwater on Route 114 southwest of Lanette's house (mouth `(13,40)`, landing `(14,40)`, face west); Rainroot on lower Route 119 northwest of the small house (interaction `(27,105)`, approach `(27,106)`, face north).

Created [paired exterior/interior gallery](designs/hidden-grottos/approved-overview/Emerald-Legends-Grottos-Inside-Outside.png) and individual phone views from the six current native Spring captures. Verified every input frame hash against the native receipt and its ROM hash against the current compiled Debug ROM. Labels sit outside exact 2× nearest-neighbor gameplay pixels. No game source/art changed and no new builds or emulator runs were necessary for this presentation-only step. [Visual approval, exact map/asset hashes and capture provenance](designs/hidden-grottos/approved-overview/approval-and-capture-receipt.json).

Draft PR #87 remains an unshipped exploration prototype; visual approval is recorded, while captures/rewards/stable refresh state and eventual release gates remain unfinished. This request asks for locations and another look, not publication of incomplete gameplay. VERSION/BPS/wiki/site remain unchanged. Existing native test limits apply. No new durable AGENTS.md policy was necessary.

## Smoother custom cliff contour (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: keep the accepted recess and improve pixel cadence along its bend without touching access or surrounding scenery.**

Owner liked the custom entrance and requested tighter, smoother, cleaner bending. Changed 33 overlay pixels: replaced isolated lip highlights with a continuous two-tone cheek, made the dim far inner face continuous, and simplified the threshold taper. Resolution, palette, allocated tile IDs, metatile/attribute bytes, map words, collisions, landing, scripts and all other approved looks are unchanged. The asset generator and sibling atlas/export reproduce the refinement through the existing lighting pipeline. [Actual native before/after detail](designs/hidden-grottos/custom-cliff-smooth/Emerald-Legends-Custom-Cliff-Detail.png), [world view](designs/hidden-grottos/custom-cliff-smooth/Emerald-Legends-Custom-Cliff-Preview.png), [actual walk](designs/hidden-grottos/custom-cliff-smooth/Emerald-Legends-Custom-Cliff-Walk-In.gif).

Debug/Release builds, all ten grotto regressions and lighting regeneration/DNS checks passed. Native mGBA passed the existing twelve seasonal scenes, three production exit/decline/reentry paths, 165-frame cliff walk and three historical option paths. Inspected the final native comparison. [Hashes and scope](qa/custom-cliff-smooth.json); previous custom integration/limits still apply. Draft PR #87 remains unshipped; this requested polish is reviewable and no publication/version/BPS/wiki/site change occurred. No new durable AGENTS.md policy was needed.

## Custom recessed cliff art based on A (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: author the side perspective at native pixel resolution while keeping palette, collision and all other approved scenery exact.**

Owner selected A as the basis and explicitly requested a custom high-quality recessed hole. Authored a 16×32 indexed overlay: projecting near rock cheek, offset cap, shadowed cavity, dim far inner face and receding threshold. Original palette 11 is unchanged. Eight unreferenced, animation-safe tile cells in a sibling atlas and two appended definitions (`0x375–0x376`) hold the art. Only Route 114's two mouth words change; the landing, real interaction/return, other exteriors/interiors and persistent IDs are preserved. [Actual A/custom comparison and world capture](designs/hidden-grottos/custom-cliff/Emerald-Legends-Custom-Cliff-Preview.png), [actual walk-in](designs/hidden-grottos/custom-cliff/Emerald-Legends-Custom-Cliff-Walk-In.gif).

The lighting pipeline now derives its accepted Fallarbor base first, builds the custom sibling and records the three active atlas/metatile/attribute redirects. Original source/lighting PNGs, palettes and metatile prefixes remain unchanged. Ten focused checks and existing lighting regeneration/DNS checks passed; Debug/Release compiled. Native mGBA verified actual compiled metatile bytes, twelve seasonal scenes, all three production visitor/exit/decline/reentry paths and three historical option paths. The 165-frame actual approach film uses the custom production map. Inspected final actual native previews. [Detailed integration, hashes and limits](qa/custom-cliff-recess.md).

Save this as the new unshipped visual checkpoint in draft PR #87; owner review of the custom refinement remains pending. No merge/publication/BPS/wiki/site/version change. No full-story/old-save/Release-emulator/Pizza Boy claim; captures/rewards/refresh persistence remain unfinished. Preserve all other approved looks. The owner's explicit request permits this entrance's custom pixels; no general world-art policy change or new AGENTS.md rule was needed.

## Side-facing cliff entrance alternatives (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: match the cliff's side perspective by assembling existing native rock/cave cells, with no repainting or replacement of approved scenery.**

Owner likes the accessible grotto but requested alternatives to the forward-facing cave. Added three review-only two-metatile assemblies: A narrow cleft, B low opening beneath a full rock lip, C wider angled recess. All words reuse unchanged native Fallarbor/General 8×8 art and palettes; six definitions append at `0x36F–0x374`, preserving every existing metatile/attribute prefix. No map references changed: the accepted front-facing entrance, landing, scripts and all other approved looks stay as source `d6ce8ecc` pending owner selection. Recommend A for the most convincing side perspective. [Closeups](designs/hidden-grottos/cliff-options/Emerald-Legends-Cliff-Options.png), [full native scenes](designs/hidden-grottos/cliff-options/Emerald-Legends-Cliff-Options-World.png).

Fallarbor's active pointer uses `legends_lights/fallarbor_metatiles.bin`, so its unchanged accepted prefix also receives the six appended non-window definitions. The source and active derivative prefixes, native graphic PNG and sixteen palettes are pinned by regression. Native QA checks the active compiled array against actual ROM bytes before capture; an early internal capture from an unsynchronized derivative was rejected and replaced. QA substitutions explicitly retain solid mouth collision bits, and each option starts from a fresh fixture to keep lighting consistent. Options are staged only by the private harness, not a production map edit.

Local Debug/Release builds, nine focused regressions and the existing night-light reproducibility/DNS checks passed. Native mGBA passed twelve seasonal scenes, existing three exit/decline/reentry paths, and all three alternatives' real landing approach, solid mouth facing, inspection, decline and entry. Inspected final native crops/full scenes. [Asset specification](qa/cliff-entrance-options.json), [build hashes/limits](qa/cliff-entrance-options-builds.json), [native evidence](designs/hidden-grottos/cliff-options/verification.json). These are actual compiled in-game assets rendered in controlled native Debug fixtures, with nearest-neighbor crops/enlargement only. No full-story/old-save/Release-emulator/Pizza Boy claim, publication or feature completion. PR #87 remains a draft. Owner selection of an alternative is pending; preserve all other approved looks. No new AGENTS.md policy was necessary.

## Stillwater reachable landing and actual walk-in proof (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: align visible mouth, approach collision and interaction coordinates, then verify real movement instead of a remote prompt.**

Owner correctly identified the cliff collision blocking access to the visible mouth. The previous checkpoint's native test only proved an adjacent intermediary prompt at `(14,40)` worked while the art was at `(13,40)`; that was inadequate access validation. Replaced the single intervening ledge cell `(14,40)` with ordinary passable grass. The mouth artwork stays at `(13,39–40)`, its background interaction and narrow warp guard move onto the actual mouth `(13,40)`, and the walking exit returns to the landing `(14,40)`. All other accepted grotto visuals, route cells, IDs, objects, event scripts and save layouts retain their meanings.

Eight focused regressions passed, including a new ordinary-ground `(15,40)` → walkable landing `(14,40)` → visible adjacent mouth `(13,40)` check, return placement and exact approved-look preservation. Local Debug/Release builds passed. Native mGBA checked all twelve seasonal scenes and the three exit/decline/reentry paths. The revised cliff test walks east onto ordinary route ground, records walking west onto the landing, checks passability/location, faces the solid mouth without warping, examines it, declines and reenters. It asserts the real player coordinates after movement instead of substituting a direct placement at the entrance. A 165-original-frame clip shows this production movement and dialogue; inspected the actual landing still and film frames. [Walk-in preview](designs/hidden-grottos/Emerald-Legends-Cliff-Walk-In.gif), [scope/hashes](qa/hidden-grottos-access.json), [native assertions](designs/hidden-grottos/emulator.log).

Supersedes the previous exterior's access claim. Keep all other approved looks locked. Draft PR #87 remains unshipped; no merge/publication/BPS/wiki/site/version changes. Native controlled Debug scene setup is not a full-story/save-matrix/Release-emulator/Pizza Boy claim. Capture/reward/refresh persistence remains unfinished prototype work. No new durable AGENTS.md policy was needed.

## Stillwater cliff exterior touchup; other grotto looks locked (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: seat the opening in the actual cliff face and retain the accepted surrounding visual baseline.**

Owner approved the current grotto interiors/exteriors, including Rainroot's repaired grass, with one exception: the cliff pit looked strange. Replaced the rounded Secret Base floor-like hole at Route 114 `(14,40)` with a native two-tile brown cave mouth at `(13,39–40)`, within the cliff itself, and restored the original adjacent cliff/grass edge at `(14,40)`. Only these three map words differ from approved source `0d89eb5f`. The existing inspect cell `(14,40)`, approach/return `(15,40)`, scripts, guard, collision boundaries, objects, all interiors and other entrances remain unchanged in function. The visible cave mouth uses native nonanimated entrance behavior, which requires a matching warp event to warp; none was added. It is solid scenery reached through the existing Examine/Yes/No script.

Added approved-look hashes for all three interior maps and both other exterior maps plus an exact Route 114 three-cell exception. All seven focused checks passed, including original route restoration, accepted-look preservation and the existing native C guard. Debug/Release builds passed. Native mGBA passed twelve seasonal scenes and all three exit/decline/reentry paths, including actual inspection/entry at the revised cliff. Inspected the [actual updated cliff frame](designs/hidden-grottos/Emerald-Legends-Cliff-Entrance-Refined.png). [Hashes, scope and limits](qa/hidden-grottos-cliff.json).

Preserve the approved current grotto appearances except further explicitly requested changes. This exterior refinement is saved in draft PR #87 for review, with no merge/publication/version/BPS/wiki/site changes. Captures/rewards/refresh persistence are still unfinished prototype work. Native scene setup remains controlled Debug QA, not a full-story/save matrix, Release emulator or Pizza Boy claim. No durable AGENTS.md policy change was necessary.

## Rainroot tall-grass edge repair (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: use the native Route 119 long-grass assembly rather than ending stalk tiles directly on grass.**

Owner liked the compact layouts and requested correction of Rainroot's tall grass. Replaced the narrow uneven strip with a two-column, two-row clump followed by native Fortree `0x208` root tiles. Route 119 itself uses `0x015` stalks followed by this root row; `FixLongGrassMetatilesWindowTop/Bottom` in `src/fldeff_cut.c` confirms that relationship. Only three Rainroot map words changed; all other grotto geometry, interactions and route entrances remain as in compact source `51213e5f`. Added a regression for stalk/root pairing and passability.

Debug and Release builds and all six focused regressions passed. Recaptured native mGBA's twelve seasonal scenes and all three visitor/exit/decline/reentry paths; inspected the new actual Rainroot frame. [Updated preview](designs/hidden-grottos/Emerald-Legends-Rainroot-Grass-Fix.png) and [QA receipt](qa/hidden-grottos-grass.json). Prior compact-layout QA remains applicable except for the three corrected words and superseded frame/ROM hashes. No new persistent IDs/state, battle/reward implementation or publication. PR #87 remains a draft; the compact direction is accepted, final grotto implementation/release remains outstanding.

## Hidden grottos — smaller, tidier interior review (21 October 2026)

**Model: GPT-6 (Codex) | Reasoning: tighten the spaces around their visitors while preserving native tile assemblies and established route discovery.**

Owner requested another cleanup and smaller grotto interiors. Reduced all three unshipped layouts from 22×20 to 18×16 (35% less map area), brought complete tree borders/walls inward, grouped flowers/grass, shrank both pools and simplified the cave chamber. Visitor/item/clue positions, entry scripts, exit triggers and native QA fixtures move together. Route entrances, returns, entrance guard, published map/layout IDs and saves are unchanged from the preceding review. The generator updates existing review layout dimensions in place without renumbering IDs. [Current concept](features/hidden-grottos-review.md).

Local Debug/Release builds, native Quickstart, all five focused grotto checks and season/84-table encounter/eight Kanto regressions passed. Native mGBA passed twelve seasonal scenes and all three visitor/exit/decline/reentry paths; the 176-frame discovery film was recaptured. Visually inspected the actual native compact sheet. The first Debug link found one zero-byte cached build object; rebuilding that object passed without source changes. [Evidence, hashes and limits](qa/hidden-grottos-compact.md). No Release emulator run, full-story/old-save/Pizza Boy proof or capture/reward/persistence implementation is claimed.

PR #87 remains a draft for owner visual review. These changes and actual previews are the third review checkpoint; the earlier larger sheets are superseded. No merge, publication, VERSION/BPS/wiki/site change was authorized or performed. Public v0.0.68 stays intact. No new durable AGENTS.md rule was necessary.

## Hidden grottos — refined art and discovery review (20 October 2026)

**Model: GPT-6 (Codex) | Reasoning: replace incomplete native tile assemblies, make discovery readable and trace the borrowed entrance art's real field-control behavior.**

Owner requested more convincing grotto visuals plus route/entrance examples; this is **not publication approval**. Replaced isolated tree-bottom tiles with full native trees, rebuilt a complete irregular Route-102-style pond and Scorched-Slab-style spring/walls, and matched the rocky opening to Route 114's cliff palette. Ten allowlisted route cells show the vine-framed trunk, rocky crevice and complete undergrowth opening; existing scripts/warps/events and every other native route cell are preserved by pinned baseline regression. Leafshade uses the two trunk halves beside the southern Trainer Tips sign; Stillwater is southwest of Lanette's house; Rainroot is northwest of the lower Route 119 house and returns to `(27,106)`.

Native testing caught borrowed open Secret Base art entering a stale native base on Up before the grotto prompt. Added a read-only four-coordinate guard in `TryDoorWarp`; A still uses the actual background script and all other Secret Base positions retain native behavior. The actual C predicate passed exhaustive 16-bit map-ID and target-route coordinate probes. No save allocations, flags, map IDs, palette assets or claim/reward semantics changed.

Both local Debug/Release builds and native Quickstart passed. Native mGBA passed all twelve seasonal scenes, sprite/floor/season checks, real visitor dialogue, three exits, declines and reentries. A 176-frame native capture records walking from southern Petalburg Woods through examination, Yes/No, fade and arrival; setup is controlled, subsequent movement/text/transition use production code. Full-tree, geometry, bounded route-art, guard, season/84-table encounter and Kanto checks passed. [Updated art/entry evidence and limits](qa/hidden-grottos-polish.md). The earlier preview is superseded. PR #87 remains a draft; review of this revised checkpoint, capture/reward/cooldown implementation, persistence and eventual release gates remain outstanding. Published v0.0.68 and BPS/wiki/site stay unchanged.

Revised source and native previews are saved in draft PR #87 at `06200769`; all 59 changed blobs matched local Git object hashes before the branch update. New-source project **39525842600**, native **39525842770** and build/BPS **39525842603** were in progress at handoff; verify their outcomes independently. No merge or public release was performed.

## Hidden grottos — unshipped first review (20 October 2026)

**Model: GPT-6 (Codex) | Reasoning: make the selected concept concrete in native maps, preserve the published baseline and isolate unfinished gameplay until owner review.**

Owner authorized starting hidden grottos and explicitly requested the idea and previews. Added a draft exploration prototype on v0.0.68: Leafshade Hollow (southern Petalburg Woods), Stillwater Nook (Route 114) and Rainroot Hollow (lower Route 119). Appended maps/layouts without renumbering published IDs; added only three background entrance interactions to existing routes. Native yes/no entry, walking return, twelve committed-season visitors with cry/dialogue, environmental clues and inspectable item placeholders work. Existing map pixels/scripts, bedroom approval and rejected visual proposals are untouched. The proposed finished loop is one optional capture plus a small item, with a 1,024-step refresh after clearing; this rule and roster/levels are **unapproved proposals**, not implemented rewards or saved progress.

Local Debug and Release compiled. Native mGBA 0.10.2 passed twelve seasonal scenes, actual sprite identity/season/floor checks, visitor dialogue, all three walking exits, entrance declines and reentries. The native Quickstart smoke passed. Geometry/append-only ID checks and existing season, 84-table encounter and Kanto-script regressions passed. Phone preview sheet, season GIF, original frames, ROM hashes and reproducible harness are retained in [review evidence](qa/hidden-grottos-review.md). QA scene setup is privately instrumented; it is not a natural full playthrough or Pizza Boy proof.

**Do not merge or publish before the owner's visual/concept review.** VERSION, all release changelogs, public site, wiki and BPS downloads remain v0.0.68. No claim/cooldown fields or native var allocations were added; new maps are appended, and existing saves retain all original map meanings. After review, implement and test stable persistent contents, capture/outcome/storage handling, item/full-Bag retries, refresh/save/Continue behavior and final release/wiki parity. No new durable AGENTS.md rule was necessary. [Concept and explicit prototype limits](features/hidden-grottos-review.md).

Draft [PR #87](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/87) preserves source and exact native review frames at `0657b0d4`. All 62 uploaded blobs matched local Git object hashes. Initial CI project **39523403636**, native **39523403622** and build/BPS **39523403677** were running at the review handoff; do not report their outcomes as passed until checked. The local results above are complete. Owner review remains pending; master and published downloads are unchanged.

## Current release — v0.0.68 bedroom-only (20 October 2026)

**Model: GPT-6 (Codex) | Reasoning: apply explicit owner rejection, retain only the accepted native palette repair.**

Owner rejected every proposed visual edit except the bedroom surround. Revised [PR #86](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/86) to bedroom-only. Restored Trainer Card, pause menu, night-sign generator/palettes and their tests exactly to published v0.0.67 `e019d5f8`. The previous four-fix preview/patch receipts and v0.0.68 patch bytes are superseded; do not ship or reuse them. The only gameplay change now remaps twelve existing bedroom-void tile references from reused palette 11 to the identical black in slot 5. Native pixels, flips, geometry, ceiling highlight, furniture, decorations and saved IDs/layouts stay intact; no migration is needed.

Bedroom visuals are explicitly approved. Reduced source `f7c9f445` passed project **39435438715**, Debug/Release/BPS plus independent browser-decoder **39435438733**, and native Debug/unmodified Release **39435438741**. Both downloaded patch targets matched the separately native-tested ROM hashes. Both bedroom layouts matched Debug/Release; the male frame exactly matched the accepted review, with only the old lavender surround becoming black against v0.0.67. Source audit confirmed only twelve bedroom palette references and version labels differ in game inputs. PR #86 merged as `8898dfe8`; v0.0.68 and both verified bedroom-only BPS files are live. Nine fresh public assets, including both patches, manifest, site, browser patcher and native proof, matched committed bytes exactly; live BPS CRCs passed. Published bytes are the same dual-decoder/native-tested targets. Production project **39473543666**, Debug/Release/BPS/two decoders **39473543402**, native Debug/unmodified Release **39473543577** and Pages **39473821704** all passed. Both production native ROM hashes and stable bedroom/wardrobe/card frame hashes matched the source-tested artifacts; dynamic outdoor/clock HUD frames are excluded from whole-frame equality. The production patch job left the preverified committed BPS bytes unchanged. The configured branch-based Pages refresh request **39473803887** succeeded without changing hosting settings. Both temporary QA workflows remain outside master. No publication blocker remains. [Publication receipt](qa/bedroom-v0.0.68-public.json). No rejected change was published. [Current QA and release state](qa/visual-repairs.md). Keep the useful native diagnostic harness and PR-only verified BPS artifact retention; captures of other interfaces are baseline regressions only.

Rare outfit corruption is **unreproduced and unresolved**. Controlled palette and flash tests do not establish a Pizza Boy fix. Badge/sign/menu reports also remain open after rejection; do not apply speculative recoloring or artwork replacements. Hidden grottos remain selected and deferred until this visual work is settled. Preserve shipped routes, wardrobe, seasons, approved artwork and quality standards. No new durable AGENTS.md rule was necessary.

## Previous release — v0.0.67 seasonal Routes 117–121 (20 October 2026)

**Model: GPT-6.1 | Reasoning: preserve native encounter dependencies/terrain and approved art while appending five routes.**

Owner requested five more routes. Started from live `93ec8468`, including the independently merged tablet layout fix; preserved that fix and its cache keys. Appended twenty land tables/40 distinct new visitors across Generations 1–9, retaining all original residents (70%), prior 64 tables, exact native slot levels/weights and rates (Route119=15; others=20). Routes119/120 use native long grass. No map/script/artwork, save layout or persistent ID changed. Field surveys retain resident Grass/Water options, earlier-route Flying partners and the unchanged Castform gift; Day Care, Feebas fishing, Weather Institute/rival/Kecleon and Safari gates are untouched. Existing resolver consumers cover DexNav, wild generation, habitat maps and hints without redesign. [Rosters/rules](features/seasonal-encounters.md) · [source receipt](qa/seasonal-routes-v0.0.67-source.json).

PR #85 merged as `cf01e23e`. Source `0d13f237` passed project **39351211731**, Release/Debug/canonical BPS **39351211697**, native **39351212024** and matching wiki/browser candidate **39351355249**. Actual-C checks covered 84 tables; importer covered 84/64/48/32/16 snapshots. Native passed 178 cases/45,568 real creations. The original 136 scenario indices and all 213 previous pixels were retained; all 279 production frames matched reviewed source. Reviewed three fully-seen native frames internally. Keep All Seasons tuple badges and the approved tablet name-width checks.

Production project **39405118843**, builds/canonical BPS **39405118865**, native **39405118767** and patch Pages **39406145909** passed. Patch commit `a3622203` shipped both BPS downloads. Fresh live patch verification **39405313944** applied both downloads with Floating IPS and the downloaded browser decoder against a freshly built canonical clean Emerald; CRCs and exact production target hashes matched, including native Debug `87680bf3…2d9cd8`. Local public bytes also matched committed patches. This release completed the fresh second-decoder check that remained unperformed in the earlier v0.0.66 checkpoint. [Detailed QA](qa/seasonal-routes-v0.0.67.md) · [native receipt](qa/seasonal-routes-v0.0.67-native.json) · [public patch/decoder receipt](qa/seasonal-routes-v0.0.67-public.json).

Matching wiki source/cache keys published in `cb8ee558`; Pages **39406511579** passed and twenty-two fresh public wiki/release/assets/manifests/QA files matched committed bytes. The published wiki files exactly matched candidate `01e2d6f0`, whose browser QA passed fourteen widths, 84 seasonal views, 21 All Seasons unions and all 409 walkthrough methods. Exactly five land methods gained variants; earlier variants/native entries/species/art and tablet styles were retained. Both temporary QA workflow triggers stayed outside master. Android **1.0.9** and Windows **1.0.26**, package bytes/versions and signing identities were unchanged by this web-data snapshot. [Wiki/public receipts](qa/seasonal-routes-v0.0.67-wiki-public.json). Game and wiki publication are complete; no release blocker remains. No routine user-facing preview/approval wait is needed. AGENTS.md reviewed; no durable preference changed. Publication occurred October 20 after the overnight interruption; changelog dates reflect that.

Limits remain controlled Debug fixtures rather than natural full progression, complete hunts, Release interactions, authentic historical-save matrix or Pizza Boy coverage. Broader gameplay/save fixtures, balance checks and the older conflicting wiki PR #56 remain backlog; do not reimplement shipped Kanto, wardrobe, bedroom or artwork features.

## Tablet encounter layout repair — 19 October 2026

**Model: GPT-6 | Reasoning: reproduce the width-dependent layout failure while preserving the approved cards, artwork and encounter data.**

The owner reported portrait-tablet names wrapping a few letters per line after season/time badges were added. The encounter grid forced two columns both in its base CSS and in the fold portrait override; page-overflow tests missed the squeezed species column. Replaced the fixed grid with available-width sizing (430px minimum per card, capped to the container), removed the conflicting fold override and balanced multiline badge labels. Kept centered season/time badges, sprite geometry, colors, encounter tuples and game v0.0.66 unchanged. This repairs the approved layout without introducing a new visual design.

Expanded the actual browser season regression to fourteen widths, including both sides of the 580/620px boundaries and intermediate tablet widths; it now checks name/level readability and badge clipping in addition to overlap and page overflow. Local reader and all-409-method walkthrough checks passed. Local Chromium download was truncated; fresh PR CI 39350339803 passed the complete browser walkthrough and all fourteen season/layout widths, and screenshots at 412/768px were visually inspected. Project checks 39350340051 and Android build 39350339662 passed. PR #84 merged as c07a616d; Pages 39350632839 succeeded. Versioned both LegendsDex stylesheet URLs so cached tablet WebViews fetch the corrected pair together. Production checks and final cache-key publication are tracked in GitHub Actions; verify live bytes before reporting completion. No ROM/save/BPS changes or game release are involved. AGENTS.md reviewed; no policy change needed.

## Wiki 1.7.0 — published and verified (18 October 2026)

**Model: GPT-6 | Approach: preserve the approved layout, refresh shipped facts and keep proposed encounters distinct; verify publication bytes and existing signing identity.**

The owner approved the exact interactive review with “Well done, approved.” [PR #79](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/79) merged as `bbc08e2bd6944c79815a110053e97c4c77cf53c5`. Wiki 1.7.0/LegendsDex 1.3.0 documented 63 quests, 130 achievements, thirty research requests, tracking, bedroom/family changes and Living Hoenn. Added centered season/time badges, season selection and form art/profiles/cry aliases. Preserved the existing reader layout and themes. No ROM version, gameplay, save or BPS changes were made.

The sixteen Routes 101–104 grass trial tables remain explicitly marked **Preview**: gameplay PR #78 is separate and was still open. Its header at `0a33a336` exactly matched `preview-inputs/seasonal-encounters.h`. Do not silently treat the wiki as proof the game trial shipped. Current ordinary/trial tables correctly say All day because time-of-day encounters are disabled. When that game release is approved/published, reconcile its final data/status in an intentional wiki update.

PR and production wiki, full browser and project checks passed, as did the Android builds and Windows installer build. Fourteen fresh public page/data/asset downloads matched the approved source bytes. Windows **1.0.24** was uploaded and its manifest/82,408,703-byte live installer checksum verified. Actions lacked Android signing secrets; recovered the existing private signing backup from the owner's files, confirmed the original certificate and signed an unsigned **Release** build privately. Android **1.0.9** retained certificate `512877b4…09d42`, passed v2 signature, package/version, non-debuggable and INTERNET-only checks; its public bytes/hash/certificate were verified. No private key/password was committed or signing identity changed. The workflow now retains an unsigned Release artifact for this private-signing path rather than replacing published packages with ephemeral keys.

Android publication commit: `ced449c6e148310c021f70896840d37893c0185f`; successful Pages 39096393057. Windows manifest: `2fa0dd8d`; successful Pages 39096295273. [Public and CI receipts, hashes and limits](qa/wiki-1.7.0-public.json) · [Approved preview evidence](qa/wiki-season-badges-preview.json). Existing installations load the refreshed site. Physical Android installation and Windows installer execution were not tested. No wiki publication blocker remains. AGENTS.md was reviewed; no new durable policy was needed.

## Working preferences

### 19 October 2026 — Routine route additions: no presentation previews

**Model: GPT-6 | Approach: remove redundant preview presentation while retaining encounter QA and release/data parity.**

After accepting v0.0.65, the owner explicitly waived previews for routine new route entries because the established DexNav quality is approved. Future encounter batches should proceed without generating user-facing DexNav sheets/GIFs or waiting for preview approval when existing art/UI is unchanged. Keep appropriate builds, native/regression checks and useful internal diagnostic captures. Update the wiki/LegendsDex with each verified encounter release, including rosters, season/time availability, levels and odds; preserve the approved artwork/layout and source-key/cache rules. Recorded this durable preference in AGENTS.md. This is a workflow-only update: no gameplay, ROM version, save data, BPS or wiki encounter data changed.

### 17 October 2026 — Correlated-event review and model attribution

**Model: GPT-6 (High) | Logic: dependency-aware, narrowly scoped review; preserve verified baselines.**

The owner emphasized that Emerald: Legends is a complex game with correlated events. For each requested gameplay change, identify the relevant script or mechanic, then trace only its actual dependencies and consequences: flags/variables, dialogue priority, progression order, neighboring event handlers, triggers, quest and achievement unlocks, rewards, transitions and saved state where applicable. Account for partially completed saves, retries and one-time claims. Investigate relevant engine/upstream behavior with reliable source or internet research where useful. Prefer deliberate accuracy and focused regression tests to either rushed edits or unrelated refactoring.

The owner additionally requires new or materially amended handoff notes to carry the contributing model's **actual model number**, a short description of its logic/approach, and what changed or was verified. Attribution helps other models distinguish contributions after context switches; do not assign credit for existing historical notes to the current model. This entry records only a workflow decision: **no gameplay code, event scripts, sprites, save schema, build version or BPS files changed**.

On 14 October 2026, after reviewing the art and animation touch-ups and the completed v0.0.50 work, the owner explicitly confirmed that this level of quality met their expectations. Treat today's approved pixel art, faithful animation, careful material isolation and verified incremental changes as the standard to maintain in future work. Preserve that polish across model changes and do not reinterpret this positive feedback as a request to redesign approved assets.

The owner may switch between models such as Astra and Sol. Preserve the same decisions, approvals and quality standard; live repository activity supersedes this snapshot. Root `VERSION` is authoritative. Use connected GitHub tools for repository writes, retain exact native pixels/animation geometry, and write completed changelog entries in past tense.

The owner uses a phone. Provide narrow vertical PNG/GIF previews and explicit downloadable filename links; wide inline sheets were clipped and could not be saved conveniently.

On 14 October 2026 the owner reversed the earlier permission to ignore older saves. Backward compatibility for Legends battery saves is now required for future updates. Preserve existing save readers, field offsets and persistent IDs; add focused migrations/tests when saved data changes. [Save-compatibility policy and evidence](SAVE-COMPATIBILITY.md) defines the release gate without adding duplicate builds or per-patch full emulator runs. Existing checks pass; a complete historical-release save-fixture matrix remains unfinished and must not be represented as verified.

## mGBA testing / gameplay preview rule (17 October 2026)

**Model: GPT-6 (High) | Logic: exercise the real compiled Debug ROM through mGBA's native emulation core, not mock UI or generic Emerald imagery.**

The owner requested mGBA gameplay testing and previews **exclusively from actual Pokémon Emerald: Legends**. `tools/legends/mgba_gameplay_smoke.c` and `test/mgba-gameplay-smoke.py` launch the unchanged compiled Debug ROM under mGBA's native core, press real SELECT for Debug Quickstart, verify the overworld callback and capture unmodified 240×160 video-buffer frames. `.github/workflows/mgba-gameplay-qa.yml` builds and runs this regression in CI and uploads a screenshot-only artifact (no ROM or save). This is a **boot/Quickstart smoke check**, not proof that Birch/Devon research, Weather Institute bulletin or all four NPC branches have been played through. Those must receive actual targeted emulator runs later. For screenshots and external previews, only use captured frames traceable to this project's built ROM, never reference Pokémon screenshots or synthesized equivalents. Record live CI result before claiming it passed.

## Previous state — v0.0.66 and LegendsDex 1.4.0 published (19 October 2026)

**Model: GPT-6.1 | Reasoning: verify live source and release evidence, recover the tested candidate, preserve approved assets and repair tuple-specific season badges.**

Live master `5c506a521153c2735dfb48106a24e0cb53dd3f46` is v0.0.66. PR #82 merged as `3660d219d37075a75d77490c2cf40bc2e39223ca`; production project checks **39232437978**, Release/Debug builds and canonical-base Floating IPS round trips **39232438004**, native mGBA **39232438144** and patch Pages **39233654346** succeeded. Native logs confirm 136 seasonal cases, 34,816 real creations and 23 Living Hoenn cases. Fresh public BPS downloads match committed bytes/manifest and pass patch CRCs. [Public receipt and precise limits](qa/seasonal-routes-v0.0.66-public.json). This environment lacks a clean base/compiler, so fresh second-decoder application of live patches remains unperformed; do not describe that stronger release gate as complete.

Recovered the unmerged LegendsDex 1.4.0 candidate `aef342e28a90c8781c827346f223b088fa64ac03`, whose wiki/browser CI **39229549596** passed. Applied only wiki/reader files to current master, excluding its temporary workflow trigger and obsolete v0.0.65 patch files. Synced 64 seasonal tables to game source `1d8cb73c`; exactly four land methods gained variants. Earlier 48 variants/native entries/species and approved atlas/profile/portrait/map content are unchanged except source metadata/cache keys. All Seasons accepts `?season=all`, merges identical species/levels/rate/time tuples and preserves individual-season views and native fallbacks without summed odds. Corrected a recovered edge case: badges now derive from seasons containing the exact tuple, rather than species-wide availability metadata. Added a regression reproducing importer metadata with differing tuples. No game code, artwork, save layouts/IDs or signing identities changed. Existing companion workflows remain active; verify any resulting package publication independently. AGENTS.md reviewed; no new durable preference needed.

Local actual-reader checks passed 64 individual-season views, 16 unions, tuple badges, URL round trips and fallbacks; walkthrough checks passed all 409 methods; importer checked 64/48/32/16-table snapshots; actual-C encounter checks passed all 64 tables. PR #83 merged as `31f3c00fe00ac84b32fb0c6d94b23463f9b6c613`. PR project **39349488917**, wiki/browser **39349488757** and Android **39349488756** passed. Production project **39349715476**, wiki/browser **39349715486**, Android **39349715450** and Pages **39349714877** passed. Browser checks covered 320/360/412/690/768/1280px and existing folded/unfolded reader navigation. Fourteen fresh public wiki/reader/cache-key/release files matched merged bytes. The existing Windows workflow **39349715489** published **1.0.25**; manifest commit `8d495a4c` and Pages **39349893929** passed. Android remains **1.0.9** with its original signing certificate; CI lacked permanent signing secrets and retained test/unsigned artifacts without replacing the published APK. [Public wiki/companion receipt](qa/seasonal-routes-v0.0.66-wiki-public.json). No wiki publication blocker remains. Local browser downloads were truncated; fresh browser execution was verified in CI. Physical installation of companion packages was not tested. The previous routine-preview waiver remains active. No new route batch is selected beyond Routes 113–116.

Remaining broader work: uninterrupted Wing Survey/return-travel and balance testing; natural Release/Debug mGBA/Pizza Boy progression, field actions, wardrobe Apply/Cancel/save/load, followers, season/weather transitions and authentic historical-save fixtures. Older PR #56 remains a conflicting wiki proposal: reconcile unique content rather than overwriting current Chapters 1–25. Do not redo shipped Kanto/finale, wardrobe, bedroom or artwork work.

## Previous release — v0.0.65 (published and verified)

**Model: GPT-6 | Approach: preserve native encounter dependencies/art/saves; verify compiled previews and independently decode both live patches.**

The owner requested the next numbered routes. [PR #81](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/81) merged as `a2f494be367077246640397d7aef0a7c19980667`. Route 109 Surf and Routes 110 grass / 111 desert / 112 grass added sixteen tables and 32 visitors across Generations 1–9. All residents remain year-round, with native slot levels/weights/rates (desert 10), earlier tables, other methods, approved artwork/DexNav fitting and saves/IDs retained. Related field surveys retain local resident options. No migration or resolver redesign was needed. [Roster/rules](features/seasonal-encounters.md).

Compiled source `2f9ccc8c` passed PR project **39219001418**, both builds/BPS **39219001427** and native **39219001558**. Production project **39220172442**, builds/BPS **39220172592** and native **39220172611** passed. Native retained Quickstart/23 Living Hoenn cases and passed 102 seasonal cases (26,112 real creations). Reviewed 54 new frames; 105 earlier frames matched v0.0.64 pixels, and all 159 production frames matched reviewed source. Actual-game previews were shown before merging. [Durable evidence/previews/limits](qa/seasonal-routes-v0.0.65.md).

Patch commit `5ab989be` and Pages **39221335539** succeeded. Both fresh live BPS files matched source/manifest and independently reconstructed exact production targets with Flips and the browser decoder against canonical clean Emerald. Debug matched the native base (`fb24e26d…826fbd`); eleven live release/preview assets matched source. [Public game receipt](qa/seasonal-routes-v0.0.65-public.json).

Matching wiki data/source keys shipped in `01c6ffb3`; Pages **39221740574** passed, and seventeen fresh live wiki/guide/release/QA/manifest files matched source. Only four methods gained variants; prior variants, native entries, species/art/layout and companion versions/signing stayed intact. Actual reader checks passed all 48 seasonal views; walkthrough checks all 409 methods; importer checks all 48/32/16-table snapshots. Both consumer cache keys match the game source. [Closed wiki receipt](qa/seasonal-routes-v0.0.65-wiki.json) · [Public wiki evidence](qa/seasonal-routes-v0.0.65-wiki-public.json). **No publication blocker remains.** Controlled Debug fixtures do not establish natural full progression, full hunts, Release interaction, historical saves or Pizza Boy; broader playtests/site redesign remain backlog. AGENTS.md was reviewed; no new durable policy was needed.

## Previous release — v0.0.64 seasonal Surf (published and verified)

**Model: GPT-6 | Approach: extend the shared method resolver, preserve native encounter geometry/art/saves and independently decode public patches.**

The owner requested the next four routes and explicitly chose **Routes 105–108: Surf**. [PR #80](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/80) merged as `7f749c9ec4ad3cef03138273a51bb7f5eecd0025`. Sixteen Surf tables add 32 visitors across Generations 1–9. Native five-slot weights/levels/rate remain intact: Tentacool 60%, visitor 30%, visitor 5%, Wingull 4%, Pelipper 1%. Residents stay available all year. Original grass tables, fishing, other maps, approved artwork/wardrobe/icon fitting, save layouts and persistent IDs remain unchanged. No migration was needed. [Roster/rules](features/seasonal-encounters.md).

Final game source `b9caaaad29265407ecd4ae990663610ce97d4373` added bounds-checked `GetWaterMonsInfo` using the committed active season, with identical native fallback pointers elsewhere. All ordinary dependent readers use it; native encounter priorities remain intact. PR project checks 39151527391, Debug/Release/canonical-base/both BPS round trips 39151527431 and native mGBA 39151527415 passed. Native coverage retained Quickstart and 23 prior Living Hoenn cases, and expanded seasonal/DexNav coverage to 68 cases (35 prior grass, 33 Surf; 17,408 real wild creations). Reviewed all 51 new Surf frames; all 54 previous grass frames matched approved v0.0.63 pixels. The owner was shown the actual-game preview before publication. [QA/source/native/preview receipts and limits](qa/seasonal-surf-v0.0.64.md).

Production project checks 39152316463, both builds/BPS validation 39152316507 and native mGBA 39152316551 passed. All 105 production frames matched the reviewed source pixels. Debug SHA-256: `f770c923b6afde9742ed6fbdf229d9267ee852755d46be4d572cb24eb80e2704`. Patch commit `b63c322262d042cdddba42e8a9c2f502a7962e51`; successful Pages 39152924756. Both fresh live BPS files matched source/manifest and independently reconstructed exact production targets with Floating IPS and the downloaded browser decoder against canonical clean Emerald. Debug matched the native test base; eleven live site/preview assets matched source. [Public game receipt](qa/seasonal-surf-v0.0.64-public.json).

The matching wiki refresh is based on the verified game release: four Surf methods gained seasonal variants, while original entries, other methods, species, art and layout stayed intact. The pinned importer received a stale-snapshot CLI regression. All sixteen Surf views passed actual-reader JS checks for species, odds, badges and All day labels; local reader/navigation/audio, source-pin/cache-key and snapshot checks passed. Atlas/profile script URLs were keyed to the new source to avoid rejecting an older cached atlas against fresh no-store JSON. Added that durable dependency to AGENTS.md and the reader regression. No companion binaries, versions or signing identities changed. Wiki snapshot `19fc0899` deployed with successful Pages 39153272273 and fifteen live wiki/docs files matched source. On resume, live master remained at that commit. Final dependency review corrected walkthrough panels that still showed obsolete baseline rates: seasonal methods now show actual invariant year-round shares and direct readers to LegendsDex for visitors/full rates. All 409 methods passed a shipped-JS regression, with other methods unchanged. Cache keys now cover both Dex and guide pages; existing structure/styles/art were preserved. Final guide correction `07368350` deployed with successful Pages 39179679316; fourteen fresh live guide/wiki/docs files, including both consumer cache keys, the corrected renderer and unchanged patch manifest, matched source. On resume, both BPS hashes again matched the previously dual-decoded bytes. No publication blocker remains; [wiki receipt](qa/seasonal-surf-v0.0.64-wiki.json) records its status.

No publication blocker remains. Controlled Debug fixtures do not establish full natural progression, full detector hunts, Release interaction, authentic historical-save migration or Pizza Boy coverage. No fresh browser layout pass was claimed for the focused data/guide refresh. Those broader playtests and the developer-site redesign remain separate backlog items. Preserve all prior release/wiki receipts and approved art.

## Previous release — v0.0.63 seasonal encounters and DexNav (published and verified)

**Model: GPT-6 | Approach: preserve encounter dependencies and shared art; verify sampled icons against visible panels and independently decode the live release.**

The owner approved the four-route seasonal roster and silhouettes, then requested DexNav sizing/centering repairs. [PR #78](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/78) merged as `069b026dd8ab4c5a83981932a6a04da2219ac439`. Only Routes 101–104 grass changed: all residents stay available (70%) plus two seasonal visitors (20%/10%), with native levels/rates and a shared committed-season resolver. [Full roster/rules](features/seasonal-encounters.md). Approved artwork, wardrobe, native tiles/animation, search locks, save layouts and persistent IDs remained intact; no migration was needed.

Final game source `4660dc53` centered actual rendered pose unions, shrank only oversized icons and used measured white-panel anchors for icons/cursor/X. Intermediate `2a23cb65` passed tests but was rejected in capture review for OAM-origin placement and never published. Final project checks included 4,096 geometry cases and an actual-C host audit of all 1,809 native icon sheets. PR and production Debug/Release builds, project checks, canonical-base/BPS validations and native mGBA checks passed. Production native 39148034545 passed Quickstart, the prior 23 Living Hoenn cases and 35 seasonal/DexNav cases (8,960 wild creations). All 54 production frames matched the reviewed source pixels. Debug ROM SHA-256: `607731b0953f924e0e164b02341be128de64c2628f1d34a64a5ade9708482541`.

Patch commit `55b63356583daef21e11af20f0b1412c2659d354`; successful patch Pages 39148635650. Both fresh live BPS files matched source bytes/manifest and independently reconstructed exact production targets with Floating IPS and the downloaded browser decoder against canonical clean Emerald. Debug matched the native test base; eleven public page/preview files matched source bytes. [Detailed QA/limits](qa/dexnav-layout-v0.0.63.md) · [Native receipt](qa/dexnav-layout-v0.0.63-native.json) · [Public receipt](qa/dexnav-layout-v0.0.63-public.json) · [Phone before/after](qa/dexnav-layout-v0.0.63-preview.png) · [Native-frame GIF](qa/dexnav-layout-v0.0.63-preview.gif).

Preserved the independently approved wiki/companion closeout `efe72a35` and its historical receipts. After verifying the game release, intentionally promoted the wiki's exactly matching seasonal snapshot to Published and advanced matching map/species/art source pins only after confirming those inputs were unchanged. No layout/art was regenerated, and independent app versions/signing identities stayed intact. Reader/navigation/audio and published-notice checks passed; [promotion receipt](qa/wiki-seasonal-v0.0.63-promotion.json) records scope and final deployment status. Metadata commit `2710aac9` deployed with successful Pages 39149073605; twelve fresh public closeout/wiki downloads matched source bytes, including published v0.0.63 status and the exact source pin. [Wiki publication receipt](qa/wiki-seasonal-v0.0.63-public.json). Snapshot validation passed for 59 articles, 1,028 species, 157 maps and 409 weighted tables. No fresh browser pass was claimed for this metadata-only promotion; the Chromium download returned a truncated archive. The earlier wiki section remains historical, not a claim that the game shipped with that wiki release.

No game publication blocker remains. Controlled Debug fixtures do not establish natural progression, full detector hunts, Release interaction, authentic historical saves or Pizza Boy coverage. Those broader tests and the developer-site refresh remain separate backlog items. AGENTS.md was reviewed; no new durable rule was required.

## Previous release — v0.0.62 Living Hoenn review (published and verified)

**Model: GPT-6 | Approach: dependency-focused independent event review, executable branch/C checks and exact native text assertions.**

Reviewed the other model's v0.0.61 Research Notes, Weather Institute bulletin and milestone NPC edits. Repaired one product defect: Fortree's new speech overflowed the two-line field box; changed its second newline to a scroll prompt, preserving wording. Private preview run 39059912905 had entered request lists rather than Research Notes. Its successful exit is not notes coverage. The replacement native checker asserts the correct menu/cursor/text, closure and protected state across 23 controlled cases, reusing the existing mGBA build.

[PR #77](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/77) merged as `512acf964dba395551070cd59e83b0b59b19ba1e`. PR and production project checks, Debug/Release builds, BPS round trips, unchanged-ROM Quickstart and all targeted cases passed. Reviewed 92 native frames from each run. Fresh public patches reconstructed both exact CI targets with Floating IPS and the downloaded browser decoder; Debug matched the native dialogue base. Eight public site/guide/preview files matched committed bytes. Patch commit: `4a672a69348f3ff5b76112156ba2e271a38bae04`; Pages 39072714381 succeeded. [Findings, workflow links and limits](qa/living-hoenn-review-v0.0.62.md) · [Native receipt](qa/living-hoenn-v0.0.62-native.json) · [Public receipt](qa/living-hoenn-v0.0.62-public.json) · [Phone preview](qa/living-hoenn-v0.0.62-preview.png).

Keep the separate private preview branch out of master. Preserve approved art/wardrobe/seasons, original gifts/rewards and the published save layout. No migration was needed. Controlled Debug branches do not establish natural progression, authentic historical-save or Pizza Boy coverage; those and the developer-site redesign remain separate backlog items. AGENTS.md was reviewed; no new durable rule was needed.

## Achievement publication closeout — 17 October 2026

**Model: GPT-6 | Approach: focused publication verification; preserve later work and distinguish fresh HTTP/host checks from retained native evidence.**

Resumed the 35-achievement request after the repository had advanced to v0.0.61; did not roll back or rebuild the newer release. The 130-entry achievement catalogue, journal/extension logic and serialized save definitions are identical to the verified v0.0.60 implementation. Fresh journal and journal-UI host checks passed. Downloaded both current v0.0.61 BPS files and manifest from Pages; hashes/bytes matched the committed files, and Floating IPS plus the downloaded browser decoder independently reconstructed both exact CI target ROM hashes from canonical clean Emerald. Seven public site/guide/preview files also matched committed bytes. Reviewed successful v0.0.60/v0.0.61 production build/BPS jobs and v0.0.61 native mGBA smoke. [Fresh public receipts](qa/publication-v0.0.61-2026-10-17.json).

This supersedes earlier inability to fetch Pages for the current release, without claiming a fresh emulator run, authentic historical-save matrix, Pizza Boy test or targeted Living Hoenn dialogue playthrough. No game code, art, version, patches or save format changed. The original 35-achievement request is complete and included in the current public release; broader pending QA and unrelated private preview branches remain separate.

## Previous release — v0.0.61 A Living Hoenn (published)

**Model: GPT-6 (High) | Logic: narrowly trace dialogue/script dependencies; read existing completion, season and story flags without new save state.**

The owner authorized Research Breakthroughs, Hoenn Field Bulletin and a four-NPC first phase of The World Remembers. Birch and Stone's native research menus gained a third, optional Research Notes action with completion-based reflections. The Weather Institute first-floor worker gained a four-season informational bulletin after the Aqua rescue, using the active season. Four safe ambient residents in Littleroot, Rustboro, Fortree and Lilycove now acknowledge milestones. No gift priority, quests, rewards, accepted art, movement, storage formats, persistent IDs or save code changed. Focused dependent-script tests, Debug and Release native builds, both independent BPS round trips and live mGBA Debug Quickstart smoke passed. [PR #76](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/76) merged as `b3782b54c912d864fae4df4e85896b693b265a52`; production [project checks](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/39050991111), [native builds/BPS validation](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/39050991073), and [mGBA game boot and frames](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/39050991044) all succeeded. Patch publication commit: `74de564aa6d30366d708dbb6bb9f9a23316d0c44`, with [successful Pages deployment](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/39051565870). The committed patch manifest and workflow results were checked, but a fresh external HTTP byte/hash download from Pages was not possible in this session. **Not covered by the mGBA startup test:** reaching new Birch/Stone and Weather Institute dialogues and all four town NPC branches through a normal playthrough, historical-save migration or Pizza Boy. [Design](features/living-hoenn.md) · [Evidence and remaining QA](qa/living-hoenn-v0.0.61.md).

## Previous release — v0.0.60 achievements (published)

The owner requested 35 additional achievements. IDs 95–129 append to the original 95; 130 total. Preserve the complete original catalogue and existing art, wardrobe, seasons and approved journal UI. A separate signed 28-byte save extension at SaveBlock3 offset 688 stores overflow bits while the original 36-byte v1 journal at 652 and tracked quest remain intact. Legacy initialization clears unpublished bit 95, preserves original progress and quietly backfills eligible new goals without rewards. No vars, storage-reader or sector changes. All 50 local project blocks, both native builds, controlled migration/high-ID UI/full-PC/one-time claim/flash, four unmodified Debug/Release Continue fixtures and independent private BPS round trips passed. [PR #75](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/75) merged as `046eeba758cda44a09a875b0b6fd912ed95dcd3d`. Production project checks [38988995474](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/38988995474), both native builds and verified BPS generation [38988995495](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/38988995495), patch publication commit `c9d5a3e090588dc4c734ab4ae29b226d4f066656`, and Pages deployment [38989753116](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/38989753116) all succeeded. The GitHub checkout contains both published BPS files and the v0.0.60 hash manifest. No fresh independent Pages byte download or emulator playthrough was performed in the 17 October resumption audit. [Audit and remaining QA](qa/resume-2026-10-17.md). [Scope and evolving QA](qa/achievements-v0.0.60.md).

## Resumption audit — 16 October 2026

Verified live master `02fd0597`, recent commits, PRs, release assets and Actions/jobs before any changes. v0.0.59 research work is complete; the sole open PR #56 is the older wiki proposal, not unfinished game work. Fresh downloads of both BPS files reconstructed the exact native-tested ROMs with Floating IPS and the browser decoder; eight site/guide/preview assets matched committed bytes. Seven focused host suites and the existing metadata workflow block passed. Production checks/builds and latest Pages were successful. [Audit receipt](qa/resume-2026-10-16.json) distinguishes fresh checks from reviewed native evidence and lists remaining playtests. No new feature scope was selected by the resumption request; continue from the protected baseline and QA backlog.

## Previous version — v0.0.59 (published and verified)

The owner authorized 12 additional Birch studies and 12 Devon-president contracts with story unlocks, relevant first-interaction branches and a Master Ball for Devon's twelfth. The game now has 30 research requests (18 Birch, 12 Devon), 63 total quests and the existing 95 achievements. Native first calm Birch lab and Devon letter/PokéNav/healing scenes offer Yes/No explanations; all mandatory story/gifts continue normally. New work unlocks through badges and major story flags, with six-row grouped menus and locked requirements.

Keep one active request across both patrons, owner-only report/abandonment, confirmation and later retry. Existing pins are respected. Devon's final project requires his first eleven reports plus Champion status and grants one Master Ball once; Birch's atlas requires his seventeen earlier studies. Full-PC failure preserves reports/samples, and the native Lucky Egg/Master Ball gifts remain intact. Preserve stable request IDs 0–29, original quest IDs 0–38, appended quest IDs 39–62 and all achievement IDs.

The v1 B7 reader stays read-only compatible. Successful state writes migrate to B8, preserve all v0.0.58 progress, initialize one verified-unused completion word at 0x407A, and convert the old active-note bit to a boolean in existing 0x406D. The original low state/completion words remain 0x406B/0x406C. No structures, sectors, journal offsets/size, packed-storage readers, art, wardrobe, maps or seasons changed. All Hoenn/FireRed symbolic aliases are resolved in the regression; do not reuse Safari 0x406E or Seafoam 0x4077 for research. Future expansion must respect the bounded mask and save allocation. Append future Birch IDs after the published catalogue; replace the contiguous patron boundary/page mapping with explicit ownership before adding more Birch work, without renumbering Devon IDs.

[PR #74](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/74) merged as `aa1e9134a17fd3909fa14d17d1edcbb93cb4d4be`. All 50 PR/production project checks, both native builds and BPS verification passed (PR checks 38949074441, PR build 38949074425; production checks 38950196789, build 38950196653). Patch commit `9d99eda9e5c443a231f348078a2ebf29b35cb32b` and patch Pages 38951454158 succeeded. Both downloaded patches reconstructed the exact native-tested ROMs using Floating IPS and the browser decoder, and all eight site/guide/preview assets matched committed bytes. [Design/catalogue](features/research-requests.md) · [Native QA/limits](qa/research-v0.0.59.md) · [Public receipts](qa/research-v0.0.59-public.json) · [Phone preview](qa/research-v0.0.59-preview.png) · [Animated capture](qa/research-v0.0.59-preview.gif).

Implementation/publication are complete; no publication blocker remains. Six normal unmodified Release Continue fixtures, native flash migration/high-bit completions, normalized observations, both first-meeting choices and once-only Master Ball/full-PC behavior passed. An authentic historical-save matrix, Pizza Boy and a full uninterrupted thirty-request playthrough remain unfinished and are not claimed. AGENTS.md was updated to require resolving the shared Hoenn/FireRed/Legends variable aliases and reset paths before allocating unused-looking slots. The developer-site refresh stays deferred.

## Protected v0.0.58 Birch request baseline

The owner approved the actual-game preview and authorized publication on 16 October 2026: “This is great! Please implement it and apply.” Six selectable Birch field requests shipped with an invitation immediately after the Pokédex, one active at a time, review/abandon/retry and native Quest Log SIDE integration. Completed requests are marked Done and reward once; abandonment consumes nothing and makes unfinished work available again. Habitat notes reset on abandonment. Native story gifts/registration retain priority. Existing tracked quests are respected; an otherwise unpinned journal auto-tracks the accepted request.

Signed native vars 0x406B–0x406D (previously unused Route 112/113/114 slots) store selection/completion/observations, with read-only invalid legacy defaults and initialization on acceptance. Only a successful Berry Samples report takes three Oran Berries; atomic PC rewards preserve samples/progress when storage is full. Preserve append-only request IDs 0–5, quest IDs 33–38, the existing 36-byte journal, save sectors/readers, all achievements, artwork, wardrobe, maps and seasons. The signed words support 16 requests before a tested additional-word migration is required.

[PR #73](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/73) merged as `7ef54bb9474140b8d66c2aff57e1b8923453a779`. All 50 PR/production project checks, native Debug/Release builds and BPS checks passed (production checks 38940402547, build 38940402595). Patch commit `d51e68e2e4a7b26a954f56332ad6579febcf742c` and patch Pages 38941677222 succeeded. Both live patches independently reconstructed the exact native-tested ROMs with Floating IPS and the browser decoder; all eight release site/guide/preview assets matched committed bytes. [Implementation/native QA](qa/birch-v0.0.58.md) · [Public receipts](qa/birch-v0.0.58-public.json) · [Phone preview](qa/birch-v0.0.58-preview.png) · [Animated preview](qa/birch-v0.0.58-preview.gif) · [Six-request design](features/birch-field-requests.md).

Approval/publication are complete; no publication blocker remains. Native evidence covers controlled format-identical legacy/active/completed saves, actual flash persistence, one-time rewards/full-PC retry, collision-enabled habitat arrivals and the Pokédex/rival gift continuation. Authentic historical-save/Pizza Boy/full uninterrupted quest playtests remain unfinished and are not claimed. AGENTS.md was reviewed; no new durable policy was needed. The developer-site refresh remains deferred.

## Website cleanup — 15 October 2026

The owner requested a website-only cleanup: removed DEV STATUS, numbered 01/02/03 cards and Current targets. Replaced the large introductory slogan/tagline with a compact green project heading, and the download version notes/guide links with a small centered Changelog button. Removed redundant per-build changelog links. Kept navigation, Release/Debug download choices and footer. ROM version/builds/patches remain v0.0.57; the broader redesign stays deferred.

The header uses the owner's original transparent 230079.gif without re-encoding (500×492, 21 frames/timing retained). Its image is contained in the existing 39-pixel icon column and spans title/version rows on mobile without contributing intrinsic size. Live desktop measurements confirmed unchanged text/header bounds and an 18-pixel gap. [Geometry and scope](qa/site-header-sprite.json) · [Desktop preview](qa/site-header-sprite-desktop.jpg). The homepage stylesheet has a cache key for rapid edits. Updated the stale metadata check to verify Changelog tab targets after the link removal; the full metadata block passed locally.

Extended the same animation and contained spacing to the Changelog header and removed only the homepage Roadmap button. Changelog history/tabs, the roadmap document and ROM assets remained unchanged; no ROM release was needed.

Removed the repeated green hero title at the owner's request; the animated header remains the page heading. Added a compact boxed total opposite Downloads with a 24-pixel minimum gap and 11-pixel digits (label: 12 pixels). The shared Abacus counter starts on 15 October; it counts direct BPS download actions and successfully verified local GBA downloads across Release/Debug and future versions. It is approximate, not unique users/completed transfers; historical downloads and external direct URLs cannot be recovered. Public counter key: `babycrttv-emerald-legends/downloads-20261016-995fafb8`; keep it stable. Documentation: https://v2.jasoncameron.dev/abacus. Requests omit credentials/referrers; failures show an unavailable dash and never block downloads or retry uncertain increments. A separate QA key verified increment/read persistence and CORS; the production counter was not incremented for testing. Ten focused counter/patcher checks passed and were included in CI. [Published counter QA](qa/site-download-counter.json) recorded successful checks/Pages and live browser sizing. No ROM/source/patch changes were needed.

Removed the Release/Debug download-card description paragraphs at the owner's request. Kept the small Debug features note below its buttons and added 16-pixel spacing between each build title and its buttons. The counter, links and game release remained unchanged.

Extended the existing Pikachu header animation to the shared Release/Debug browser patcher page, using the same contained sprite column and mobile title/version row spacing as Home and Changelog. Patcher logic, validation, download counting and both build variants remained unchanged.

## Wiki home polish — 16 October 2026

Moved Walkthrough into the Routes/Pokédex shortcut group as a full-width following row. It shares the same button height, padding, corner radius and 10-pixel group gap, while keeping its existing dark purple/white colors. Removed the chapter-count tagline and redundant standalone margins; the search field keeps its existing 20-pixel top gap. Walkthrough content, links, game version and approved artwork remained intact. Wiki check 38877182594 passed the five-width browser geometry/color checks; project check 38877182785 and Pages 38877182604 passed, and live HTML/JS/CSS matched the committed bytes.

The automatic Windows build uploaded its installer but run 38877182595 failed to publish the version manifest because tracked build changes left the checkout dirty. Autostash also failed on the Windows checkout (38877648226), so publication now uses a single-file Contents API update with the current blob SHA and three bounded attempts. It publishes only the manifest, bypasses unrelated checkout changes, and retains existing token permissions. API-written JSON is normalized to LF before Base64 encoding, matching .gitattributes and keeping fresh checkouts clean. Android run 38877182615 passed; its existing signing/publication rules were preserved. The corrected Windows run 38878074870 and project check 38878074853 passed. Manifest commit `88f4c5103b367fc1ed22f5437f171c5bfdd3cc31` published Windows 1.0.23; Pages 38878317415 passed and the live manifest matched the uploaded installer's SHA-256 `c7a8915ab2780ad232272517ed4369f471878db7b28d8d4a75fa63dc360cd8e1`. No publication blocker remains.

## Protected v0.0.57 tracked-quest baseline

The owner approved the native quest-tracking card and smooth scroll on 15 October: “Excellent, apply and publish if all is bug free.” Details A tracks/stops one visible unfinished quest; T/TRACKED identify it. Both ordinary pause pages show the next objective above clock/weather with a 16-pixel right-menu gap. Long text pauses at each end and smoothly returns to the top; the heading stays fixed, short text stays still and reopening resets the cycle. Preserve menu/popup/special-layout exclusions, the RAM-only scratch window and clipped 4bpp copies. The optional line cache uses the recoverable allocator and frees resources on close/failure.

Selection reuses reserved u16 offset 10 with signature 0xA700 in the unchanged 36-byte version-1 journal. Legacy values default off without read-time mutation; existing readers/checksum/achievement bits remain intact. Preserve quest IDs 0–32 and append future entries. Approved artwork, wardrobe, seasons, rewards and other gameplay remain unchanged. AGENTS.md was reviewed; no new durable policy was needed.

[PR #72](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/72) merged as `7c34eaf147adcfab2d4078963439c6ee831f5bad`; patch commit `1859f4925272fe9bd9b08afaafeed3eb9b719607` and Pages 38813694630 succeeded. All 49 local/PR/merged checks, both builds and BPS round trips passed. Final native short/long/menu/flash/profile and Release Continue/stop outcomes were verified before interruption. Workspace maintenance pruned temporary raw records; [release QA](qa/quest-tracking-v0.0.57.md) distinguishes retained session results from fresh resume checks. Fresh live files matched committed bytes, and Floating IPS plus the downloaded browser decoder independently reconstructed the exact previously tested normal ROMs from both live patches. [Public/native receipt](qa/quest-tracking-v0.0.57-public.json), [approved GIF](qa/quest-tracking-scroll.gif). No publication blocker remains. Historical saves/Pizza Boy and the developer-site refresh remain unfinished; private synthetic text/ROMs/saves are excluded.

## Protected v0.0.56 journal baseline

The owner chose A: “I like A the most! Let's implement it.” Quest Log and Achievements shipped with six visible rows, filter tabs, alternating paper rows, the plum selected band/cream text/separate pointer and claimed markers. MAIN / SIDE / DONE and ALL / READY / CLAIMED map to unchanged filters. The counter moved to the header, and both help lines fit. Details retain every objective/progress/reward message. Do not reintroduce truncated exploratory details or B/C variants. Manual claims, atomic full-PC retry, field unlock overlays, catalogue order and save readers remain intact. No serialized fields, capacities, persistent IDs, artwork, wardrobe, seasons or gameplay rules changed.

The first-open footer DMA order was repaired by placing PutWindowTilemap before Draw queues the transfer. All 49 merged project checks, final PR/production builds and BPS checks passed. PR #71 merged as `8d7a8d56ad60064cf6fb8a3e16bc2e487353d61f`; patches `ee20772873a7073d636fa331790b4cc798c33e5f` and Pages 38797205338 succeeded. Both live patches independently reconstructed the production ROMs with Floating IPS and the browser decoder against canonical clean Emerald. Fresh normal local builds matched those hashes; all 14 controlled native screens matched exactly between Debug/Release, including first-open, navigation, Details/back, manual claims and confirmation timeout. Earlier temporary capture files were not committed; fresh captures/receipts now provide durable evidence. [QA and limits](qa/journal-v0.0.56.md), [public/native receipts](qa/journal-v0.0.56-public.json), [phone-friendly preview](qa/journal-v0.0.56-preview.png). No publication blocker remains. Historical-save/Pizza Boy playtests and the developer-site refresh remain outstanding. AGENTS.md was reviewed; no new durable policy was needed.

## Protected v0.0.55 homecoming baseline

The owner approved pitch items 1 + 2 + 4: personal Mom/Norman milestone conversations and a short family welcome after the finale. These shipped without changing approved artwork, map geometry or native event priority. Each parent's latest conversation plays once; older speeches do not queue. Speaking to Mom in the player's own home after Birch's final Hoenn epilogue and completed native ticket/TV events starts the one-time welcome, using Norman's existing object with no forced player movement. Native gifts, healing branches and Gym battles/rematches remain intact. Topic choices and everyday chatter were not selected.

Signed memory reuses verified-unused native var 0x406A: signature 0xD600, Mom bits 0–2, Norman bits 3–5, family bit 6. Invalid old values read as unseen without writes; only completed dialogue records progress. No serialized structures, published IDs, capacities or readers changed. All 49 local/CI project-check blocks, nine focused cases, both local/PR/production builds and two independent BPS decoders passed. Controlled native conversations, both family layouts, real flash persistence and no-repeat behavior passed with non-default appearance, bedroom colors and Winter retained. Historical fixture matrix and Pizza Boy remain unfinished.

[PR #70](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/70) merged as `6522c1bf050c7bd8fdeefaf3e9f237afb81a276e`; patch commit `043c1f0a649024c533650b098727c2d32c803505` and patch Pages 38719293587 succeeded. Both live patches independently reconstructed the exact locally/native-tested ROMs; patch growth was 1,635/2,474 bytes (Release/Debug). All release site files, guide and preview matched committed bytes. [Implementation/native QA](qa/homecoming-v0.0.55.md), [public receipts](qa/homecoming-v0.0.55-public.json), [phone-friendly preview](qa/homecoming-v0.0.55-preview.png). No publication blocker remains. The developer-site refresh stays deferred.

The owner caught a table-standing avatar in the v0.0.55 preview. This was a controlled QA warp onto blocked furniture; the shipped scene never moves the player and collision was enabled. The corrected harness approaches from floor, verifies a passable stationary player throughout, and confirms native table collision in both houses. Both scenes, flash/no-repeat and settings checks passed again; the preview was recaptured. [Correction evidence](qa/homecoming-v0.0.55-floor.json) supersedes the original preview/placement coverage; original publication receipts remain historical. ROM/BPS/version/art/maps stayed unchanged.

## Protected v0.0.54 OPTION-card baseline

The approved title-menu OPTION card now displays the version at the far right: `v0.0.54` for Release and `v0.0.54-D` for Debug. Keep the native FONT_NORMAL, header palette, y=1 baseline and all-layout helper for window IDs 1/4/5/6. Both title strings are guarded by the version metadata check. Existing inside-Options headers remain synchronized. No gameplay, artwork, serialized layout, identifiers, capacities or readers changed. The developer-site visual refresh remains deferred.

[PR #69](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/69) merged as `def39d31ad5c5e0a271be3dd381d9bb61bfaff39`; CI patch commit `9e1197e917ca04fa382cc1a0f5be4e3dfe6d1f63` and patch Pages [38711560474](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/38711560474) succeeded. Fresh PR/merged checks, both native builds and BPS checks passed. Both live patches and all release site files returned HTTP 200 and matched committed bytes. Independent live patch decoding matched the exact pre-interruption verified ROM hashes; fresh natural-boot mGBA checks entered Options and returned to identical selected menus for both variants. Patch growth was 205/252 bytes (Release/Debug). [Detailed public receipts](qa/option-card-v0.0.54-public.json), [approved preview and implementation](qa/option-card-version.md). No publication blocker remains.

## Protected v0.0.53 bedroom baseline

The owner approved publication after replacing unpublished alternate chairs with colors for the original PC chair, and accepted the corrected Ball Poster. Released C2 keepsakes/memories through the current Kanto finale, expanded rug, independent rug/bed/original-chair colors and safe floor placement for existing dolls/cushions. Decoration remains bedroom-PC-only. Original chair geometry, desk supports, consoles/books, wall map, wardrobe, native art and Secret Base behavior are preserved. [Implementation/native evidence](qa/bedroom-preview.md), [public receipts](qa/bedroom-v0.0.53-public.json).

[PR #68](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/68) merged as `c9fd40c9b9d8eefbd8134caf2ba0ef35a6b4fd11`. Both PR checks/builds and merged checks/builds passed. Production builds and independent BPS round trips: [38651162729](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/38651162729). Patch commit `a628498ac6759acc3ba09e45fe8aba31c3a803aa` and [Pages 38652190333](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/38652190333) succeeded. Both live patches returned HTTP 200, matched committed SHA256/CRCs and independently reconstructed the exact locally tested targets. Site/patcher/changelogs/guide/native images matched committed bytes. Patch growth is 6033/5700 bytes (Release/Debug). No publication blocker remains.

The first PR project check exposed differing PNG encodings under Pillow 11.3. The focused test now compares exact indexed pixels, palette, mode and dimensions while retaining byte checks for binary assets. Both versions passed. No ROM/artwork changes were required; do not reinstate compressed PNG byte comparisons as an art determinism requirement.

## Protected v0.0.52 achievement baseline

The owner approved the corrected achievement preview and publication on 14 October 2026: “You did it! Perfect. Publish approved.” Approval and publication are complete. The game now has **95 achievements**, with new IDs 80–94 appended. Original IDs 0–79, earned/claimed bits and the 36-byte version-1 journal remain intact. New goals backfill quietly and stay unclaimed. Manual one-time claims, atomic full-PC retry and the temporary PC Item Storage confirmation are preserved. The upper-left unlock notice queues, defers around scripts/menus/fades/location banners, lasts about three seconds and never consumes player input.

Keep the corrected panel on BG0 tiles **0x70–0xB7** (VRAM 0x8E00–0x96FF). The first preview’s 0x2C0 allocation overlapped map screen block 28 at 0xE000 and corrupted when the camera moved. The regression now derives physical VRAM bounds from the actual overworld templates and compares every visible native/GIF frame. All 172 visible frames passed with four-direction movement; the final v0.0.52 GIF had 23 visible encoded frames (approved preview: 29, due to frame coalescing). Preserve the approved dimensions, colors, fonts and native animation/assets. [Detailed design, compatibility, approved previews and complete evidence](qa/achievement-preview.md).

[PR #67](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/67) merged as `7e166f0af96fe8e0adf2e9ebdb4edb7c8976ad9b`. [Merged checks 38613064246](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/38613064246) and [native builds/independent clean-base BPS round trips 38613063922](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/38613063922) passed. All 46 local check blocks and both local builds passed; CI ROM hashes matched local outputs. VERSION, all changelogs, Options, README, site/patcher, journal guides and the parity-tested JSON/C catalogues are synchronized. No save migration or art changes were introduced; static EWRAM growth is only 24 bytes.

Patch commit `5349d41f5eb70c45de316f447f09f68a96317ba5` and [Pages 38614496615](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/actions/runs/38614496615) succeeded. Both live downloads matched HTTP 200, pinned SHA256, source/target/patch CRCs and local target hashes. Homepage/changelog/patcher/guides/approved PNG/GIF matched committed bytes. Patch growth was only 2275/1294 bytes (Release/Debug). [Public receipts](qa/achievement-v0.0.52-public.json), [final local/native receipts](qa/achievement-v0.0.52-local.json). No publication blocker remains.

For future publications, let the active Pages deployment finish before further publication commits. Earlier v0.0.50 timeout/lock/404 problems were resolved; preserve the deployment ordering and verify live hashes. Do not redo completed game work for a hosting failure. [Historical Pages recovery evidence](qa/family-skin-v0.0.50.md).

## Protected feature and appearance baseline

v0.0.51 kept Adventure Log on pause-menu page one only; page two contains Quest Log, Achievements and Exit. Keep the dark plum selected journal row, cream text/background matching and separate pointer, including claimed markers. [v0.0.51 evidence](qa/journal-selection-v0.0.51.md).

The owner approved all five Mom/Norman tones in v0.0.50. Both inherit the existing player skin choice across native overworld frames and Norman’s battle portrait. Preserve hair, clothing, silhouettes and animations; Mom’s 54 shared-color hair highlights retain their visible colors. Private palette tags 0x1174/0x1175 and the common trainer-front palette getter derive colors from `LegendsGetSkinTone()`, with no separate saved parent choices or sprite-cache RAM. Keep original PNGs and append palettes to preserve berry references. [Implementation, approval and native evidence](qa/family-skin-v0.0.50.md).

The approved Side Part shipped in v0.0.48, retains saved ID 2 and its corrected front atlas cell `(4,17)` using hair shadow 8. All ten imported male cuts are approved. Preserve silhouettes/profiles, independent hair/material colors, v0.0.47 smile/body-color isolation, native animations/east mirroring, portraits, fixed battle uniforms, female art/styles, saved choices, costumes and diving. [Side Part evidence](qa/side-part-v0.0.48.md), [earlier color repair](qa/appearance-color-fix.md).

The front-facing cheek cleanup shipped in v0.0.49; retain standing edits and pose-specific running masks. [v0.0.49 evidence](qa/front-face-v0.0.49.md), [v0.0.47.1 footer QA](qa/start-menu-footer.md), [resumption audit](qa/project-state-2026-10-14.md).

## Remaining work

- Homecoming ideas 1 + 2 + 4 are complete and protected in v0.0.55 above; they are not pending work. Ideas 3 (topic choices) and 5 (everyday chatter) remain unselected.
- Continue uninterrupted Wing Survey/return-travel, battle-balance and broader Release/Debug mGBA/Pizza Boy playtests, including native movement/field actions, wardrobe Apply/Cancel/save/load, followers and seasonal/weather transitions. Controlled scenes and host tests do not establish those outcomes. Use [QA](QA.md) and milestone records.
- All eight visiting Gyms, the three bird expeditions, the Hoenn Regigigas intermission and native Faraway Island/Mew conclusion are implemented. Quest Log, achievements, expanded storage and prepared battle uniforms are established. Do not reimplement shipped features from older summaries.
- [PR #56](https://github.com/BabyCRTTV/pokeemerald-emerald-legends/pull/56) is an older conflicting wiki proposal. Reconcile unique changes before deciding its disposition; do not merge its older Chapters 19–22 snapshot over the current v1.6.0 Chapters 1–25 snapshot. Wiki content remains separately maintained, last reviewed against game v0.0.46, and is updated only when requested.
- Establish a small, reproducible historical-save fixture matrix as save-affecting work proceeds: original fourteen-box format, expanded v0.0.43 format and current pre-update saves, with mid-story/postgame and non-default wardrobe/seasons. Record provenance and verified upgrade paths. Existing legacy emulator evidence and host tests are useful but do not cover every historical release.
- Seasonal Routes 101–108 shipped and are protected above. Routes 109–112 shipped in v0.0.65. Lucky Egg balance review, further configuration consolidation, an upstream-update procedure and later Johto research remain unselected roadmap ideas, not established current regressions.

## Bedroom technical continuity

Original-chair colors supersede the unpublished alternate chair shapes. The final Default scenes match the previous original-chair native baseline exactly; color changes affect only upholstery, and PC supports retain their original pixels. Rug/bed/chair selection and Cancel are independent. Poster-on/off checks preserve consoles and female books. Real PC -> Decoration navigation, both PC approaches, off-rug doll placement and actual flash write/clear/load passed.

Signed color vars are verified-unused 0x405C (rug/bed, 0xB400) and 0x405F (original-chair color, 0xCA00). Invalid/legacy values default without writes; unpublished 0xC900 chair-style values also default. No structures, capacities, existing identifiers or readers changed. Existing dolls suppress overlapping new keepsakes; floor reachability and reserved approaches are protected. Preserve menu palettes 13–15 and isolated material palettes. Remaining broader limits: natural story/family traversal, historical save fixtures and Pizza Boy playtests. Never distribute private QA ROMs.

## v0.0.54 recovery continuity

The owner approved preview `619e085b2372219eea858ea8e4b54741ad013a23` with “Perfect, publish!” and asked to resume after interruption. Publication is complete. The interruption preceded the release commit; recovery used an isolated worktree from the saved review branch and preserved the original checkout's untracked design work. The actual publication date is 15 October 2026.

Temporary pre-interruption binaries/logs were cleared. [Recovery fingerprints](qa/option-card-v0.0.54-recovery.json) distinguish retained evidence from fresh verification. Fresh CI and independently decoded live patches matched every retained patch/ROM hash. The fresh natural-boot native captures cover the empty-save New Game menu; all-four-layout controlled checks belong to the retained earlier evidence. Do not imply broader historical-save or Pizza Boy coverage. Original v0.0.53 preview images and the reproducible all-layout native harness remain committed. Continue from the published v0.0.54 source; do not repeat completed bedroom or OPTION-card work. Never commit private QA ROMs.
