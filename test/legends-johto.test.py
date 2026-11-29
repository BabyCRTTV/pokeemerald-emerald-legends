"""Regression coverage for the first Johto chapter and its existing-save identifiers."""
import json
import re
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def read_json(path):
    return json.loads((ROOT / path).read_text())


def map_data(name):
    return read_json(f"data/maps/{name}/map.json")


# Map group 77 follows the previously published maps. Preserve existing map IDs and the review build’s
# appended map order, including interiors and connection-only routes.
EXPECTED_ORDER = """
Route22 IndigoGate Route26 Route27East TohjoFalls Route27West NewBarkTown
Route29 CherrygroveCity Route30 Route31 VioletCity ElmsLab WindkeepersHouse
GardenHouse GuidesHouse HarborHouse Academy KilnHouse SproutTower
CherrygroveCenter VioletCenter CherrygroveMart VioletMart VioletGym Route32
UnionCave Route33 AzaleaTown SlowpokeWell AzaleaGym ApricornWorkshop
AzaleaCenter AzaleaMart Route32Center SproutTowerBelfry
""".split()

def check_maps():
    groups = read_json("data/maps/map_groups.json")
    assert groups["group_order"][77] == "gMapGroup_LegendsJohto"
    names = groups["gMapGroup_LegendsJohto"]
    old_maps = EXPECTED_ORDER + """
    IlexForest Route34 GoldenrodCity Route34DayCare GoldenrodCenter
    GoldenrodFlorist GoldenrodHerbalist GoldenrodBikeShop
    GoldenrodRadioSquare GoldenrodGym GoldenrodStudio
    """.split()
    assert names[:len(old_maps)] == ["LegendsJohto_" + name for name in old_maps]
    assert len(names) == len(set(names)) == 117
    areas = {area["id"]: area for area in map(map_data, names + ["LegendsKanto_ViridianCity"])}
    layouts = {item["id"]: item for item in read_json("data/layouts/layouts.json")["layouts"]}
    opposite = {"left": "right", "right": "left", "up": "down", "down": "up"}
    links = {}
    for name in names:
        area = map_data(name)
        layout = layouts[area["layout"]]
        width, height = layout["width"], layout["height"]
        blocks = struct.unpack(f"<{width * height}H", (ROOT / layout["blockdata_filepath"]).read_bytes())
        bw = layout.get("border_width", 2)
        bh = layout.get("border_height", 2)
        assert (ROOT / layout["border_filepath"]).stat().st_size == 2 * bw * bh
        actors = {(entry["x"], entry["y"]) for entry in area["object_events"]}
        resume_tiles = ROOT / "data/layouts" / name / "resume.bin"
        entries = resume_tiles.read_bytes()
        assert entries
        for position, in struct.iter_unpack("<H", entries):
            x, y = position & 0xFF, position >> 8
            assert 0 <= x < width and 0 <= y < height, (name, x, y)
            assert blocks[y * width + x] & 0xC00 == 0 and (x, y) not in actors, (name, x, y)
        neighbors = {link["map"] for link in (area["connections"] or [])}
        for connection in area["connections"] or []:
            other = areas[connection["map"]]
            reverse = {"map": area["id"], "offset": -connection["offset"],
                       "direction": opposite[connection["direction"]]}
            assert reverse in (other["connections"] or []), (name, connection)
        for door in area["warp_events"]:
            destination = areas[door["dest_map"]]
            target = destination["warp_events"][int(door["dest_warp_id"])]
            assert target["dest_map"] == area["id"], (name, door)
            assert 0 <= door["x"] < width and 0 <= door["y"] < height, (name, door)
            neighbors.add(door["dest_map"])
        links[area["id"]] = neighbors

    first = map_data(names[0])["id"]
    reachable = {first}
    remaining = [first]
    while remaining:
        for target in links.get(remaining.pop(), ()):
            if target not in reachable:
                reachable.add(target)
                remaining.append(target)
    assert reachable == areas.keys(), sorted(areas.keys() - reachable)


def check_encounters():
    paths = read_json("src/data/wild_encounters.json")["wild_encounter_groups"][0]["encounters"]
    johto = [entry for entry in paths if entry["map"].startswith("MAP_LEGENDS_JOHTO_")]
    assert len(johto) == 53 and len({entry["map"] for entry in johto}) == 53
    for entry in johto:
        for method, slots in (("land_mons", 12), ("water_mons", 5), ("fishing_mons", 10)):
            if method in entry:
                assert len(entry[method]["mons"]) == slots, (entry["map"], method)


def check_progress():
    trainer_flags = (ROOT / "include/legends_trainer_flags.h").read_text()
    events = (ROOT / "data/scripts/legends_johto.inc").read_text()
    outcomes = {"WREN": "ZEPHYR_BADGE", "RUE": "HIVE_BADGE", "CASS": "PLAIN_BADGE", **{n: n + "_WON" for n in ("PIP", "LEN", "KIT", "MOSS", "FERN")}}
    for name, flag in outcomes.items():
        assert re.search(rf"case TRAINER_LEGENDS_JOHTO_{name}:\s*return FLAG_JOHTO_{flag};", trainer_flags)
        assert f"trainerbattle_single TRAINER_LEGENDS_JOHTO_{name}," in events
    for checkpoint in ("ELM_SURVEY", "TIDE_READING", "BELL_READING", "SURVEY_RETURNED"):
        assert events.count(f"setflag FLAG_JOHTO_{checkpoint}") == 1
    assert "goto_if_unset FLAG_JOHTO_ZEPHYR_BADGE, Johto_RueGate" in events


if __name__ == "__main__":
    check_maps()
    check_progress()
    check_encounters()
    print("Verified Johto map IDs, layout bounds, save destinations, reciprocal travel, trainer gates and encounter slots.")
