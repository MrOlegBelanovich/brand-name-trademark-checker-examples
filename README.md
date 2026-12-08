# Brand Name & Trademark Checker — examples

Ready-to-run examples for the [Brand Name & Trademark Checker](https://apify.com/wh_kong/brand-name-trademark-checker) on Apify: check whether a brand name is taken as a US trademark (USPTO: identical, look-alike, sound-alike and near spellings), an EU trademark (EUIPO), a well-known brand, a domain, a UK or global company (Companies House, GLEIF) or a social handle, and get a plain-English verdict with a 0–100 risk score.

This repository holds examples and pictures only. The Actor runs on Apify; you need a free Apify account and its API token.

![Brand name and trademark report: three names ranked by risk, with the .com status of each](images/brand-name-trademark-report-overview.png)

## What you get

Each name comes back as one record with a verdict (`low-risk`, `risky`, `high-risk` or `unknown`), a 0–100 risk score, the reasons in plain English, the similar trademarks labelled `blocking`, `notable` or `weak`, domains, companies and, on request, social and developer handles. Each run also saves a printable HTML report.

![A risky name: the closest US trademark sounds the same and covers the same Nice class](images/trademark-conflicts-risky-name.png)

`screen` mode filters hundreds of ideas in one run and ranks them best first:

![Bulk screening of 30 AI-generated names: 8 low risk, 11 risky, 11 high risk](images/bulk-brand-name-screening-30-names.png)

A short walk through the report:

![Walk through the report: overview, a risky name with its trademark conflicts and domains, a high-risk name](images/brand-name-report-walkthrough.gif)

## Examples

| File | What it does |
|---|---|
| [`examples/curl.sh`](examples/curl.sh) | Runs one input file with `curl` and prints the records |
| [`examples/screen-then-full.mjs`](examples/screen-then-full.mjs) | Node.js 18+, no dependencies: screens 8 ideas, then deep-checks the 3 best |
| [`examples/screen_then_full.py`](examples/screen_then_full.py) | The same in Python, standard library only |
| [`examples/mcp-config.json`](examples/mcp-config.json) | MCP client configuration for Claude, ChatGPT, Cursor and other MCP clients |
| [`examples/inputs/`](examples/inputs) | The inputs of the ten example tasks on the Actor's Store page |

Set your token first: `export APIFY_TOKEN=...` (Apify Console → Settings → API & Integrations).

```sh
sh examples/curl.sh examples/inputs/check-if-startup-name-is-taken.json
node examples/screen-then-full.mjs
python examples/screen_then_full.py
```

The examples call Apify's synchronous endpoint `run-sync-get-dataset-items`, which waits up to 300 seconds: a `screen` of 1,000 names fits, a `full` check should stay at about 30 names per call. `maxTotalChargeUsd` caps the cost of each run (Apify's minimum is $0.20).

### Example inputs

| Input | Scenario | Mode |
|---|---|---|
| [`check-if-startup-name-is-taken`](examples/inputs/check-if-startup-name-is-taken.json) | Startup name: USPTO classes 9 and 42, companies, five domain zones, safer variations | `full` |
| [`screen-brand-name-ideas-in-bulk`](examples/inputs/screen-brand-name-ideas-in-bulk.json) | 25 coffee brand ideas in one run | `screen` |
| [`screen-ai-generated-brand-names`](examples/inputs/screen-ai-generated-brand-names.json) | 30 names from an AI name generator, compact records for agents | `screen` |
| [`clothing-brand-name-trademark-check`](examples/inputs/clothing-brand-name-trademark-check.json) | Clothing brand, Nice class 25 | `full` |
| [`amazon-brand-name-trademark-check`](examples/inputs/amazon-brand-name-trademark-check.json) | Brand for Amazon Brand Registry: USPTO and EUIPO, class 21 | `full` |
| [`us-eu-trademark-check-uspto-euipo`](examples/inputs/us-eu-trademark-check-uspto-euipo.json) | Skincare brand in the US and the EU | `full` |
| [`uk-company-name-availability-check`](examples/inputs/uk-company-name-availability-check.json) | UK company name: Companies House, GLEIF, .co.uk | `full` |
| [`check-app-name-before-launch`](examples/inputs/check-app-name-before-launch.json) | App name: trademarks, domains, GitHub, npm, social handles | `full` |
| [`find-available-com-domains`](examples/inputs/find-available-com-domains.json) | 20 ideas, which .com domains are free | `domains-only` |
| [`check-username-availability-social-networks`](examples/inputs/check-username-availability-social-networks.json) | Usernames on 12 social networks and developer platforms | `handles` |

## Use with AI agents (MCP)

Add [`examples/mcp-config.json`](examples/mcp-config.json) to your MCP client with your token, then ask, for example: *"Suggest 20 names for a budgeting app, screen them with the brand name checker, and run a full check on the best three."* Pass `outputFormat: "compact"` to keep the agent's context small.

## No-code tools (n8n, Make, Zapier)

Use an HTTP request step:

- Method `POST`, URL `https://api.apify.com/v2/acts/wh_kong~brand-name-trademark-checker/run-sync-get-dataset-items?maxTotalChargeUsd=1`
- Header `Authorization: Bearer <your Apify token>`, body type JSON, body: one of the files in `examples/inputs/`
- The response is a JSON array with one record per name.

Apify also has its own integrations for these tools.

## Pricing

Pay per event, Free plan prices: $0.005 per screened name ($5 for 1,000), about $0.10 for a full check of one name with US trademarks and two company registers. Paid Apify plans get 10–30% off. A source that fails is never charged. Full price list on the [Store page](https://apify.com/wh_kong/brand-name-trademark-checker).

## Limits

Trademarks are searched in the US (USPTO) and the EU (EUIPO) only. UK trademarks, the national registers of EU countries and US state and common-law marks are not covered. The EU search finds identical marks and marks that contain the name, without sound-alikes.

## Not legal advice

The results are a preliminary screening, not legal advice. Consult a trademark attorney before you file or launch.

## License

The examples in this repository are released under the [MIT License](LICENSE). The Actor itself is a paid service on Apify.
