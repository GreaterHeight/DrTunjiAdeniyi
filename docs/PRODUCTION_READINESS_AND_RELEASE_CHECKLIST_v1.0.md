# Production Readiness and Release Checklist v1.0

**Project:** Tunji Adeniyi & Associates  
**Repository:** GreaterHeight/DrTunjiAdeniyi  
**Working branch:** `website/next-phase-refinement`  
**Production branch:** `main`  
**Canonical domain:** https://tunjiadeniyi.africa  
**Corporate tagline:** Strategic Insight. Sustainable Value.  
**Status:** Release blocked pending evidence and approvals  
**Prepared:** 1 January 2027

---

## 1. Release decision

The website is **not yet approved for production release**. The working branch contains the six-page static website and its supporting documentation, but source-level checks are not a substitute for browser testing, owner approval of public-facing content, or live-host verification.

Do not merge the working branch into `main`, change the production publishing source, or announce the site as launched until all P0 release gates below are closed.

## 2. Domain and hosting

| ID | Check | Current evidence/status | Required closure evidence |
|---|---|---|---|
| DOM-01 | Canonical domain is the apex domain | Owner confirmed `https://tunjiadeniyi.africa` | Retain as the single canonical host |
| DOM-02 | Apex A records | Owner confirmed DNS was configured; records were not independently inspected in full | Public DNS lookup returns all four GitHub Pages IPv4 addresses |
| DOM-03 | `www` CNAME | Screenshot showed `www` → `greaterheight.github.io.` | Public DNS lookup confirms the CNAME |
| DOM-04 | GitHub Pages custom domain | Owner confirmed configured | Repository Pages settings show `tunjiadeniyi.africa` |
| DOM-05 | HTTPS enforcement | Owner confirmed completed | Browser confirms valid certificate and HTTPS works |
| DOM-06 | `www` redirects to apex | Not independently verified | HTTP/HTTPS requests to `www` resolve to the apex URL |
| DOM-07 | Canonical metadata | Six page canonicals were previously source-checked against the apex domain | Recheck all canonical tags against final deployed URLs |
| DOM-08 | Email DNS preservation | No DNS changes were made by this workflow | Confirm existing MX, SPF, DKIM and DMARC records remain intact |

**Known repository state (checked 1 January 2027):** the working branch `CNAME` file contains exactly `tunjiadeniyi.africa` (blob SHA `74d08b1b1cac64912b734b441e3f9a31851f0300`). The same value was fetched from `main` (blob SHA `70fefe9381db974487d4daad7d95a3b5d5ab1389`). The one commit unique to `main` is `6f67d98f215f00a97240cdac108e6dbbf3bd51fe` (`Update CNAME`, 1 January 2027). The working branch therefore remains 36 commits ahead and 1 commit behind. Both branches have equivalent CNAME text; do not cherry-pick or merge blindly. Reconcile the branch using a reviewed merge/rebase operation after inspecting the complete one-commit change and confirming the resulting tree.

## 3. Branch integrity and pull-request preparation

| ID | Check | Current status | Required action |
|---|---|---|---|
| GIT-01 | Production branch protection | `main` has not been modified by this workflow | Preserve until approval |
| GIT-02 | Working branch comparison | Last comparison: 36 commits ahead and 1 behind `main` | Review the one-commit divergence and PR mergeability |
| GIT-03 | CNAME divergence | Both branches contain the same apex-domain text | Do not overwrite either branch merely to align commit history |
| GIT-04 | Full diff review | Prior comparison identified website pages, shared CSS/JS, README and project QA/design documents | Review every changed file in the eventual PR |
| GIT-05 | Pull request | No release PR confirmed | Create a PR only after P0 content and technical gates are satisfied |
| GIT-06 | Merge | Not authorised | Merge only after explicit release approval |

## 4. Browser, responsive and functional QA

The earlier review completed source-level checks only. Browser visual QA remains outstanding.

- [ ] Open the deployed site at the apex domain in a current desktop browser.
- [ ] Test viewport widths: 320, 375, 768, 1024, 1440 and wide desktop.
- [ ] Inspect all six pages: Home, About, Services, Our People, Insights and Contact.
- [ ] Check navigation links, active-page state, mobile menu, Escape-key close and outside-click close.
- [ ] Check all internal links, email links, images, icons, fonts and other assets for 404s.
- [ ] Confirm no horizontal overflow, clipped text, overlapping elements or unreadable line lengths.
- [ ] Test keyboard-only navigation, visible focus, skip link and logical heading order.
- [ ] Test reduced-motion preferences.
- [ ] Check contrast against WCAG 2.2 AA criteria; document results rather than claiming certification.
- [ ] Test current Chrome, Edge, Firefox and Safari where available.
- [ ] Run performance checks on mobile and desktop; record measured results and any remediation.
- [ ] Recheck browser console and network errors.

**Acceptance evidence:** dated screenshots or test report, tested viewport/browser list, issue log and retest results.

## 5. Content and corporate approval — P0

The following content must be approved by the authorised corporate owner before publication:

- [ ] Firm positioning and public description.
- [ ] Vision, mission and corporate values.
- [ ] The twelve formal service areas and their wording.
- [ ] The three website navigation groupings, including the note that these are navigation groupings and not a formal organisation chart.
- [ ] The six Insights editorial categories and the explanation that they are subject areas, not published articles.
- [ ] The five consultant names, designations and short professional summaries.
- [ ] Historical roles, qualifications, awards, project references and dates before any expanded biographies are published.
- [ ] Public display of telephone numbers, WhatsApp, office address and LinkedIn profile, if proposed.
- [ ] Approved photographs and usage rights.

