# Project Overview

- **Description**: Personal portfolio built with Next.js (App Router) and Tailwind CSS. Contains components for a navigation bar, sections for projects, skills, contact, and simple models/utils.

## Prerequisites

- **Node**: Install Node.js >= 18.0.0. Verify with `node -v`.
- **Package manager**: `npm` is used by default. `pnpm` or `yarn` also work.

## Quick Start

- **Install dependencies**: `npm install`
- **Run dev server**: `npm run dev` — open `http://localhost:3000`
- **Build for production**: `npm run build`
- **Start production server**: `npm run start`

## Available Scripts

- `dev`: Start Next.js in development mode (`npm run dev`).
- `build`: Create a production build (`npm run build`).
- `start`: Start the production server (`npm run start`).
- `lint`: Run ESLint (`npm run lint`).

## Project Structure (important files)

- `app/`: Next.js app routes and components.
- `app/components/`: UI components such as `Navbar.tsx` and section components.
- `app/page.tsx`: Root page for the site.
- `public/`: Static assets.
- `package.json`: Scripts and dependencies.
- `tsconfig.json`: TypeScript configuration.

## Styling

- This project uses Tailwind CSS (see `tailwind.config.js` / PostCSS config). Modify classes in the components or update utility classes in `app/components/navbarClasses.ts`.

## Git & Deployment

- To initialize a local Git repository:

```bash
git init
git add .
git commit -m "chore: initial commit"
```

- To publish to GitHub (assuming a remote exists):

```bash
git remote add origin https://github.com/<user>/<repo>.git
git branch -M main
git push -u origin main
```

- Recommended deployment: Vercel (connect the GitHub repo and deploy the `main` branch).

## Troubleshooting

- If the dev server fails to start, run `npm install` again and check Node version.
- For TypeScript errors, run `npx tsc --noEmit` to surface issues.

## Contributing

- Please open an issue or PR if you want to propose changes. Keep changes focused and add brief descriptions to commits.

## Contact

- For help, open an issue in the repo or reach out to the project owner.

---

Generated README — edit to add your project-specific links and contact info.
