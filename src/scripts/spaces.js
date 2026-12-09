(() => {
  const FILES = {
    html: [
      { cls: "code-pink", text: "<h1>" },
      { cls: "code-white", text: "My Portfolio" },
      { cls: "code-pink", text: "</h1>\n\n<p>" },
      { cls: "code-white", text: "Built with Spaces." },
      { cls: "code-pink", text: "</p>\n\n<a href=" },
      { cls: "code-yellow", text: '"#"' },
      { cls: "code-pink", text: ">" },
      { cls: "code-white", text: "Say hi" },
      { cls: "code-pink", text: "</a>" },
    ],
    css: [
      { cls: "code-pink", text: "h1" },
      { cls: "code-white", text: " {\n  color: " },
      { cls: "code-yellow", text: "#04aa6d" },
      { cls: "code-white", text: ";\n}\n\n" },
      { cls: "code-pink", text: "a" },
      { cls: "code-white", text: " {\n  background: " },
      { cls: "code-yellow", text: "#04aa6d" },
      { cls: "code-white", text: ";\n  color: " },
      { cls: "code-yellow", text: "#ffffff" },
      { cls: "code-white", text: ";\n  border-radius: 5px;\n}" },
    ],
  };

  const tabs = document.querySelectorAll(".spaces-editor .tab");
  const codeBlock = document.getElementById("spaces-code-content");

  if (!tabs.length || !codeBlock) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const fileKey = tab.dataset.file;
      const segments = FILES[fileKey];
      if (!segments) return;

      tabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });

      codeBlock.replaceChildren();
      segments.forEach((segment) => {
        const span = document.createElement("span");
        span.className = segment.cls;
        span.textContent = segment.text;
        codeBlock.appendChild(span);
      });
    });
  });
})();
