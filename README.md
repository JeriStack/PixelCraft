<div align="center">

# PixelCraft

Responsive W3Schools learner dashboard and landing experience — **1st Place** winning entry for **ACLC Intramurals 2026: CSO Pixel Craft**, built with zero frameworks or build tools.

![1st Place](https://img.shields.io/badge/CSO%20Pixel%20Craft-1st%20Place-04AA6D?style=flat-square&logo=trophy&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Vanilla JS](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=flat-square&logo=javascript&logoColor=111111)
[![MIT License](https://img.shields.io/badge/License-MIT-3b82f6?style=flat-square)](LICENSE)

[Achievement](#achievement) · [Features](#features) · [Quick Start](#quick-start) · [Structure](#structure)

</div>

---

## Achievement

| Gold Medal & Certificate | Jeril Mark Estinsu | Awarding Ceremony |
| :---: | :---: | :---: |
| ![1st Place Gold Medal and Certificate of Recognition for CSO Pixel Craft](docs/images/pixelcraft-certificate-medal.jpg) | ![Jeril Mark Estinsu holding the 1st Place certificate and gold medal](docs/images/pixelcraft-winner-portrait.jpg) | ![CSO Pixel Craft winners holding their certificates and medals](docs/images/pixelcraft-winners-group.jpg) |

## Features

| Area | Highlights |
| :--- | :--- |
| **Theme & Accessibility** | Dark/Light mode via CSS custom properties, `localStorage` persistence, `<meta name="theme-color">` sync, skip-to-content link, and WCAG AA contrast. |
| **Navigation & Search** | Accessible mega-dropdowns, profile & overflow popovers, slide-in mobile drawer (`<980px`), scrollable language bar with smart arrows, and live keyboard-navigable search (`<mark>` highlights). |
| **Interactive Code Playground** | Language switcher (`HTML`, `CSS`, `JavaScript`, `Python`, `SQL`), one-click **Copy Code**, and a sandboxed *Try it Yourself* live preview modal (`Ctrl/Cmd + Enter` to run). |
| **Dashboard & Sections** | Progress & XP/streak overview, Adventure App phone mockup, All Languages grid, inline SVG Certificate card, Spaces split editor (`index.html` / `style.css` tabs), Practice launcher, and animated walking Lynx banner. |
| **Architecture & Stack** | Semantic HTML5, modular CSS3 (14 partials, responsive down to `360px`), 6 scoped ES6 IIFE modules (`defer`), Google Fonts (`Source Sans Pro`), Font Awesome 6, and Open Graph / Twitter metadata. |

## Quick Start

```bash
git clone https://github.com/JeriStack/PixelCraft.git
cd PixelCraft
```

- **Run locally:** Open `index.html` directly in your browser, or serve via `python -m http.server 8000` / `npx serve .`.
- **GitHub Pages:** In [JeriStack/PixelCraft](https://github.com/JeriStack/PixelCraft), open **Settings → Pages** and deploy from `main` (`/ (root)`).

## Structure

<details>
<summary>View Project Structure</summary>

```text
PixelCraft/
├── index.html                          # Main entry point (root-level for GitHub Pages)
├── README.md                           # Project showcase & setup guide
├── LICENSE                             # MIT License
├── .gitignore                          # OS, editor & temporary file exclusions
├── .editorconfig                       # Consistent editor formatting rules
├── docs/
│   └── images/                         # Competition documentation & awarding photos
│       ├── pixelcraft-certificate-medal.jpg
│       ├── pixelcraft-winner-portrait.jpg
│       └── pixelcraft-winners-group.jpg
└── src/
    ├── scripts/
    │   ├── adventure.js                # Adventure Mode Lynx patrol & jump interaction
    │   ├── learn.js                    # Language switcher, Copy Code & Try it Yourself modal
    │   ├── menus.js                    # Dropdowns, popovers, mobile drawer & live search
    │   ├── navigation.js               # Secondary language bar scroll arrows & shortcuts
    │   ├── spaces.js                   # Spaces accessible file tabs & preview CTA
    │   └── theme.js                    # Dark/Light mode toggle, theme-color & persistence
    └── styles/
        ├── main.css                    # Stylesheet entrypoint importing partials in order
        ├── base/
        │   ├── animations.css          # Keyframes & reduced-motion support
        │   ├── reset.css               # Base reset, typography & focus rings
        │   └── variables.css           # Design tokens & light-mode variables
        ├── layout/
        │   ├── footer.css              # Multi-column responsive footer
        │   ├── menus.css               # Dropdowns, drawer, live search & Try-it modal
        │   └── navigation.css          # Sticky desktop/mobile nav & language bar
        └── sections/
            ├── adventure-banner.css    # Illustrated Adventure Mode banner & Lynx track
            ├── adventure-hero.css      # Adventure App showcase & phone mockup
            ├── certificates.css        # Certificates promo & verified SVG badge card
            ├── dashboard.css           # Learner dashboard, progress & stat cards
            ├── languages.css           # All Languages responsive grid
            ├── learn.css               # Tutorial language pills & code card
            ├── practice.css            # Practice exercises, quizzes & challenge CTA
            └── spaces.css              # Spaces split editor/preview browser mockup
```

</details>

---

<div align="center">

*Educational UI recreation inspired by W3Schools — not affiliated with or endorsed by Refsnes Data.*

Built by **Jeril Mark Estinsu** · [MIT License](LICENSE)

</div>
