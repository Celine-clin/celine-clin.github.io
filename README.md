# Celine. — PCB & PCBA Manufacturing

The GitHub Pages site at https://celine-clin.github.io/ is the **single-file edition** of the Celine website.

## How it is served

- The root [index.html](index.html) is the complete website: ten page views, four languages, CSS, JavaScript, fonts, photography and downloadable files are embedded in that one HTML document.
- Internal navigation uses query routes on the same file: `/?page=capabilities`, `/?page=process`, `/?page=quality`, `/?page=industries`, `/?page=gallery`, `/?page=about`, `/?page=resources`, `/?page=certifications` and `/?page=quote`. Language is carried with `&lang=zh-CN|es|de` and remembered in localStorage.
- Old single-page fragments such as `/#quality` open the corresponding view inside the same document.

## Inquiry email

The quote form (`/?page=quote`) sends inquiries through FormSubmit's AJAX endpoint to **3435552427@qq.com**. The page includes name, email, company, project type, layers, quantity, target delivery, component sourcing, testing requirements, message and attachment file names. Files themselves are not uploaded. A hidden honey field, duplicate-submit lock, timeout and retry-safe error state are included.

The class inquiry system and SITE_ID were intentionally skipped at the site owner's request. Only the email channel is configured.

The first real submission sends an activation confirmation from FormSubmit to the QQ mailbox. The mailbox owner must click its Confirm/Activate link once before subsequent inquiries are delivered.

## Data integrity

No MOQ, blanket lead time, 24-hour SLA, AQL 0.65, per-model equipment counts, department headcounts, founding year or per-board build parameters were invented. Historical certificate scans in the supplied archive are not presented as current certification; current documents must be requested and verified for the actual legal entity, site and scope. No phone, street address, engineer names or social accounts were invented.

## Rebuild

In the project workspace run `python source/build-i18n.py`, then `python source/build-single.py`; publish the resulting `Celine.html` as the root `index.html`.
