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

  const tabs = Array.from(document.querySelectorAll(".spaces-editor .tab"));
  const codeBlock = document.getElementById("spaces-code-content");
  const previewCta = document.getElementById("spaces-preview-cta");
  const previewSubtitle = document.getElementById("spaces-preview-subtitle");

  const activateTab = (tab, moveFocus = false) => {
    const fileKey = tab.dataset.file;
    const segments = FILES[fileKey];
    if (!segments || !codeBlock) return;

    tabs.forEach((t) => {
      const isActive = t === tab;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
      t.setAttribute("tabindex", isActive ? "0" : "-1");
    });

    if (tab.id) {
      codeBlock.setAttribute("aria-labelledby", tab.id);
    }

    codeBlock.replaceChildren();
    segments.forEach((segment) => {
      const span = document.createElement("span");
      span.className = segment.cls;
      span.textContent = segment.text;
      codeBlock.appendChild(span);
    });

    if (moveFocus) {
      tab.focus();
    }
  };

  if (tabs.length && codeBlock) {
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab, false));

      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          activateTab(tabs[(index + 1) % tabs.length], true);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          activateTab(tabs[(index - 1 + tabs.length) % tabs.length], true);
        } else if (event.key === "Home") {
          event.preventDefault();
          activateTab(tabs[0], true);
        } else if (event.key === "End") {
          event.preventDefault();
          activateTab(tabs[tabs.length - 1], true);
        }
      });
    });
  }

  if (previewCta && previewSubtitle) {
    let greeted = false;
    const toggleGreeting = (event) => {
      event.preventDefault();
      greeted = !greeted;
      previewSubtitle.textContent = greeted
        ? "Hi there! Live preview works right in your browser."
        : "Built with Spaces.";
      previewCta.textContent = greeted ? "Reset preview" : "Say hi";
      if (window.PixelCraft && window.PixelCraft.showToast) {
        window.PixelCraft.showToast(
          greeted
            ? "Spaces preview: Hello from my-portfolio.w3spaces.com!"
            : "Spaces preview reset",
        );
      }
    };

    previewCta.addEventListener("click", toggleGreeting);
    previewCta.addEventListener("keydown", (event) => {
      if (event.key === " ") {
        toggleGreeting(event);
      }
    });
  }
})();
