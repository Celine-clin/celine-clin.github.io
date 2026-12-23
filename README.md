# Celine. — PCB & PCBA Manufacturing

The GitHub Pages site at https://celine-clin.github.io/ is the **single-file edition** of the Celine website.

## How it is served

Root [index.html](index.html) is the complete website: ten views, four languages, CSS, JavaScript, fonts, images and downloadable files embedded in one document. Internal navigation uses query routes on the same file: `/?page=capabilities`, `/?page=process`, `/?page=quality`, `/?page=industries`, `/?page=gallery`, `/?page=about`, `/?page=resources`, `/?page=certifications`, `/?page=quote`. Language uses `&lang=zh-CN|es|de` and localStorage.

## Inquiry delivery

The quote view (`/?page=quote`) sends each valid inquiry to two channels:

1. **QQ mailbox 3435552427@qq.com** through FormSubmit AJAX. The message includes name, email, company, project type, layers, quantity, target delivery, component sourcing, testing requirements, text and attachment file names. Files themselves are not uploaded. The customer's email is reply-to.
2. **Class inquiry system** `https://inquiry-proxy.cpu152650311.workers.dev/inquiry` through POST. The payload has `source: "黄炽林"` exactly, plus name, email, company, message (project details), site_url, page and the hidden honey field. The `source` is the real name as required by the updated class instructions: no numeric ID and no `sxd25-` prefix.

The page locks the button while pending, blocks duplicate submissions, has a hidden `_honey` field and a 20 second timeout. It shows the thank-you state only when BOTH channels confirm acceptance. If only one succeeds it shows a specific partial-warning and keeps the entered data for retry.

FormSubmit activation was completed; a real TEST-01 submission returned success:true. A class-system TEST-01 submission with source 黄炽林 returned success:true and debug.google_sheets:true.

## Data integrity

No MOQ, blanket lead time, 24-hour SLA, AQL 0.65, per-model equipment counts, department headcounts, founding year or per-board build parameters were invented. Historical certificate scans are not presented as current certification. No phone, street address, engineer names or social accounts were invented.

## Rebuild

Run `python source/build-i18n.py`, then `python source/build-single.py` in the project workspace; publish the resulting `Celine.html` as root `index.html`.
