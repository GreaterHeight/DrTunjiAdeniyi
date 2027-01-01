# Technical QA Execution Report v1.0

**Project:** Tunji Adeniyi & Associates  
**Repository:** GreaterHeight/DrTunjiAdeniyi  
**Branch tested:** `website/next-phase-refinement`  
**Date:** 1 January 2027  
**Test scope:** Repository source inspection and attempted public URL access  
**Result:** Partial pass; browser and live-host validation remain blocked

## 1. Summary

A fresh source inspection was performed against the current working branch. The six HTML pages, shared stylesheet and JavaScript were fetched directly from GitHub.

All six pages passed the source checks below:
- HTML document declares `lang="en-GB"`.
- Exactly one H1 is present.
- A canonical URL is present and points to the apex domain `https://tunjiadeniyi.africa`.
- No HTML form is present.
- The navigation toggle marker is present.

The shared stylesheet contains reduced-motion handling. The JavaScript contains the navigation-toggle implementation marker.

These checks establish source-level presence only. They do not prove that the pages render correctly, controls work in a real browser, or the site is reachable to visitors.

## 2. Files inspected

| File | Result |
|---|---|
| `index.html` | Fetched; source checks passed |
| `about/index.html` | Fetched; source checks passed |
| `services/index.html` | Fetched; source checks passed |
| `our-people/index.html` | Fetched; source checks passed |
| `insights/index.html` | Fetched; source checks passed |
| `contact/index.html` | Fetched; source checks passed |
| `css/styles.css` | Fetched; reduced-motion rule present |
| `js/main.js` | Fetched; navigation-toggle implementation present |
| `README.md` | Fetched |

## 3. Page-level source checks

| Page | Language | H1 count | Canonical host | Forms |
|---|---:|---:|---|---:|
| Home | en-GB | 1 | apex | 0 |
| About | en-GB | 1 | apex | 0 |
| Services | en-GB | 1 | apex | 0 |
| Our People | en-GB | 1 | apex | 0 |
| Insights | en-GB | 1 | apex | 0 |
| Contact | en-GB | 1 | apex | 0 |

Canonical paths checked:
- `https://tunjiadeniyi.africa/`
- `https://tunjiadeniyi.africa/about/`
- `https://tunjiadeniyi.africa/services/`
- `https://tunjiadeniyi.africa/our-people/`
- `https://tunjiadeniyi.africa/insights/`
- `https://tunjiadeniyi.africa/contact/`

## 4. Live-host access attempt

The public web retrieval environment could not access either:
- `https://tunjiadeniyi.africa/`
- `https://www.tunjiadeniyi.africa/`

This result is inconclusive. It does not establish that the site is down, nor does it prove that it is working. No authoritative HTTP status, redirect chain, TLS certificate result or DNS answer was obtained in this test.

## 5. Tests not completed

The following remain unverified:
- Browser rendering at 320, 375, 768, 1024, 1440 and wide desktop widths.
- Mobile menu interaction, keyboard operation, Escape close and outside-click close in a browser.
- Cross-browser rendering in Chrome, Edge, Firefox and Safari.
- Visual inspection for overflow, overlap, clipping and layout defects.
- Screen-reader and keyboard accessibility.
- Measured WCAG 2.2 AA contrast results.
- Broken internal links and asset requests in the deployed environment.
- Browser console and network errors.
- Performance metrics and Core Web Vitals.
- HTTPS certificate validity and www-to-apex redirect.
- Public DNS propagation and mail-record preservation.

The previous attempt to use a browser-based QA environment was blocked by environment restrictions. Do not mark these tests as passed based on source inspection.

## 6. Repository branch note

The latest recorded comparison reported the working branch as 36 commits ahead and 1 commit behind `main`. The new `main` commit concerns the CNAME file, and both branches were fetched with the same apex-domain CNAME text. The histories remain divergent. No rebase, merge, pull request or production deployment was performed as part of this QA execution.

## 7. Verdict

**Source-level checks: PASS for the checks listed in Section 3.**  
**Live hosting and browser QA: NOT VERIFIED.**  
**Production release: BLOCKED.**

Next evidence required: the owner should load the apex and www URLs on a real browser, capture the visible result and any browser error details, and provide the GitHub Pages status if the domain or HTTPS indicator is not green. Full browser QA must be completed before release approval.
