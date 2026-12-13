import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Superb thumbs and sunsets, but upkeep absurd: refuel thrice daily, recharge nightly, floss built-in cutlery, and tech support is Mum saying drink water — ★★☆☆☆";
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
console.log(entry);
