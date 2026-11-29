# Conventions & Commands

## NPM Scripts
- `npm run dev` — Start Vite development server
- `npm run build` — Production build to `dist/`
- `npm run lint` — Run ESLint across the repository
- `npm run preview` — Preview production build locally

## Code & UI Conventions
- Functional React components using `.jsx` extension
- Client-side routing with `react-router-dom` (`Link`, `useParams`, `BrowserRouter`)
- Utility-first styling with Tailwind CSS (`slate-900`, `blue-*`, `purple-*` gradients)
- Page/section entrance and hover animations via `framer-motion`
- Project data is currently stored locally as JS objects inside `Home.jsx`, `About.jsx`, `Projects.jsx`, and `ProjectDetail.jsx`
- Static images and CV PDF are served from `public/` using root-relative paths (e.g., `/Global Connect Cover.png`)
