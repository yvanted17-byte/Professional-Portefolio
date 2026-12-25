# Changelog

## 25 December 2026 — Less text on the page, mentor in the CV

- CV: volunteering as mentor at JustCode, in German and in English. The timeline of the page says the same.
- The small notes next to "Studies and experience", "Projects" and "GitHub in numbers" are gone. These parts use the full width now.
- The CV card is shorter: no number of pages, no sentence about the simple version. The simple version is still in the folder `cv/`.
- The two waiting times in the hackathon card are gone.
- The name in the header is gone. On phones the menu button stands on the left.
- The code has no comments any more.
- Commits: 262 (this repository 93, the others as below).

---

## 25 December 2026 — CV after feedback

- The studies come before the experience, in the CV and in the timeline of the page.
- Languages in words with the level behind them, for example "Verhandlungssicher (C1)".
- JustCode has its own part in the CV: volunteering.
- The words "Lebenslauf" and "CV" on the pages are gone. The city and the kind of work stand under the photo.
- Every public project in the CV has a link you can click.
- There is a line to sign on at the end.
- The hanging photo works like the tag on the first page: you can pull it, and a click or a tap pushes it.
- The photo is painted once and then only turned. Before, the browser painted it again for every frame of the swing.
- My name and the names of the projects are marked, so browsers do not translate them.
- The page does not get too wide any more, not during the opening and not when the photo swings.
- Commits: 259 (this repository 90, the others as below).

---

## 25 December 2026 — Professional design, pop-ups and CV

The page is built like a set of colour cards: small text on the left, a thin line, a big title on the right and data in columns. The effects stay: opening, pendulum, day / night switch, hanging photo and scroll morph.

### Files

| File | Change |
|---|---|
| `CSSportefolio.css` | Rewritten for the new design |
| `HTMLportefolio.html` | New structure, pop-up, CV section |
| `portfolio.js` | Pop-up, CV in the language of the page, new German texts |
| `cv/` | **New**: the CV as PDF in German and English, and the pages it is made from |
| `Documents/stars.svg` | New colours |
| `README.md` | How to change the CV, new sources |

### 1. Colours and font
- Bright mode has a white background, dark mode a black one.
- Five colours for the cards, the same in both modes: Transparent Yellow `#f5efc6`, Sceptre Red `#4d0e12`, Cerulean Blue `#a5bcd6`, Potting Soil `#4a2e27` and Java Brown `#231815`.
- The headings use Literata, a free serif font. The small texts use Inter.
- They replace the palette Blue / Butter / Chocopie and the font Sansita.

### 2. First page
- The pendulum now changes the colour of the whole page: one side for the question, one for the answer.
- Below it stands who I am and what I am looking for, with two buttons: my work and my CV.

### 3. Projects
- The cards only show a picture and a name. The arrows are gone.
- A click opens a pop-up with the description, the type of project, my commits and the technologies. It grows out of the card.
- A button in the pop-up opens the code on GitHub. Yamo Drive is private, so it has no button.
- Escape, the close button or a click next to the pop-up closes it. Ctrl + click still opens GitHub in a new tab.

### 4. CV
- New section with the CV in German and English, two pages each.
- The first button always has the language of the page.
- For application software there is a simple version with one column and without a photo.
- The PDFs contain real text and links, no pictures of text, so every program can read them.

### 5. Statistics
Measured on 25 December 2026.

| Stat | Value | Source |
|---|---|---|
| Commits | 256 | Professional-Portefolio 87 + hand-signs 57 + Betze-Takt 30 + Rust-days 28 + Python 26 + Frontend-dev-Justcode 22 + Yamo Drive 6 |
| Languages | Java 35.2%, TypeScript 32.7%, HTML 10.0%, Python 7.6%, CSS 5.2%, PLpgSQL 4.4%, JavaScript 3.7%, Other 1.2% | Size of the code in all 7 projects, the CV pages included |

- The order of the page is now: About, CV, Projects, Hackathon, Stats, Skills, Contact.

---

## 25 December 2026 — New colours, heading font and stars

### Files

