(() => {
  const SCROLL_STEP = 220;
  const rightArrow = document.querySelector(".right-arrow");
  const leftArrow = document.querySelector(".left-arrow");
  const navScroll = document.querySelector(".nav-scroll");
  const searchInput = document.querySelector(".search-bar input");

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

    if (rightArrow) {
      rightArrow.addEventListener("click", () => {
        navScroll.scrollBy({ left: SCROLL_STEP, behavior: "smooth" });
      });
    }

    if (leftArrow) {
      leftArrow.addEventListener("click", () => {
        navScroll.scrollBy({ left: -SCROLL_STEP, behavior: "smooth" });
      });
    }

    navScroll.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    updateArrows();
  }

  // Smooth jump to matching language card on Enter in top search bar
  if (searchInput) {
    searchInput.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      const query = searchInput.value.trim().toLowerCase();
      if (!query) return;

      const cards = document.querySelectorAll(".languages-grid .lang-card");
      for (const card of cards) {
        const title = card.querySelector("h4")?.textContent.toLowerCase() || "";
        if (title.includes(query)) {
          event.preventDefault();
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.focus();
          break;
        }
      }
    });
  }
})();
