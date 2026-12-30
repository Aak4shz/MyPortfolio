# Linux systems portfolio

A static portfolio for Linux systems and self-hosted projects, with an optional terminal. GitHub Pages publishes the static site. The Next.js version lives in `portfolio-react/` and can run separately.

## Preview locally

Run `node scripts/build.js serve` with Node.js 22 or newer, then open <http://127.0.0.1:3000/>. Restart the command after editing. Set `PORT` to use a different port.

Run `node scripts/build.test.js` to check the build, or `node scripts/build.js build` to generate `dist/` without starting the preview server.

## Add your details

- **Static site.** Edit the profile and page metadata in `index.html`. Search for `YOUR_` to find the commented contact, résumé, and project links. Replace each value and uncomment the link when it is ready. Put public files such as a résumé in `assets/` and use a relative path such as `assets/resume.pdf`.
- **Next.js preview.** Fill in the profile and project fields in `portfolio-react/lib/portfolio.ts`. Links appear when their fields have values. See [the preview README](portfolio-react/README.md) for its commands.

## Publish with GitHub Pages

In the repository’s **Settings → Pages**, select **GitHub Actions** as the source. Configure a custom domain there once you have verified ownership. The [Pages workflow](.github/workflows/deploy.yml) builds and uploads `dist/`, using the URL reported by Pages to set the 404 return link and generate discovery files.

On a project URL such as `/MyPortfolio/`, submit `/MyPortfolio/sitemap.xml` through your search indexing tool if you want to register it. Crawlers read `robots.txt` at the domain root.

To test a project URL locally, run `SITE_URL=https://example.com/portfolio/ node scripts/build.js serve` and open <http://127.0.0.1:3000/portfolio/>.
