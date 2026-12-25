import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

// Copy main LoopCraft Garden app into dist/
fs.cpSync(path.join(rootDir, "app"), distDir, { recursive: true });

// Copy standalone Super Challenges into dist/super-challenges/
fs.cpSync(
  path.join(rootDir, "super-challenges"),
  path.join(distDir, "super-challenges"),
  { recursive: true }
);

console.log("✅ Built static bundle into dist/ (app + super-challenges)");
