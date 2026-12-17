# RDK UGM 1447 H — Frontend

Official web application for **Ramadhan di Kampus (RDK) UGM 1447 H**, providing event schedules, prayer times, daily menus (Sahur & Takjil), articles, and community information.

## Tampilan UI

![Tampilan halaman utama RDK UGM 1447 H](docs/screenshots/homepage.png)

## Features

- **Beranda (`/`)**: Animated splash screen, hero section, and RDK countdown.
- **Kalender Ajaib (`/Kalender`)**: Interactive Ramadhan calendar, daily prayer schedule, daily agenda, kajian speaker lineup, and *Sajian Hari Ini*.
- **Sahur & Takjil (`/Menu`)**: Daily meal schedule, distribution info, tutorial/guidelines, FAQ accordion, and contact section.
- **Artikel (`/Artikel`)**: Paginated article feed powered by REST API integration (`axios`).
- **Donasi, Galeri, & Main Kuis (`/Donasi`, `/Galeri`, `/Kuis`)**: Dedicated pages for donation info, event gallery, and interactive quiz.
- **Responsive Layout**: Desktop & mobile navigation drawer with consistent branding.

## Tech Stack

- **Framework**: React 19 + Vite 7
- **Styling**: Tailwind CSS 3 + `class-variance-authority` + `tailwind-merge`
- **UI Primitives & Icons**: Radix UI (`Accordion`, `Separator`, `Slot`, `Tabs`), Lucide React
- **Data & Utilities**: Axios, TanStack React Query, `date-fns`
- **Linting**: ESLint 9 (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Project Structure

```text
├── public/                 # Static public assets (banners, icons)
├── src/
│   ├── assets/             # Images, SVG icons, and Figma assets
│   ├── components/
│   │   ├── calendar/       # Kalender Ajaib sections & cards
│   │   ├── common/         # Shared components (SplashScreen)
│   │   ├── home/           # Home HeroSection
│   │   ├── layout/         # Header & Footer
│   │   └── ui/             # Reusable UI primitives (Accordion, Button, Card, Tabs, etc.)
│   ├── data/               # Static/mock Ramadhan data
│   ├── hooks/              # Custom React hooks (useCountdown)
│   ├── pages/              # Route pages & Menu sub-sections
│   └── services/           # Axios API client (api.js)
├── .env.example            # Environment variable template
├── eslint.config.js        # ESLint flat configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── vite.config.js          # Vite configuration
```

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **pnpm** >= 9

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/hisyamardnsyahx/rdk-1447h.git
   cd rdk-1447h
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Configure environment variables:

   ```bash
   cp .env.example .env
   ```

   Update `.env` values as needed:

   ```env
   VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the development server:

   ```bash
   pnpm dev
   ```

## Available Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Start Vite development server |
| `pnpm build` | Build production bundle into `dist/` |
| `pnpm lint` | Run ESLint across the project |
| `pnpm preview` | Preview the production build locally |

## Backend Integration

The **Artikel** page fetches paginated content from `VITE_API_URL` (`/articles`, `/articles/:slug`). Other sections such as **Kalender Ajaib** and **Sahur & Takjil** currently work standalone using local data in `src/data/ramadhanData.js`.
