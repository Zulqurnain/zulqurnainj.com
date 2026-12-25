# Architecture

The site is a set of plain files. Next.js makes them once, when the site is built. There is no database, and this repository has no program that runs on a server for visitors.

```mermaid
flowchart LR
  A[Code in src and public] --> B[npm run build]
  B --> C[Plain files in out]
  C --> D[zulqurnainj.com]
  D --> E[Browser of the visitor]
```

## Parts used

| Part | Used for |
|------|----------|
| Next.js 16 (static export) | makes the pages |
| React 19 and TypeScript | page code |
| Tailwind CSS 4 | colours and layout, with an own olive colour set |
| Framer Motion | movement of pictures and cards |

## Folders

| Folder | Content |
|--------|---------|
| `src/app/` | the addresses: `(en)` for English, `id` for Indonesian, plus the sitemap and robots files |
| `src/views/` | the content of each page, used by both languages |
| `src/i18n/` | the languages and the Indonesian text |
| `src/lib/` | page information, colours and language before the first paint, the back button |
| `scripts/service-worker.js` | keeps opened pages on the device; `npm run build` writes it to `out/sw.js` |
| `tests/` | checks of the finished site |
| `src/components/` | shared parts: menu, footer, projects, picture viewer, tools, colour button |
| `public/` | pictures, `llms.txt` and Markdown copies |
| `docs/` | this guide, release notes and screenshots |

## Good to know

- `src/components/SiteDocument.tsx` is the frame of every page, with the fonts, the shared page information and the script of the AI assistant. The assistant itself is not in this repository.
- The chosen colour theme is saved in the browser of the visitor under the name `theme`, the chosen language under `lang`.
- Every page carries the name of its release. The service worker keeps only pages and files of its own release, and answers only for the pages of this site.
- `/notepad` is a small page that sends the visitor to the Notes app.
- The short Markdown addresses, such as `/services.md`, work on the live site. In a local build the same file is at `/services/index.md`.

---

[All pages](Home.md)
