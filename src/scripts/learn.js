(() => {
  const EXAMPLES = {
    html: {
      name: "HTML",
      title: "HTML example",
      learn: "Learn HTML",
      reference: "HTML Reference",
      certificate: "HTML Certificate",
      cardId: "lang-html",
      code: [
        { cls: "code-gray", text: "<!DOCTYPE html>\n" },
        { cls: "code-pink", text: "<html>\n<head>\n<title>" },
        { cls: "code-black", text: "HTML Tutorial" },
        { cls: "code-pink", text: "</title>\n</head>\n<body>\n\n<h1>" },
        { cls: "code-black", text: "This is a heading" },
        { cls: "code-pink", text: "</h1>\n<p>" },
        { cls: "code-black", text: "This is a paragraph." },
        { cls: "code-pink", text: "</p>\n\n</body>\n</html>" },
      ],
      playgroundMode: "html",
      playgroundLabel: "INDEX.HTML",
      playgroundCode: `<!DOCTYPE html>
<html>
<head>
  <title>HTML Tutorial</title>
  <style>
    body { font-family: "Segoe UI", Arial, sans-serif; padding: 24px; color: #161c24; }
    h1 { color: #04aa6d; }
  </style>
</head>
<body>

  <h1>This is a heading</h1>
  <p>This is a paragraph. Edit this HTML and click Run!</p>

</body>
</html>`,
    },
    css: {
      name: "CSS",
      title: "CSS example",
      learn: "Learn CSS",
      reference: "CSS Reference",
      certificate: "CSS Certificate",
      cardId: "lang-css",
      code: [
        { cls: "code-pink", text: "body" },
        { cls: "code-black", text: " {\n  " },
        { cls: "code-attr", text: "background-color" },
        { cls: "code-black", text: ": " },
        { cls: "code-val", text: "lightblue" },
        { cls: "code-black", text: ";\n}\n\n" },
        { cls: "code-pink", text: "h1" },
        { cls: "code-black", text: " {\n  " },
        { cls: "code-attr", text: "color" },
        { cls: "code-black", text: ": " },
        { cls: "code-val", text: "white" },
        { cls: "code-black", text: ";\n  " },
        { cls: "code-attr", text: "text-align" },
        { cls: "code-black", text: ": " },
        { cls: "code-val", text: "center" },
        { cls: "code-black", text: ";\n}" },
      ],
      playgroundMode: "html",
      playgroundLabel: "HTML + CSS",
      playgroundCode: `<!DOCTYPE html>
<html>
<head>
<style>
body {
  background-color: lightblue;
  font-family: "Segoe UI", Arial, sans-serif;
  padding: 28px;
}

h1 {
  color: white;
  text-align: center;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

p {
  text-align: center;
  color: #1e293b;
  font-size: 18px;
}
</style>
</head>
<body>

<h1>My First CSS Example</h1>
<p>Change the background-color or heading color and click Run!</p>

</body>
</html>`,
    },
    js: {
      name: "JavaScript",
      title: "JavaScript example",
      learn: "Learn JavaScript",
      reference: "JavaScript Reference",
      certificate: "JavaScript Certificate",
      cardId: "lang-js",
      code: [
        { cls: "code-pink", text: "function " },
        { cls: "code-black", text: "greet(name) {\n  " },
        { cls: "code-pink", text: "return " },
        { cls: "code-val", text: "`Hello, ${name}!`" },
        { cls: "code-black", text: ";\n}\n\n" },
        { cls: "code-gray", text: "// Output to the browser console\n" },
        { cls: "code-black", text: "console.log(greet(" },
        { cls: "code-val", text: '"W3Schools"' },
        { cls: "code-black", text: "));" },
      ],
      playgroundMode: "js",
      playgroundLabel: "SCRIPT.JS",
      playgroundCode: `function greet(name) {
  return \`Hello, \${name}!\`;
}

// Output to the sandboxed console below
console.log(greet("W3Schools"));
console.log("2 + 2 =", 2 + 2);`,
    },
    python: {
      name: "Python",
      title: "Python example",
      learn: "Learn Python",
      reference: "Python Reference",
      certificate: "Python Certificate",
      cardId: "lang-python",
      code: [
        { cls: "code-gray", text: "# Check if 5 is greater than 2\n" },
        { cls: "code-pink", text: "if " },
        { cls: "code-black", text: "5 > 2:\n  " },
        { cls: "code-attr", text: "print" },
        { cls: "code-black", text: "(" },
        { cls: "code-val", text: '"Five is greater than two!"' },
        { cls: "code-black", text: ")" },
      ],
      playgroundMode: "python",
      playgroundLabel: "MAIN.PY (SIMULATED)",
      playgroundCode: `# Check if 5 is greater than 2
if 5 > 2:
  print("Five is greater than two!")
print("Welcome to Python on W3Schools!")`,
    },
    sql: {
      name: "SQL",
      title: "SQL example",
      learn: "Learn SQL",
      reference: "SQL Reference",
      certificate: "SQL Certificate",
      cardId: "lang-sql",
      code: [
        { cls: "code-pink", text: "SELECT " },
        { cls: "code-black", text: "* " },
        { cls: "code-pink", text: "FROM " },
        { cls: "code-black", text: "Customers\n" },
        { cls: "code-pink", text: "WHERE " },
        { cls: "code-black", text: "Country = " },
        { cls: "code-val", text: "'Mexico'" },
        { cls: "code-black", text: ";" },
      ],
      playgroundMode: "sql",
      playgroundLabel: "QUERY.SQL (IN-MEMORY DB)",
      playgroundCode: `SELECT * FROM Customers
WHERE Country = 'Mexico';`,
    },
  };

  const EXTRA_PRESETS = {
    spaces: {
      name: "Spaces Portfolio",
      playgroundMode: "html",
      playgroundLabel: "MY-PORTFOLIO.W3SPACES.COM",
      playgroundCode: `<!DOCTYPE html>
<html>
<head>
<style>
  body {
    margin: 0;
    padding: 36px 24px;
    font-family: "Segoe UI", Arial, sans-serif;
    background: #f8fafc;
    color: #161c24;
  }
  h1 {
    color: #04aa6d;
    margin: 0 0 10px;
  }
  p {
    color: #475569;
    margin: 0 0 18px;
  }
  a {
    display: inline-block;
    background: #04aa6d;
    color: #ffffff;
    text-decoration: none;
    padding: 9px 18px;
    border-radius: 5px;
    font-weight: 700;
  }
  a:hover {
    background: #059862;
  }
</style>
</head>
<body>

  <h1>My Portfolio</h1>
  <p>Built with Spaces. Edit the HTML or CSS and click Run!</p>
  <a href="#" onclick="alert('Hello from W3Schools Spaces!'); return false;">Say hi</a>

</body>
</html>`,
    },
    challenge: {
      name: "Weekly Coding Problem",
      playgroundMode: "js",
      playgroundLabel: "CHALLENGE.JS",
      playgroundCode: `// Weekly Challenge: Check if a word is a palindrome
function isPalindrome(word) {
  const clean = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = clean.split("").reverse().join("");
  return clean === reversed;
}

console.log("racecar ->", isPalindrome("racecar"));
console.log("W3Schools ->", isPalindrome("W3Schools"));
console.log("Level ->", isPalindrome("Level"));`,
    },
  };

  const pills = Array.from(document.querySelectorAll(".language-pills .pill"));
  const editorTitle = document.getElementById("learn-editor-title");
  const codeContainer = document.getElementById("learn-code-content");
  const copyBtn = document.getElementById("learn-copy-btn");
  const tryItBtn = document.getElementById("learn-try-it-btn");
  const btnLearn = document.getElementById("learn-btn-primary");
  const btnRef = document.getElementById("learn-btn-reference");
  const btnCert = document.getElementById("learn-btn-cert");
  const prevBtn = document.querySelector(".language-selector .left-btn");
  const nextBtn = document.querySelector(".language-selector .right-btn");

  // Modal elements
  const modalBackdrop = document.getElementById("tryit-modal-backdrop");
  const modalTitle = document.getElementById("tryit-modal-title");
  const editorLabel = document.getElementById("tryit-editor-label");
  const codeInput = document.getElementById("tryit-code-input");
  const previewFrame = document.getElementById("tryit-preview-frame");
  const runBtn = document.getElementById("tryit-run-btn");
  const resetBtn = document.getElementById("tryit-reset-btn");
  const modalCopyBtn = document.getElementById("tryit-copy-btn");
  const closeBtn = document.getElementById("tryit-close-btn");

  let activeLang = "html";
  let activePreset = EXAMPLES.html;
  let lastTriggerEl = null;
  let copyTimer = null;
  let modalCopyTimer = null;

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        // Fallback below
      }
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_err) {
      copied = false;
    }

    document.body.removeChild(textarea);
    return copied;
  };

  const setCopyButtonState = (button, isCopied) => {
    if (!button) return;
    const icon = button.querySelector("i");
    const label = button.querySelector("span");
    button.classList.toggle("is-copied", isCopied);
    if (icon) {
      icon.className = isCopied ? "fa-solid fa-check" : "fa-regular fa-copy";
    }
    if (label) {
      label.textContent = isCopied ? "Copied!" : "Copy";
    }
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const buildJsSrcdoc = (userCode) => {
    const safeCode = JSON.stringify(userCode);
    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  body { margin: 0; padding: 18px; font-family: Consolas, "Courier New", monospace; background: #0f172a; color: #e2e8f0; }
  .head { font-family: "Segoe UI", Arial, sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.8px; color: #10b981; margin-bottom: 12px; text-transform: uppercase; }
  .line { padding: 7px 10px; margin-bottom: 6px; border-radius: 6px; background: rgba(255,255,255,0.06); border-left: 3px solid #04aa6d; white-space: pre-wrap; word-break: break-word; font-size: 13.5px; }
  .line.err { border-left-color: #ef4444; color: #fca5a5; background: rgba(239,68,68,0.12); }
  .empty { color: #94a3b8; font-size: 13px; }
</style>
</head>
<body>
  <div class="head">Console Output</div>
  <div id="out"></div>
  <script>
    const out = document.getElementById("out");
    const append = (text, isErr) => {
      const div = document.createElement("div");
      div.className = isErr ? "line err" : "line";
      div.textContent = text;
      out.appendChild(div);
    };
    const origLog = console.log;
    console.log = (...args) => {
      append(args.map((a) => typeof a === "object" ? JSON.stringify(a, null, 2) : String(a)).join(" "), false);
      origLog.apply(console, args);
    };
    try {
      const fn = new Function(${safeCode});
      const result = fn();
      if (!out.children.length && result !== undefined) {
        append(String(result), false);
      }
      if (!out.children.length) {
        const empty = document.createElement("div");
        empty.className = "empty";
        empty.textContent = "Code executed with no console output. Use console.log(...) to print values.";
        out.appendChild(empty);
      }
    } catch (error) {
      append(error.name + ": " + error.message, true);
    }
  </script>
</body>
</html>`;
  };

  const buildPythonSrcdoc = (userCode) => {
    const lines = userCode.split(/\r?\n/);
    const outputs = [];
    let skipIndented = false;

    lines.forEach((rawLine) => {
      const trimmed = rawLine.trim();
      if (!trimmed || trimmed.startsWith("#")) return;

      const isIndented = /^\s+/.test(rawLine);
      if (skipIndented && isIndented) return;
      if (!isIndented) skipIndented = false;

      const ifMatch = trimmed.match(
        /^if\s+(-?\d+(?:\.\d+)?)\s*(==|!=|>=|<=|>|<)\s*(-?\d+(?:\.\d+)?)\s*:$/,
      );
      if (ifMatch) {
        const left = Number(ifMatch[1]);
        const op = ifMatch[2];
        const right = Number(ifMatch[3]);
        const checks = {
          ">": left > right,
          "<": left < right,
          ">=": left >= right,
          "<=": left <= right,
          "==": left === right,
          "!=": left !== right,
        };
        skipIndented = !checks[op];
        return;
      }

      const printMatch = trimmed.match(/^print\((.*)\)$/);
      if (printMatch) {
        const expr = printMatch[1].trim();
        const quoted = expr.match(/^(['"])([\s\S]*)\1$/);
        if (quoted) {
          outputs.push(quoted[2]);
        } else if (/^[\d\s+\-*/().]+$/.test(expr)) {
          try {
            outputs.push(String(Function(`"use strict"; return (${expr});`)()));
          } catch (_e) {
            outputs.push(expr);
          }
        } else {
          outputs.push(expr);
        }
      }
    });

    const rendered = outputs.length
      ? outputs
          .map((line) => `<div class="line">${escapeHtml(line)}</div>`)
          .join("")
      : `<div class="empty">No print() output matched. Try print("Hello, Python!")</div>`;

    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  body { margin: 0; padding: 18px; font-family: Consolas, "Courier New", monospace; background: #0f172a; color: #e2e8f0; }
  .head { font-family: "Segoe UI", Arial, sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.8px; color: #38bdf8; margin-bottom: 12px; text-transform: uppercase; }
  .line { padding: 7px 10px; margin-bottom: 6px; border-radius: 6px; background: rgba(255,255,255,0.06); border-left: 3px solid #04aa6d; font-size: 13.5px; }
  .empty { color: #94a3b8; font-size: 13px; }
</style>
</head>
<body>
  <div class="head">Python Output (Simulated)</div>
  ${rendered}
</body>
</html>`;
  };

  const buildSqlSrcdoc = (userCode) => {
    const customers = [
      { id: 1, name: "Alfreds Futterkiste", city: "Berlin", country: "Germany" },
      { id: 2, name: "Ana Trujillo Emparedados", city: "México D.F.", country: "Mexico" },
      { id: 3, name: "Antonio Moreno Taquería", city: "México D.F.", country: "Mexico" },
      { id: 4, name: "Around the Horn", city: "London", country: "UK" },
      { id: 5, name: "Berglunds snabbköp", city: "Luleå", country: "Sweden" },
      { id: 6, name: "Great Lakes Food Market", city: "Eugene", country: "USA" },
    ];

    const whereMatch = userCode.match(
      /where\s+country\s*=\s*['"]([^'"]+)['"]/i,
    );
    const rows = whereMatch
      ? customers.filter(
          (row) => row.country.toLowerCase() === whereMatch[1].toLowerCase(),
        )
      : customers;

    const tableRows = rows.length
      ? rows
          .map(
            (r) =>
              `<tr><td>${r.id}</td><td>${escapeHtml(r.name)}</td><td>${escapeHtml(r.city)}</td><td>${escapeHtml(r.country)}</td></tr>`,
          )
          .join("")
      : `<tr><td colspan="4" style="text-align:center;color:#64748b;">0 records matched. Try 'Mexico', 'Germany', 'UK', or 'USA'.</td></tr>`;

    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  body { margin: 0; padding: 18px; font-family: "Segoe UI", Arial, sans-serif; background: #ffffff; color: #161c24; }
  .meta { font-size: 12.5px; color: #048a57; font-weight: 700; margin-bottom: 12px; }
  table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
  th { text-align: left; background: #04aa6d; color: #ffffff; padding: 9px 10px; }
  td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; }
  tr:nth-child(even) td { background: #f8fafc; }
</style>
</head>
<body>
  <div class="meta">Number of Records: ${rows.length}</div>
  <table>
    <thead>
      <tr><th>CustomerID</th><th>CustomerName</th><th>City</th><th>Country</th></tr>
    </thead>
    <tbody>${tableRows}</tbody>
  </table>
</body>
</html>`;
  };

  const runPreview = () => {
    if (!previewFrame || !codeInput || !activePreset) return;
    const code = codeInput.value;

    if (activePreset.playgroundMode === "js") {
      previewFrame.srcdoc = buildJsSrcdoc(code);
    } else if (activePreset.playgroundMode === "python") {
      previewFrame.srcdoc = buildPythonSrcdoc(code);
    } else if (activePreset.playgroundMode === "sql") {
      previewFrame.srcdoc = buildSqlSrcdoc(code);
    } else {
      previewFrame.srcdoc = code;
    }
  };

  const closePlayground = () => {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.classList.remove("menu-scroll-lock");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  };

  const openPlayground = (presetKey, triggerEl) => {
    if (!modalBackdrop || !codeInput) return;
    const key = presetKey || activeLang;
    const preset = EXAMPLES[key] || EXTRA_PRESETS[key] || EXAMPLES.html;

    if (window.PixelCraft && typeof window.PixelCraft.closeAllMenus === "function") {
      window.PixelCraft.closeAllMenus({ restoreFocus: false });
    }

    activePreset = preset;
    lastTriggerEl = triggerEl || document.activeElement;

    if (modalTitle) {
      modalTitle.textContent = `Try it Yourself — ${preset.name}`;
    }
    if (editorLabel) {
      editorLabel.textContent = preset.playgroundLabel || "SOURCE CODE";
    }

    codeInput.value = preset.playgroundCode;
    setCopyButtonState(modalCopyBtn, false);

    modalBackdrop.hidden = false;
    document.body.classList.add("menu-scroll-lock");
    runPreview();
    codeInput.focus();
  };

  const renderExample = (langKey) => {
    const data = EXAMPLES[langKey];
    if (!data) return;

    activeLang = langKey;

    pills.forEach((pill) => {
      const isActive = pill.dataset.lang === langKey;
      pill.classList.toggle("active", isActive);
      pill.setAttribute("aria-pressed", String(isActive));
    });

    if (editorTitle) editorTitle.textContent = data.title;
    if (btnLearn) btnLearn.textContent = data.learn;
    if (btnRef) btnRef.textContent = data.reference;
    if (btnCert) btnCert.textContent = data.certificate;

    if (codeContainer) {
      codeContainer.replaceChildren();
      data.code.forEach((segment) => {
        const span = document.createElement("span");
        span.className = segment.cls;
        span.textContent = segment.text;
        codeContainer.appendChild(span);
      });
    }

    setCopyButtonState(copyBtn, false);
  };

  const cycleLanguage = (direction) => {
    if (!pills.length) return;
    const activeIndex = pills.findIndex((p) => p.classList.contains("active"));
    const nextIndex = (activeIndex + direction + pills.length) % pills.length;
    renderExample(pills[nextIndex].dataset.lang);
  };

  pills.forEach((pill) => {
    pill.addEventListener("click", () => renderExample(pill.dataset.lang));
  });

  if (prevBtn) prevBtn.addEventListener("click", () => cycleLanguage(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => cycleLanguage(1));

  // Copy button on Learn editor
  if (copyBtn && codeContainer) {
    copyBtn.addEventListener("click", async () => {
      const ok = await copyText(codeContainer.textContent || "");
      if (!ok) return;
      clearTimeout(copyTimer);
      setCopyButtonState(copyBtn, true);
      if (window.PixelCraft && window.PixelCraft.showToast) {
        window.PixelCraft.showToast(`${EXAMPLES[activeLang].name} snippet copied to clipboard`);
      }
      copyTimer = setTimeout(() => setCopyButtonState(copyBtn, false), 2000);
    });
  }

  // Try it Yourself button
  if (tryItBtn) {
    tryItBtn.addEventListener("click", (event) => {
      event.preventDefault();
      openPlayground(activeLang, tryItBtn);
    });
  }

  // Learn section 3 action buttons
  if (btnLearn) {
    btnLearn.addEventListener("click", (event) => {
      event.preventDefault();
      openPlayground(activeLang, btnLearn);
    });
  }

  if (btnRef) {
    btnRef.addEventListener("click", (event) => {
      event.preventDefault();
      const cardId = EXAMPLES[activeLang]?.cardId;
      if (cardId && window.PixelCraft && window.PixelCraft.focusAndHighlight) {
        window.PixelCraft.focusAndHighlight(`#${cardId}`);
      } else {
        document
          .getElementById("languages")
          ?.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  if (btnCert) {
    btnCert.addEventListener("click", (event) => {
      event.preventDefault();
      const certTitle = document.getElementById("cert-card-title");
      const langName = EXAMPLES[activeLang]?.name || "HTML";
      if (certTitle) {
        certTitle.textContent = `Certified ${langName} Developer`;
      }
      document
        .getElementById("certificates")
        ?.scrollIntoView({ behavior: "smooth" });
      if (window.PixelCraft && window.PixelCraft.showToast) {
        window.PixelCraft.showToast(`Viewing ${langName} Certificate track`);
      }
    });
  }

  // Modal controls
  if (runBtn) {
    runBtn.addEventListener("click", runPreview);
  }

  if (resetBtn && codeInput) {
    resetBtn.addEventListener("click", () => {
      if (!activePreset) return;
      codeInput.value = activePreset.playgroundCode;
      runPreview();
      if (window.PixelCraft && window.PixelCraft.showToast) {
        window.PixelCraft.showToast("Code reset to default example");
      }
    });
  }

  if (modalCopyBtn && codeInput) {
    modalCopyBtn.addEventListener("click", async () => {
      const ok = await copyText(codeInput.value);
      if (!ok) return;
      clearTimeout(modalCopyTimer);
      setCopyButtonState(modalCopyBtn, true);
      modalCopyTimer = setTimeout(
        () => setCopyButtonState(modalCopyBtn, false),
        2000,
      );
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closePlayground);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) {
        closePlayground();
      }
    });
  }

  if (codeInput) {
    codeInput.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        runPreview();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
      event.preventDefault();
      closePlayground();
    }
  });

  window.PixelCraft = window.PixelCraft || {};
  window.PixelCraft.selectLearnLanguage = renderExample;
  window.PixelCraft.openPlayground = openPlayground;
  window.PixelCraft.closePlayground = closePlayground;
  window.PixelCraft.copyText = copyText;
})();
