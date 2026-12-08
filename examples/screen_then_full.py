"""Screen many name ideas cheaply, then deep-check the best ones.

Python 3.8+, standard library only. Usage: APIFY_TOKEN=... python examples/screen_then_full.py
"""
import json
import os
import urllib.request

ACTOR = "wh_kong~brand-name-trademark-checker"
TOKEN = os.environ.get("APIFY_TOKEN")
if not TOKEN:
    raise SystemExit("Set APIFY_TOKEN (Apify Console > Settings > API & Integrations).")


def run(actor_input, max_total_charge_usd):
    """Run the Actor synchronously (up to 300 s) and return its dataset items."""
    url = (f"https://api.apify.com/v2/acts/{ACTOR}/run-sync-get-dataset-items"
           f"?maxTotalChargeUsd={max_total_charge_usd}")
    req = urllib.request.Request(
        url,
        data=json.dumps(actor_input).encode(),
        headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=320) as res:
        return json.load(res)


ideas = ["Tidequill", "Northstar", "Lumoquay", "Brightpath", "Orbitly", "Cindertrail", "Stackwell", "Pixelharbor"]
product = {"productDescription": "Project management software for small teams", "niceClasses": [9, 42]}

# Step 1: screen every idea ($0.005 per name on the Free plan).
screened = run({"names": ideas, "mode": "screen", "outputFormat": "compact", **product}, 0.5)
for r in screened:
    print(f"{r['rank']}. {r['name']}: {r['verdict']} ({r['riskScore']}), .com {r['com']}")

# Step 2: full check of the three best names (about $0.10 per name).
finalists = [r["name"] for r in screened if r["verdict"] != "high-risk"][:3]
if finalists:
    checked = run({"names": finalists, "mode": "full", "tlds": ["com", "io", "ai"], **product}, 1)
    for r in checked:
        print(f"\n{r['name']}: {r['verdict']} ({r['riskScore']})\n  {r['summary']}")
