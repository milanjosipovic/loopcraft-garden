import vm from "node:vm";
import { MODULES } from "../app/js/modules/registry.js";

const stripComments = (src) =>
  src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");

function runDrill(challenge, code) {
  const sandbox = {
    console: { log() {}, warn() {}, error() {} },
  };
  const ctx = vm.createContext(sandbox);
  vm.runInContext(code, ctx);
  const getVar = (name) => {
    try {
      return vm.runInContext(
        `typeof ${name} !== "undefined" ? ${name} : undefined`,
        ctx
      );
    } catch {
      return undefined;
    }
  };
  const cleanCode = stripComments(code);
  return challenge.tests.map((t) => {
    try {
      const res = t.run({ win: sandbox, doc: null, code, cleanCode, getVar, logs: [] });
      return { name: t.name, passed: res === true, detail: typeof res === "string" ? res : "" };
    } catch (err) {
      return { name: t.name, passed: false, detail: err.message };
    }
  });
}

let failures = 0;
let drillCount = 0;
let domCount = 0;

for (const mod of MODULES) {
  console.log(`\nChecking ${mod.title} (${mod.topics.length} topics, ${mod.superChallenges.length} super challenges)`);
  for (const topic of mod.topics) {
    for (const ch of topic.challenges) {
      if (!ch.hints || ch.hints.length !== 3) {
        console.error(`❌ ${ch.id}: expected 3 hints, got ${ch.hints?.length}`);
        failures++;
      }
      if (!ch.solution) {
        console.error(`❌ ${ch.id}: missing reference solution`);
        failures++;
      }

      if (ch.type === "drill") {
        drillCount++;
        const solRes = runDrill(ch, ch.solution);
        const failedSol = solRes.filter((r) => !r.passed);
        if (failedSol.length > 0) {
          console.error(`❌ SOLUTION FAILED for ${ch.id}:`, failedSol);
          failures++;
        }

        const starterRes = runDrill(ch, ch.starterCode);
        if (starterRes.every((r) => r.passed)) {
          console.error(`❌ STARTER CODE ALREADY PASSES for ${ch.id}!`);
          failures++;
        }
      } else {
        domCount++;
        // Syntax check solution & starter for DOM challenges
        try {
          new vm.Script(ch.solution);
          new vm.Script(ch.starterCode);
        } catch (err) {
          console.error(`❌ Syntax error in DOM challenge ${ch.id}: ${err.message}`);
          failures++;
        }
      }
    }
  }
}

console.log(`\nChecked ${drillCount} JS drills (executed) + ${domCount} DOM challenges (syntax verified).`);
if (failures > 0) {
  console.error(`\n❌ ${failures} failure(s) detected.`);
  process.exit(1);
} else {
  console.log(`\n✅ ALL CURRICULUM CHECKS PASSED!`);
}