| File | Change |
|---|---|
| `CSSportefolio.css` | New palette for light and dark mode, heading font, stars |
| `HTMLportefolio.html` | Loads the font Sansita, layer for the stars, number of commits |
| `portfolio.js` | Twinkling stars, colours of the switch, menu fix |
| `index.html` | **New**: start page for GitHub Pages |
| `Documents/stars.svg` | **New**: the star sky |
| `README.md` | Sources of the colours and of the heading font |

### 1. Colours
- The orange first page did not match the rest. Now the whole page uses one palette: Blue `#c4dae8`, Butter `#feefb8` and Chocopie `#432f2e`.
- Light mode: a blue sky on the first page, a butter background, blue cards and chocolate text.
- Dark mode: the same colours at night, with a dark chocolate background, blue headings and butter text.
- The three colours are defined once, at the top of `CSSportefolio.css`.

### 2. Headings
- The headings use Sansita, a free retro font. It is close to TAN BUSTER, which is a paid font.
- "Ask Yvan" has a chocolate edge, because butter on blue is hard to read.

### 3. Stars
- In dark mode little stars come out after the eclipse. 30 of them twinkle on the first page.
- With reduced motion the stars stand still.

### 4. Small things
- "About" is no longer underlined in the menu when you go back to the first page.
- `index.html` opens the portfolio, so the link of the website can be short.
- Commits: 252 (this repository 83, the others as below).

---

## 25 December 2026 — New first page, project photos and scroll morph

The colours and texts of the page stay. The first page, the projects and the skills are new. The ideas come from four Instagram reels; they are listed in `README.md` with all other sources.

### Files

| File | Change |
|---|---|
| `HTMLportefolio.html` | New first page, opening, switch, project cards with photos, two new projects |
| `CSSportefolio.css` | Styles for all of this; the old hero, moon button and logo strip are removed |
| `portfolio.js` | Switch, pendulum, opening, scroll morph, hanging photo |
| `README.md` | **New**: how to open and change the page, and all sources |

### 1. Opening
- A counter runs to 100% while the project pictures load.
- The pictures rise in columns, then the page zooms into the middle one.
- The first page comes out of a blur, all texts at the same moment.
- It plays once per visit. A click, a key or scrolling skips it. With very slow internet it is skipped after 4 seconds.

### 2. First page: the pendulum
- Right of the cord: a question ("Need a working student?"). Left of it: "Ask Yvan". The question changes with every swing.
- The sentences are general, for a student who is looking for a Werkstudent job.
- Colours: orange, black and white by day; dark brown, orange and cream by night.
- The tag can be pulled with the mouse or a finger. A click or the Enter key stops it.
- The width of the swing is calculated from the text and the screen, so every sentence is fully readable.
- The rest of the page slides over the first page.

### 3. Day / night switch
- A glass switch replaces the moon button. The sun pulls in its rays, becomes an eclipse with a golden ring and comes out as a moon.
- All colours of the page now fade together. Before, every element had its own timing.

### 4. Photo
- The photo moved from the first page to About Me. It hangs on a cord and swings a little when you scroll.
- The experience timeline is horizontal on wide screens.

### 5. Projects
- Every project has a photo. It opens out of a blur and zooms in when you point at it.
- A click opens the project on GitHub. Yamo Drive is private: it has a lock and no link.
- New: **hand-signs** and **Rust-days**.
- `Springboot-in-a-blink` is still empty, so it is not shown yet.
- The photos are loaded from Unsplash, they are not stored in this repository.

### 6. Skills: scroll morph
- The 20 logos start scattered, form a line and then a circle.
- Then the circle turns: the logo on top gets bigger and its name stands in the middle.

### 7. Statistics
Measured on 25 December 2026.

| Stat | Value | Source |
|---|---|---|
| Commits | 240 | Professional-Portefolio 71 + hand-signs 57 + Betze-Takt 30 + Rust-days 28 + Python 26 + Frontend-dev-Justcode 22 + Yamo Drive 6 |
| Projects | 7 | 5 own public repos with content + 2 team repos |

- Commits are counted the same way everywhere: `git log --author`, merges included. That is why Betze-Takt went from 18 to 30.
- The live number of projects now ignores empty repositories.
- Language bar: all 7 projects, measured like on 2 December.

