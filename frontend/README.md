# DockerFlow Frontend

Production-grade DevOps & CI/CD dashboard built with **React 19**, **Vite**, **Tailwind CSS**, **Recharts**, **Framer Motion**, and **React Hook Form**.

## Quick Start

```bash
cp .env.example .env
npm install
npm run dev
```

The Vite dev server runs on `http://localhost:5173` and proxies `/api/*` requests to `http://localhost:3000`.

## Available Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Production build to `dist/`
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint
- `npm run format:check` — Check Prettier formatting
- `npm run test:coverage` — Run Jest + React Testing Library tests with coverage
