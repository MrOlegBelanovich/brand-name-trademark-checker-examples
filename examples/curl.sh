#!/bin/sh
# Run one of the example inputs and print the records. Usage: APIFY_TOKEN=... sh examples/curl.sh [input file]
INPUT="${1:-examples/inputs/screen-brand-name-ideas-in-bulk.json}"
curl -s -X POST \
  "https://api.apify.com/v2/acts/wh_kong~brand-name-trademark-checker/run-sync-get-dataset-items?maxTotalChargeUsd=1" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  --data-binary "@$INPUT"
