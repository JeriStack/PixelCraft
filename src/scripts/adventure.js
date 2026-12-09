(() => {
  const banner = document.querySelector(".adv-banner-section");
  const lynx = document.querySelector(".adv-character-wrapper");
  const chest = document.querySelector(".adv-chest");

  if (!banner || !lynx) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  let currentX = 0;
  let direction = -1; // Start walking left across the road, then patrol back toward chest
  let isPaused = false;
  let speed = 58; // pixels per second
  let lastTimestamp = null;

  const getBounds = () => {
    const bannerWidth = banner.clientWidth;
    const lynxWidth = lynx.offsetWidth || 220;
    const isMobile = bannerWidth <= 960;

    if (isMobile) {
      const minX = 12;
      const maxX = Math.max(minX, bannerWidth - lynxWidth - 64);
      return { minX, maxX };
    }

    // Desktop: patrol smoothly from mid-left across to right near the chest
    const minX = Math.max(24, Math.round(bannerWidth * 0.28));
    const maxX = Math.max(minX, bannerWidth - lynxWidth - 96);
    return { minX, maxX };
  };

  const applyPosition = () => {
    lynx.style.left = "0px";
    lynx.style.transform = `translate3d(${Math.round(currentX)}px, 0, 0)`;
    lynx.classList.toggle("facing-left", direction < 0);
  };

  const initPosition = () => {
    const { minX, maxX } = getBounds();
    currentX = Math.round(minX + (maxX - minX) * 0.68);
    applyPosition();
  };

  const triggerChestBounce = () => {
    if (!chest) return;
    chest.classList.remove("chest-bounce");
    void chest.offsetWidth;
    chest.classList.add("chest-bounce");
  };

  const animate = (timestamp) => {
    if (lastTimestamp === null) {
      lastTimestamp = timestamp;
    }

    const deltaSeconds = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
    lastTimestamp = timestamp;

    if (!isPaused) {
      const { minX, maxX } = getBounds();
      currentX += direction * speed * deltaSeconds;

      if (currentX <= minX) {
        currentX = minX;
        direction = 1;
      } else if (currentX >= maxX) {
        currentX = maxX;
        direction = -1;
        triggerChestBounce();
      }

      applyPosition();
    }

    window.requestAnimationFrame(animate);
  };

  // Pause gently on hover/focus so visitors can easily read & click the speech bubble
  lynx.addEventListener("mouseenter", () => {
    isPaused = true;
    lynx.classList.add("is-paused");
  });

  lynx.addEventListener("mouseleave", () => {
    isPaused = false;
    lynx.classList.remove("is-paused");
  });

  const triggerJumpAndTurn = () => {
    direction *= -1;
    lynx.classList.remove("is-jumping");
    void lynx.offsetWidth;
    lynx.classList.add("is-jumping");
    applyPosition();

    window.setTimeout(() => {
      lynx.classList.remove("is-jumping");
    }, 440);
  };

  // Clicking or activating via keyboard triggers a fun jump and reverses walking direction
  lynx.addEventListener("click", triggerJumpAndTurn);
  lynx.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      triggerJumpAndTurn();
    }
  });

  window.addEventListener("resize", () => {
    const { minX, maxX } = getBounds();
    currentX = Math.max(minX, Math.min(maxX, currentX));
    applyPosition();
  });

  initPosition();

  if (!prefersReducedMotion) {
    lynx.classList.add("is-walking");
    window.requestAnimationFrame(animate);
  }
})();
