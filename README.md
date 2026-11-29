# KashanPortfolio — Kashan Ashraf's Developer Portfolio

A modern, responsive personal portfolio web application for **Kashan Ashraf** (Flutter Developer with 2+ years of experience), built with **React 18**, **Vite 6**, **Tailwind CSS 3**, **Framer Motion**, and **React Router DOM 7**.

---

## Tech Stack

- **Framework**: React `18.3.1` (`react`, `react-dom`)
- **Build Tool**: Vite `6.0.5` (`@vitejs/plugin-react`)
- **Routing**: React Router DOM `7.1.1` (`BrowserRouter`, `Routes`, `Route`)
- **Styling**: Tailwind CSS `3.4.17`, PostCSS, Autoprefixer
- **Animations**: Framer Motion `12.23.12`
- **Linting**: ESLint `9.17.0`

---

## Pages & Routes

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `src/pages/Home.jsx` | Hero section, downloadable CV, and featured projects |
| `/about` | `src/pages/About.jsx` | Developer bio, experience, and project highlights |
| `/projects` | `src/pages/Projects.jsx` | Filterable portfolio grid (`all`, `ai`, `social`, `ecommerce`, `education`, `productivity`) |
| `/project/:id` | `src/pages/ProjectDetail.jsx` | Detailed case studies (overview, challenge, solution, features, tech stack, achievements, testimonials) |
| `/services` | `src/pages/Services.jsx` | 6 service offerings with features, tech stack, starting prices, and timelines |
| `/videos` | `src/pages/VideoGallery.jsx` | Embedded YouTube video showcase |
| `/contact` | `src/pages/Contact.jsx` | Interactive contact form and direct links (Email, Phone, LinkedIn, GitHub) |

---

## Featured Projects

1. **Global Connect** (`/project/1`) — Cross-platform traveler social networking app *(Flutter, Dart, Firebase, Ticketmaster API)*
2. **Arny - AI Agent** (`/project/2`) — Voice-interactive AI travel assistant iOS app *(Flutter, OpenAI GPT-4o, Firebase)*
3. **Master EM** (`/project/3`) — Educational quiz & content management app *(Flutter, Dart, Firebase)*
4. **LookBook** (`/project/4`) — Fashion Concierge barcode-scanning app *(Flutter, Dart, Firebase)*
5. **Bundy Track** (`/project/5`) — Work hours & overtime tracking app *(Flutter, Dart, Firebase)*
6. **Resume Builder App** (`/project/6`) — Personalized CV creation app *(Flutter, Dart, Firebase, API)*

---

## Project Structure

```text
KashanPortfolio/
├── .serena/                  # Serena MCP project config & persistent AI memories
│   ├── project.yml           # Language backend & project settings
│   └── memories/             # project_overview.md, codebase_structure.md, conventions_and_commands.md
├── .gsd/                     # GSD (Get Shit Done) spec-driven planning & state
│   ├── PROJECT.md            # Project vision, stack, constraints, core apps
│   ├── ROADMAP.md            # Milestones & phases
│   ├── REQUIREMENTS.md       # Functional requirements
│   ├── STATE.md              # Live project status & next actions
│   ├── config.json           # GSD workflow configuration
│   ├── codebase/             # Architecture map
│   ├── milestones/           # Completed milestone archives
│   └── phases/               # Phase execution summaries
├── graphify-out/             # Graphify AST knowledge graph
│   ├── GRAPH_REPORT.md       # Plain-language graph audit, god nodes, communities
│   ├── graph.json            # Queryable knowledge graph JSON
│   ├── graph.html            # Interactive browser graph visualization
│   ├── manifest.json         # Incremental update manifest
│   └── cache/                # File hash cache
├── public/                   # Static images, project covers, and Kashan Ashraf CV .pdf
├── src/
│   ├── components/           # Navbar.jsx, ScrollToTop.jsx
│   ├── pages/                # Home, About, Projects, ProjectDetail, Services, VideoGallery, Contact, Footer
│   ├── App.jsx               # Router & layout shell
│   ├── main.jsx              # React entry point
│   └── input.css             # Tailwind directives
├── index.html                # HTML entry point
├── package.json              # Dependencies & npm scripts
├── tailwind.config.js        # Tailwind configuration
└── vite.config.js            # Vite configuration
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run ESLint
npm run lint

# Preview production build
npm run preview
```

---

## AI & Knowledge Tooling

- **Serena**: Configured via `.serena/project.yml` and `.serena/memories/` for semantic code navigation and persistent project context.
- **GSD (`.gsd/`)**: Tracks project specs, milestones, requirements, and session continuity in plain Markdown/JSON.
- **Graphify (`graphify-out/`)**: AST knowledge graph (`75` nodes, `140` edges, `16` communities). Open `graphify-out/graph.html` in a browser to explore visually, or run `graphify query "<question>"` to query architecture relationships.
