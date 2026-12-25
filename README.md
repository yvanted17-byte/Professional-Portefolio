# Professional Portfolio

My personal website. I am a computer science student at RPTU Kaiserslautern, and I am looking for a working student job (Werkstudent).

It is made with plain HTML, CSS and JavaScript: no framework, no build step.

## Open it

```
git clone https://github.com/yvanted17-byte/Professional-Portefolio.git
```

Then open `HTMLportefolio.html` in your browser. The photos and the fonts need internet.

## What you can see

- **Opening:** a counter runs to 100%, the pictures of my projects rise, the page zooms into one of them and then comes out of a blur.
- **First page:** a pendulum. Right of its cord you read a question, left of it the answer. You can pull the tag to swing it yourself, or click it to stop it.
- **Day / night switch:** the sun pulls in its rays, becomes an eclipse and comes out as a moon. The bright mode is white, the dark mode is black with little stars.
- **Photo:** it hangs on a cord and swings when you scroll. You can pull it, too.
- **CV:** two pages, to download in English or in German. The button follows the language of the page.
- **Projects:** a picture and a name. A click opens a pop-up with the description and a button to the code. The code of private projects stays private.
- **Technical skills:** the logos start scattered, form a line and then a circle that turns while you scroll.
- **English and German**, for computers and phones. If your device asks for less motion, the page stays calm.

## Files

| File | What it is for |
|---|---|
| `index.html` | Start page for GitHub Pages, opens the portfolio |
| `HTMLportefolio.html` | The content, with the English texts |
| `CSSportefolio.css` | Colours, layout and phone version |
| `portfolio.js` | Everything that moves, and the German texts |
| `cv` | My CV in German and English: the PDFs and the pages they are made from |
| `Documents` | My photo, the logos and the star sky |
| `CHANGELOG.md` | What changed and when |

## Change something

| I want to change | Where |
|---|---|
| The questions of the pendulum | `QUESTIONS` in `portfolio.js` |
| The five colours | `--yellow`, `--red`, `--blue`, `--soil` and `--java` at the top of `CSSportefolio.css` |
| The font of the headings | `--display`, one line below |
| A German text | `DE` at the top of `portfolio.js` |
| A project | The `PROJECTS` part of `HTMLportefolio.html`. What stands in `details` appears in the pop-up |

### Change the CV

1. Change the text in `cv/lebenslauf.html` (German) or `cv/cv.html` (English).
2. Open the file in Chrome, press Ctrl + P and choose "Save as PDF" with the paper size A4.
3. Save it in the folder `cv` with the same name as the old PDF.
4. For the simple version with one column, add `#plain` to the address in the browser and do the same.
5. The pictures `cv/preview-…jpg` on the website show the two pages. Make new ones when the CV looks different.

## Sources

### Design ideas

| Part of the page | Idea from |
|---|---|
| Day / night switch | [Reel by @uimunna](https://www.instagram.com/reel/DhSgG0INYA_/) |
| Scroll morph of the skills | [Reel by @99grind.fr](https://www.instagram.com/reel/DghVWZLsHm8/) |
| Zoom on the projects and blurry opening | [Reel by @alexanderteghunian](https://www.instagram.com/reel/Dg78oGnB877/) |
| Colours, headings and the layout with a thin line | Five Pantone colour cards: Transparent Yellow 11-0617, Sceptre Red 20-0076, Cerulean 15-4020, Potting Soil 19-1218 and Java 19-0909 |
| Structure of the CV | ["Workshop N9: Création de CV professionnel" by Codex](https://youtu.be/rHPq04D3e04) (in French) |
| Pendulum on the first page and hanging photo | ["Pendulum" template by Folitox, reel by @folitox_ai](https://www.instagram.com/reel/Dgeiw9sBQUX/) |

### Photos

All project photos come from [Unsplash](https://unsplash.com) and are free to use under the [Unsplash License](https://unsplash.com/license).

| Project | Photo | Photographer |
|---|---|---|
| Yamo Drive | [Car at sunset](https://unsplash.com/photos/Kbman1BhUlQ) | [Thom Milkovic](https://unsplash.com/@thommilkovic) |
| Betze-Takt | [Football under a floodlight](https://unsplash.com/photos/8-s5QuUBtyM) | [Abigail Keenan](https://unsplash.com/@akeenster) |
| hand-signs | [Hand in red light](https://unsplash.com/photos/m0fwBMvFkGY) | [Liana S](https://unsplash.com/@cherstve_pechivo) |
| Rust-days | [Red crab on a blue rock](https://unsplash.com/photos/mBt_KuZjOOY) | [Annie Spratt](https://unsplash.com/@anniespratt) |
| Python | [Green tree python](https://unsplash.com/photos/oJlt2XBWuWs) | [David Clode](https://unsplash.com/@davidclode) |
| Frontend-dev-Justcode | [Laptop with code](https://unsplash.com/photos/3JTi3cg1s0Y) | [Nat](https://unsplash.com/@nattgw) |
| Professional Portfolio | [Curved wall](https://unsplash.com/photos/XOKf87SCuHQ) | [Parrish Freeman](https://unsplash.com/@parrish) |

### Font, logos and data

- **Font of the headings:** [Literata](https://fonts.google.com/specimen/Literata) by TypeTogether, from Google Fonts. It is free and close to the letters on the colour cards
- **Font of the texts:** [Inter](https://rsms.me/inter/) by Rasmus Andersson, from [Google Fonts](https://fonts.google.com/specimen/Inter)
- **Logos:** the files with `zonalogo.com` in their name come from [zonalogo.com](https://zonalogo.com). All logos belong to their owners.
- **Number of projects:** [GitHub REST API](https://docs.github.com/en/rest)