### 8. Less motion, no JavaScript
- With reduced motion there is no opening and no pendulum: question and answer stand below each other, and the skills are a plain grid with names.
- The same is true without JavaScript.

---

## 2 December 2026 — Portfolio redesign

The portfolio keeps its original look (cream background, soft blue accent, big uppercase headings, rounded cards). It was rebuilt with a dark mode, two languages, real statistics, new sections and modern interactions.

### Files

| File | Change |
|---|---|
| `HTMLportefolio.html` | Rewritten: cleaner structure, new sections, translation keys |
| `CSSportefolio.css` | Rewritten: light/dark themes, new layouts, animations, mobile layout |
| `portfolio.js` | **New**: all interactions (theme, language, scroll effects, counters…) |
| `Documents/yvan.png` | **New**: profile photo with the background removed |
| `Documents/img1.png` | Removed: replaced by `yvan.png` |
| `Documents/1.png`, `1.2.png`, `1.3.png`, `1.4.png` | Removed: social icons are now inline SVG |
| `Documents/React Icon - Colored - zonalogo.com.svg` | Removed: unused (the PNG version is used) |

---

### 1. Clean-up
- Fixed the broken `<link>` tag that was opening the page header instead of `<head>`, and added the `viewport` meta tag so the page scales on phones.
- Removed inline `style="…"` attributes; all styling now lives in the CSS.
- Removed invalid CSS (`background-clip: var(#1A2A3A)`, `border-width: 1cm`, duplicated rules).
- Removed the old hand-written stats ("Daily Evolution 47%", "LinkedIn Connections 13", "GitHub Repositories 3"…) and replaced them with statistics measured from your repositories (see section 5).
- Merged the "Featured Highlight" box into About Me (your slogan is kept as a quote).
- Removed the "YT." logo from the navigation bar.
- Gave every image a real `alt` text (before: `alt="1"`, `alt="img1"`).

### 2. Themes: light and dark mode
- **Light mode**: the original cream `#f0e6cf` + dark blue text + soft blue accent.
- **Dark mode**: black `#0b0b0b` + cream white `#f3ead6`.
- Toggle button (moon / sun) in the navigation bar, with an animated icon.
- The choice is remembered (`localStorage`). On a first visit the page follows the device setting.
- The theme is applied before the page is drawn, so there is no white flash.
- Logos sit on cream tiles so dark logos (Rust, GitHub) stay visible in dark mode.

### 3. Two languages: English and German
- EN / DE switch in the navigation bar with a sliding indicator.
- Every text on the page is translated; the text fades out and back in when switching.
- The choice is remembered. On a first visit the page uses the browser language.
- How it works: each translatable element has a `data-i18n="key"` attribute. English is the text written in the HTML; the German texts are in the `DE` object at the top of `portfolio.js`. **To change a German text, edit it there.**

### 4. Profile photo
- The background of the photo was removed locally with the open-source tool `rembg` (the photo was never uploaded anywhere).
- The cut-out photo stands on a slowly morphing shape in the accent colour and moves slightly with the mouse.

### 5. Statistics ("GitHub in Numbers")
Measured on 2 December 2026 from github.com/yvanted17-byte and the two team repositories.

| Stat | Value | Source |
|---|---|---|
| Commits | 79 | Python 25 + Frontend-dev-Justcode 22 + Professional-Portefolio 8 + Betze-Takt 18 + Yamo Drive 6 |
| Projects on GitHub | 5 | 3 own public repos + 2 team repos. Updated live from the GitHub API when the page loads |
| Lines added at the hackathon | 3.8k | Your commits in Betze-Takt (3,804 lines added) |
| Hackathon | 1 | 42-Hackathon Kaiserslautern |

**Language bar**: all 5 projects, measured by code size like GitHub does: Java 37.2%, TypeScript 34.5%, HTML 8.3%, Python 7.1%, PLpgSQL 4.7%, CSS 4.4%, JavaScript 2.8%, Other 1.0%. A note under the bar says that team repositories are included.
- Own repos use their current files (including the new `portfolio.js`) or GitHub's numbers.
- Betze-Takt uses GitHub's numbers.
- Yamo Drive is private: GitHub's percentages from your screenshot × its size measured from the local copy (≈1.28 MB).

