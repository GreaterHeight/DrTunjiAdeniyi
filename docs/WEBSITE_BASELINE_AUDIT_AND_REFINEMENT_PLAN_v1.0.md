# Website Baseline Audit and Refinement Plan

**Project:** Tunji Adeniyi & Associates  
**Repository:** `GreaterHeight/DrTunjiAdeniyi`  
**Working branch:** `website/next-phase-refinement`  
**Baseline:** Homepage implementation v1.2  
**Document version:** 1.0  
**Status:** Audit and proposed plan — approval required before material implementation or production deployment

---

## 1. Executive assessment

The v1.2 implementation is a credible, restrained homepage foundation. It establishes the approved blue-led identity, presents the firm’s core positioning, groups the twelve stated divisions for navigation, introduces the five identified key consultants, and provides a clear contact route.

It should not yet be represented as a complete premium, global-standard consultancy website. It is best treated as a strong homepage prototype pending content approval, a fuller information architecture, production verification, and comprehensive browser/accessibility testing.

The recommended approach is to preserve the existing static implementation and improve it incrementally. The approved stack remains HTML5, CSS3 and vanilla JavaScript on GitHub Pages. No framework, CMS, database, backend or third-party service is assumed.

## 2. Confirmed project decisions and constraints

- Public-facing name: **Tunji Adeniyi & Associates**.
- Corporate/legal name: **Tunji Adeniyi & Associates Limited**.
- Primary domain: **https://tunjiadeniyi.africa/**.
- Corporate email: **info@tunjiadeniyi.africa**.
- Approved tagline: **Strategic Insight. Sustainable Value.**
- The firm is a consultancy with Africa-wide strategic ambition. Do not imply offices, staff or active operations in specific countries without evidence.
- Brand character: premium, powerful, trustworthy, timeless and authoritative. Express spiritual principles through integrity, wisdom and stewardship rather than religious iconography.
- Blue is the dominant brand colour.
- Approved stack: HTML5, CSS3, vanilla JavaScript and GitHub Pages.
- Segun Samuel is the final approval authority for the brand identity project.
- Preserve the approved logo artwork; do not redraw, distort or recolour it.
- Do not invent clients, testimonials, awards, statistics, offices, phone numbers, social accounts, credentials or service claims.
- The three website service groupings are navigation groupings, not a formal organisational chart.
- Use British English in editorial copy, while preserving exact quotations from source documents where required.

## 3. Baseline strengths to preserve

1. **Brand direction:** Blue-led visual hierarchy and restrained use of red accents align with the approved identity.
2. **Identity integrity:** The homepage uses the approved logo master without alteration.
3. **Core positioning:** The hero communicates a clear strategic proposition and includes the approved tagline.
4. **Service coverage:** The twelve formal divisions are represented and grouped into three navigational categories.
5. **People:** All five officially identified key consultants are represented.
6. **Navigation:** The single-page structure provides direct access to the main homepage sections.
7. **Responsive foundations:** The implementation includes responsive layouts, a mobile navigation pattern, focus styles and reduced-motion handling.
8. **Technical restraint:** The implementation stays within the approved static technology stack.

## 4. Findings and risks

### P0 — Resolve before public launch

#### 4.1 Domain and GitHub Pages configuration

The repository's `CNAME` file currently contains `www.tunjiadeniyi.africa`, while canonical metadata points to `https://tunjiadeniyi.africa/`. This is a configuration inconsistency that must be resolved deliberately.

Required checks:
- Inspect the GitHub Pages custom-domain setting.
- Confirm authoritative DNS records for the apex and `www` hostnames.
- Decide and document one canonical hostname.
- Configure the alternate hostname to redirect to the canonical host where supported.
- Verify HTTPS issuance and redirects after DNS propagation.
- Confirm canonical metadata, sitemap URLs and social metadata use the chosen canonical host.

Do not change DNS or the `CNAME` file based on assumption alone. The existence of a CNAME file does not prove that the domain is correctly configured or live.

#### 4.2 Content approval

The corporate source material and consultant profiles provide a basis for the current content, but public-facing wording needs organisational sign-off.

