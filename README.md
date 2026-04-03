# EnvManager

A powerful .env file editor and manager — 100% client-side, no data ever leaves your browser.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## Features

- **Parse & Edit** — Paste .env content, parse into an editable key-value table
- **Inline Editing** — Edit keys and values directly in the table
- **Add/Remove Variables** — Manage your environment variables with ease
- **Toggle Visibility** — Show/hide sensitive values (per-variable or global toggle)
- **Compare Files** — Side-by-side diff of two .env files (missing keys, different values)
- **Generate .env.example** — Strip values, keep keys and comments
- **Validate Format** — Detect spaces around `=`, missing quotes, duplicate keys, invalid names
- **Multi-Format Export** — `.env`, `.env.example`, JSON, YAML, Docker `--env-file`
- **Stack Templates** — Pre-configured templates for Next.js, Express, Django, and Rails
- **Dark Mode** — Beautiful dark/light theme toggle

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Zustand](https://zustand-demo.pmnd.rs/) (State Management)
- [Framer Motion](https://www.framer.com/motion/) (Animations)
- [Lucide React](https://lucide.dev/) (Icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Privacy

All processing happens in your browser. No server calls, no analytics, no data collection. Your environment variables never leave your machine.

## License

MIT
