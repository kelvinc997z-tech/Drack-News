import datetime as dt
from pathlib import Path
import json
from master_agent import WIB, Journal, release, utc_now, graph, IG
now=utc_now()
day=dt.date(2026,12,28)
assert now.astimezone(WIB).date()==day
assert now.astimezone(WIB).hour>=15
draft=json.loads(Path("btc-recap-voice/extra.json").read_text())
journal=Journal()
assert journal.data["posts"].get("2026-12-28:news",{}).get("status")=="published"
entry,message=release(journal,draft,day,dt.date(2026,12,23),now,"extra")
print(message,flush=True)
assert entry.get("status")=="published",entry.get("status")
print(json.dumps({k:entry[k] for k in ("id","published_at","story_id")}))
print(graph(entry["id"],fields="permalink")["permalink"])
