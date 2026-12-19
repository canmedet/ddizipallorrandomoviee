<div align="center">

<img src="screenshots/en/home.jpg" alt="RandoMovie HTML Template" width="100%">

# RandoMovie — HTML Template

A responsive interface template for a movie, series and anime platform with a dark theme, red accents and a centered boxed layout — written in plain HTML, CSS and JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Template](https://img.shields.io/badge/type-HTML%20template-111111?style=flat-square)
![No dependencies](https://img.shields.io/badge/dependencies-none-111111?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-111111?style=flat-square)

**[Live preview](https://canmedet.github.io/ddizipallorrandomoviee/)**

[Türkçe](README.md) · **English**

</div>

---

> [!IMPORTANT]
> **This project is an interface template, not an application.**
> It has no backend, database, user accounts or real video streaming. All content is sample data and interactions are simulated in the browser only to demonstrate the UI. The player area is a placeholder. It is meant to be used as a starting point for your own project.

## About

The template provides a modern streaming layout — top navigation, red announcement strip, wide search box with a type selector, numbered 01–10 "most watched" rows, latest episodes with platform tabs and poster grids — as static pages that work on desktop and mobile. The interface is bilingual: Turkish (default) and English.

What's included:

- **14 static HTML pages** covering the screens a movie / series / anime platform needs
- One stylesheet, one data file and shared components
- Working filters: country, category, year range, IMDb rating, language; sorting and pagination
- Live search suggestions (keyboard navigation), tabs, season selection, follow / watched markers
- Desktop, tablet and mobile layouts (bottom navigation bar on mobile)
- Sample movie, series and anime data showing how the interface works
- Two languages: Turkish (default) and English — TR / EN switch in the footer or the `?lang=en` parameter

What's not included:

- Server, API or database
- Real sign-up, sign-in or authentication
- Video playback (the player area is UI only)
- External resources: icons are inline SVG, fonts are system fonts

## Screenshots

| Series detail | Episode page |
|:---:|:---:|
| ![Series detail](screenshots/en/series.jpg) | ![Episode page](screenshots/en/episode.jpg) |
| **Movie page** | **Series archive** |
| ![Movie page](screenshots/en/film.jpg) | ![Series archive](screenshots/en/archive.jpg) |
| **Trends** | **Sign in** |
| ![Trends](screenshots/en/trends.jpg) | ![Sign in](screenshots/en/signin.jpg) |

<div align="center">
<img src="screenshots/en/mobile.jpg" alt="Mobile view" width="720">
</div>

## Pages

| Page | File | Content |
|---|---|---|
| Home | `index.html` | Announcement strip, typed search, weekly most watched series and movies (01–10), latest episodes with platform tabs, recently added movies, intro text |
| Trends | `trendler.html` | Today's trends and a monthly ranking list (comments, rating) |
| Series / Movies / Anime | `diziler.html`, `filmler.html`, `anime.html` | Archive: sidebar filters, sorting, IMDb badge cards, pagination (`?tur=Gizem`) |
| New episodes | `yeni-bolumler.html` | Latest episodes (`?platform=Max`) |
| Series detail | `dizi.html` | Hero area, first / latest episode, follow, about, episode list by season, cast (`?id=...`) |
| Episode page | `bolum.html` | Player area, report issue, mark as watched, season / episode list, previous / next, comments (`?id=...&s=1&e=1`) |
| Movie page | `film.html` | Player area, comments / movie info tabs, poster and details (`?id=...`) |
| Search | `arama.html` | Search results with type filter (`?q=...&t=film`) |
| Sign in / Sign up | `giris.html`, `kayit.html` | Form validation, sample session |
| Profile | `profil.html` | Followed titles, watched items, sign out |
| Error page | `404.html` | Page not found |

## Usage

No installation needed; open `index.html` directly in a browser.

```bash
git clone https://github.com/canmedet/ddizipallorrandomoviee.git
cd ddizipallorrandomoviee
python -m http.server 8080
```

Because the project uses relative paths, it can be published on GitHub Pages or any static host without extra configuration.

## Adapting it

| What | Where |
|---|---|
| Sample series, movies, episodes and comments | `js/data.js` |
| Brand name | `js/app.js` → `BRAND` |
| Logo and favicon | `assets/logo.svg`, `assets/favicon.svg` |
| Colors and sizes | variables at the top of `css/style.css` (`--red`, `--surface`, `--card`, `--shell`) |
| Menu items | `js/app.js` → `header()` and `mobileNav()` |
| Page rendering and page-specific behavior | `js/app.js` → `R.<page>` |
| Translations | `js/lang-en.js` (exact strings + pattern rules), English titles / descriptions at the end of `js/data.js`; add a `lang-xx.js` with the same structure for a new language |

To turn it into a real product, replace the sample data with an API, browser storage with a backend, and the `.player` area with a `<video>` element or a licensed player.

> User actions (sign-in, follows, watched episodes, comments) are stored only in `localStorage` with the `rm_` prefix.

## License

The code is distributed under the [MIT license](LICENSE).

## Disclaimer

This template is for educational and portfolio purposes. The posters, images and titles used as samples belong to their respective owners. If you use the template in your own project, replace these images with your own content and only use content you have the rights to publish.
