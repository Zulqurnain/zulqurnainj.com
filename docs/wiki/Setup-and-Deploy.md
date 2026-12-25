# Setup and deploy

## Run it on your computer

You need Git and Node.js 20.9 or newer.

```bash
git clone https://github.com/Zulqurnain/zulqurnainj.com
cd zulqurnainj.com
npm install
npm run dev
```

Open `http://localhost:3000`. No settings or keys are needed. The AI assistant button does not appear there, because the assistant is a separate program.

## Change something

| What | Where |
|------|-------|
| Text and skills on the home page | `src/views/HomeView.tsx` |
| Services page | `src/views/ServicesView.tsx` and `src/components/ServicesList.tsx` |
| Full page of one service | `src/views/<Name>View.tsx` |
| Projects | `src/components/ProjectsSection.tsx` |
| Project pictures | `public/images/projects/` |
| SaaS tools | `src/components/SaasToolsGrid.tsx` and `src/views/SaasView.tsx` |
| Menu and contact links | `src/components/Header.tsx` and `src/components/Footer.tsx` |
| Indonesian text | `src/i18n/id/` (the English text is the key; a missing text stays English) |
| Summary and copies for AI tools | `public/llms.txt` and the `index.md` files in `public/`, and the same files in `public/id/` |
| List of pages for search engines | `src/app/sitemap.ts` |

After a change to an English text, change its Indonesian text and both Markdown copies too. `npm test` names every text without a translation.

## Check it

```bash
npm run lint
npx tsc --noEmit
npm run build
npm test           # after the build
```

The tests open the site in a browser. Get the browsers once with `npx playwright install chromium webkit`. WebKit, the engine of the iPhone, is used when it is installed.

The finished site is in the folder `out/`. GitHub runs the first three checks for every pull request.

## Publish it

A push to `master` starts a GitHub Actions job. It builds the site and puts it live. Any host for plain files can serve the `out/` folder.

## Number a new version

1. Change `version` in `package.json` and `package-lock.json`.
2. Add the changes to `CHANGELOG.md`. A feature release raises the first number, a repair the last.
3. Add a file in `docs/releases/`.
4. After the push, make the tag and the release on GitHub.

To go back to an earlier version, see the [release notes](../releases/v1.0.0.md#how-to-go-back-to-this-version).

**Going back from version 2 to version 1:** copy `scripts/go-back-worker.js` of version 2 to `public/sw.js` in the older version and publish it together. Version 1 has no service worker, so without this file phones and computers would keep showing the pages of version 2 from their own copy.

---

[All pages](Home.md)
