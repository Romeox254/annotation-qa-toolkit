import fs from "node:fs";
import { lintCase } from "../qaEngine.js";

const cases = JSON.parse(fs.readFileSync("./fixtures/sample-cases.json", "utf8"));

for (const item of cases) {
  const result = lintCase(item);
  console.log(`\n=== ${result.id} (${result.pass ? "PASS" : "FLAGGED"}) ===`);
  if (result.pass) {
    console.log("  No issues found.");
  } else {
    for (const flag of result.flags) {
      console.log(`  [${flag.severity.toUpperCase()}] ${flag.rule}: ${flag.message}`);
    }
  }
}