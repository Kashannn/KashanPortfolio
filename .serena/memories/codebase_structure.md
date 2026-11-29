# Codebase Structure

## Root Files
- `index.html` — HTML entry point (`<title>Kashan Ashraf </title>`)
- `package.json` — Dependencies and npm scripts (`dev`, `build`, `lint`, `preview`)
- `vite.config.js` — Vite configuration
- `tailwind.config.js` — Tailwind CSS content paths and theme
- `postcss.config.js` — PostCSS configuration
- `eslint.config.js` — ESLint flat config
- `README.md` — Project documentation

## Source Directory (`src/`)
- `src/main.jsx` — React root mount
- `src/App.jsx` — Router & layout shell (`Navbar`, `ScrollToTop`, `Routes`, `Footer`)
- `src/input.css` — Tailwind CSS directives
- `src/components/Navbar.jsx` — Sticky top navigation bar with mobile menu and CV download
- `src/components/ScrollToTop.jsx` — Scrolls to top on route change
- `src/pages/Home.jsx` — Landing page
- `src/pages/About.jsx` — About & background page
- `src/pages/Projects.jsx` — Projects catalog with category filtering
- `src/pages/ProjectDetail.jsx` — Detailed project case studies (IDs 1–6)
- `src/pages/Services.jsx` — Services offered & process
- `src/pages/VideoGallery.jsx` — YouTube video showcase
- `src/pages/Contact.jsx` — Contact form and social/contact links
- `src/pages/Footer.jsx` — Site footer

## Public Assets (`public/`)
- `Kashan Ashraf CV .pdf` — Downloadable resume
- `profile.png` — Profile image
- Project cover images & screenshots (`Global Connect Cover.png`, `Arny App Cover.png`, `Arny 1.png`, `MasterEmCover.jpeg`, `Master EM.png`, `LookBook Cover.png`, `LookBook App Design UI.png`, `Bundy App Cover.png`, `Bundy App.png`, `Resume Builder App Cover.png`, `cv app .png`)

## AI & Knowledge Tooling Directories
- `.serena/` — Serena MCP project configuration and persistent memories
- `.gsd/` — GSD (Get Shit Done) spec-driven planning & state tracking
- `graphify-out/` — Graphify AST knowledge graph (`graph.json`, `GRAPH_REPORT.md`, `graph.html`)
