(() => {
  const SCROLL_STEP = 200;
  const rightArrow = document.querySelector(".right-arrow");
  const leftArrow = document.querySelector(".left-arrow");
  const navScroll = document.querySelector(".nav-scroll");

  if (!navScroll) return;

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
})();
