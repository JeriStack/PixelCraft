(() => {
  const banner = document.querySelector(".adv-banner-section");
  const lynx = document.querySelector(".adv-character-wrapper");
  const lynxImg = lynx ? lynx.querySelector(".adv-character") : null;
  const chest = document.querySelector(".adv-chest");

  if (!banner || !lynx) return;

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let prefersReducedMotion = motionQuery.matches;

  let currentX = 0;
  let direction = -1; // Start walking left along the stone path, then patrol back to chest
  let isHovered = false;
  let isFocused = false;
  let isArrivalPaused = false;
  let lastTimestamp = null;
  let rafId = null;
  let jumpTimer = null;
  let arrivalTimer = null;

  const isPaused = () => isHovered || isFocused || isArrivalPaused;

  const syncPauseClass = () => {
    lynx.classList.toggle("is-paused", isPaused());
  };

  const getBounds = () => {
    const bannerWidth = banner.clientWidth;
    const lynxWidth = lynx.offsetWidth || 210;
    const isMobile = bannerWidth <= 960;

    // Measure actual chest footprint so Lynx meets the chest cleanly at every width
    let rightClearance = isMobile ? 58 : 94;
    if (chest) {
      const chestWidth = chest.offsetWidth || 50;
      const chestRight = parseFloat(window.getComputedStyle(chest).right) || 16;
      rightClearance = chestWidth + chestRight + 10;
    }

    const minX = isMobile
      ? 10
      : Math.max(24, Math.round(bannerWidth * 0.24));
    const maxX = Math.max(minX, bannerWidth - lynxWidth - rightClearance);

    return { minX, maxX };
  };

  const getWalkSpeed = (minX, maxX) => {
    const span = Math.max(1, maxX - minX);
    // Keep patrol cadence comfortable across both 360px phones and 1440px desktops
    return Math.max(34, Math.min(64, span * 0.14));
  };

  const applyPosition = () => {
    lynx.style.left = "0px";
    lynx.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
    lynx.classList.toggle("facing-left", direction < 0);
  };

  const clampToBounds = () => {
    const { minX, maxX } = getBounds();
    currentX = Math.max(minX, Math.min(maxX, currentX));
    applyPosition();
  };

  const initPosition = () => {
    const { minX, maxX } = getBounds();
    currentX = minX + (maxX - minX) * 0.68;
    applyPosition();
  };

  const triggerChestBounce = () => {
    if (!chest) return;
    chest.classList.remove("chest-bounce");
    void chest.offsetWidth;
    chest.classList.add("chest-bounce");
  };

  const startArrivalBeat = () => {
    isArrivalPaused = true;
    syncPauseClass();
    if (arrivalTimer) window.clearTimeout(arrivalTimer);
    arrivalTimer = window.setTimeout(() => {
      arrivalTimer = null;
      isArrivalPaused = false;
      syncPauseClass();
    }, 420);
  };

  const animate = (timestamp) => {
    if (prefersReducedMotion) {
      rafId = null;
      return;
    }

    if (lastTimestamp === null) {
      lastTimestamp = timestamp;
    }

    const deltaSeconds = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
    lastTimestamp = timestamp;

    if (!isPaused()) {
      const { minX, maxX } = getBounds();
      const patrolSpan = maxX - minX;

      if (patrolSpan > 4) {
        const speed = getWalkSpeed(minX, maxX);
        currentX += direction * speed * deltaSeconds;

        if (currentX <= minX) {
          currentX = minX;
          direction = 1;
        } else if (currentX >= maxX) {
          currentX = maxX;
          direction = -1;
          triggerChestBounce();
          startArrivalBeat();
        }
      } else {
        currentX = minX;
      }

      applyPosition();
    }

    rafId = window.requestAnimationFrame(animate);
  };

  const startPatrol = () => {
    if (prefersReducedMotion || rafId !== null) return;
    lastTimestamp = null;
    lynx.classList.add("is-walking");
    rafId = window.requestAnimationFrame(animate);
  };

  const stopPatrol = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lynx.classList.remove("is-walking");
  };

  // Pause gently on hover or keyboard focus without clobbering either state
  lynx.addEventListener("mouseenter", () => {
    isHovered = true;
    syncPauseClass();
  });

  lynx.addEventListener("mouseleave", () => {
    isHovered = false;
    syncPauseClass();
  });

  lynx.addEventListener("focus", () => {
    isFocused = true;
    syncPauseClass();
  });

  lynx.addEventListener("blur", () => {
    isFocused = false;
    syncPauseClass();
  });

  const triggerJumpAndTurn = () => {
    if (arrivalTimer) {
      window.clearTimeout(arrivalTimer);
      arrivalTimer = null;
      isArrivalPaused = false;
      syncPauseClass();
    }

    direction *= -1;
    applyPosition();

    if (!prefersReducedMotion) {
      lynx.classList.remove("is-jumping");
      void lynx.offsetWidth;
      lynx.classList.add("is-jumping");

      if (jumpTimer) window.clearTimeout(jumpTimer);
      jumpTimer = window.setTimeout(() => {
        jumpTimer = null;
        lynx.classList.remove("is-jumping");
      }, 460);
    }
  };

  // Click or keyboard activation triggers jump and reverses walking direction
  lynx.addEventListener("click", triggerJumpAndTurn);
  lynx.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      triggerJumpAndTurn();
    }
  });

  // Reset frame clock when returning to tab so Lynx never teleports
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      lastTimestamp = null;
    }
  });

  // Recalculate cleanly on resize and sprite load
  window.addEventListener("resize", clampToBounds);
  if (typeof window.ResizeObserver === "function") {
    const observer = new window.ResizeObserver(clampToBounds);
    observer.observe(banner);
    observer.observe(lynx);
  }
  if (lynxImg && !lynxImg.complete) {
    lynxImg.addEventListener("load", clampToBounds, { once: true });
  }

  // Respond dynamically if reduced-motion preference toggles
  const handleMotionChange = (event) => {
    prefersReducedMotion = event.matches;
    if (prefersReducedMotion) {
      stopPatrol();
    } else {
      startPatrol();
    }
  };

  if (typeof motionQuery.addEventListener === "function") {
    motionQuery.addEventListener("change", handleMotionChange);
  }

  initPosition();
  startPatrol();
})();
