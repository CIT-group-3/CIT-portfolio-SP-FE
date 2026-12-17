// Copies the shared API types from the backend (CIT-portfolio-SP-BE) into
// src/types/api.ts. Usage: npm run sync:dto [-- <branch>]  (default: main)
import { mkdir, writeFile } from "node:fs/promises";

const ref = process.argv[2] ?? "main";
const url = `https://raw.githubusercontent.com/CIT-group-3/CIT-portfolio-SP-BE/${ref}/src/dto/api.ts`;

const res = await fetch(url);

if (!res.ok) {
  console.error(`Could not download ${url} (HTTP ${res.status})`);
  process.exit(1);
}

const header =
  "// Copied from CIT-portfolio-SP-BE/src/dto/api.ts by `npm run sync:dto`.\n" +
  "// Do not edit here: change the backend file and sync again.\n\n";

await mkdir("src/types", { recursive: true });
await writeFile("src/types/api.ts", header + (await res.text()));
console.log(`Updated src/types/api.ts from SP-BE (${ref})`);
