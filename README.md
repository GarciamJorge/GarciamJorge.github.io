# Jorge Miguel Garcia: portfolio site

React + Vite + plain CSS. No backend, no database. Deploys to GitHub Pages with GitHub Actions.

## Run it on your computer

You need Node.js 20.19+ or 22.12+ (`node -v` to check; Vite 8 won't run on older versions).

```bash
npm install      # once, downloads React and Vite into node_modules/
npm run dev      # starts a local server, usually http://localhost:5173
```

Edits show up in the browser as soon as you save.

## Where things live

| Folder | What's in it | When you touch it |
|---|---|---|
| `src/data/` | Your bio, projects, experience, skills | Most edits happen here |
| `src/sections/` | One file per page section (Hero, About, Projects, Experience, Contact) | To change what a section shows |
| `src/components/` | Reusable pieces: nav, theme toggle, filter buttons, project row, dialog, hero graphic | To change how a piece behaves |
| `src/styles/` | `tokens.css` (colors, fonts, sizes), `base.css`, `components.css`, `sections.css` | To change the look |
| `public/` | Photo, project images, `resume.pdf`, favicon | To swap images and your résumé |
| `src/App.jsx` | Puts the sections in order | Rarely |

## Before you publish

- [ ] Route résumés: add AI-agent, robotics, and analyst PDFs to `public/` and list them in `resumeByCategory` in `src/data/profile.js`
- [ ] `src/data/projects.js`: the shelter analysis `result` still needs your key finding
- [ ] `public/images/`: replace the placeholder SVGs with your photo and project screenshots, then update the paths in `src/data/`
- [ ] `src/data/experience.js`: add dates for the two Hartnell roles if you want them shown (the left column shows "Part-time" / "Internship" until then)
- [ ] When your résumé changes, replace `public/resume.pdf` (keep the file name) and update `src/data/` to match

Tip: save screenshots as `.webp` around 1600 × 1000 to keep the page fast.

## Add a project

Copy one object in `src/data/projects.js`, give it a new `id`, and change the fields. A new `category` gets its own filter button automatically. Set `featured: true` on exactly one project.

## Deploy to GitHub Pages

1. Create a new **public** repo on GitHub. Name it `Jvvne.github.io` for the address `https://Jvvne.github.io/`, or anything else (like `portfolio`) for `https://Jvvne.github.io/portfolio/`.
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/Jvvne/REPO-NAME.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab and watch the "Deploy to GitHub Pages" run. When it's green, the site is live at the address from step 1.

After that, every `git push` to `main` rebuilds and republishes the site.

`vite.config.js` uses `base: "./"`, so the same build works under either address with no edits.

## How the interactive parts work

- **Dark mode**: a small script in `index.html` picks the theme before the page draws (saved choice, otherwise the visitor's system setting). `src/hooks/useTheme.js` saves the visitor's choice in `localStorage`.
- **Filters**: `src/App.jsx` holds the selected category, so both the filter buttons and the three routes under your tagline can change it. Buttons use `aria-pressed` so screen readers know which one is on. The résumé link next to the filters uses `resumeByCategory` in `src/data/profile.js` when a route has its own PDF.
- **Project cards**: `src/components/ProjectCard.jsx` shows the same five parts for every project (problem, what I built, result, stack, links). The content lives in `src/data/projects.js`.
- **More details**: `src/components/ProjectDialog.jsx` uses the browser's `<dialog>`, which handles focus, Tab, and Esc for you.
- **Hero graphic**: `src/components/FieldPath.jsx` animates a robot driving a route that writes "28" with `requestAnimationFrame`. Visitors who turn on "reduce motion" see the finished path instead.
