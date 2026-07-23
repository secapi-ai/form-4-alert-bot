const ticker = process.argv.includes("--ticker") ? process.argv[process.argv.indexOf("--ticker") + 1] : "NVDA"
const apiKey = process.env.SECAPI_API_KEY
const baseUrl = process.env.SECAPI_BASE_URL || "https://api.secapi.ai"
if (!apiKey) throw new Error("Set SECAPI_API_KEY in .env before running this example.")

const params = new URLSearchParams({
  ticker,
  form: "4",
  dateFrom: "2024-01-01",
  limit: "10",
})
const response = await fetch(`${baseUrl}/v1/filings?${params}`, {
  headers: { "x-api-key": apiKey },
})

if (!response.ok) throw new Error(`Filing search failed: ${response.status} ${await response.text()}`)
const filings = await response.json()

console.log(`Recent Form 4 filings for ${ticker}`)
for (const filing of filings.data ?? []) {
  console.log(`${filing.filedAt} ${filing.companyName} ${filing.accessionNumber} ${filing.filingUrl}`)
}

console.log("\nNext: enrich each accession with transaction details and route material alerts to Slack, email, or your agent queue.")
