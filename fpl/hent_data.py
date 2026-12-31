"""Henter poeng per runde for en klassisk FPL-liga og lagrer dem i fpl/data.json.

Kjøres av GitHub Actions (.github/workflows/fpl.yml), men kan også kjøres lokalt:
    python fpl/hent_data.py            # bruker LIGA_ID under
    python fpl/hent_data.py 573629     # eller en annen liga
"""
import json
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen

LIGA_ID = int(sys.argv[1]) if len(sys.argv) > 1 else 573629
API = "https://fantasy.premierleague.com/api"
UT = Path(__file__).with_name("data.json")
HEADERS = {"User-Agent": "Mozilla/5.0 (BB-Podden FPL-side; github.com/Tinobat/bbpodden.spill)"}


def hent(sti, forsok=4):
    for i in range(forsok):
        try:
            with urlopen(Request(f"{API}/{sti}", headers=HEADERS), timeout=30) as r:
                return json.load(r)
        except Exception as e:  # FPL svarer av og til med 503 rundt deadline
            if i == forsok - 1:
                raise
            print(f"  feil på {sti}: {e} – prøver igjen")
            time.sleep(3 * (i + 1))


def main():
    gammel = json.loads(UT.read_text("utf-8")) if UT.exists() else {}
    kaptein_cache = {
        str(m["id"]): {str(gw["gw"]): gw.get("kaptein") for gw in m["runder"] if gw.get("kaptein")}
        for m in gammel.get("managere", [])
    }

    boot = hent("bootstrap-static/")
    spillere = {p["id"]: p["web_name"] for p in boot["elements"]}
    runder_info = {
        e["id"]: {
            "gw": e["id"],
            "snitt": e.get("average_entry_score"),
            "hoyest": e.get("highest_score"),
            "ferdig": bool(e.get("finished")),
            "naa": bool(e.get("is_current")),
        }
        for e in boot["events"]
    }
    startet = [g for g, e in runder_info.items() if e["ferdig"] or e["naa"]]
    naa = max(startet) if startet else 0

    # Alle lag i ligaen (50 per side)
    lag, side, liga_navn = [], 1, ""
    while True:
        s = hent(f"leagues-classic/{LIGA_ID}/standings/?page_standings={side}")
        liga_navn = s["league"]["name"]
        lag += s["standings"]["results"]
        if not s["standings"]["has_next"]:
            break
        side += 1
    print(f"{liga_navn}: {len(lag)} lag, runde {naa}")

    live_cache = {}

    def kapteinspoeng(gw, element):
        if gw not in live_cache:
            live = hent(f"event/{gw}/live/")
            live_cache[gw] = {el["id"]: el["stats"]["total_points"] for el in live["elements"]}
        return live_cache[gw].get(element, 0)

    managere = []
    for l in lag:
        eid = l["entry"]
        h = hent(f"entry/{eid}/history/")
        chips = {c["event"]: c["name"] for c in h.get("chips", [])}
        runder = []
        for r in h["current"]:
            gw = r["event"]
            rad = {
                "gw": gw,
                "poeng": r["points"],
                "minus": r["event_transfers_cost"],
                "bytter": r["event_transfers"],
                "benk": r["points_on_bench"],
                "total": r["total_points"],
                "overall": r.get("overall_rank"),
                "chip": chips.get(gw),
            }
            # Kaptein: hentes én gang for ferdige runder, på nytt for runden som pågår
            cache = kaptein_cache.get(str(eid), {}).get(str(gw))
            if cache and runder_info.get(gw, {}).get("ferdig"):
                rad["kaptein"] = cache
            else:
                try:
                    p = hent(f"entry/{eid}/event/{gw}/picks/")
                    k = next(x for x in p["picks"] if x["is_captain"])
                    rad["kaptein"] = {
                        "navn": spillere.get(k["element"], "?"),
                        "poeng": kapteinspoeng(gw, k["element"]) * k["multiplier"],
                        "x": k["multiplier"],
                    }
                    time.sleep(0.05)
                except Exception as e:
                    print(f"  fant ikke kaptein for {eid} runde {gw}: {e}")
            runder.append(rad)
        # Runden som pågår: historikken henger etter og kan være innbyrdes motstridende
        # (poeng og total oppdateres ikke samtidig). Regn derfor rundens poeng ut fra
        # ligatabellens live-total minus totalen etter forrige runde, som alltid er riktig.
        if runder and runder[-1]["gw"] == naa and l.get("total") is not None:
            forrige = runder[-2]["total"] if len(runder) > 1 else 0
            runder[-1]["poeng"] = l["total"] - forrige + runder[-1]["minus"]
            runder[-1]["total"] = l["total"]
        # Kontroll: summen av rundene skal alltid bli totalen
        sum_ = 0
        for r in runder:
            sum_ += r["poeng"] - r["minus"]
            if sum_ != r["total"]:
                print(f"  ADVARSEL: {l['player_name']} runde {r['gw']}: sum {sum_} != total {r['total']}")
                sum_ = r["total"]
        managere.append({
            "id": eid,
            "navn": l["player_name"],
            "lag": l["entry_name"],
            "runder": runder,
        })
        time.sleep(0.15)

    data = {
        "liga": {"id": LIGA_ID, "navn": liga_navn},
        "naavaerende_runde": naa,
        "runder": [runder_info[g] for g in sorted(runder_info) if g <= naa],
        "managere": managere,
    }
    # Skriv bare når noe faktisk er endret, så repoen ikke fylles med tomme commits
    uten_tid = {k: v for k, v in gammel.items() if k != "oppdatert"}
    if uten_tid == data:
        print("Ingen endringer.")
        return
    data["oppdatert"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
    UT.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), "utf-8")
    print(f"Lagret {UT}")


if __name__ == "__main__":
    main()
