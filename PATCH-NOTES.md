# Codely v2 — patch notes

Written for the people who use Codely, not for the people who wrote it.
Starting point: the site as it was live on 29 November 2026.

## What is new

**Lessons.** Every exercise now opens with a short lesson: the idea in one or two sentences, a worked example, and the mistake beginners actually make. Before, you got a task and a hint; if you did not already know the concept, the hint was not teaching you anything. Every one of the 96 exercises has one.

**More exercises: 48 → 96.** Twelve more in each track.
- JavaScript: length, max, filtering sums, counting, grading, manual reverse, ranges, word matching, object values, repeat, spread, title case.
- Python: filtered sums, max, word length, digits, temperature, slicing, digit sums, primes, most common word, join, `all()`, list difference.
- SQL: sorting with limits, counts, sums, min, alphabetical order, text filters, two columns, averages, update, delete, group by, having.
- HTML/CSS: headings, colours, new-tab links, lists, borders, backgrounds, email input, textarea, checkbox with a label, table headers, disabled button, sections.

**Every track is its own path.** Before, Python was locked until you finished JavaScript, SQL and HTML. If you came for Python you had to do three other languages first. Each language is now an open path, ordered inside itself.

**Class mode.** A teacher makes a class and gets a six-character code. Students join with the code and their name. The teacher sees each student's XP and how many exercises they have finished, read from the students' own accounts. For a school where a teacher wants to see who is actually practising, this is the feature that was missing.

**Premium activates itself.** Before, paying meant writing a request row and then waiting for a manual database edit, with no signal in the page. Now the page waits for the approval and unlocks itself the moment it lands, and approval is one tap on a private admin page instead of editing rows by hand.

**A public counter.** The progress map shows how many learners use Codely and how much XP they have earned together. Real numbers, no names.

**A demo code.** `CODELY-DEMO-2026` unlocks every exercise on a device, for judges and for anyone who wants to see the whole course before paying.

## What is faster, and what works offline

- **First Python run: 12.5 MB from a CDN → the same bytes served from the site itself, with a real progress bar** (megabytes and percent) instead of an indefinite spinner. After the first run it starts instantly.
- **The app makes no third-party requests at all.** Fonts, Python, SQL and the account library are served from the site. That is one less thing to be slow or blocked.
- **Offline is built.** Open a language once and the worker keeps its runtime, so the language you have used can run with no network. Before, the site installed as an app and then did nothing offline, because the service worker was a pass-through. This worked when it was measured during the build; it has not been measured again since the worker changed, so it is not claimed as working until it is.
- **The page updates itself.** GitHub Pages caches HTML for ten minutes; the service worker now asks for the page fresh when online and falls back to the saved copy offline.

## What is fixed

- The four footer links to the exercise pages were root-absolute and 404'd whenever the site was not at a domain root.
- The developer logo in the header was root-absolute too, and left a broken image in the same situation.
- The header asked phones for a smaller logo file that did not exist, so every phone showed a broken image next to the title. The file exists now.
- On a phone the page squeezed the editor and the result into whatever was left over: about four lines of code visible on a 320px screen. The page scrolls now and both panels stay tall enough to use.
- The 52 static SEO pages used root-absolute links and Google Fonts; they are relative now and use the site's own fonts.
- The premium flow told a buyer "we will activate you after we check the transfer" and then gave no sign of life. It now watches and unlocks.

## What is still open

- The database setup (`sql/setup.sql`) has to be run once by the owner before class mode and one-tap approval work. Until then the pages say so plainly instead of failing.
- Class mode and the one-tap approval page have **not** been tested end to end with real accounts, because that setup has not been run. They are written, they are in the repository, and they are not claimed as working. The demo code is separate and works today.
- The SQL track has no `JOIN` exercises yet; they are the next twelve.
- The league table still shows virtual rivals, labelled as such. A real leaderboard needs the class data first.
- Python is loaded lazily on the first Python exercise. A learner who never opens Python never pays for it, but the first Python exercise still downloads about 13 MB once.
