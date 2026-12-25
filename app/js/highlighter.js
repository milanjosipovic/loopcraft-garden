const KEYWORDS = new Set([
  "const", "let", "var", "function", "return", "if", "else", "for", "of", "in",
  "while", "do", "break", "continue", "switch", "case", "default", "new",
  "typeof", "instanceof", "try", "catch", "finally", "throw", "import", "export",
  "from", "class", "extends", "async", "await"
]);

const BOOLEANS = new Set(["true", "false", "null", "undefined", "NaN", "Infinity"]);

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Lightweight single-pass JS tokenizer for crisp editor syntax highlighting.
 */
export function highlightJS(code) {
  let out = "";
  let i = 0;
  const len = code.length;

  while (i < len) {
    const ch = code[i];
    const next = code[i + 1];

    // Line comment
    if (ch === "/" && next === "/") {
      const end = code.indexOf("\n", i);
      const slice = end === -1 ? code.slice(i) : code.slice(i, end);
      out += `<span class="tok-com">${escapeHtml(slice)}</span>`;
      i += slice.length;
      continue;
    }

    // Block comment
    if (ch === "/" && next === "*") {
      const end = code.indexOf("*/", i + 2);
      const slice = end === -1 ? code.slice(i) : code.slice(i, end + 2);
      out += `<span class="tok-com">${escapeHtml(slice)}</span>`;
      i += slice.length;
      continue;
    }

    // Strings & template literals
    if (ch === '"' || ch === "'" || ch === "`") {
      const quote = ch;
      let j = i + 1;
      while (j < len) {
        if (code[j] === "\\") {
          j += 2;
          continue;
        }
        if (code[j] === quote) {
          j++;
          break;
        }
        j++;
      }
      const slice = code.slice(i, j);
      out += `<span class="tok-str">${escapeHtml(slice)}</span>`;
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < len && /[0-9._]/.test(code[j])) j++;
      out += `<span class="tok-num">${escapeHtml(code.slice(i, j))}</span>`;
      i = j;
      continue;
    }

    // Identifiers & keywords
    if (/[a-zA-Z_$]/.test(ch)) {
      let j = i + 1;
      while (j < len && /[a-zA-Z0-9_$]/.test(code[j])) j++;
      const word = code.slice(i, j);
      if (KEYWORDS.has(word)) {
        out += `<span class="tok-kw">${word}</span>`;
      } else if (BOOLEANS.has(word)) {
        out += `<span class="tok-bool">${word}</span>`;
      } else if (code[j] === "(") {
        out += `<span class="tok-fn">${escapeHtml(word)}</span>`;
      } else {
        out += escapeHtml(word);
      }
      i = j;
      continue;
    }

    out += escapeHtml(ch);
    i++;
  }

  return out + "\n";
}
