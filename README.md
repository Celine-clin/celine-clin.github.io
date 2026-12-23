# Celine. — PCB & PCBA Manufacturing

The GitHub Pages site at https://celine-clin.github.io/ is the **single-file edition** of the Celine website.

## How it is served

- Root [index.html](index.html) is the complete website: ten views, four languages, CSS, JavaScript, fonts, images and downloadable files embedded in one HTML document.
- Internal navigation uses query routes on the same file: `/?page=capabilities`, `/?page=process`, `/?page=quality`, `/?page=industries`, `/?page=gallery`, `/?page=about`, `/?page=resources`, `/?page=certifications`, `/?page=quote`. Language uses `&lang=zh-CN|es|de` and localStorage.

## Inquiry delivery

The quote view (`/?page=quote`) submits each valid inquiry to two channels in parallel:

1. **QQ mailbox 3435552427@qq.com** via FormSubmit AJAX. The message includes name, email, company, project type, layers, quantity, target delivery, component sourcing, testing requirements, text and attachment filenames. Files themselves are not uploaded. The customer's email is set as reply-to.
2. **Class inquiry system** `https://inquiry-proxy.cpu152650311.workers.dev/inquiry` via POST. It sends source, name, email, company, message (including the project details), site_url, page, hidden honey field and student_name.

The site owner is **黄炽林** and supplied no numeric class ID. At the owner's instruction the class `source` is `sxd25-黄炽林` and `student_name` is `黄炽林`. This is a best-effort name-based source, not a teacher-issued numeric `sxd25-01`…`sxd25-12` ID. Whether the class system accepts this source string has not been verified from the build environment (its domain was unreachable there).

The page locks the submit button while pending, blocks duplicate submissions, has a hidden `_honey` field and a 20 second timeout. It only shows the thank-you state if BOTH channels confirm acceptance. If only one succeeds it shows a specific partial-warning and keeps the entered data for retry; if both fail it shows a generic error.

FormSubmit first-use activation is still required: the first real submission triggers a confirmation mail to 3435552427@qq.com. The mailbox owner must click the **Activate Form** link once. Before activation FormSubmit returns `success:"false"` and the page will not show success.

## Data integrity

No MOQ, blanket lead time, 24-hour SLA, AQL 0.65, per-model equipment counts, department headcounts, founding year or per-board build parameters were invented. Historical certificate scans are not presented as current certification. No phone, street address, engineer names or social accounts were invented.

## Rebuild

Run `python source/build-i18n.py`, then `python source/build-single.py` in the project workspace; publish the resulting `Celine.html` as root `index.html`.
