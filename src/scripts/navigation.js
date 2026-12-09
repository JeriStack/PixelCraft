(() => {
  const SCROLL_STEP = 220;
  const rightArrow = document.querySelector(".right-arrow");
  const leftArrow = document.querySelector(".left-arrow");
  const navScroll = document.querySelector(".nav-scroll");
  const navLinks = Array.from(document.querySelectorAll(".nav-scroll a"));

  const LEARN_LANGS = new Set(["html", "css", "js", "sql", "python"]);

  if (navScroll) {
    const updateArrows = () => {
      const maxScroll = navScroll.scrollWidth - navScroll.clientWidth;
      if (leftArrow) {
        leftArrow.classList.toggle("is-hidden", navScroll.scrollLeft <= 2);
      }
      if (rightArrow) {
        rightArrow.classList.toggle(
          "is-hidden",
          maxScroll <= 2 || navScroll.scrollLeft >= maxScroll - 2,
        );
      }
    };

    const bindArrow = (arrowEl, delta) => {
      if (!arrowEl) return;
      const scrollNow = () => {
        navScroll.scrollBy({ left: delta, behavior: "smooth" });
      };
      arrowEl.addEventListener("click", scrollNow);
      arrowEl.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          scrollNow();
        }
      });
    };

    bindArrow(rightArrow, SCROLL_STEP);
    bindArrow(leftArrow, -SCROLL_STEP);

    navScroll.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    updateArrows();
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const langKey = link.dataset.navLang;
      const href = link.getAttribute("href") || "";

      navLinks.forEach((item) => item.classList.remove("is-active"));
      link.classList.add("is-active");

      if (langKey && LEARN_LANGS.has(langKey)) {
        event.preventDefault();
        if (window.PixelCraft && window.PixelCraft.selectLearnLanguage) {
          window.PixelCraft.selectLearnLanguage(langKey);
        }
        document
          .getElementById("learn")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      if (href.startsWith("#lang-")) {
        event.preventDefault();
        if (window.PixelCraft && window.PixelCraft.focusAndHighlight) {
          window.PixelCraft.focusAndHighlight(href);
        } else {
          document
            .querySelector(href)
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }

      if (href === "#languages") {
        event.preventDefault();
        document
          .getElementById("languages")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        if (window.PixelCraft && window.PixelCraft.showToast) {
          window.PixelCraft.showToast(
            `${link.textContent.trim()} — explore in All Languages & 40+ tutorials`,
          );
        }
      }
    });
  });
})();
