# Moinuddin Mohammad — Portfolio

A dark, developer-themed portfolio built with React + Vite. Showcases
skills, experience, and projects, and links out to GitHub, LinkedIn, and
LeetCode.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Deploy to GitHub Pages (recommended path)

1. **Create a repo** on GitHub, e.g. `portfolio` (any name works).
2. **Push this project** to that repo:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/moinuddin-hmza/portfolio.git
   git push -u origin main
   ```
3. **Set the base path** in `vite.config.js` to match your repo name:
   ```js
   base: "/portfolio/",   // must match your repo name exactly, with slashes
   ```
   - If you name the repo `moinuddin-hmza.github.io` (a *user site*), set
     `base: "/"` instead.
4. **Enable GitHub Pages via Actions**:
   - Go to your repo → **Settings → Pages**.
   - Under "Build and deployment", set **Source** to **GitHub Actions**.
   - The included workflow (`.github/workflows/deploy.yml`) will build and
     deploy automatically on every push to `main`.
5. Your site will be live at:
   `https://moinuddin-hmza.github.io/portfolio/`
   (or `https://moinuddin-hmza.github.io/` for a user site)

## After you deploy: finish the social share preview

`index.html` has Open Graph / Twitter Card tags for when your link is
shared on LinkedIn, WhatsApp, etc. They use a placeholder `SITE_URL` that
needs your real deployed URL:

1. Open `index.html`.
2. Replace every `SITE_URL` with your actual live URL, e.g.
   `https://moinuddin-hmza.github.io/portfolio` (no trailing slash).
3. Rebuild and push — the next time someone pastes your link anywhere,
   it'll show your name, photo, and tagline as a rich preview card
   instead of a plain gray box.

## Adding testimonials

The Testimonials section is wired up but ships empty on purpose — no
placeholder text, so nothing fake-looking goes live by accident. To add
real quotes (from a mentor, professor, or teammate), open `src/App.jsx`,
find the `TESTIMONIALS` array near the top, and add entries like:
```js
{ quote: "Great to work with...", name: "Jane Doe", role: "Senior Engineer, Infosys" }
```
The section automatically appears once there's at least one entry.

## Updating content

All page copy and data lives in `src/App.jsx` at the top (`LINKS`,
`SKILLS`, `EXPERIENCE`, `PROJECTS`, `CERTS`). Edit those arrays to update
text — no need to touch the layout/JSX below them for routine content
changes.

- `public/photo.jpg` — profile photo
- `public/resume/Moinuddin_Mohammad_Resume.pdf` — the résumé linked from
  the nav bar and hero button

### Adding project links

Two projects (`Learning App`, `AI Chatbot System`) currently have no
`github` link set in `PROJECTS` (`src/App.jsx`) — add the repo URL there
once you push those to GitHub, and the "Repo private" placeholder badge
will automatically turn into a working "View code" link. Same goes for
`live` if you deploy a live demo anywhere.

## Tech

React 18 · Vite 5 · plain CSS (no framework) · deployed via GitHub Actions
to GitHub Pages.
