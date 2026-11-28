# Mayur Bari: Developer Portfolio

A data-driven portfolio built with **React 19 + Vite 8**. Neo-brutalist editorial design, two full case studies with editable SVG architecture diagrams, dark/light theme, and a validated contact form.

## Tech stack (exact versions in `package-lock.json`)

| Purpose | Package |
| --- | --- |
| UI | react / react-dom 19.3.1 |
| Build | vite 8.4.0, @vitejs/plugin-react 6.3.0 |
| Routing | react-router-dom 7.18.7 |
| Animation | motion 14.14.0 (`import ... from 'motion/react'`) |
| Icons | lucide-react 1.82.0 |
| Fonts (self-hosted) | Bricolage Grotesque, Space Grotesk, Syne, Anton (headings), Instrument Sans (body), JetBrains Mono |
| Lint | eslint 10.15.0 with react-hooks and react-refresh |

Requires Node.js `^20.19.0` or `>=22.12.0`.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
```

## Folder structure

```
public/            favicon, resume.pdf, images/ (og image)
src/data/          ALL your content (edit these, not components)
src/components/    reusable UI (Button, Navbar, TechStack, ProjectCard, ArchitectureDiagram...)
src/sections/      home page sections (Hero, About, Skills, Projects, Experience, Achievements, Contact)
src/pages/         Home, ProjectDetails (case studies), NotFound
src/styles/        variables.css (colours), global.css, animations.css, responsive.css
```

## Updating your content

| I want to... | Edit |
| --- | --- |
| Change name, email, phone, headline, resume path | `src/data/personalInfo.js` |
| Change GitHub / LinkedIn | `src/data/socialLinks.js` |
| Edit the About section | `src/data/about.js` |
| Edit skills | `src/data/skills.js` (add a string to an `items` array) |
| Add experience | `src/data/experience.js` |
| Edit education | `src/data/education.js` |
| Edit stats / certifications | `src/data/achievements.js` |

### Add a project

Append one object to the array in `src/data/projects.js` (copy an existing one). It appears on the home page and gets its own case-study page at `/projects/<slug>` automatically.

```js
{
  slug: 'my-new-app',            // used in the URL
  index: '03',
  title: 'My New App',
  subtitle: 'One-line description',
  category: 'Full Stack Development',
  tech: ['React.js', 'Node.js'],
  summary: 'Short card description.',
  features: ['Feature one', 'Feature two'],
  deployment: 'Frontend on Vercel, backend on Render.',
  preview: { type: 'tasks', image: '' },
  links: { github: 'https://github.com/you/repo', live: 'https://your-app.vercel.app' },
  caseStudy: { overview: '...', problem: '...', authentication: '...', realtime: '', database: '...', security: '...', challenges: ['...'], implementation: '...' },
  architecture: { width: 900, height: 400, nodes: [/* ... */], edges: [/* ... */] },
}
```

Empty strings in `caseStudy` are skipped, so you only show sections that apply.

### Project links

`links.github` and `links.live` are **empty on purpose**. Fill in your real URLs; until then the buttons show as disabled ("link not added"). Nothing is invented.

### Edit an architecture diagram

In `architecture.nodes`, change `label`, `sub`, position (`x`, `y`) and size (`w`, `h`). In `architecture.edges`, change `label` or the `from`/`to` node ids. The SVG redraws itself.

### Hero graphic

The hero shows a wordless orbit animation around a terminal. Edit the typed lines in `terminalLines` (`src/data/personalInfo.js`) and the rings in `src/components/Orbit.jsx`.

### Real project screenshots

The cards show built-in **illustrative** previews, labelled as such. To use a real screenshot, put it in `public/images/` and set `preview.image` in `projects.js`.

### Resume link

The hero's **View resume** button opens your resume in a new tab (nothing is downloaded). Paste your Google Drive link into `resumeUrl` in `src/data/personalInfo.js`:

```js
resumeUrl: 'https://drive.google.com/file/d/XXXXXXXX/view?usp=sharing',
```

In Drive: right-click the file, **Share**, and set *General access* to **Anyone with the link, Viewer**. Until you add a link, the button opens the placeholder `public/resume.pdf` instead (generated from your portfolio data, so replace or ignore it).

## Contact form

Without configuration, the form validates input and opens the visitor's email app with the message pre-filled (it says clearly that nothing has been sent yet). To send directly from the site, copy `.env.example` to `.env` and set:

```
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-id
```

The form then POSTs JSON `{ name, email, subject, message }` and shows success only when the server returns an OK response.

## Change the font

Open **`src/fonts.config.js`** and change one word:

```js
export const activeFont = 'bricolage'   // 'bricolage' | 'space-grotesk' | 'syne' | 'anton'
```

All typography lives in **`src/styles/fonts.css`**. Each preset has knobs (`--display-tracking`, `--hero-scale`, `--hero-leading`...) explained at the top of that file, plus step-by-step instructions for adding any other Fontsource font. Body and code fonts are the two variables in the first `:root` block of that file.

## Customize colours

Edit the variables at the top of `src/styles/variables.css` (`--accent` is the electric lime; the light theme has its own block).

## Deploy

**Vercel:** push to GitHub, import the repo, framework preset *Vite*. `vercel.json` already handles client-side routes.
**Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` handles routes.

Remember to update the canonical page title and `og:image` in `index.html` once you have a domain.
