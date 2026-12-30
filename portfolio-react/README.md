# Next.js portfolio preview

This app is a preview of the portfolio. The repository root contains the site deployed to GitHub Pages.

- `/` has selected projects and contact links.
- `/about` has background and skills, with space for education.
- `/demo` has interactive interface demos.

## Run locally

Use Node.js 20.9 or newer. Run these commands from `portfolio-react/`.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
The development and production scripts use Webpack with the Tailwind PostCSS plugin.

```sh
npm run lint
npm run build
npm run start
```

## Add public links

Edit [`lib/portfolio.ts`](lib/portfolio.ts). Leave any unavailable value as an empty string.

| Field | What to add |
| --- | --- |
| `profile.name` | Your public display name |
| `profile.bio`, `profile.location`, and `profile.education` | An optional short bio, location, and education summary |
| `profile.email` | An email address, without `mailto:` |
| `profile.github` and `profile.linkedin` | Full public profile URLs |
| `profile.resume` | A public résumé URL or `/resume.pdf` after adding the file to `public/` |
| Each project's `source` and `demo` | The specific repository and a working demo or project write-up URL |
