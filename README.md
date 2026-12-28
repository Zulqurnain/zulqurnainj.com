# zulqurnainj.com

The portfolio website of Zulqurnain Haider, Senior Full Stack Developer (Gen AI): who he is, what he offers and what he has built.

**Live address:** [zulqurnainj.com](https://zulqurnainj.com) · **Version:** 2.0.1 (29 December 2026)

<p>
  <img src="docs/screenshots/v1/home-computer.png" alt="Home page on a computer" width="37%">
  <img src="docs/screenshots/v1/projects-computer.png" alt="Projects page on a computer" width="42%">
  <img src="docs/screenshots/v1/home-phone.png" alt="Home page on a phone" width="16%">
</p>

## What version 1 can do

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

## Quick start for developers

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/Zulqurnain/zulqurnainj.com
cd zulqurnainj.com
npm install
npm run dev        # http://localhost:3000
```

## Read more

- Guide: [Home](docs/wiki/Home.md) · [Features](docs/wiki/Features.md) · [User guide](docs/wiki/User-Guide.md) · [Setup and deploy](docs/wiki/Setup-and-Deploy.md) · [Architecture](docs/wiki/Architecture.md) · [Security and backups](docs/wiki/Security-and-Backups.md) · [Questions and known limits](docs/wiki/FAQ-and-Known-Limits.md)
- [Changelog](CHANGELOG.md)
- [Release notes for version 1.0.0](docs/releases/v1.0.0.md)

---

# Technical details

Built with Next.js (static export), React 19 and Tailwind CSS v4. GitHub Actions builds the site and publishes it on every push to `master`.

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — intro, skills, experience, links |
| `/services` | Services overview |
| `/services/ai-employee` | AI Employee service landing page |
| `/services/mobile-developer` | Mobile Developer service landing page |
| `/services/web-developer` | Web Developer service landing page |
| `/projects` | Client project gallery |
| `/saas` | SaaS tools and a Chrome extension |
| `/on-device` | On-device LLM inference proof page |
| `/id`, `/id/services`, ... | The same pages in Indonesian |
| `/notepad` | Redirects to the Notes app (notes.zulqurnainj.com) |

---

## SaaS Tools (`/saas`)

The `/saas` page showcases AI-powered tools built on self-hosted infrastructure:

| Tool | Status | URL |
|------|--------|-----|
| Dfly | Live | [dfly.zulqurnainj.com](https://dfly.zulqurnainj.com) |
| Prompt Health Checker | Live | [GitHub](https://github.com/Zulqurnain/prompt-health-checker) |
| Text To Leads Extractor | Live | [GitHub](https://github.com/Zulqurnain/text-to-leads-extractor) |
| Where I Spend | Live | [wis.zulqurnainj.com](https://wis.zulqurnainj.com) |
| Notes | Live | [notes.zulqurnainj.com](https://notes.zulqurnainj.com) |

The page also shows the Chrome extension [Delete All Messages by Z](https://chromewebstore.google.com/detail/delete-all-messages-by-z/dpdlkdbgehhejkfpclhgdbaeahikfnof).

All tools run on self-hosted infrastructure powered by [offLLama](https://github.com/Zulqurnain/offllama) — no Vercel, no third-party AI APIs, no data sharing.

---

## Related Repositories

| Repo | Description |
|------|-------------|
| [text-to-leads-extractor](https://github.com/Zulqurnain/text-to-leads-extractor) | AI outreach tool for extracting leads from job posts |
| [offllama](https://github.com/Zulqurnain/offllama) | npm library: self-hosted llama.cpp inference, universal client for browser/RN/Android |

---

## Development

```bash
git clone https://github.com/Zulqurnain/zulqurnainj.com
cd zulqurnainj.com
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to out/
npm test           # checks out/, also in a browser
```

## Deployment

Every push to `master` starts a GitHub Actions job, which:
1. Builds the static site (`npm run build`)
2. Copies the finished files to the web server
3. Puts the new version live

See [Setup and deploy](docs/wiki/Setup-and-Deploy.md) for the steps before a push.

---

## Tech Stack

- **Framework**: Next.js (static export, `output: "export"`)
- **Styling**: Tailwind CSS v4 with custom olive color palette (oklch)
- **Hosting**: Self-hosted, plain files
- **Deploy**: GitHub Actions

---

**[Zulqurnain Haider](https://zulqurnainj.com/) — Senior Full Stack Developer (Gen AI) — shipping on-device AI that keeps data on the phone**

## Recent changes

- **2026-12-29** — **Version 2.0.1.** The page about on-device AI shows only what is meant for visitors: a place for a video that was not there and notes about how to use the text are gone.
- 2026-12-26: Publishing uses plain rsync and ssh instead of outside actions, and the remaining actions are fixed to exact versions. The site itself did not change.
- **2026-12-25: Version 2.0.0.** The site works like an app on the phone, also without internet, and it speaks Bahasa Indonesia. See the [release notes](docs/releases/v2.0.0.md).
- **2026-12-24** — **Version 1.0.2.** No more small dots or signs between words in headings and labels; the page of tools says how many are live.
- **2026-12-24** — **Version 1.0.1.** The small coloured dots in badges and signs are gone; the words say it.
- 2026-12-24: **Version 1.0.0**, the first numbered version. New README, [changelog](CHANGELOG.md), [guide pages](docs/wiki/Home.md) and screenshots. The site itself did not change.
- 2026-12-23: Web server settings updated.
- 2026-12-23: EXP Tracker is now shown as **Where I Spend** and links to wis.zulqurnainj.com; Dfly links go to dfly.zulqurnainj.com.
- 2026-12-23: Dfly links point to its new address, dfly.zulqurnainj.com.
- 2026-12-19: EXP Tracker screenshots replaced with the redesigned (pine, stone, brass) homepage and dashboard.
- 2026-12-19: Web server settings updated.
- 2026-12-19: Added **EXP Tracker** (exptracker.zulqurnainj.com) to Projects and SaaS sections with two screenshots; projects.md, saas.md and llms.txt list it.
- 2026-12-18: Projects + SaaS sections updated: NotePackz → **Notes** (notes.zulqurnainj.com, new screenshots, MCP), DummyFlights → **Dfly** (pdfs.zulqurnainj.com/flights), retired ZBuyMe removed; /notepad redirect now points at notes.zulqurnainj.com; projects.md, saas.md and llms.txt list both.
- 2026-11-01: Moved the side floating social buttons (Call, Email, WhatsApp, Telegram, Discord) into the footer, added a "Download CV" button there, and removed the `FloatingContact` component. The floating AI assistant button is unchanged.
- 2026-11-01: Updated the current location to Jakarta, Indonesia (header, footer, home bio, structured-data address, AI Employee Markdown page) to match the latest CV. Nationality (Pakistani) and project facts unchanged.
- 2026-10-22: The AI assistant can use the microphone for voice input.
- 2026-10-20: Added a Markdown copy of the On-Device AI page (/on-device.md) and listed every Markdown page in llms.txt.
- 2026-10-20: Every page has a short Markdown address, such as `/services.md`.
- 2026-10-20: Fixed every LinkedIn link to https://www.linkedin.com/in/zulqurnainj/ (header, footer, home page, structured data, on-device page, email signature, llms.txt, Markdown pages).
- 2026-10-20: Commit history tidied up: every commit is now credited to Zulqurnain.
