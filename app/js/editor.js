import { highlightJS } from "./highlighter.js";

/**
 * Creates a clean interactive JS editor with line numbers, syntax highlight overlay,
 * Tab/Shift+Tab indentation, auto-indent on Enter, and Ctrl/Cmd+Enter run shortcut.
 */
export function mountCodeEditor(container, { initialCode, onChange, onRun }) {
  container.innerHTML = `
    <div class="line-numbers" aria-hidden="true">1</div>
    <div class="editor-stack">
      <pre class="editor-highlight" aria-hidden="true"></pre>
      <textarea
        class="editor-textarea"
        spellcheck="false"
        autocomplete="off"
        autocorrect="off"
        autocapitalize="off"
        aria-label="JavaScript Code Editor"
      ></textarea>
    </div>
  `;

  const lineNumbers = container.querySelector(".line-numbers");
  const highlightEl = container.querySelector(".editor-highlight");
  const textarea = container.querySelector(".editor-textarea");

  function syncVisuals() {
    const val = textarea.value;
    highlightEl.innerHTML = highlightJS(val);
    const lines = val.split("\n").length;
    let nums = "";
    for (let i = 1; i <= lines; i++) {
      nums += i + "\n";
    }
    lineNumbers.textContent = nums;
  }

  function syncScroll() {
    highlightEl.scrollTop = textarea.scrollTop;
    highlightEl.scrollLeft = textarea.scrollLeft;
    lineNumbers.scrollTop = textarea.scrollTop;
  }

  textarea.value = initialCode || "";
  syncVisuals();

  textarea.addEventListener("input", () => {
    syncVisuals();
    onChange?.(textarea.value);
  });

  textarea.addEventListener("scroll", syncScroll);

  textarea.addEventListener("keydown", (e) => {
    // Ctrl+Enter / Cmd+Enter to run tests
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      onRun?.(textarea.value);
      return;
    }

    // Tab indentation
    if (e.key === "Tab") {
      e.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const value = textarea.value;

      if (e.shiftKey) {
        const lineStart = value.lastIndexOf("\n", start - 1) + 1;
        if (value.slice(lineStart, lineStart + 2) === "  ") {
          textarea.value = value.slice(0, lineStart) + value.slice(lineStart + 2);
          textarea.selectionStart = Math.max(lineStart, start - 2);
          textarea.selectionEnd = Math.max(lineStart, end - 2);
        }
      } else {
        textarea.value = value.slice(0, start) + "  " + value.slice(end);
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }
      syncVisuals();
      onChange?.(textarea.value);
      return;
    }

    // Preserve indentation on Enter
    if (e.key === "Enter") {
      const start = textarea.selectionStart;
      const value = textarea.value;
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const currentLine = value.slice(lineStart, start);
      const indentMatch = currentLine.match(/^\s*/);
      let indent = indentMatch ? indentMatch[0] : "";
      if (currentLine.trimEnd().endsWith("{")) {
        indent += "  ";
      }
      if (indent) {
        e.preventDefault();
        const end = textarea.selectionEnd;
        textarea.value = value.slice(0, start) + "\n" + indent + value.slice(end);
        textarea.selectionStart = textarea.selectionEnd = start + 1 + indent.length;
        syncVisuals();
        onChange?.(textarea.value);
      }
    }
  });

  return {
    getValue: () => textarea.value,
    setValue: (code) => {
      textarea.value = code;
      syncVisuals();
      syncScroll();
    },
    focus: () => textarea.focus(),
  };
}
