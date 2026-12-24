# Changelog

How versions go: a feature release raises the first number (1.0.0 to 2.0.0), a repair raises the last number (1.0.0 to 1.0.1).

## 1.0.2 (2026-12-24)

- No more small dots or signs between words in headings and labels; the page of tools says how many are live.

## 1.0.1 (2026-12-24)

- The small coloured dots in badges and signs are gone; the words say it.

## 1.0.0 - 2026-12-24

The first numbered version. It is the site as it runs on this date.

**Pages**

- Home page: a short introduction, a list of skills in coloured groups, and links to the services.
- Services page: three cards (AI Employee, Mobile Developer, Web Developer) that open when you click them.
- One full page for each service. The AI Employee page also shows three price plans and four steps that explain how it works.
- Projects page: 18 client projects and 5 personal projects, each with a description, the tools used and, where there is one, a link to the app or site.
- Project pictures change by themselves every 4 seconds and can be opened large. In the large view the arrow keys and Escape work.
- SaaS page: five live tools (Dfly, Prompt Health Checker, Text To Leads Extractor, Where I Spend, Notes) and one Chrome extension (Delete All Messages by Z).
- On-device AI page: explains a demo app that runs an AI model on the phone without a network, with figures, a comparison table and a link to its code.

**On every page**

- Works on phones and computers.
- Light and dark colours. The site follows the setting of your device.
- Contact links and a "Download CV" button at the bottom.
- A round button that opens the AI assistant. The assistant is a separate program and its code is not in this repository.

**On the main pages (not the three service pages)**

- A menu at the top with a moon or sun button. It changes the colours, and your browser remembers the choice.

**For search engines and AI tools**

- A title, a description and a preview picture for shared links on the main pages.
- `sitemap.xml`, `robots.txt` and structured data about the owner.
- `llms.txt`, a summary for AI tools, and a plain Markdown copy of every page.

**For old links**

- `/notepad` sends the visitor to the Notes app.

See the [release notes](docs/releases/v1.0.0.md) for the known limits.
