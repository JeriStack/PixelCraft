(() => {
  const EXAMPLES = {
    html: {
      title: "HTML example",
      learn: "Learn HTML",
      reference: "HTML Reference",
      certificate: "HTML Certificate",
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
    },
    css: {
      title: "CSS example",
      learn: "Learn CSS",
      reference: "CSS Reference",
      certificate: "CSS Certificate",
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
    },
    js: {
      title: "JavaScript example",
      learn: "Learn JavaScript",
      reference: "JavaScript Reference",
      certificate: "JavaScript Certificate",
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
    },
    python: {
      title: "Python example",
      learn: "Learn Python",
      reference: "Python Reference",
      certificate: "Python Certificate",
      code: [
        { cls: "code-gray", text: "# Check if 5 is greater than 2\n" },
        { cls: "code-pink", text: "if " },
        { cls: "code-black", text: "5 > 2:\n  " },
        { cls: "code-attr", text: "print" },
        { cls: "code-black", text: "(" },
        { cls: "code-val", text: '"Five is greater than two!"' },
        { cls: "code-black", text: ")" },
      ],
    },
    sql: {
      title: "SQL example",
      learn: "Learn SQL",
      reference: "SQL Reference",
      certificate: "SQL Certificate",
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
    },
  };

  const pills = Array.from(document.querySelectorAll(".language-pills .pill"));
  const editorTitle = document.getElementById("learn-editor-title");
  const codeContainer = document.getElementById("learn-code-content");
  const btnLearn = document.getElementById("learn-btn-primary");
  const btnRef = document.getElementById("learn-btn-reference");
  const btnCert = document.getElementById("learn-btn-cert");
  const prevBtn = document.querySelector(".language-selector .left-btn");
  const nextBtn = document.querySelector(".language-selector .right-btn");

  if (!pills.length || !codeContainer) return;

  const renderExample = (langKey) => {
    const data = EXAMPLES[langKey];
    if (!data) return;

    pills.forEach((pill) => {
      const isActive = pill.dataset.lang === langKey;
      pill.classList.toggle("active", isActive);
      pill.setAttribute("aria-pressed", String(isActive));
    });

    if (editorTitle) editorTitle.textContent = data.title;
    if (btnLearn) btnLearn.textContent = data.learn;
    if (btnRef) btnRef.textContent = data.reference;
    if (btnCert) btnCert.textContent = data.certificate;

    codeContainer.replaceChildren();
    data.code.forEach((segment) => {
      const span = document.createElement("span");
      span.className = segment.cls;
      span.textContent = segment.text;
      codeContainer.appendChild(span);
    });
  };

  const cycleLanguage = (direction) => {
    const activeIndex = pills.findIndex((p) => p.classList.contains("active"));
    const nextIndex = (activeIndex + direction + pills.length) % pills.length;
    renderExample(pills[nextIndex].dataset.lang);
  };

  pills.forEach((pill) => {
    pill.addEventListener("click", () => renderExample(pill.dataset.lang));
  });

  if (prevBtn) prevBtn.addEventListener("click", () => cycleLanguage(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => cycleLanguage(1));
})();
