// Screen many name ideas cheaply, then deep-check the best ones.
// Node.js 18+, no dependencies. Usage: APIFY_TOKEN=... node examples/screen-then-full.mjs
const ACTOR = 'wh_kong~brand-name-trademark-checker';
const token = process.env.APIFY_TOKEN;
if (!token) throw new Error('Set APIFY_TOKEN (Apify Console > Settings > API & Integrations).');

// Runs the Actor synchronously (up to 300 s) and returns its dataset items.
async function run(input, maxTotalChargeUsd) {
  const url = `https://api.apify.com/v2/acts/${ACTOR}/run-sync-get-dataset-items?maxTotalChargeUsd=${maxTotalChargeUsd}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res.json();
}

const ideas = ['Tidequill', 'Northstar', 'Lumoquay', 'Brightpath', 'Orbitly', 'Cindertrail', 'Stackwell', 'Pixelharbor'];
const product = { productDescription: 'Project management software for small teams', niceClasses: [9, 42] };

// Step 1: screen every idea ($0.005 per name on the Free plan).
const screened = await run({ names: ideas, mode: 'screen', outputFormat: 'compact', ...product }, 0.5);
for (const r of screened) console.log(`${r.rank}. ${r.name}: ${r.verdict} (${r.riskScore}), .com ${r.com}`);

// Step 2: full check of the three best names (about $0.10 per name).
const finalists = screened.filter((r) => r.verdict !== 'high-risk').slice(0, 3).map((r) => r.name);
if (finalists.length === 0) process.exit(0);
const checked = await run({ names: finalists, mode: 'full', tlds: ['com', 'io', 'ai'], ...product }, 1);
for (const r of checked) console.log(`\n${r.name}: ${r.verdict} (${r.riskScore})\n  ${r.summary}`);
