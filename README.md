# كودلي Codely

An Arabic-first playground where students write and run real code in the browser: HTML/CSS/JS, JavaScript, Python and SQL. It runs entirely in the page (iframe for web, Pyodide for Python, sql.js for SQL) with short graded exercises, XP, streaks and stages.

Live: https://code-playground-khaki.vercel.app

## Honest history of this repository

The project was built on 29 November 2026 and has been live at the URL above since that night. It was not in a git repository: it was deployed to Vercel as uploaded files.

This repository was created on 19 December 2026, before the event kickoff, to record the starting point. **The initial commit represents the state of the project as of 19 December 2026**; the site files are unchanged since the 29 November 2026 deployment. The first commit contains the files exactly as they are served by the live site, byte for byte:

```
cbe09e351e5422987f649c6d916d2254c26bb612458d2cd1a12d8ae15e6a978a  index.html
373f014684d963a60afcfbee0bc1e6082e73cd0130a8c70b36d14183a9abe236  sw.js
b6375a848a627b9ce9c12cc770c9044a87fb346bc625da6a1bb26fe24eab510  manifest.webmanifest
b0f2706034e32802185b93be199f7c3f524ae099994f7d99a6894d0fbe74e35c  sitemap.xml
aca3ddc28760186e199ac7af0c8875b5e48a85dc7b01cbed3add7c6c3dd6e21f  robots.txt
```

The same deployment's PWA icons (`pwa/`) and its 52 static SEO pages (`html/`, `javascript/`, `python/`, `sql/`, `exercise/`) were copied from the live site into this commit as well, so the repository is the whole site and not just its root files.

No work was added to the project between that deployment and the kickoff; everything in this repository dated after kickoff was written during the event week.

## What Codely could already do at this starting point

So a judge can compare it with what changes during the event week:

- Four tracks in Arabic, right to left: HTML/CSS/JS, JavaScript, Python and SQL, with a live output panel.
- Real execution in the browser: an iframe for web pages, Pyodide for Python, sql.js for SQL, with Arabic error explanations and the failing line marked.
- 48 graded exercises, 12 per track, with starter code, a hint and hidden tests. No lesson text: the learner gets a task and a hint, not an explanation of the concept.
- Accounts by email and password (Supabase), progress saved locally and synced to the account.
- XP, levels, day streaks, four stages with badges, and football-style league tiers.
- Premium at 30 EGP a month or 200 a year by InstaPay, with manual approval: the site writes a request row and Beshoy approves it by editing the database by hand. It gates 2 exercises per track, so the paid tier currently sells almost nothing.
- A web app manifest and an installable PWA, but the service worker is a pass-through, so installing gives no offline use. Python downloads 12.5 MB from a CDN on its first run.
- 53 indexable pages (home, four tracks, one per exercise) in a sitemap, all returning 200, verified in Google Search Console.

## What changed during the event week

Full user-facing notes: [PATCH-NOTES.md](PATCH-NOTES.md). The short version:

| | At the starting point | Now |
| --- | --- | --- |
| Exercises | 48 | 96, every one with a lesson |
| Lessons | none | 96 (idea, worked example, common mistake) |
| Tracks | four, unlocked one after another | four independent paths |
| First Python run | 12.5 MB from a CDN, no progress shown | served from the site, with megabytes and percent |
| Third-party requests | three CDNs plus Google Fonts | none |
| Offline | installed, then nothing | the languages you have opened are stored and should keep working with no network (built; not re-measured since the last change, so not claimed) |
| Premium | request row, manual database edit, no signal in the page | self-unlocking activation, one-tap approval page (both need one database setup), judge demo code |
| Classes | none | teacher code, student join, real progress per student (built, not yet tested with real accounts) |

## How it runs

Open `index.html` through any static server, or deploy the folder to Vercel, Netlify or GitHub Pages. No build step. Python and SQL load their runtimes from a CDN on first use; the account features use Supabase and are optional.

## AI disclosure

Built with an AI coding assistant (Instinct) working from my direction: it wrote the code, the lesson text and the exercises, and I reviewed, tested and deployed it. The event-week work in this repository was built the same way, with the assistant writing and testing and me deciding what to build and checking the result on my phone. No other AI tools were used.
