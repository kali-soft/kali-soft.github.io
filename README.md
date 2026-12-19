# kali-soft.com

The website for Kali-Soft, a software studio building applications for real estate management, video games and virtual reality.

It is a single static page served by GitHub Pages from the `master` branch, on the custom domain in `CNAME`. There is no build step: edit the files and push.

## Files

| Path | What it is |
|---|---|
| `index.html` | The page: header, hero, "What we build", contact, footer. Also holds the meta tags, link-preview tags and search-engine data. |
| `css/site.css` | All styles. Colours, fonts and spacing are set as variables at the top. |
| `js/site.js` | Mobile menu, current-section highlight, scroll-in fades and the contact form. No libraries. |
| `fonts/` | Inter, Space Grotesk and JetBrains Mono, hosted here, with their SIL Open Font License files. |
| `img/mark.webp` | The logo mark used on the page, made from `img/logo-on-dark.png`. |
| `img/logo.png` | The original full-size logo artwork, for light backgrounds. |
| `img/logo-on-dark.png` | The same artwork with a lighter teal S (`#4FA6BD`, shadow `#1A6178`) for dark backgrounds. |
| `img/og-image.jpg` | The image shown when the site is shared in chats and on social media. |
| `favicon.svg` | Browser tab icon. It shows the mark on a dark tile in light-themed browsers and the bare mark in dark-themed ones (Chrome, Edge, Firefox). |
| `img/icon-512.png`, `favicon.ico`, `apple-touch-icon.png` | Icons for search results, phone home screens, and tabs in browsers that don't use the SVG (Safari). |

## Preview locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Notes

- **Contact form:** GitHub Pages can't run server code, so the form opens the visitor's email app with their message ready to send to support@kali-soft.com. To have messages sent straight from the page, point the form at a form service such as Formspree or Web3Forms; the handler is at the bottom of `js/site.js`.
- **Brand colours** are all sampled from the logo: ink `#06232D`, petrol `#004258`, gold `#D3C970`, olive `#746B19`. The original logo's S is the same petrol as the page background, so the site uses `img/logo-on-dark.png`, which lightens the S. Use the original `img/logo.png` on white or light backgrounds.
- **Motion** is skipped for visitors who turn on "reduce motion" in their device settings, and nothing on the page depends on JavaScript to be visible.

The site began as the free "Brandi" template by Themefisher (MIT license, see `LICENSE`). The 2026 redesign replaced all of the template's code and images.
