# كودلي Codely

An Arabic-first playground where students write and run real code in the browser: HTML/CSS/JS, JavaScript, Python and SQL. It runs entirely in the page (iframe for web, Pyodide for Python, sql.js for SQL) with short graded exercises, XP, streaks and stages.

Live: https://code-playground-khaki.vercel.app

## Honest history of this repository

The project was built on 29 November 2026 and has been live at the URL above since that night. It was not in a git repository: it was deployed to Vercel as uploaded files.

This repository was created on 19 December 2026, before the event kickoff, to record the starting point. The first commit contains the files exactly as they are served by the live site, byte for byte:

```
cbe09e351e5422987f649c6d916d2254c26bb612458d2cd1a12d8ae15e6a978a  index.html
373f014684d963a60afcfbee0bc1e6082e73cd0130a8c70b36d14183a9abe236  sw.js
b6375a848a627b9ce9c12cc770c9044a87fb346bc625da6a1bb26fe24eab510  manifest.webmanifest
b0f2706034e32802185b93be199f7c3f524ae099994f7d99a6894d0fbe74e35c  sitemap.xml
aca3ddc28760186e199ac7af0c8875b5e48a85dc7b01cbed3add7c6c3dd6e21f  robots.txt
```

No work was added to the project between that deployment and the kickoff; everything in this repository dated after kickoff was written during the event week.

## How it runs

Open `index.html` through any static server, or deploy the folder to Vercel, Netlify or GitHub Pages. No build step. Python and SQL load their runtimes from a CDN on first use; the account features use Supabase and are optional.

## AI disclosure

Built with an AI coding assistant (Instinct) working from my direction: it wrote the code, the lesson text and the exercises, and I reviewed, tested and deployed it. No other AI tools were used.