In particular:
- Validate each of the twelve service descriptions and the three website groupings.
- Confirm that consultant titles, affiliations and biographical claims are accurate and approved for publication.
- Distinguish former appointments from current roles.
- Confirm whether the source document's designation of the five people as key consultants remains the intended public presentation.
- Do not turn individual consultant experience into a claim that the firm itself delivered the same projects.

#### 4.3 Legal and privacy readiness

No approved privacy notice, terms of use or other relevant legal disclosures have been confirmed in the available project material.

Do not introduce analytics, tracking, enquiry forms, newsletter subscriptions, third-party embeds or other data collection until the purpose, provider, data handling and appropriate notices have been approved. A static email link can remain available without pretending a form backend exists.

### P1 — Required for a complete professional presence

#### 4.4 Information architecture

The current implementation is a single-page homepage. A more complete consultancy presence should use a clear, shallow structure:

- **Home** — positioning, selected services, approach, people and primary enquiry route.
- **About** — firm overview, mission, vision, values and organisational profile.
- **Services** — the twelve formal divisions, with detail pages or sections only where approved content supports them.
- **Our People** — approved consultant profiles and relevant expertise.
- **Insights** — articles or publications only when there is a genuine editorial plan and approved content.
- **Contact** — verified contact channels and any approved enquiry mechanism.
- **Privacy / Legal** — only after the relevant policies have been prepared and approved.

Do not create thin pages simply to increase page count. Each page must have a distinct purpose and enough reliable content to justify publication.

#### 4.5 Service content

For each service area, develop content only where the firm can substantiate it. A useful service page may explain:
- the service mandate;
- the kinds of organisational challenges addressed;
- the scope of support;
- the firm's approach;
- expected outputs or deliverables, where confirmed; and
- an appropriate enquiry route.

Do not promise outcomes, timelines, geographic reach or specialist capabilities that have not been verified.

#### 4.6 Consultant profiles

The homepage summaries are necessarily brief. A dedicated people section can provide fuller profiles after each consultant has reviewed and approved their biography, current title, affiliations, photograph and any credentials or achievements intended for publication.

Historical appointments must be clearly dated or described as former appointments. Do not present them as current positions.

#### 4.7 Social sharing and search presentation

The current `og:image` uses the logo rather than a dedicated social-sharing composition.

Prepare an approved branded social preview image, preferably 1200 × 630 pixels (1.91:1), with sufficient safe space and legible typography. Do not use unapproved portraits or fabricated photography.

Also review:
- unique page titles and meta descriptions;
- canonical URLs;
- Open Graph and Twitter metadata;
- `robots.txt` and XML sitemap;
- descriptive headings and link text; and
- image dimensions, formats and alternative text.

#### 4.8 Typography assets

The approved pairing is **Noto Serif** for display/editorial typography and **Inter** for functional interface text. The licensed font binaries were not supplied with the implementation package, so current fallbacks are in use.

Obtain appropriately licensed WOFF2 files and self-host them, or obtain formal approval to retain the documented fallback stack. Do not silently substitute a different type system.

### P2 — Refinements and operational quality

- Test sticky-header offsets and in-page anchor behaviour.
- Test mobile menu opening, closing, Escape handling, focus return and resize behaviour.
- Test at 320, 375, 768, 1024, 1440 and wide-desktop viewport widths.
- Review zoom/reflow, keyboard navigation, visible focus and screen-reader announcements.
- Verify colour contrast against WCAG 2.2 AA requirements, including text on all brand-colour combinations.
- Keep social icons and contact links only where verified destinations exist.
- Use approved, licensed corporate and consultant photography with useful alternative text.
- Establish content owners and review dates.
- Measure performance with Lighthouse and Core Web Vitals after deployment, rather than making unmeasured performance claims.

## 5. Accessibility and quality assurance status

The v1.2 source review found useful foundations, including a skip link, a main heading, navigation accessibility attributes, keyboard Escape handling, focus indicators and reduced-motion CSS.

The following checks were completed at source level:
- HTML parsing;
- duplicate ID scan;
- internal navigation target checks;
- local image reference checks;
- presence of image alternative text;
- expected count of twelve service cards and five consultant cards;
- one primary H1;
- approved logo integrity; and
- ZIP archive integrity.