Do not invent testimonials, clients, engagements, offices, awards, statistics, current appointments, social accounts or service-delivery claims. Additional services found in source material must not be presented as currently available without confirmation.

## 6. Legal, privacy and data handling — P0

- [ ] Confirm whether the site uses analytics, cookies, embedded third-party services, forms or other tracking.
- [ ] Publish an appropriate privacy notice before collecting personal data or enabling tracking that requires notice/consent.
- [ ] Add any required legal notices and corporate disclosures after appropriate review.
- [ ] Confirm the responsible entity and contact details for privacy enquiries.
- [ ] Do not add a form, newsletter, chat widget or external data-capture service until its provider, data flow, retention and privacy implications are approved and tested.

The current implementation was previously source-checked as having no visible forms. Recheck the final deployed site and all third-party integrations.

## 7. SEO, sharing and technical completeness — P1

- [ ] Add and validate `sitemap.xml`.
- [ ] Add and validate `robots.txt`.
- [ ] Create a dedicated, approved 1200×630 Open Graph image; do not use the logo as a substitute for a branded social preview.
- [ ] Add complete Open Graph and social metadata to all six pages.
- [ ] Confirm unique titles, descriptions, canonical URLs and one clear H1 per page.
- [ ] Confirm Noto Serif and Inter font files are supplied, licensed and loaded locally, or approve a documented fallback.
- [ ] Validate structured data only where facts are verified and the markup is appropriate.
- [ ] Confirm favicon and touch-icon assets render correctly.
- [ ] Confirm 404 handling and trailing-slash URL behaviour.

## 8. Release sequence and approval gates

1. **Gate A — Domain:** independently verify DNS, GitHub Pages custom-domain setting, HTTPS certificate and www-to-apex redirect.
2. **Gate B — Content:** obtain written approval for all public-facing corporate and consultant content.
3. **Gate C — Legal:** complete privacy/data-flow review and publish required notices.
4. **Gate D — QA:** complete browser, responsive, accessibility, link, asset and performance testing; fix and retest defects.
5. **Gate E — Repository:** review branch divergence, inspect the complete PR diff and confirm the proposed merge target.
6. **Gate F — Release:** obtain explicit owner approval, merge the approved PR, verify production deployment and perform a post-release smoke test.

A failed P0 gate blocks release. P1 items should be closed before launch unless the owner explicitly accepts a documented exception and its consequences.

## 9. Release evidence register

Record the following before approval:

| Evidence | Record |
|---|---|
| DNS lookup date and results | Pending |
| GitHub Pages custom-domain screenshot/status | Owner confirmed; evidence pending |
| HTTPS certificate and redirect test | Pending |
| Content approval record | Pending |
| Privacy/legal approval | Pending |
| Browser/device QA report | Pending |
| Accessibility findings and remediation | Pending |
| Performance report | Pending |
| PR URL and final diff review | Pending |
| Owner release approval | Pending |
| Production smoke-test result | Pending |

---

**Release rule:** This checklist is a control document, not a declaration that the website has passed testing. Only verified evidence and explicit approvals can change the release status from **Blocked** to **Approved**.


## 10. Follow-up source inspection — 1 January 2027

A fresh source inspection fetched all six HTML pages plus the shared stylesheet and JavaScript from the working branch. Each page passed these limited source checks: `lang="en-GB"`, unique canonical URL on the apex domain, page title, meta description, exactly one H1, skip link, main landmark and image elements with alt attributes.

This does not constitute browser rendering, accessibility conformance or performance testing.

### Findings

1. **Homepage mission wording:** the homepage currently uses “ethically-oriented organizations”, while the latest Part A wording recorded for the project uses British English “ethically-oriented organisations”. Align the homepage and any duplicated mission copy with the controlling approved wording.
2. **Service descriptions:** detailed descriptions are present on the homepage and Services page. Written owner approval and confirmation of current availability remain P0 release requirements.
3. **Consultant summaries:** concise professional summaries are displayed on the homepage and Our People page. Written approval and verification of public titles and descriptions remain P0 requirements.
4. **Social metadata:** the homepage Open Graph image has previously been identified as the logo rather than a dedicated 1200×630 social preview; complete page-specific sharing metadata remains outstanding.
5. **SEO files:** sitemap.xml and robots.txt were not present in the earlier root-level review; add and validate them.
6. **Fonts:** production WOFF2 files and licence confirmation for Noto Serif and Inter remain outstanding.

### Browser testing limitation

Live retrieval was attempted for the apex-domain homepage and all five interior routes. The available web retrieval environment returned an inaccessible-URL error for each. Previous browser automation attempts were blocked by administrator policy. This does not prove the website is unavailable; it means actual browser rendering could not be inspected in this session.

The following therefore remain **untested**, not passed: visual layouts at 320, 375, 768, 1024, 1440 and wide desktop; menu interactions; keyboard-only use; screen-reader behaviour; measured WCAG 2.2 AA contrast; reduced motion in-browser; cross-browser rendering; deployed link/asset HTTP checks; console/network errors; Core Web Vitals; DNS/HTTPS/redirect behaviour.

**Updated release decision: NOT READY FOR PRODUCTION.** Do not merge or deploy until content approvals, live browser QA, accessibility/performance checks and live-domain verification have evidence.
