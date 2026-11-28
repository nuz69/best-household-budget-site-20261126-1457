/**
 * main.ts - KasRumah Build Script
 * Copies the app files and screenshots to the output directory and generates dossier.json.
 */
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

console.log(`Building KasRumah dossier into ${outDir}...`);

mkdirSync(outDir, { recursive: true });

// Copy app/
const srcApp = join(__dirname, "app");
const destApp = join(outDir, "app");
if (existsSync(srcApp)) {
  mkdirSync(destApp, { recursive: true });
  cpSync(srcApp, destApp, { recursive: true, force: true });
}

// Copy screenshots/
const srcShots = join(__dirname, "screenshots");
const destShots = join(outDir, "screenshots");
mkdirSync(destShots, { recursive: true });
if (existsSync(srcShots)) {
  cpSync(srcShots, destShots, { recursive: true, force: true });
}

// Build dossier.json
const dossierJson = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

writeFileSync(join(outDir, "dossier.json"), dossierJson);
console.log("KasRumah dossier successfully built!");
