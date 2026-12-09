(() => {
  const THEME_STORAGE_KEY = "theme";
  const LIGHT_MODE_CLASS = "light-mode";
  const themeToggles = document.querySelectorAll(".theme-toggle");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  const updateThemeToggleStates = () => {
    const isLightMode = document.body.classList.contains(LIGHT_MODE_CLASS);
    themeToggles.forEach((toggle) => {
      toggle.setAttribute("aria-pressed", String(isLightMode));
    });
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        "content",
        isLightMode ? "#ffffff" : "#0d1721",
      );
    }
  };

  const toggleTheme = () => {
    const isLightMode = document.body.classList.toggle(LIGHT_MODE_CLASS);

    try {
      localStorage.setItem(
        THEME_STORAGE_KEY,
        isLightMode ? LIGHT_MODE_CLASS : "",
      );
    } catch (error) {
      console.warn(
        "Theme preference could not be saved to localStorage:",
        error,
      );
    }

    updateThemeToggleStates();
    return isLightMode;
  };

  const applyStoredTheme = () => {
    let savedTheme = "";

    try {
      savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "";
    } catch (error) {
      console.warn(
        "Theme preference could not be read from localStorage:",
        error,
      );
    }

    if (savedTheme === LIGHT_MODE_CLASS) {
      document.body.classList.add(LIGHT_MODE_CLASS);
    }

    updateThemeToggleStates();
  };

  applyStoredTheme();

  themeToggles.forEach((toggle) => {
    toggle.addEventListener("click", (event) => {
      event.preventDefault();
      toggleTheme();
    });
  });

  window.PixelCraft = window.PixelCraft || {};
  window.PixelCraft.toggleTheme = toggleTheme;
})();