The following remain outstanding:
- real-browser rendering and screenshot review;
- complete keyboard-only testing;
- screen-reader testing;
- contrast measurement across all states;
- responsive reflow and browser zoom testing;
- production URL and redirect verification; and
- post-deployment performance measurement.

An attempted browser-rendering test was blocked by the execution environment with `ERR_BLOCKED_BY_ADMINISTRATOR` for local file and localhost navigation. Therefore, visual browser QA has not been completed. The implementation must not be described as WCAG-certified or fully accessibility-tested.

## 6. Recommended implementation sequence

### Phase A — Content and architecture validation
1. Obtain organisational approval for the public firm description, mission, vision, values and service wording.
2. Confirm the public presentation and biographies of the five consultants.
3. Agree the sitemap and navigation labels.
4. Confirm which contact channels and legal notices are approved.
5. Confirm the canonical domain and hosting configuration.

**Gate:** No unsupported claims; all public content and page scope approved.

### Phase B — Design and build
1. Preserve the approved identity and existing static stack.
2. Establish reusable header, footer, navigation, content-width and card patterns.
3. Build only the approved pages and sections.
4. Add approved images and licensed fonts when supplied.
5. Implement only integrations that have an approved provider and configuration.

**Gate:** Every page has approved content, a clear purpose and working navigation.

### Phase C — Technical and accessibility QA
1. Validate HTML, links, assets and metadata.
2. Test responsive layouts at the agreed viewport widths.
3. Test keyboard operation, focus visibility and screen-reader behaviour.
4. Measure contrast and reflow against WCAG 2.2 AA criteria.
5. Test supported browsers and measure deployed performance.
6. Record defects and retest fixes.

**Gate:** No critical defects; evidence and limitations documented accurately.

### Phase D — Review and release
1. Verify DNS, GitHub Pages, HTTPS and canonical redirects.
2. Verify sitemap, robots directives and social previews.
3. Obtain final stakeholder approval.
4. Submit changes for pull-request review.
5. Merge and deploy only after explicit approval.
6. Verify the production site after deployment.

**Gate:** Production readiness is evidenced, not assumed.

## 7. Acceptance criteria

The refined website should not be considered ready for release until:
- all published claims and biographies are approved and traceable to reliable source material;
- all navigation and calls to action work as labelled;
- the canonical domain and HTTPS behaviour are verified;
- social-sharing imagery and page metadata are accurate;
- no broken assets, broken internal links or material console errors remain;
- responsive layouts are checked at the agreed viewport widths;
- keyboard and screen-reader checks are completed and documented;
- contrast and reflow checks are documented against WCAG 2.2 AA;
- performance is measured on the deployed site;
- privacy and legal requirements are addressed for any data-collecting feature; and
- the final changes receive stakeholder approval before merge and release.

## 8. Change-control and implementation safeguards

- Continue work on `website/next-phase-refinement`; keep `main` unchanged until an approved pull request is merged.
- Preserve the approved logo master and brand system.
- Keep the static HTML/CSS/vanilla-JavaScript stack unless a separate architecture decision is approved.
- Do not invent content to fill design gaps.
- Do not claim a feature works until it has been implemented and tested.
- Keep audit findings, implementation changes and QA evidence versioned.
- Treat domain/DNS changes and production deployment as separate approval gates.

## 9. Immediate next actions

1. Obtain sign-off on corporate copy, service descriptions and consultant biographies.
2. Confirm the canonical hostname and inspect the actual GitHub Pages/DNS configuration.
3. Approve the sitemap and page-level content scope.
4. Prepare the dedicated social-sharing image and obtain the approved font files.
5. Proceed with implementation in controlled, reviewable increments on the working branch.

---

**Audit conclusion:** Preserve v1.2 as the foundation. The next phase should turn the homepage prototype into a coherent multi-page consultancy presence through verified content, deliberate information architecture, measured accessibility and performance QA, and a controlled release process. The current evidence does not justify claiming that the site is already complete, production-verified or certified.
