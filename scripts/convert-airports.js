const fs = require("fs");
const path = require("path");

const inputFile = path.join(__dirname, "../data/airports.dat");
const outputFile = path.join(__dirname, "../lib/airports.json");

const lines = fs.readFileSync(inputFile, "utf8").split("\n");

const airports = [];

for (const line of lines) {
  if (!line.trim()) continue;

  const cols = line.split(",");

  const city = cols[2]?.replace(/"/g, "");
  const country = cols[3]?.replace(/"/g, "");
  const airport = cols[1]?.replace(/"/g, "");
  const code = cols[4]?.replace(/"/g, "");

  // Keep only airports with a valid IATA code
  if (!code || code === "\\N") continue;

  airports.push({
    city,
    country,
    airport,
    code,
  });
}

fs.writeFileSync(outputFile, JSON.stringify(airports, null, 2));

console.log(`✅ Converted ${airports.length} airports.`);