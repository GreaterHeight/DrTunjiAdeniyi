# Website Quality Assurance and Content Readiness Review — v1.0

**Project:** Tunji Adeniyi & Associates  
**Review target:** `website/next-phase-refinement`  
**Review date:** 1 January 2027  
**Review type:** Repository/source inspection and static checks  
**Status:** Pre-release review — not a production sign-off

## 1. Executive assessment

The branch contains a coherent six-page static website foundation built with HTML5, CSS3 and Vanilla JavaScript. The page structure, page-specific editorial compositions, core metadata, skip links, image alternative text, responsive CSS and reduced-motion provisions are present in source.

The review does **not** establish that the website is visually correct in real browsers, accessible to WCAG 2.2 AA, correctly configured in GitHub Pages, reachable on the custom domain, or ready for public launch. Those require environment-level and human verification.

**Release recommendation: HOLD pending the P0 and P1 items below.** Do not merge or deploy solely on the basis of this source review.

## 2. Repository and branch integrity

- Repository: `GreaterHeight/DrTunjiAdeniyi`
- Reviewed branch: `website/next-phase-refinement`
- Comparison with `main`: 34 commits ahead, 0 behind at review time.
- The working branch contains the six-page website, design refinements and project documentation.
- No merge or deployment was performed as part of this review.
- Keep `main` unchanged until the release gates are met and approval is obtained.

## 3. Checks completed

| Area | Source-level observation | Result |
|---|---|---|
| Page inventory | Home, About, Services, Our People, Insight and Contact files exist | Pass |
| Document language | All six pages declare `lang="en-GB"` | Pass |
| Page titles | Each page has a distinct title | Pass |
| Main heading | Each page has one H1 | Pass |
| Meta description | Present on all six pages | Pass |
| Canonical metadata | Present on all six pages | Pass |
| Skip link | Present in reviewed page sources | Pass |
| Image alternative text | No missing `alt` attributes detected in six pages | Pass |
| Contact forms | No forms or non-functional submission controls detected | Pass |
| Reduced motion | CSS includes reduced-motion provisions | Present; requires browser test |
| Responsive CSS | 28 media-query declarations found in shared stylesheet | Present; requires viewport test |
| Navigation script | Includes mobile menu toggle, Escape close, outside-click close, resize handling and active-page logic | Source present; requires interaction test |
| Copyright year | JavaScript updates the displayed year dynamically | Pass |
| Technology | Static HTML, CSS and Vanilla JavaScript | Matches approved stack |

These checks are source inspection only. They do not validate rendered layout, actual link destinations, colour contrast, focus order, screen-reader announcements, JavaScript execution in target browsers, page speed or assistive-technology compatibility.

## 4. Findings and release priorities

### P0 — Resolve before production release

#### P0.1 — Custom-domain configuration mismatch

The repository's `CNAME` file currently contains:

```
www.tunjiadeniyi.africa
```

However, the canonical URLs across the pages point to the apex hostname:

```
https://tunjiadeniyi.africa/
```

This is a configuration inconsistency. The correct fix depends on the intended primary hostname and the actual GitHub Pages and DNS configuration. Do not simply change the CNAME or canonical tags by assumption.

**Required action:** Confirm whether the intended primary hostname is `tunjiadeniyi.africa` or `www.tunjiadeniyi.africa`; inspect GitHub Pages custom-domain settings and DNS records; configure one primary hostname and redirect the other consistently; then verify HTTPS and canonical behaviour in a real browser.

#### P0.2 — Public content approval

The website includes service descriptions and concise consultant summaries. The supplied source material supports the existence of the twelve service divisions and consultant profile information, but the organisation must confirm that the exact descriptions and biographies are current and approved for public marketing use.

**Required action:** Obtain written owner approval for the published service descriptions, five consultant names/designations/summaries, mission, vision and values. Confirm the five named individuals are approved for public presentation as the firm's key consultant team.

#### P0.3 — Legal and privacy readiness

No privacy notice, cookie notice or legal page was found in the reviewed root paths. The current build contains no contact form, newsletter, analytics or other visible data-capture integration, which appropriately avoids creating unapproved data processing.

**Required action:** Determine the site's actual data flows, hosting logs, analytics and third-party resources. Obtain appropriate privacy/legal wording and publish the necessary notices before enabling any form, analytics, newsletter, tracking or embedded third-party service. Do not add a cookie banner unless the actual technologies and applicable requirements warrant it.

### P1 — Complete before or as part of release preparation