> These numbers are fixed in the HTML (except the live project count). Update them when your repositories grow.

The numbers count up when the section scrolls into view, and the language bar fills up.

### 6. Sections
- **Hero**: name, role, two buttons ("See my work", "Get in touch") and the photo.
- **About Me** and **Experience**: the experience is now a timeline (Hackathon → JustCode → RPTU).
- **GitHub in Numbers**: see above.
- **Projects**: five cards, two per row.
  - **Yamo Drive** (new): team project, private repository, so no link. The description and languages are the ones you provided.
  - **Betze-Takt**: links to the team repository.
  - **Python**, **Frontend-dev-Justcode**, **Professional Portfolio** (last card, full width).
- **Hackathon** (new): Betze-Takt at the 42-Hackathon Kaiserslautern, Track 3, 28 Nov 2026. It covers the problem (~11,000 fans, ~32 min wait), the result (32 → 20 min simulated) and what you did.
- **Technical Skills**: see section 7.
- **Contact**: LinkedIn, GitHub, Discord and e-mail, with icons that follow the theme.

### 7. Skills: scroll-driven logo strip
- The 20 logos are in one horizontal strip that stays on screen while you scroll.
- Scrolling down moves the strip **to the left, one logo at a time**.
- The logo in the centre **grows** to full size, then **shrinks** and fades as it leaves.
- Below the strip: the name of the current logo, its type (Language / Framework / Tool, translated) and its position ("07 / 20"), plus a progress bar.
- The logo size adapts to the screen (phones included).
- The Git logo (`clipart2181371.png`) is now labelled "Git".
- The section has only its title: the hint sentence ("Keep scrolling: the logos pass by one at a time.") was removed on request.

### 8. Interactions
| Interaction | Where |
|---|---|
| Sections fade and slide in on scroll | Whole page |
| Letters of your name rise in one by one | Hero |
| Scroll progress bar | Top of the page |
| Navigation link of the visible section is highlighted | Navigation |
| Header gets a border and blur after scrolling | Navigation |
| Buttons and social icons are pulled toward the mouse | Buttons, contact |
| Click ripple | Buttons |
| 3D tilt toward the mouse | Project cards |
| Light spot that follows the mouse | About, Experience, project cards |
| Photo moves slightly with the mouse | Hero |
| Photo pops up from the bottom on load, then **grows out of the card while scrolling down**; the hero text drifts up and fades | Hero |
| Tooltips | Social icons |
| E-mail icon also copies the address, with a short message | Contact |
| Counters count up, language bar fills | Statistics |
| Mobile menu (☰ / ✕), closes with Esc or a link | Phones |

- The custom cursor ring that was added at first was **removed** on request; the normal cursor is used.
- A sideways text band, word-by-word headings, scroll-lit paragraphs and pop-in tags were tried and **removed** on request. Below the hero, the text is static; whole cards still fade in as they appear.
- Mouse-only effects are switched off on touch screens.
- If the visitor's system asks for reduced motion, animations are switched off and the logo strip becomes a simple scrollable row.
- Without JavaScript the page still shows all content.

### 9. Spacing and readability
- More space everywhere: between sections, inside cards, between paragraphs, tags, timeline entries, statistics and project cards. Line height raised to 1.75 and paragraphs are capped at a comfortable reading width.
- Pale elements made visible: the language-bar segments and dots never go below 35% opacity, the faded logos in the skills strip stay at 50% or more, and the small grey labels on the blue statistics card are darker.
- The Technical Skills box is now sized to its content (about 490px instead of the full screen height), centred on screen while the logos pass, with a shorter scroll distance.

### 10. Responsive layout
- Phones: one column, photo above the text, navigation in a drop-down menu, smaller logo tiles.
- Tablets: statistics in two columns, hackathon section stacked.
- Checked in the browser at 1280×800 and 375×812 (phone).

### Not done / to check
- Nothing has been committed or pushed yet.
- The German texts are a translation; have them proofread.
- "What I did" in the hackathon section was written from your commit messages and the Betze-Takt README.
- The photo is 316×414 px; a higher-resolution original would look sharper on large screens.
- The Inter font is loaded from Google Fonts; without internet the page falls back to the system font.
