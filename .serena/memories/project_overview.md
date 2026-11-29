# Project Overview — KashanPortfolio

## Summary
Personal portfolio web application for **Kashan Ashraf**, a Flutter Developer with 2+ years of experience building cross-platform mobile applications (iOS & Android) with Firebase, REST APIs, and AI integrations.

## Tech Stack
- **Framework**: React 18.3.1 (`react`, `react-dom`)
- **Build Tool**: Vite 6.0.5 (`@vitejs/plugin-react`)
- **Routing**: React Router DOM 7.1.1 (`BrowserRouter`, `Routes`, `Route`)
- **Styling**: Tailwind CSS 3.4.17 (`postcss`, `autoprefixer`)
- **Animations**: Framer Motion 12.23.12
- **Linting**: ESLint 9.17.0 (`eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Routes (`src/App.jsx`)
- `/` → `Home` (`src/pages/Home.jsx`) — Hero section, CV download, featured projects
- `/about` → `About` (`src/pages/About.jsx`) — Bio, experience, full project highlights
- `/projects` → `Projects` (`src/pages/Projects.jsx`) — Filterable portfolio grid (All, AI & ML, Social Apps, E-commerce, Education, Productivity)
- `/project/:id` → `ProjectDetail` (`src/pages/ProjectDetail.jsx`) — Case study view for each project
- `/services` → `Services` (`src/pages/Services.jsx`) — Freelance/consulting services & pricing
- `/videos` → `VideoGallery` (`src/pages/VideoGallery.jsx`) — Embedded YouTube showcase
- `/contact` → `Contact` (`src/pages/Contact.jsx`) — Contact form & direct links (Email, Phone, LinkedIn, GitHub)

## Featured Projects
1. **Global Connect** (`/project/1`) — Social Networking App for travelers (Flutter, Dart, Firebase, API)
2. **Arny - AI Agent** (`/project/2`) — AI-powered travel assistant iOS app (Flutter, OpenAI API, GPT-4, Firebase)
3. **Master EM** (`/project/3`) — Educational quiz & content management app (Flutter, Dart, Firebase)
4. **LookBook** (`/project/4`) — Fashion Concierge barcode-scanning app (Flutter, Dart, Firebase)
5. **Bundy Track** (`/project/5`) — Work hours & overtime tracking app (Flutter, Dart, Firebase)
6. **Resume Builder App** (`/project/6`) — Personalized CV creation app (Flutter, Dart, Firebase, API)
