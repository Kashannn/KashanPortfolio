# Graph Report - KashanPortfolio  (2026-11-29)

## Corpus Check
- Corpus is ~13,977 words - fits in a single context window. You may not need a graph.

## Summary
- 75 nodes · 140 edges · 16 communities (9 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ESLint Plugins
- App Shell and Pages
- Runtime Dependencies
- Package Metadata and Tailwind
- Build and Lint DevDeps
- Core Navigation and Home
- Vite Build Tooling
- NPM Scripts
- Animated Detail and Contact
- Module Group 9
- Module Group 10
- Module Group 11
- Module Group 12
- Module Group 13

## God Nodes (most connected - your core abstractions)
1. `react` - 12 edges
2. `App()` - 12 edges
3. `react-router-dom` - 10 edges
4. `framer-motion` - 9 edges
5. `scripts` - 5 edges
6. `react-dom` - 3 edges
7. `@eslint/js` - 3 edges
8. `@vitejs/plugin-react` - 3 edges
9. `eslint-plugin-react` - 3 edges
10. `eslint-plugin-react-hooks` - 3 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `Navbar()`  [EXTRACTED]
  src/App.jsx → src/components/Navbar.jsx
- `App()` --calls--> `About()`  [EXTRACTED]
  src/App.jsx → src/pages/About.jsx
- `App()` --calls--> `Contact()`  [EXTRACTED]
  src/App.jsx → src/pages/Contact.jsx
- `App()` --calls--> `Home()`  [EXTRACTED]
  src/App.jsx → src/pages/Home.jsx
- `App()` --calls--> `ProjectDetail()`  [EXTRACTED]
  src/App.jsx → src/pages/ProjectDetail.jsx

## Import Cycles
- None detected.

## Communities (16 total, 7 thin omitted)

### Community 0 - "ESLint Plugins"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.17.0, eslint-plugin-react@^7.37.2, eslint-plugin-react-hooks@^5.0.0, eslint-plugin-react-refresh@^0.4.16, @eslint/js, eslint-plugin-react, eslint-plugin-react-hooks, eslint-plugin-react-refresh

### Community 1 - "App Shell and Pages"
Cohesion: 0.42
Nodes (5): App(), ScrollToTop(), Footer(), Services(), VideoGallery()

### Community 2 - "Runtime Dependencies"
Cohesion: 0.25
Nodes (6): dependencies, framer-motion@^12.23.12, react@^18.3.1, react-dom@^18.3.1, react-router-dom@^7.1.1, react-dom

### Community 3 - "Package Metadata and Tailwind"
Cohesion: 0.29
Nodes (6): tailwindcss@^3.4.17, name, private, type, version, tailwindcss

### Community 4 - "Build and Lint DevDeps"
Cohesion: 0.29
Nodes (7): devDependencies, eslint@^9.17.0, postcss@^8.4.49, @types/react-dom@^18.3.5, eslint, postcss, @types/react-dom

### Community 5 - "Core Navigation and Home"
Cohesion: 0.38
Nodes (4): react, react-router-dom, Navbar(), Home()

### Community 6 - "Vite Build Tooling"
Cohesion: 0.40
Nodes (4): vite@^6.0.5, @vitejs/plugin-react@^4.3.4, vite, @vitejs/plugin-react

### Community 7 - "NPM Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 8 - "Animated Detail and Contact"
Cohesion: 0.40
Nodes (3): framer-motion, Contact(), ProjectDetail()

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `Build and Lint DevDeps` to `ESLint Plugins`, `Package Metadata and Tailwind`, `Vite Build Tooling`, `Module Group 9`, `Module Group 10`, `Module Group 11`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Why does `react-router-dom` connect `Core Navigation and Home` to `App Shell and Pages`, `Runtime Dependencies`, `Package Metadata and Tailwind`, `Animated Detail and Contact`, `Module Group 12`, `Module Group 13`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **Why does `react` connect `Core Navigation and Home` to `App Shell and Pages`, `Runtime Dependencies`, `Package Metadata and Tailwind`, `Animated Detail and Contact`, `Module Group 12`, `Module Group 13`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._