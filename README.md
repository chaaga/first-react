# First React

A collection of React exercises and small projects created while learning React fundamentals. The repository is organized as a chapter-based Vite playground rather than as one finished production application.

## Topics covered

- JSX and components
- Props and component composition
- React state with `useState`
- Mapping arrays into lists of components
- Event handling and forms
- Conditional rendering
- Controlled and uncontrolled form inputs
- Parent-to-child and shared state
- Inline and CSS styling
- API integration and Markdown rendering

## Project structure

- `src/` - the main Vite starter application
- `chapters/` - React exercises grouped by topic and lesson
- `public/` - public static assets
- `README.md` - project overview and setup instructions

Each chapter with `index.html`, `index.jsx`, and `index.css` can be opened through Vite by visiting its folder URL.

For example:

```text
http://localhost:5173/chapters/03-react-state/51.%20Chef%20Claude%20challenge%20-%20refactor%20to%20separate%20components/
```

## Run locally

```powershell
cd C:\Users\charu\projects\first-react
npm install
npm run dev
```

Then open the local URL printed by Vite, usually:

```text
http://localhost:5173/
```

## API key safety

Some AI exercises may contain environment-variable setup for OpenAI or other providers.

- Never commit API keys or `.env.local` files.
- Use a backend for API calls in real or deployed applications.
- Browser-accessible keys beginning with `VITE_` are visible to users and should only be used for temporary local experiments.
- Revoke exposed keys immediately and replace them with new keys.

## Learning status

This repository contains learning exercises, so some folders may demonstrate simpler or earlier implementations. The code is intentionally kept as a record of progress while React concepts are being practiced.
