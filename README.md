# Celine. — PCB & PCBA Manufacturing

Official multipage website for **Celine** — an integrated PCB and PCBA manufacturing partner in Fuyong, Shenzhen.

**Live site:** https://celine-clin.github.io/

## Pages

| Page | Path | Focus |
|---|---|---|
| Home | `/` | Hero, scale metrics, six-section portal, quote flow, board wall |
| Capabilities | `/capabilities.html` | PCB/PCBA capability tables, equipment platforms, surface finish comparison |
| Process | `/process.html` | Five interactive stages, inputs/outputs, send-ready checklist |
| Quality | `/quality.html` | Inspection matrix, 8D/CAPA path, reported performance scope |
| Industries | `/industries.html` | Six industries with manufacturing risks and standards focus |
| Gallery | `/gallery.html` | Twelve real boards, filters, keyboard-accessible lightbox |
| About | `/about.html` | Company story, factory photos, milestone path, visit invitation |
| Resources | `/resources.html` | Four downloads, five engineering guides, FAQ, glossary |
| Certifications | `/certifications.html` | Standards explained and certificate verification guidance |
| Quote | `/quote.html` | Extended RFQ form and copyable project brief |

`contact.html` is retained as a noindex compatibility redirect to `quote.html`. `404.html` is a branded not-found page with root-relative navigation.

## Features

- English-first with English / 简体中文 / Español / Deutsch; language is carried in links and remembered in localStorage. All new modules are translated.
- Every page has a capability quick-reference strip and direct access to four downloadable resources (two PDFs, a DFM checklist PDF, an Excel BOM template, and a standards overview PDF).
- FAQ and glossary live on Resources; FAQ content is user-facing and no obsolete FAQPage rich-result markup is added.
- SEO: self-canonical URLs, complete Open Graph and Twitter cards, 1200×630 share image, robots.txt, XML sitemap, Organization/WebSite/BreadcrumbList JSON-LD, branded 404, optimized WebP hero.
- Static HTML/CSS/JS with locally subsetted WOFF2 fonts and optimized WebP imagery. No build step is required to host it.

## Data integrity

- No MOQ, blanket lead time, 24-hour SLA, AQL 0.65, per-model machine counts, department headcounts, founding year or per-board parameters were invented; the supplied material does not support them or conflicts internally.
- The certificate scans in the supplied archive are historical (ISO 9001:2008 with validity ended 1 June 2018; CE/RoHS dated 2014 and tied to specific tested models). They are not presented as current certification; current documents should be requested from Celine and verified for entity, site, scope and validity.
- No public email, phone, street address or personal engineer details were invented. The RFQ form is local-only: it builds a copyable brief and lists attachment names; it does not upload or send files.

## Local preview

Open `index.html`, or serve the repository root:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

## Notes

Production figures and standards claims come from the supplied company profile and should be re-verified before formal publication. Connect the brief form to a real mailbox/CRM before using it to receive inquiries.
