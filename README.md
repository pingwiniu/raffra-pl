# raffra.pl

Static website of RAFFRA Obsługa Nieruchomości, served by GitHub Pages from `main`.
There is no build step and no dependencies.

## Run locally

JavaScript modules need a web server, so opening `index.html` directly won't work:

```sh
python3 -m http.server 8000
```

## Structure

- `index.html` – all content; one `<section data-section="…">` per menu entry
- `css/` – styles and self-hosted Poppins font
- `js/` – menu, section switching, home page rotation, custom cursor
- `assets/backgrounds/` – WebP backgrounds used by the site
- `assets/img/` – original photos

## Add a section

1. Add a `<section class="container" data-section="my-id" hidden>` in `index.html`.
   Set `data-background` to change the background image when it opens.
2. Add a matching `<a class="menu-item" href="#my-id" data-cursor>` to the menu.
