<div align="center">

<img src="docs/images/pixelcraft-logo.jpg" alt="PixelCraft Logo" width="160" />

# PixelCraft

Responsive W3Schools learner dashboard and landing experience — **1st Place** winning entry for **ACLC Intramurals 2026: CSO Pixel Craft**, built with zero frameworks or build tools.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-04AA6D?style=flat-square&logo=githubpages&logoColor=white)](https://jeristack.github.io/PixelCraft/)
![1st Place](https://img.shields.io/badge/CSO%20Pixel%20Craft-1st%20Place-04AA6D?style=flat-square&logo=trophy&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![Vanilla JS](https://img.shields.io/badge/Vanilla%20JS-F7DF1E?style=flat-square&logo=javascript&logoColor=111111)
[![All Rights Reserved](https://img.shields.io/badge/All%20Rights%20Reserved-Showcase%20Only-64748b?style=flat-square)](LICENSE)

[Live Demo](https://jeristack.github.io/PixelCraft/) · [Achievement](#achievement) · [Features](#features) · [Structure](#structure)

</div>

---

## Achievement

| Gold Medal & Certificate | Jeril Mark Estinsu | Awarding Ceremony |
| :---: | :---: | :---: |
| ![1st Place Gold Medal and Certificate of Recognition for CSO Pixel Craft](docs/images/pixelcraft-certificate-medal.jpg) | ![Jeril Mark Estinsu holding the 1st Place certificate and gold medal](docs/images/pixelcraft-winner-portrait.jpg) | ![CSO Pixel Craft winners holding their certificates and medals](docs/images/pixelcraft-winners-group.jpg) |

## Features

<table>
  <thead>
    <tr>
      <th align="center">Area</th>
      <th align="left">Highlights</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center"><strong>Theme &amp; Accessibility</strong></td>
      <td align="justify">Dark/Light mode via CSS custom properties, <code>localStorage</code> persistence, <code>&lt;meta name="theme-color"&gt;</code> sync, skip-to-content link, and WCAG AA contrast.</td>
    </tr>
    <tr>
      <td align="center"><strong>Navigation &amp; Search</strong></td>
      <td align="justify">Accessible mega-dropdowns, profile &amp; overflow popovers, slide-in mobile drawer (<code>&lt;980px</code>), scrollable language bar with smart arrows, and live keyboard-navigable search (<code>&lt;mark&gt;</code> highlights).</td>
    </tr>
    <tr>
      <td align="center"><strong>Interactive Code Playground</strong></td>
      <td align="justify">Language switcher (<code>HTML</code>, <code>CSS</code>, <code>JavaScript</code>, <code>Python</code>, <code>SQL</code>), one-click <strong>Copy Code</strong>, and a sandboxed <em>Try it Yourself</em> live preview modal (<code>Ctrl/Cmd + Enter</code> to run).</td>
    </tr>
    <tr>
      <td align="center"><strong>Dashboard &amp; Sections</strong></td>
      <td align="justify">Progress &amp; XP/streak overview, Adventure App phone mockup, All Languages grid, inline SVG Certificate card, Spaces split editor (<code>index.html</code> / <code>style.css</code> tabs), Practice launcher, and animated walking Lynx banner.</td>
    </tr>
    <tr>
      <td align="center"><strong>Architecture &amp; Stack</strong></td>
      <td align="justify">Semantic HTML5, modular CSS3 (14 partials, responsive down to <code>360px</code>), 6 scoped ES6 IIFE modules (<code>defer</code>), Google Fonts (<code>Source Sans Pro</code>), Font Awesome 6, and Open Graph / Twitter metadata.</td>
    </tr>
  </tbody>
</table>

## Structure

<details>
<summary>View Project Structure</summary>

```text
PixelCraft/
├── index.html                          # Main entry point (root-level for GitHub Pages)
├── README.md                           # Project showcase & documentation
├── LICENSE                             # All Rights Reserved notice (showcase only)
├── .gitignore                          # OS, editor & temporary file exclusions
├── .editorconfig                       # Consistent editor formatting rules
├── assets/
│   └── images/                         # Localized UI icons, sprites & Adventure assets
│       ├── base-lynx.svg
│       ├── chest.webp
│       ├── google-play-arrow.svg
│       ├── lynx-7.webp
│       ├── mascot-lynx.png
│       ├── screen-map.png
│       └── w3schools-logo.svg
├── docs/
│   └── images/                         # Logo, competition documentation & awarding photos
│       ├── pixelcraft-logo.jpg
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

*Publicly displayed as a portfolio & competition showcase only — not open source. All rights reserved; do not copy, redistribute, or reuse without written permission.*  
*Educational UI recreation inspired by W3Schools — not affiliated with or endorsed by Refsnes Data.*

Built by **Jeril Mark Estinsu** · [All Rights Reserved](LICENSE)

</div>
