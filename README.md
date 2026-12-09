# PixelCraft — W3Schools Dashboard & Landing Page Clone

![1st Place Winner](https://img.shields.io/badge/PixelCraft%20Challenge-1st%20Place%20Winner-04AA6D?style=for-the-badge&logo=trophy&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111)
![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

> **1st Place Winning Entry — PixelCraft Challenge**  
> A responsive, pixel-focused recreation of the W3Schools learner dashboard and landing experience, built purely with semantic HTML5, modular CSS3, and vanilla JavaScript—no frameworks or build tools required.

---

## Highlights & Features

- **Dark & Light Mode Persistence**: Seamless theme switching with CSS custom properties (`:root` / `body.light-mode`), `aria-pressed` accessibility state, and `localStorage` persistence.
- **Fully Responsive Navigation**: Adaptive desktop navigation bar with search and quick actions, automatic mobile header layout below `950px`, and a horizontally scrollable secondary language strip with smooth arrow controls.
- **Learner Dashboard Overview**: Personalized greeting header, "Pick up where you left off" progress card, XP / streak / league stats card, and quick-action shortcuts.
- **W3Schools Adventure App Showcase**: Two-column hero card featuring a custom CSS phone mockup, pixel-grid game map UI, and floating Lynx mascot animation (respects `prefers-reduced-motion`).
- **Interactive UI Sections**: Language selector pills, syntax-highlighted code editor card, responsive All Languages grid, verified HTML Developer certificate card with custom inline SVG badge, W3Schools Spaces split code/preview browser mockup, Practice CTA, and an interactive Adventure Mode banner where clicking the Lynx toggles its movement.
- **Zero-Dependency Static Architecture**: Works directly via local file preview or instant GitHub Pages deployment without a bundler.

---

## Project Structure

```text
PixelCraft/
├── index.html                          # Main entry point (kept at root for GitHub Pages)
├── README.md                           # Project overview, features & setup guide
├── LICENSE                             # MIT License
├── .gitignore                          # OS, editor & temporary file exclusions
├── .editorconfig                       # Consistent formatting settings across editors
└── src/
    ├── scripts/
    │   ├── theme.js                    # Dark/light theme toggle & localStorage sync
    │   ├── navigation.js               # Secondary language bar smooth scroll controls
    │   ├── learn.js                    # Interactive tutorial language switcher & code preview
    │   ├── spaces.js                   # W3Schools Spaces editor file tab switcher
    │   └── adventure.js                # Adventure Mode Lynx click animation
    └── styles/
        ├── main.css                    # Stylesheet entrypoint importing partials in cascade order
        ├── base/
        │   ├── variables.css           # Design tokens & light-mode CSS variables
        │   ├── reset.css               # Base element reset, typography & focus rings
        │   └── animations.css          # Keyframes (fadeIn, slideUp, float) & reduced-motion
        ├── layout/
        │   ├── navigation.css          # Sticky top desktop/mobile nav & secondary language bar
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

Created by **Jeril Mark** — 1st Place Winner, PixelCraft Challenge.  
Licensed under the [MIT License](LICENSE).