#### P1.1 — Sitemap and robots policy

No `sitemap.xml` or `robots.txt` was present at the repository root during inspection.

**Required action:** Create a sitemap containing only the approved canonical public URLs after hostname configuration is settled. Add a simple robots file that permits intended public pages and references the final sitemap. Do not publish staging URLs or duplicate hostname variants.

#### P1.2 — Social sharing metadata

The homepage has Open Graph metadata, but its `og:image` points to the approved logo asset rather than a dedicated social preview. The five interior pages have canonical URLs and descriptions but do not currently expose a complete Open Graph set.

**Required action:** Produce and approve a dedicated 1200×630 social preview image. Add page-specific Open Graph title, description, URL and image metadata consistently. Add Twitter/X card metadata where required. Do not distort or redesign the approved logo.

#### P1.3 — Typography assets

The stylesheet documents Noto Serif and Inter with fallback fonts, but licensed self-hosted WOFF2 files have not been supplied.

**Required action:** Confirm font licences and provide the correct WOFF2 assets. Test font loading, layout shifts, fallback behaviour and legibility. Do not download unverified font files from arbitrary sources.

#### P1.4 — Link and asset integrity

The source review found no obvious malformed relative-link strings, but it did not resolve every local link against the repository tree or verify every asset file and external destination.

**Required action:** Run a complete local-link and asset-existence check against the repository tree; verify all external links; check favicon and touch-icon files; and confirm that no development, staging or obsolete URLs remain.

#### P1.5 — Content and information architecture

The Insight page is a category landing page, not a populated publication archive. That distinction should remain clear until real editorial content exists. The three service groupings remain website navigation groupings, not a formal organisational chart.

**Required action:** Preserve these caveats. Do not add fabricated articles, dates, authors, client logos, case studies, statistics or claims of active operations in other African countries.

### P2 — Technical and experiential QA

#### P2.1 — Real-browser responsive testing

Test at minimum 320, 375, 768, 1024, 1440 and wide desktop widths. Check horizontal overflow, text wrapping, navigation, cards, hero sections, footer columns and long email addresses.

#### P2.2 — Accessibility testing

Perform keyboard-only testing, focus visibility, skip-link operation, mobile-menu state announcements, heading structure, link purpose, contrast checks, zoom/reflow and reduced-motion tests. Use automated checks as supporting evidence, not as a substitute for manual testing. WCAG 2.2 AA conformance must not be claimed until verified.

#### P2.3 — Performance and SEO

Measure Core Web Vitals and loading performance in a real browser. Verify image dimensions and formats, caching, HTTPS, canonical redirects, metadata, structured data only where accurate, and search-engine indexing after deployment.

#### P2.4 — Cross-browser and assistive technology

Test current Chrome, Edge, Firefox and Safari where available, plus representative iOS and Android browsers. Include at least one screen reader check.

## 5. Specific technical observations

- The JavaScript navigation logic is compact and includes Escape and outside-click handling. It does not implement a focus trap; that is not necessarily required for this disclosure-style navigation, but focus order and mobile behaviour must be tested.
- The shared stylesheet is substantial and contains page-specific styles appended over several iterations. Before release, consolidate duplicate or superseded declarations and check specificity/order conflicts.
- The homepage service cards include detailed service descriptions. These should be explicitly approved against current corporate capability statements before publication.
- The homepage footer and header use relative navigation paths; test these from every nested page.
- The canonical domain and CNAME mismatch is the clearest configuration blocker found in this review.

## 6. Required release evidence

The release owner should retain evidence of:

1. Confirmed primary hostname, GitHub Pages custom-domain setting, DNS records, HTTPS and redirect behaviour.
2. Written approval of public corporate content and consultant details.
3. Approved privacy/legal notice and documented data-flow decision.
4. Successful local-link and asset-integrity report.
5. Browser screenshots at the agreed viewport sizes.
6. Keyboard and screen-reader test notes.
7. Contrast and accessibility findings with remediation completed.
8. Performance test results.
9. Search metadata and social-preview validation.
10. Final review of the exact commit proposed for merge.

## 7. Release decision

**Current decision: NOT READY FOR PRODUCTION RELEASE.**

The branch is a promising and structurally consistent static website foundation. It is not yet a verified production website. The next step is to resolve the domain decision and public-content approvals, then complete asset/link, browser, accessibility, performance and legal/privacy checks.

No merge, deployment, live-domain verification or WCAG certification is claimed by this report.
