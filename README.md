# Celine.

Official website for **Celine** — an integrated PCB and PCBA manufacturing partner.

**Live site:** https://celine-clin.github.io/

## About this site

- English-first, single-page B2B website in the selected **Dark Fab / 深空光刻** visual direction.
- Built-in language switcher: English, 简体中文, Español, Deutsch. A visitor's choice is stored locally and can be shared with links such as `?lang=es` or `?lang=de`.
- Responsive layout, accessible process tabs, board gallery with category filters and lightbox, and a front-end project-brief generator.
- Static HTML, CSS and JavaScript with locally hosted fonts and optimized WebP imagery. No build step is required to serve the site.

## Local preview

Open `index.html` directly, or run a static server from this folder:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:4173/`.

## Notes

- The project-brief form currently generates a copyable summary in the browser only; it does not send or upload data. Connect it to your preferred form backend before using it for live inquiries.
- Production metrics and certification claims are sourced from the supplied company profile and should be verified before formal publication. Contact details were not provided in the source material.
- This repository is deployed with GitHub Pages from the `main` branch.
