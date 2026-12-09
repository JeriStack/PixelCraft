(() => {
  const MENU_DATA = {
    tutorials: {
      title: "Tutorials",
      columns: [
        {
          heading: "HTML & CSS",
          items: [
            { label: "Learn HTML", tag: "Editor", action: "learn", value: "html" },
            { label: "Learn CSS", tag: "Editor", action: "learn", value: "css" },
            { label: "Learn W3.CSS", action: "section", value: "#languages" },
            { label: "Learn Bootstrap", action: "section", value: "#languages" },
            { label: "Learn Tailwind CSS", action: "section", value: "#languages" },
          ],
        },
        {
          heading: "JavaScript & Frontend",
          items: [
            { label: "Learn JavaScript", tag: "Editor", action: "learn", value: "js" },
            { label: "Learn React", action: "card", value: "#lang-react" },
            { label: "Learn TypeScript", action: "section", value: "#languages" },
            { label: "Learn jQuery", action: "section", value: "#languages" },
            { label: "Learn Spaces", tag: "Live", action: "playground", value: "spaces" },
          ],
        },
        {
          heading: "Backend, Data & Programming",
          items: [
            { label: "Learn Python", tag: "Editor", action: "learn", value: "python" },
            { label: "Learn SQL", tag: "Editor", action: "learn", value: "sql" },
            { label: "Learn Java", action: "card", value: "#lang-java" },
            { label: "Learn C++", action: "card", value: "#lang-cpp" },
            { label: "Learn PHP", action: "card", value: "#lang-php" },
            { label: "Learn DSA", action: "card", value: "#lang-dsa" },
          ],
        },
      ],
    },
    references: {
      title: "References",
      columns: [
        {
          heading: "Web Standards",
          items: [
            { label: "HTML Tag Reference", action: "learn", value: "html" },
            { label: "CSS Property Reference", action: "learn", value: "css" },
            { label: "HTML Color Names", action: "learn", value: "css" },
            { label: "Browser Support", action: "section", value: "#languages" },
          ],
        },
        {
          heading: "Scripting & Frameworks",
          items: [
            { label: "JavaScript Reference", action: "learn", value: "js" },
            { label: "HTML DOM Reference", action: "playground", value: "js" },
            { label: "React Reference", action: "card", value: "#lang-react" },
            { label: "PHP Reference", action: "card", value: "#lang-php" },
          ],
        },
        {
          heading: "Programming & Databases",
          items: [
            { label: "Python Built-in Functions", action: "learn", value: "python" },
            { label: "SQL Keywords Reference", action: "learn", value: "sql" },
            { label: "Java Reference", action: "card", value: "#lang-java" },
            { label: "MySQL Reference", action: "card", value: "#lang-mysql" },
          ],
        },
      ],
    },
    exercises: {
      title: "Exercises & Practice",
      columns: [
        {
          heading: "Interactive Playgrounds",
          items: [
            { label: "HTML Live Playground", tag: "Try it", action: "playground", value: "html" },
            { label: "CSS Live Playground", tag: "Try it", action: "playground", value: "css" },
            { label: "JavaScript Console Lab", tag: "Try it", action: "playground", value: "js" },
            { label: "SQL Query Sandbox", tag: "Try it", action: "playground", value: "sql" },
          ],
        },
        {
          heading: "Skill Challenges",
          items: [
            { label: "Weekly Coding Problem", tag: "New", action: "playground", value: "challenge" },
            { label: "Python Adventure Lab", action: "playground", value: "python" },
            { label: "Practice Overview", action: "section", value: "#practice" },
          ],
        },
        {
          heading: "Gamified Learning",
          items: [
            { label: "W3Schools Adventure App", tag: "New", action: "section", value: "#adventure-app" },
            { label: "Adventure Mode Banner", action: "section", value: "#adventure-banner" },
            { label: "Resume Java Tutorial", action: "card", value: "#lang-java" },
          ],
        },
      ],
    },
    certificates: {
      title: "Certificates",
      columns: [
        {
          heading: "Frontend Tracks",
          items: [
            { label: "HTML Certificate", tag: "Popular", action: "cert", value: "HTML" },
            { label: "CSS Certificate", action: "cert", value: "CSS" },
            { label: "JavaScript Certificate", tag: "Popular", action: "cert", value: "JavaScript" },
            { label: "Front End Certificate", action: "cert", value: "Front End" },
            { label: "React Certificate", action: "cert", value: "React" },
          ],
        },
        {
          heading: "Data & Backend Tracks",
          items: [
            { label: "Python Certificate", tag: "Popular", action: "cert", value: "Python" },
            { label: "SQL Certificate", action: "cert", value: "SQL" },
            { label: "PHP Certificate", action: "cert", value: "PHP" },
            { label: "MySQL Certificate", action: "cert", value: "MySQL" },
          ],
        },
        {
          heading: "Software Engineering",
          items: [
            { label: "Java Certificate", action: "cert", value: "Java" },
            { label: "C++ Certificate", action: "cert", value: "C++" },
            { label: "C# Certificate", action: "cert", value: "C#" },
            { label: "DSA Certificate", action: "cert", value: "DSA" },
          ],
        },
      ],
    },
  };

  const SEARCH_ITEMS = [
    { title: "HTML", desc: "The building blocks of every webpage", category: "Interactive", keywords: "html5 markup tags webpage", action: "learn", value: "html", card: "#lang-html" },
    { title: "CSS", desc: "Style and layout for web pages", category: "Interactive", keywords: "css3 flexbox grid colors styles", action: "learn", value: "css", card: "#lang-css" },
    { title: "JavaScript", desc: "Interactive and dynamic web pages", category: "Interactive", keywords: "js es6 dom scripting", action: "learn", value: "js", card: "#lang-js" },
    { title: "Python", desc: "Popular language for web, data & AI", category: "Interactive", keywords: "py data science ai machine learning", action: "learn", value: "python", card: "#lang-python" },
    { title: "SQL", desc: "Query and manage databases", category: "Interactive", keywords: "database select queries tables", action: "learn", value: "sql", card: "#lang-sql" },
    { title: "Java", desc: "Object-oriented programming language", category: "Language", keywords: "oop jvm spring tutorial", action: "card", value: "#lang-java" },
    { title: "C", desc: "A powerful general-purpose language", category: "Language", keywords: "systems pointers low-level", action: "card", value: "#lang-c" },
    { title: "C++", desc: "The language behind games & engines", category: "Language", keywords: "cpp game engine performance", action: "card", value: "#lang-cpp" },
    { title: "C#", desc: "Build apps, games and web services", category: "Language", keywords: "csharp dotnet unity", action: "card", value: "#lang-csharp" },
    { title: "PHP", desc: "Server-side scripting language", category: "Language", keywords: "backend web server laravel", action: "card", value: "#lang-php" },
    { title: "React", desc: "Build interactive user interfaces", category: "Language", keywords: "frontend components jsx ui", action: "card", value: "#lang-react" },
    { title: "MySQL", desc: "Store and manage relational data", category: "Language", keywords: "sql database rdbms", action: "card", value: "#lang-mysql" },
    { title: "Excel", desc: "Spreadsheets and data analysis", category: "Language", keywords: "formulas spreadsheets charts", action: "card", value: "#lang-excel" },
    { title: "DSA", desc: "Data Structures and Algorithms", category: "Language", keywords: "algorithms trees graphs sorting", action: "card", value: "#lang-dsa" },
    { title: "W3Schools Spaces", desc: "Build and host websites in your browser", category: "Section", keywords: "hosting portfolio editor deploy", action: "section", value: "#spaces" },
    { title: "Certificates", desc: "Verified credentials trusted by employers", category: "Section", keywords: "certified exam career diploma", action: "section", value: "#certificates" },
    { title: "Practice & Quizzes", desc: "Exercises, quizzes, and weekly challenges", category: "Section", keywords: "exercises test coding problem", action: "section", value: "#practice" },
    { title: "W3Schools Adventure App", desc: "Coding fundamentals as a game with XP & streaks", category: "Section", keywords: "game lynx mascot ios android mobile", action: "section", value: "#adventure-app" },
    { title: "Try it Yourself Playground", desc: "Run and edit live HTML, CSS & JS code", category: "Tool", keywords: "sandbox live preview modal run code", action: "playground", value: "html" },
    { title: "Learner Dashboard", desc: "Your XP, streak, and active Java course", category: "Section", keywords: "home profile streak xp progress", action: "section", value: "#dashboard" },
  ];

  // DOM References
  const dropdownTriggers = Array.from(document.querySelectorAll(".nav-dropdown-trigger"));
  const dropdownPanel = document.getElementById("nav-dropdown-panel");
  const dropdownBackdrop = document.getElementById("nav-dropdown-backdrop");
  const dropdownTitle = document.getElementById("nav-dropdown-title");
  const dropdownGrid = document.getElementById("nav-dropdown-grid");
  const dropdownCloseBtn = document.getElementById("nav-dropdown-close");

  const moreToggle = document.getElementById("more-options-toggle");
  const morePopover = document.getElementById("more-options-popover");
  const popoverThemeBtn = document.getElementById("popover-theme-btn");

  const profileToggles = [
    document.getElementById("desktop-profile-toggle"),
    document.getElementById("mobile-profile-toggle"),
  ].filter(Boolean);
  const profilePopover = document.getElementById("profile-popover");

  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  const mobileDrawerBackdrop = document.getElementById("mobile-drawer-backdrop");
  const mobileDrawerClose = document.getElementById("mobile-drawer-close");
  const mobileDrawerBody = document.getElementById("mobile-drawer-body");

  const mobileSearchToggle = document.getElementById("mobile-search-toggle");
  const mobileSearchPanel = document.getElementById("mobile-search-panel");
  const mobileSearchInput = document.getElementById("mobile-search-input");
  const mobileSearchClose = document.getElementById("mobile-search-close");
  const mobileSearchResults = document.getElementById("mobile-search-results");

  const desktopSearchInput = document.getElementById("desktop-search-input");
  const desktopSearchClear = document.getElementById("desktop-search-clear");
  const desktopSearchResults = document.getElementById("desktop-search-results");

  const toastEl = document.getElementById("app-toast");

  let activeMenuKey = null;
  let activeMenuTrigger = null;
  let toastTimer = null;
  let highlightTimer = null;

  // ===== TOAST & HIGHLIGHT HELPERS =====

  const showToast = (message) => {
    if (!toastEl || !message) return;
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  };

  const focusAndHighlight = (selector) => {
    const target = document.querySelector(selector);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.classList.add("is-highlighted");
    if (!target.hasAttribute("tabindex") && target.tagName !== "A" && target.tagName !== "BUTTON") {
      target.setAttribute("tabindex", "-1");
    }
    target.focus({ preventScroll: true });
    clearTimeout(highlightTimer);
    highlightTimer = setTimeout(() => {
      target.classList.remove("is-highlighted");
    }, 1800);
  };

  const executeItemAction = (item, triggerEl) => {
    closeAllMenus({ restoreFocus: false });

    if (item.action === "learn") {
      if (window.PixelCraft && window.PixelCraft.selectLearnLanguage) {
        window.PixelCraft.selectLearnLanguage(item.value);
      }
      document
        .getElementById("learn")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      showToast(`Switched editor to ${item.label || item.title}`);
      return;
    }

    if (item.action === "playground") {
      if (window.PixelCraft && window.PixelCraft.openPlayground) {
        window.PixelCraft.openPlayground(item.value, triggerEl);
      }
      return;
    }

    if (item.action === "cert") {
      const certTitle = document.getElementById("cert-card-title");
      if (certTitle) {
        certTitle.textContent = `Certified ${item.value} Developer`;
      }
      document
        .getElementById("certificates")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      showToast(`Selected ${item.value} Certification track`);
      return;
    }

    if (item.action === "card") {
      focusAndHighlight(item.value);
      return;
    }

    if (item.action === "section") {
      const section = document.querySelector(item.value);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  // ===== CLOSE ALL MENUS =====

  const closeDropdown = ({ restoreFocus = false } = {}) => {
    if (!dropdownPanel || dropdownPanel.hidden) return;
    dropdownPanel.hidden = true;
    if (dropdownBackdrop) dropdownBackdrop.hidden = true;
    dropdownTriggers.forEach((btn) => {
      btn.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    });
    const triggerToFocus = restoreFocus ? activeMenuTrigger : null;
    activeMenuKey = null;
    activeMenuTrigger = null;
    if (triggerToFocus) triggerToFocus.focus();
  };

  const closePopovers = () => {
    if (morePopover) morePopover.hidden = true;
    if (moreToggle) moreToggle.setAttribute("aria-expanded", "false");
    if (profilePopover) profilePopover.hidden = true;
    profileToggles.forEach((el) => el.setAttribute("aria-expanded", "false"));
  };

  const closeMobileDrawer = ({ restoreFocus = false } = {}) => {
    if (!mobileDrawer || mobileDrawer.hidden) return;
    mobileDrawer.hidden = true;
    if (mobileDrawerBackdrop) mobileDrawerBackdrop.hidden = true;
    document.body.classList.remove("menu-scroll-lock");
    if (mobileMenuToggle) {
      mobileMenuToggle.setAttribute("aria-expanded", "false");
      if (restoreFocus) mobileMenuToggle.focus();
    }
  };

  const closeMobileSearch = ({ restoreFocus = false } = {}) => {
    if (!mobileSearchPanel || mobileSearchPanel.hidden) return;
    mobileSearchPanel.hidden = true;
    if (mobileSearchResults) mobileSearchResults.hidden = true;
    if (mobileSearchInput) {
      mobileSearchInput.setAttribute("aria-expanded", "false");
    }
    if (mobileSearchToggle) {
      mobileSearchToggle.setAttribute("aria-expanded", "false");
      if (restoreFocus) mobileSearchToggle.focus();
    }
  };

  const closeDesktopSearch = () => {
    if (desktopSearchResults) desktopSearchResults.hidden = true;
    if (desktopSearchInput) {
      desktopSearchInput.setAttribute("aria-expanded", "false");
      desktopSearchInput.removeAttribute("aria-activedescendant");
    }
  };

  const closeAllMenus = ({ restoreFocus = false } = {}) => {
    closeDropdown({ restoreFocus });
    closePopovers();
    closeMobileDrawer({ restoreFocus });
    closeMobileSearch({ restoreFocus });
    closeDesktopSearch();
  };

  // ===== DESKTOP MEGA DROPDOWN =====

  const renderDropdownContent = (menuKey) => {
    const menu = MENU_DATA[menuKey];
    if (!menu || !dropdownTitle || !dropdownGrid) return;

    dropdownTitle.textContent = menu.title;
    dropdownGrid.replaceChildren();

    menu.columns.forEach((col) => {
      const colEl = document.createElement("div");
      colEl.className = "nav-dropdown-col";

      const heading = document.createElement("h3");
      heading.textContent = col.heading;
      colEl.appendChild(heading);

      const list = document.createElement("ul");
      list.className = "nav-dropdown-list";

      col.items.forEach((item) => {
        const li = document.createElement("li");
        const link = document.createElement("a");
        link.className = "nav-dropdown-link";
        link.href = item.value && item.value.startsWith("#") ? item.value : "#learn";

        const labelSpan = document.createElement("span");
        labelSpan.textContent = item.label;
        link.appendChild(labelSpan);

        if (item.tag) {
          const tagSpan = document.createElement("span");
          tagSpan.className = "nav-dropdown-tag";
          tagSpan.textContent = item.tag;
          link.appendChild(tagSpan);
        }

        link.addEventListener("click", (event) => {
          event.preventDefault();
          executeItemAction(item, activeMenuTrigger);
        });

        li.appendChild(link);
        list.appendChild(li);
      });

      colEl.appendChild(list);
      dropdownGrid.appendChild(colEl);
    });
  };

  const openMenu = (menuKey, triggerEl) => {
    if (!MENU_DATA[menuKey] || !dropdownPanel) return;

    if (activeMenuKey === menuKey && !dropdownPanel.hidden) {
      closeDropdown({ restoreFocus: false });
      return;
    }

    closePopovers();
    closeDesktopSearch();
    closeMobileSearch();
    closeMobileDrawer();

    renderDropdownContent(menuKey);
    activeMenuKey = menuKey;
    activeMenuTrigger =
      triggerEl ||
      dropdownTriggers.find((btn) => btn.dataset.menu === menuKey) ||
      null;

    dropdownTriggers.forEach((btn) => {
      const isActive = btn.dataset.menu === menuKey;
      btn.classList.toggle("is-open", isActive);
      btn.setAttribute("aria-expanded", String(isActive));
    });

    dropdownPanel.hidden = false;
    if (dropdownBackdrop) dropdownBackdrop.hidden = false;
  };

  dropdownTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openMenu(trigger.dataset.menu, trigger);
    });
  });

  if (dropdownCloseBtn) {
    dropdownCloseBtn.addEventListener("click", () =>
      closeDropdown({ restoreFocus: true }),
    );
  }

  if (dropdownBackdrop) {
    dropdownBackdrop.addEventListener("click", () =>
      closeDropdown({ restoreFocus: false }),
    );
  }

  // ===== MORE OPTIONS & PROFILE POPOVERS =====

  if (moreToggle && morePopover) {
    moreToggle.addEventListener("click", (event) => {
      event.preventDefault();
      const willOpen = morePopover.hidden;
      closeAllMenus();
      if (willOpen) {
        morePopover.hidden = false;
        moreToggle.setAttribute("aria-expanded", "true");
      }
    });

    morePopover.querySelectorAll("a.nav-popover-item").forEach((link) => {
      link.addEventListener("click", () => closePopovers());
    });
  }

  if (popoverThemeBtn) {
    popoverThemeBtn.addEventListener("click", () => {
      if (window.PixelCraft && window.PixelCraft.toggleTheme) {
        const isLight = window.PixelCraft.toggleTheme();
        showToast(isLight ? "Switched to Light Mode" : "Switched to Dark Mode");
      }
      closePopovers();
    });
  }

  profileToggles.forEach((toggle) => {
    const toggleProfile = (event) => {
      event.preventDefault();
      if (!profilePopover) return;
      const willOpen = profilePopover.hidden;
      closeAllMenus();
      if (willOpen) {
        profilePopover.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
      }
    };

    toggle.addEventListener("click", toggleProfile);
    toggle.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        toggleProfile(event);
      }
    });
  });

  if (profilePopover) {
    profilePopover.querySelectorAll("a.nav-popover-item").forEach((link) => {
      link.addEventListener("click", () => closePopovers());
    });
  }

  // ===== MOBILE NAVIGATION DRAWER =====

  const buildMobileDrawer = () => {
    if (!mobileDrawerBody) return;
    mobileDrawerBody.replaceChildren();

    Object.entries(MENU_DATA).forEach(([key, menu], idx) => {
      const group = document.createElement("div");
      group.className = "drawer-group";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "drawer-group-btn";
      btn.setAttribute("aria-expanded", idx === 0 ? "true" : "false");

      const titleSpan = document.createElement("span");
      titleSpan.textContent = menu.title;
      const caret = document.createElement("i");
      caret.className = "fa fa-chevron-down";
      caret.setAttribute("aria-hidden", "true");
      btn.appendChild(titleSpan);
      btn.appendChild(caret);

      const linksWrap = document.createElement("div");
      linksWrap.className = "drawer-group-links";
      linksWrap.hidden = idx !== 0;

      menu.columns.forEach((col) => {
        col.items.forEach((item) => {
          const link = document.createElement("a");
          link.className = "drawer-link";
          link.href =
            item.value && item.value.startsWith("#") ? item.value : "#learn";

          const text = document.createElement("span");
          text.textContent = item.label;
          link.appendChild(text);

          if (item.tag) {
            const tag = document.createElement("span");
            tag.className = "nav-dropdown-tag";
            tag.textContent = item.tag;
            link.appendChild(tag);
          }

          link.addEventListener("click", (event) => {
            event.preventDefault();
            executeItemAction(item, mobileMenuToggle);
          });

          linksWrap.appendChild(link);
        });
      });

      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        linksWrap.hidden = expanded;
      });

      group.appendChild(btn);
      group.appendChild(linksWrap);
      mobileDrawerBody.appendChild(group);
    });

    const quickLinks = document.createElement("div");
    quickLinks.className = "drawer-quick-links";

    const extras = [
      { label: "Dashboard", icon: "fa-table-columns", href: "#dashboard" },
      { label: "Adventure App", icon: "fa-gamepad", href: "#adventure-app" },
      { label: "Spaces", icon: "fa-desktop", href: "#spaces" },
      { label: "Practice", icon: "fa-puzzle-piece", href: "#practice" },
    ];

    extras.forEach((entry) => {
      const link = document.createElement("a");
      link.className = "drawer-quick-link";
      link.href = entry.href;
      const icon = document.createElement("i");
      icon.className = `fa-solid ${entry.icon}`;
      icon.setAttribute("aria-hidden", "true");
      const span = document.createElement("span");
      span.textContent = entry.label;
      link.appendChild(icon);
      link.appendChild(span);
      link.addEventListener("click", () => closeMobileDrawer());
      quickLinks.appendChild(link);
    });

    mobileDrawerBody.appendChild(quickLinks);
  };

  buildMobileDrawer();

  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener("click", (event) => {
      event.preventDefault();
      const willOpen = mobileDrawer.hidden;
      closeAllMenus();
      if (willOpen) {
        mobileDrawer.hidden = false;
        if (mobileDrawerBackdrop) mobileDrawerBackdrop.hidden = false;
        document.body.classList.add("menu-scroll-lock");
        mobileMenuToggle.setAttribute("aria-expanded", "true");
        if (mobileDrawerClose) mobileDrawerClose.focus();
      }
    });
  }

  if (mobileDrawerClose) {
    mobileDrawerClose.addEventListener("click", () =>
      closeMobileDrawer({ restoreFocus: true }),
    );
  }

  if (mobileDrawerBackdrop) {
    mobileDrawerBackdrop.addEventListener("click", () =>
      closeMobileDrawer({ restoreFocus: false }),
    );
  }

  if (mobileDrawer) {
    mobileDrawer.querySelectorAll(".mobile-drawer-footer a").forEach((link) => {
      link.addEventListener("click", () => closeMobileDrawer());
    });
  }

  // ===== LIVE INTERACTIVE SEARCH ENGINE (DESKTOP + MOBILE) =====

  const appendHighlightedText = (container, text, query) => {
    if (!query) {
      container.textContent = text;
      return;
    }
    const lowerText = text.toLowerCase();
    const lowerQuery = query.toLowerCase();
    const matchIndex = lowerText.indexOf(lowerQuery);

    if (matchIndex === -1) {
      container.textContent = text;
      return;
    }

    const before = text.slice(0, matchIndex);
    const match = text.slice(matchIndex, matchIndex + query.length);
    const after = text.slice(matchIndex + query.length);

    if (before) container.appendChild(document.createTextNode(before));
    const mark = document.createElement("mark");
    mark.textContent = match;
    container.appendChild(mark);
    if (after) container.appendChild(document.createTextNode(after));
  };

  const filterSearchItems = (rawQuery) => {
    const query = rawQuery.trim().toLowerCase();
    if (!query) return SEARCH_ITEMS.slice(0, 6);

    const scored = [];
    SEARCH_ITEMS.forEach((item) => {
      const titleLower = item.title.toLowerCase();
      const descLower = item.desc.toLowerCase();
      const kwLower = (item.keywords || "").toLowerCase();

      let score = 0;
      if (titleLower === query) score = 100;
      else if (titleLower.startsWith(query)) score = 80;
      else if (titleLower.includes(query)) score = 60;
      else if (kwLower.includes(query)) score = 40;
      else if (descLower.includes(query)) score = 20;

      if (score > 0) {
        scored.push({ item, score });
      }
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 8).map((entry) => entry.item);
  };

  const initSearchWidget = ({ input, resultsEl, clearBtn, prefix, isMobile }) => {
    if (!input || !resultsEl) return;

    let currentMatches = [];
    let activeIndex = -1;

    const updateSelection = () => {
      const options = Array.from(
        resultsEl.querySelectorAll(".search-result-item"),
      );
      options.forEach((opt, idx) => {
        const isSelected = idx === activeIndex;
        opt.setAttribute("aria-selected", String(isSelected));
        if (isSelected) {
          input.setAttribute("aria-activedescendant", opt.id);
          opt.scrollIntoView({ block: "nearest" });
        }
      });
      if (activeIndex < 0) {
        input.removeAttribute("aria-activedescendant");
      }
    };

    const selectMatch = (item) => {
      if (!item) return;
      input.value = "";
      if (clearBtn) clearBtn.hidden = true;
      resultsEl.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");

      if (isMobile) {
        closeMobileSearch({ restoreFocus: false });
      }

      if (item.action === "learn" && item.card) {
        if (window.PixelCraft && window.PixelCraft.selectLearnLanguage) {
          window.PixelCraft.selectLearnLanguage(item.value);
        }
        document
          .getElementById("learn")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        showToast(`Loaded ${item.title} interactive tutorial`);
        return;
      }

      executeItemAction(item, input);
    };

    const renderResults = (rawQuery) => {
      const query = rawQuery.trim();
      currentMatches = filterSearchItems(query);
      activeIndex = currentMatches.length ? 0 : -1;
      resultsEl.replaceChildren();

      if (clearBtn) {
        clearBtn.hidden = query.length === 0;
      }

      if (!currentMatches.length) {
        const empty = document.createElement("div");
        empty.className = "search-empty-state";
        empty.textContent = `No tutorials found for "${query}"`;
        resultsEl.appendChild(empty);
      } else {
        currentMatches.forEach((item, idx) => {
          const option = document.createElement("div");
          option.className = "search-result-item";
          option.id = `${prefix}-option-${idx}`;
          option.setAttribute("role", "option");
          option.setAttribute("aria-selected", idx === 0 ? "true" : "false");

          const main = document.createElement("div");
          main.className = "search-result-main";

          const title = document.createElement("div");
          title.className = "search-result-title";
          appendHighlightedText(title, item.title, query);

          const desc = document.createElement("div");
          desc.className = "search-result-desc";
          desc.textContent = item.desc;

          main.appendChild(title);
          main.appendChild(desc);

          const badge = document.createElement("span");
          badge.className = "search-result-badge";
          badge.textContent = item.category;

          option.appendChild(main);
          option.appendChild(badge);

          option.addEventListener("mouseenter", () => {
            activeIndex = idx;
            updateSelection();
          });

          option.addEventListener("mousedown", (event) => {
            event.preventDefault();
            selectMatch(item);
          });

          resultsEl.appendChild(option);
        });
      }

      resultsEl.hidden = false;
      input.setAttribute("aria-expanded", "true");
      updateSelection();
    };

    input.addEventListener("input", () => {
      renderResults(input.value);
    });

    input.addEventListener("focus", () => {
      closeDropdown();
      closePopovers();
      renderResults(input.value);
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (resultsEl.hidden) {
          renderResults(input.value);
          return;
        }
        if (currentMatches.length) {
          activeIndex = (activeIndex + 1) % currentMatches.length;
          updateSelection();
        }
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (currentMatches.length) {
          activeIndex =
            (activeIndex - 1 + currentMatches.length) % currentMatches.length;
          updateSelection();
        }
      } else if (event.key === "Enter") {
        if (!resultsEl.hidden && currentMatches.length) {
          event.preventDefault();
          const chosen =
            activeIndex >= 0 ? currentMatches[activeIndex] : currentMatches[0];
          selectMatch(chosen);
        }
      } else if (event.key === "Escape") {
        event.preventDefault();
        if (isMobile) {
          closeMobileSearch({ restoreFocus: true });
        } else {
          closeDesktopSearch();
          input.blur();
        }
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        input.value = "";
        clearBtn.hidden = true;
        renderResults("");
        input.focus();
      });
    }
  };

  initSearchWidget({
    input: desktopSearchInput,
    resultsEl: desktopSearchResults,
    clearBtn: desktopSearchClear,
    prefix: "desktop-search",
    isMobile: false,
  });

  initSearchWidget({
    input: mobileSearchInput,
    resultsEl: mobileSearchResults,
    clearBtn: null,
    prefix: "mobile-search",
    isMobile: true,
  });

  // ===== MOBILE SEARCH TOGGLE =====

  if (mobileSearchToggle && mobileSearchPanel) {
    mobileSearchToggle.addEventListener("click", (event) => {
      event.preventDefault();
      const willOpen = mobileSearchPanel.hidden;
      closeAllMenus();
      if (willOpen) {
        mobileSearchPanel.hidden = false;
        mobileSearchToggle.setAttribute("aria-expanded", "true");
        if (mobileSearchInput) {
          mobileSearchInput.focus();
        }
      }
    });
  }

  if (mobileSearchClose) {
    mobileSearchClose.addEventListener("click", () =>
      closeMobileSearch({ restoreFocus: true }),
    );
  }

  // ===== GLOBAL ESCAPE & OUTSIDE CLICK HANDLERS =====

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (mobileDrawer && !mobileDrawer.hidden) {
      event.preventDefault();
      closeMobileDrawer({ restoreFocus: true });
    } else if (mobileSearchPanel && !mobileSearchPanel.hidden) {
      event.preventDefault();
      closeMobileSearch({ restoreFocus: true });
    } else if (dropdownPanel && !dropdownPanel.hidden) {
      event.preventDefault();
      closeDropdown({ restoreFocus: true });
    } else if (
      (morePopover && !morePopover.hidden) ||
      (profilePopover && !profilePopover.hidden)
    ) {
      event.preventDefault();
      closePopovers();
    } else if (desktopSearchResults && !desktopSearchResults.hidden) {
      closeDesktopSearch();
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target;

    if (
      morePopover &&
      !morePopover.hidden &&
      !morePopover.contains(target) &&
      (!moreToggle || !moreToggle.contains(target))
    ) {
      closePopovers();
    }

    if (
      profilePopover &&
      !profilePopover.hidden &&
      !profilePopover.contains(target) &&
      !profileToggles.some((toggle) => toggle.contains(target))
    ) {
      closePopovers();
    }

    const desktopSearchBar = document.getElementById("desktop-search-bar");
    if (
      desktopSearchResults &&
      !desktopSearchResults.hidden &&
      desktopSearchBar &&
      !desktopSearchBar.contains(target)
    ) {
      closeDesktopSearch();
    }

    if (
      mobileSearchPanel &&
      !mobileSearchPanel.hidden &&
      !mobileSearchPanel.contains(target) &&
      (!mobileSearchToggle || !mobileSearchToggle.contains(target))
    ) {
      closeMobileSearch({ restoreFocus: false });
    }
  });

  // ===== WIRE PAGE-WIDE INTERACTIVE HOOKS (ZERO DEAD # JUMPS) =====

  const continueBtn = document.getElementById("continue-course-btn");
  if (continueBtn) {
    continueBtn.addEventListener("click", () => {
      focusAndHighlight("#lang-java");
      showToast("Resuming Java Tutorial — 15% complete");
    });
  }

  // Language grid cards
  const INTERACTIVE_LANGS = new Set(["html", "css", "js", "sql", "python"]);
  document.querySelectorAll(".lang-card[data-lang-card]").forEach((card) => {
    card.addEventListener("click", (event) => {
      event.preventDefault();
      const langKey = card.dataset.langCard;
      const title = card.querySelector("h4")?.textContent?.trim() || langKey;

      if (INTERACTIVE_LANGS.has(langKey)) {
        if (window.PixelCraft && window.PixelCraft.selectLearnLanguage) {
          window.PixelCraft.selectLearnLanguage(langKey);
        }
        document
          .getElementById("learn")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        showToast(`Loaded ${title} tutorial example`);
      } else {
        card.classList.add("is-highlighted");
        clearTimeout(highlightTimer);
        highlightTimer = setTimeout(() => {
          card.classList.remove("is-highlighted");
        }, 1200);
        showToast(`${title} Tutorial — interactive editor available for HTML, CSS, JS, Python & SQL`);
      }
    });
  });

  // Data-attribute declarative actions
  document.querySelectorAll("[data-open-menu]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      const menuKey = el.dataset.openMenu;
      window.scrollTo({ top: 0, behavior: "smooth" });
      openMenu(menuKey, null);
    });
  });

  document.querySelectorAll("[data-open-playground]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      const preset = el.dataset.openPlayground;
      if (window.PixelCraft && window.PixelCraft.openPlayground) {
        window.PixelCraft.openPlayground(preset, el);
      }
    });
  });

  document.querySelectorAll("[data-select-lang]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      const langKey = el.dataset.selectLang;
      if (window.PixelCraft && window.PixelCraft.selectLearnLanguage) {
        window.PixelCraft.selectLearnLanguage(langKey);
      }
      document
        .getElementById("learn")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-cert-track]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      const track = el.dataset.certTrack;
      const certTitle = document.getElementById("cert-card-title");
      if (certTitle && track) {
        certTitle.textContent = `Certified ${track} Developer`;
      }
      document
        .getElementById("certificates")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      showToast(`Selected ${track} Certificate track`);
    });
  });

  document.querySelectorAll("[data-toast]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(el.dataset.toast);
    });
  });

  // Phone mockup footer buttons
  const phoneFooterBtns = Array.from(
    document.querySelectorAll(".game-ui-footer .footer-btn"),
  );
  phoneFooterBtns.forEach((btn, idx) => {
    if (idx === 0) btn.classList.add("is-active");
    btn.addEventListener("click", () => {
      phoneFooterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });

  window.PixelCraft = window.PixelCraft || {};
  window.PixelCraft.showToast = showToast;
  window.PixelCraft.focusAndHighlight = focusAndHighlight;
  window.PixelCraft.openMenu = openMenu;
  window.PixelCraft.closeAllMenus = closeAllMenus;
})();
