# Celine. — PCB & PCBA Manufacturing

The GitHub Pages site at https://celine-clin.github.io/ is the **single-file edition** of the Celine website.

## How it is served

- The root [index.html](index.html) is the complete website: all ten page views, four languages, CSS, JavaScript, fonts, photography and downloadable files are embedded in that one HTML document.
- It is the deployed copy of `Celine.html` from the project workspace. It has no dependency on separate HTML pages or asset directories.
- Internal navigation uses query routes on the same file: `/?page=capabilities`, `/?page=process`, `/?page=quality`, `/?page=industries`, `/?page=gallery`, `/?page=about`, `/?page=resources`, `/?page=certifications` and `/?page=quote`. The language is carried with `&lang=zh-CN|es|de` and remembered in localStorage.
- Old single-page fragments such as `/#quality` open the corresponding view inside the same document.
- The RFQ form still builds a copyable brief locally and lists attachment names only; it does not send or upload anything.

## Data integrity

No MOQ, blanket lead time, 24-hour SLA, AQL 0.65, per-model equipment counts, department headcounts, founding year or per-board build parameters were invented. Historical certificate scans in the supplied archive are not presented as current certification; current documents must be requested and verified for the actual legal entity, site and scope. No email, phone, street address, engineer names or social accounts were invented.

## Rebuild

In the project workspace, run `python source/build-single.py` to regenerate `Celine.html`, then publish that file as the root `index.html`.
