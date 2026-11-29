# Codebase Architecture Map

## Entry Points
- `index.html` → loads `/src/main.jsx`
- `src/main.jsx` → mounts `<App />` into `#root`
- `src/App.jsx` → configures `BrowserRouter`, `ScrollToTop`, `Navbar`, `Routes`, and `Footer`

## Component & Page Dependency Flow
- `App.jsx`
  - `components/ScrollToTop.jsx`
  - `components/Navbar.jsx`
  - `pages/Home.jsx`
  - `pages/About.jsx`
  - `pages/Projects.jsx`
  - `pages/ProjectDetail.jsx`
  - `pages/Services.jsx`
  - `pages/VideoGallery.jsx`
  - `pages/Contact.jsx`
  - `pages/Footer.jsx`

## Knowledge Graph Reference
See `graphify-out/GRAPH_REPORT.md` and `graphify-out/graph.json` for AST node/edge relationships and community clusters.
