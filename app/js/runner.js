/**
 * Sandboxed Challenge Runner
 * - Runs both pure JS Drills and Live DOM Mini-Challenges inside an isolated iframe.
 * - Captures console.log / warn / error output.
 * - Executes test suites against real DOM + user code.
 */

function formatLogArg(arg) {
  if (arg === undefined) return "undefined";
  if (arg === null) return "null";
  if (typeof arg === "string") return arg;
  if (arg instanceof Error) return `${arg.name}: ${arg.message}`;
  try {
    return JSON.stringify(arg, null, 2);
  } catch {
    return String(arg);
  }
}

export function runChallengeInIframe({ challenge, userCode, previewIframe }) {
  return new Promise((resolve) => {
    const logs = [];
    const results = [];

    // Use the visible preview iframe for DOM challenges, or a hidden ephemeral iframe for pure drills
    const isDom = challenge.type === "dom";
    const iframe = isDom ? previewIframe : document.createElement("iframe");
    if (!isDom) {
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }

    const htmlBody = isDom ? challenge.html : `<div id="drill-root"></div>`;
    const cssText = isDom ? challenge.css : "";

    const doc = iframe.contentDocument;
    doc.open();
    doc.write(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body { margin: 0; font-family: system-ui, -apple-system, sans-serif; }
      ${cssText}
    </style>
  </head>
  <body>
    ${htmlBody}
  </body>
</html>`);
    doc.close();

    const win = iframe.contentWindow;

    // Hook console inside iframe
    ["log", "warn", "error"].forEach((level) => {
      win.console[level] = (...args) => {
        logs.push({
          level,
          text: args.map(formatLogArg).join(" "),
        });
      };
    });

    // Execute user code
    let runtimeError = null;
    try {
      win.eval(userCode);
    } catch (err) {
      runtimeError = err;
      logs.push({
        level: "error",
        text: `${err.name}: ${err.message}`,
      });
    }

    const getVar = (name) => {
      try {
        return win.eval(`typeof ${name} !== "undefined" ? ${name} : undefined`);
      } catch {
        return undefined;
      }
    };

    const stripComments = (src) =>
      src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");

    // Run tests
    if (runtimeError) {
      results.push({
        name: "Code compiles & executes without runtime errors",
        passed: false,
        detail: `${runtimeError.name}: ${runtimeError.message}`,
      });
    } else {
      const cleanCode = stripComments(userCode);
      for (const testCase of challenge.tests) {
        try {
          const outcome = testCase.run({
            win,
            doc,
            code: userCode,
            cleanCode,
            getVar,
            logs,
          });
          if (outcome === true) {
            results.push({ name: testCase.name, passed: true });
          } else if (typeof outcome === "string") {
            results.push({ name: testCase.name, passed: false, detail: outcome });
          } else {
            results.push({
              name: testCase.name,
              passed: false,
              detail: testCase.failMessage || "Assertion failed.",
            });
          }
        } catch (testErr) {
          results.push({
            name: testCase.name,
            passed: false,
            detail: `${testErr.name}: ${testErr.message}`,
          });
        }
      }
    }

    if (!isDom && iframe.parentNode) {
      iframe.parentNode.removeChild(iframe);
    }

    const allPassed = results.length > 0 && results.every((r) => r.passed);
    resolve({ allPassed, results, logs, runtimeError });
  });
}
