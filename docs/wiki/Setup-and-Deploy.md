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
| Text and skills on the home page | `src/app/page.tsx` |
| Services page | `src/app/services/page.tsx` |
| Full page of one service | `src/app/services/<name>/page.tsx` |
| Projects | `src/components/ProjectsSection.tsx` |
| Project pictures | `public/images/projects/` |
| SaaS tools | `src/components/SaasToolsGrid.tsx` and `src/app/saas/page.tsx` |
| Menu and contact links | `src/components/Header.tsx` and `src/components/Footer.tsx` |
| Summary and copies for AI tools | `public/llms.txt` and the `index.md` files in `public/` |
| List of pages for search engines | `src/app/sitemap.ts` |

After a change to a page, change its Markdown copy too.

## Check it

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The finished site is in the folder `out/`. GitHub runs the same three checks for every pull request.

## Publish it

A push to `master` starts a GitHub Actions job. It builds the site and puts it live. Any host for plain files can serve the `out/` folder.

## Number a new version

1. Change `version` in `package.json` and `package-lock.json`.
2. Add the changes to `CHANGELOG.md`. A feature release raises the first number, a repair the last.
3. Add a file in `docs/releases/`.
4. After the push, make the tag and the release on GitHub.

To go back to an earlier version, see the [release notes](../releases/v1.0.0.md#how-to-go-back-to-this-version).

---

[All pages](Home.md)
