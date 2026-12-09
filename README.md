# PixelCraft — W3Schools Dashboard & Landing Page Clone

![1st Place Winner](https://img.shields.io/badge/PixelCraft%20Challenge-1st%20Place%20Winner-04AA6D?style=for-the-badge&logo=trophy&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111)
![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

> **1st Place Winning Entry — ACLC Intramurals 2026: CSO Pixel Craft**  
> A responsive, pixel-focused recreation of the W3Schools learner dashboard and landing experience, built purely with semantic HTML5, modular CSS3, and vanilla JavaScript—no frameworks or build tools required.

---

## Competition Documentation

Awarded **1st Place** during the **ACLC Intramurals 2026 — CSO Pixel Craft** challenge for displaying exceptional skill and creativity in frontend web craftsmanship.

| Certificate & 1st Place Gold Medal | 1st Place Recognition | Awarding with Fellow Winners |
| :---: | :---: | :---: |
| ![1st Place Gold Medal and Certificate of Recognition for CSO Pixel Craft](docs/images/pixelcraft-certificate-medal.jpg) | ![Jeril Mark holding the 1st Place Pixel Craft Certificate and Gold Medal](docs/images/pixelcraft-winner-portrait.jpg) | ![CSO Pixel Craft winners holding their certificates and medals](docs/images/pixelcraft-winners-group.jpg) |
| *ACLC Intramurals 2026: CSO Pixel Craft — 1st Place* | *Certificate of Recognition — Jeril Mark Estinsu* | *Pixel Craft Challenge Awarding* |

---

## Highlights & Features

- **Dark & Light Mode Persistence**: Seamless theme switching with CSS custom properties (`:root` / `body.light-mode`), `aria-pressed` accessibility state, dynamic `<meta name="theme-color">` sync, and `localStorage` persistence.
- **Interactive Desktop & Mobile Navigation**:
  - Accessible mega-dropdown panels for **Tutorials**, **References**, **Exercises**, and **Certificates** with `aria-expanded`, `Escape` dismiss, and outside-click close, plus compact **More Options** and **Learner Profile** popovers.
  - Slide-in **Mobile Navigation Drawer** with collapsible category accordions and a dedicated **Mobile Search Panel** below `980px`.
  - **Live Interactive Search Dropdown** across tutorials, languages, tools, and page sections with match highlighting, keyboard navigation (`ArrowUp` / `ArrowDown` / `Enter` / `Escape`), and smooth scrolling to the selected section or card.
  - Horizontally scrollable secondary language bar with smart left/right scroll arrows (click + keyboard accessible) and active language syncing.
- **Learner Dashboard Overview**: Personalized greeting header, interactive "Pick up where you left off" progress card, XP / streak / league stats card, and keyboard-accessible quick-action links to Spaces, Practice, and Certificates.
- **Interactive Learn Code Editor & Live Preview Modal**:
  - Language selector pills (`HTML`, `CSS`, `JavaScript`, `Python`, `SQL`) with syntax-highlighted code snippets and a one-click **Copy Code** button featuring clipboard fallback and `"Copied!"` feedback.
  - **"Try it Yourself" Live Preview Modal** with editable code, `Run »` (`Ctrl/Cmd + Enter`), `Reset`, `Copy`, and a sandboxed `<iframe sandbox="allow-scripts">` preview supporting live HTML/CSS rendering, JS console output, simulated Python output, and in-memory SQL queries.
- **W3Schools Adventure App & Interactive Sections**: Custom CSS phone mockup with floating Lynx mascot, responsive All Languages grid, dynamic Certificates preview card with inline SVG badge, W3Schools Spaces split editor (`index.html` / `style.css` tabs with arrow-key tablist navigation and interactive live preview CTA), Practice coding challenge launcher, and an illustrated Adventure Mode banner with an animated walking Lynx.
- **SEO & Zero-Dependency Static Architecture**: Full Open Graph / Twitter Card metadata, inline SVG favicon, skip-to-content link, and zero build tools—works directly over `file://` or instant GitHub Pages deployment.

---

## Project Structure

```text
PixelCraft/
├── index.html                          # Main entry point (kept at root for GitHub Pages)
├── README.md                           # Project overview, features & setup guide
├── LICENSE                             # MIT License
├── .gitignore                          # OS, editor & temporary file exclusions
├── .editorconfig                       # Consistent formatting settings across editors
├── docs/
│   └── images/                         # Competition documentation & awarding photos
│       ├── pixelcraft-certificate-medal.jpg
│       ├── pixelcraft-winner-portrait.jpg
│       └── pixelcraft-winners-group.jpg
└── src/
    ├── scripts/
    │   ├── theme.js                    # Dark/light theme toggle, theme-color sync & localStorage persistence
    │   ├── learn.js                    # Tutorial language switcher, Copy Code button & Try it Yourself live modal
    │   ├── menus.js                    # Top nav dropdowns, mobile drawer, live search & page-wide interactions
    │   ├── navigation.js               # Secondary language bar smart scroll arrows & language shortcuts
    │   ├── spaces.js                   # W3Schools Spaces accessible file tabs & interactive preview CTA
    │   └── adventure.js                # Adventure Mode Lynx patrol animation & click/keyboard jump
    └── styles/
        ├── main.css                    # Stylesheet entrypoint importing partials in cascade order
        ├── base/
        │   ├── variables.css           # Design tokens & light-mode CSS variables
        │   ├── reset.css               # Base element reset, typography & focus rings
        │   └── animations.css          # Keyframes (fadeIn, slideUp, float) & reduced-motion
        ├── layout/
        │   ├── navigation.css          # Sticky top desktop/mobile nav & secondary language bar
        │   ├── menus.css               # Dropdowns, popovers, mobile drawer, live search, copy & Try-it modal
        │   └── footer.css              # Multi-column footer & responsive layout
        └── sections/
            ├── dashboard.css           # Hero dashboard, continue card, stats & action cards
            ├── adventure-hero.css      # Adventure App showcase & phone mockup
            ├── learn.css               # Tutorials language pills & code editor card
            ├── languages.css           # All Languages responsive grid & wide card
            ├── certificates.css        # Certificates promo & verified W3 SVG badge card
            ├── spaces.css              # Spaces split editor/preview browser mockup
            ├── practice.css            # Practice exercises, quizzes & weekly challenge CTA
            └── adventure-banner.css    # Illustrated Adventure Mode banner & Lynx scene
```

---

## Tech Stack

- **Markup**: Semantic HTML5 + inline SVG graphics
- **Styling**: Modular CSS3 (CSS Grid, Flexbox, Custom Properties, responsive breakpoints down to `360px`)
- **Interactivity**: Vanilla JavaScript (ES6+, scoped IIFE modules with `defer`)
- **Typography & Icons**: Google Fonts (`Source Sans Pro`) & Font Awesome 6

---

## Getting Started

### Option 1: Open Directly

Clone the repository and open `index.html` directly in your browser:

```bash
git clone https://github.com/<your-username>/PixelCraft.git
cd PixelCraft
```

### Option 2: Run a Local Static Server

Using Python:

```bash
python -m http.server 8000
```

Or using Node.js:

```bash
npx serve .
```

Then visit `http://localhost:8000` (or the port shown in your terminal).

---

## Deploying to GitHub Pages

Because `index.html` sits at the repository root and all assets use relative paths:

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → choose `main` and `/ (root)`.
4. Save—your live demo will be published automatically.

---

## Disclaimer

This project is an educational UI clone created for the **PixelCraft Challenge** to demonstrate responsive layout craftsmanship and frontend structure. It is inspired by W3Schools and is not affiliated with or endorsed by Refsnes Data / W3Schools.

---

## Author & License

Created by **Jeril Mark Estinsu** — 1st Place Winner, ACLC Intramurals 2026: CSO Pixel Craft.  
Licensed under the [MIT License](LICENSE).
