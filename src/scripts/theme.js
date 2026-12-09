(() => {
  const THEME_STORAGE_KEY = "theme";
  const LIGHT_MODE_CLASS = "light-mode";
  const themeToggle = document.querySelector(".theme-toggle");

  const updateThemeToggleState = () => {
    if (!themeToggle) return;
    const isLightMode = document.body.classList.contains(LIGHT_MODE_CLASS);
    themeToggle.setAttribute("aria-pressed", String(isLightMode));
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

    updateThemeToggleState();
  };

  applyStoredTheme();

  if (themeToggle) {
    themeToggle.addEventListener("click", (event) => {
      event.preventDefault();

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

      updateThemeToggleState();
    });
  }
})();
