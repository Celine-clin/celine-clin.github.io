# Celine.

Official multipage website for **Celine** — an integrated PCB and PCBA manufacturing partner.

**Live site:** https://celine-clin.github.io/

## Pages

| Nav | Page |
|---|---|
| Home | [index.html](index.html) |
| 01 Capabilities | [capabilities.html](capabilities.html) |
| 02 Process | [process.html](process.html) |
| 03 Quality | [quality.html](quality.html) |
| 04 Industries | [industries.html](industries.html) |
| 05 Gallery | [gallery.html](gallery.html) |
| 06 About | [about.html](about.html) |
| Contact | [contact.html](contact.html) |

Each navigation item is a separate, directly linkable page with its own title, description, breadcrumb, H1 and current-page highlight in the header. The homepage links to all six areas and the quote CTA opens the dedicated contact page.

## Features

- English-first copy with a built-in language selector: English, 简体中文, Español, Deutsch.
- The chosen language persists in localStorage and is carried across every page link (including shareable links such as `?lang=es`).
- Interior pages, process tabs, board gallery filters and lightbox, mobile navigation, validation and project-brief generator all continue to work in every language.
- Static HTML/CSS/JS, local WOFF2 font subsets and optimized WebP imagery. No build step is needed to host it.

## Local preview

Open `index.html` directly, or serve this folder:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

## Notes

- The project-brief form generates a copyable summary locally in the browser only. It does not send or upload data; connect it to your preferred backend before using it for live inquiries.
- Production figures and certification claims are taken from the supplied company profile and should be verified before formal publication. Contact details were not supplied in the source material.
- The site is deployed with GitHub Pages from the `main` branch.
