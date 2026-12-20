import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line = "Out of office until Monday, teaching my dad smartphones — day 3 of 'the cloud is not weather.' If urgent, call me; he just discovered FaceTime and answers with the phone pressed to his ear.";

for (const target of ["/output/entry.txt", "entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
  } catch {
    // The local fallback above still leaves entry.txt beside main.ts.
  }
}

console.log(line);
