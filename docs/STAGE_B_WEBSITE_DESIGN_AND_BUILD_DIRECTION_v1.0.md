# Stage B — Website Design and Build Direction

**Project:** Tunji Adeniyi & Associates  
**Repository:** `GreaterHeight/DrTunjiAdeniyi`  
**Working branch:** `website/next-phase-refinement`  
**Document version:** 1.0  
**Status:** Working design direction for review; not production approval

---

## 1. Purpose

This document converts the existing v1.2 homepage foundation and the updated Phase A architecture into a practical design and implementation direction for the complete corporate website.

It preserves the approved brand system and static technology stack. It does not authorise publication of unapproved biographies, unsupported service claims, unverified contact details, legal text, third-party integrations, DNS changes or production deployment.

## 2. Design objective

Create a premium, internationally credible consultancy website that communicates strategic authority, multidisciplinary capability, trust and long-term value. The experience should feel editorial and institutional rather than like a generic corporate template.

The design should express the brand through:
- Blue-led visual hierarchy, with red used as a restrained accent.
- Confident typography and generous editorial spacing.
- Clear information hierarchy and purposeful page composition.
- Restrained motion and subtle interaction feedback.
- Strong readability and accessibility across devices.
- Evidence-led content, with no invented proof points or decorative claims.

The website should not rely on generic stock photography, fabricated office scenes, invented client logos, testimonials or unsupported claims of geographic presence.

## 3. Brand and technical constraints

### Brand
- Public-facing name: Tunji Adeniyi & Associates.
- Corporate name: Tunji Adeniyi & Associates Limited.
- Tagline: **Strategic Insight. Sustainable Value.**
- Primary domain: `tunjiadeniyi.africa`.
- Primary colour direction: blue leads and dominates.
- Use the approved logo master without altering the artwork.
- Follow the approved palette in the website brand-system handoff.
- Noto Serif + Inter remain the recorded website-specific type pairing, subject to confirming the later handoff as controlling and supplying licensed WOFF2 files. Until then, retain documented system fallbacks.

### Technology
- HTML5, CSS3 and Vanilla JavaScript.
- GitHub Pages static hosting.
- No framework, CMS, database or backend is assumed.
- Use reusable shared header, footer, navigation and design patterns in static page templates.
- Use semantic HTML and progressive enhancement.
- Do not implement data-collecting forms, newsletter subscriptions, analytics, tracking or third-party embeds without an approved provider, purpose, configuration and privacy notice.

## 4. Primary navigation

Desktop and mobile navigation should use the following order:

1. Home
2. About the Firm
3. Services
4. Our People
5. Insight
6. Contact

The menu label is **Insight** (singular). The editorial landing page heading may be **Insights**.

The active page should be clearly indicated without relying on colour alone. Mobile navigation must remain keyboard operable, expose its expanded state, close predictably and preserve visible focus.

## 5. Page-level design direction

### 5.1 Home — `/`

Purpose: establish the firm’s identity, value proposition and credibility, then direct visitors to the relevant information.

Recommended sections:
1. Premium corporate hero with positioning statement, tagline and clear calls to action.
2. Firm introduction and vision.
3. Twelve service divisions, grouped under the three accepted website navigation groupings.
4. Business approach principles.
5. Coordinating Consultant feature and introduction to the wider consultant team.
6. Mission statement.
7. Insight preview, populated only with real approved articles.
8. Contact invitation and corporate footer.

Do not add empty article cards or imply a publication archive exists before approved content is available.

### 5.2 About the Firm — `/about/`

Purpose: explain the firm’s identity, purpose and operating philosophy.

Recommended sections:
- Firm overview and positioning.
- Vision.
- Mission.
- Core values.
- Business approach principles.
- Multidisciplinary and Pan-African outlook, carefully distinguished from claims about current offices or operations.

Use exact approved corporate wording for mission and vision. Editorial explanatory copy must be reviewed before publication.

### 5.3 Services — `/services/`

Purpose: present the twelve formal business divisions clearly and accurately.

Use the accepted website navigation groupings:
- Advisory & Institutional Services.
- Financial & Enterprise Services.
- Sector & Operational Solutions.

The groupings are for website navigation only; do not style or describe them as formal organisational departments.

Each service entry should include only source-supported, organisation-approved scope. Dedicated service detail pages should be created only where enough approved content exists. Keep the separately listed additional professional and operational services out of the public catalogue until the organisation confirms which remain current.

### 5.4 Our People — `/our-people/`

Purpose: communicate the combined multidisciplinary expertise of the five official key consultants.

Recommended presentation:
- Feature Dr. Adetunji Adeniyi as Coordinating Consultant.
- Present the other four consultants with equal professional dignity.
- Provide individual profiles only when the person’s biography, title, photograph and publication permission have been approved.
- Label former appointments and historical achievements accurately.
- Do not attribute an individual’s prior work to the firm without confirmation.

Do not invent portraits or use generic stock people as substitutes for the consultants.

### 5.5 Insight — `/insights/`

Purpose: provide an editorial destination for the firm’s articles, analysis and professional perspectives.

Accepted editorial categories:
1. Banking and Financial Services.
2. Public Financial Management.
3. Agribusiness and Agriculture.
4. Economic Development.
5. Management and Governance.
6. Technology and Digital Transformation.

Recommended URL model:
- `/insights/` — article index.
- `/insights/category/<category-slug>/` — category archive.
- `/insights/<article-slug>/` — individual article.

Editorial requirements:
- Publish only real, approved articles.
- Display accurate title, author attribution, publication date and category.
- Do not fabricate article excerpts, authors, dates, statistics, quotations or case studies.
- Establish an editorial owner, review/approval workflow and publication cadence before launch.
- Category pages should not imply content exists where no approved articles have been published.
- Include useful article navigation, readable typography, clear metadata and related-article links only when relevant content exists.

The static implementation can support hand-authored article pages and an explicitly maintained article index. Do not imply that a CMS or automated publishing workflow exists.

### 5.6 Contact — `/contact/`

Purpose: make legitimate corporate enquiries straightforward.

Keep the corporate email as the primary CTA. Display mobile, WhatsApp and office address only after the authorised owner confirms public display. Verify LinkedIn before linking it. Do not create non-functional forms or unverified social links.

### 5.7 Privacy and legal pages

Prepare approved privacy information before introducing personal-data collection or tracking. Add terms only if the organisation confirms the requirement and supplies or approves the legal text. Do not invent legal policy wording and present it as reviewed legal advice.

## 6. Shared components and interaction standards

- Consistent header, primary navigation and footer across all pages.
- Breadcrumbs on deeper pages where they improve orientation.
- Clear page titles and one primary H1 per page.
- Consistent CTA styles and link behaviour.
- Responsive cards and grids that reflow without horizontal scrolling.
- Accessible mobile menu with correct ARIA state and keyboard operation.
- Visible focus indicators and logical keyboard order.
- Reduced-motion support.
- Meaningful image alternative text; decorative images should be ignored by assistive technology.
- No hover-only essential information.
- Descriptive link text rather than repeated “Read more” labels without context.

## 7. Responsive and accessibility targets

Design and test at minimum:
- 320px and 375px mobile.
- 768px tablet.
- 1024px laptop.
- 1440px desktop.
- Wide desktop.

Target WCAG 2.2 AA. This is a design and QA target, not a certification claim. Validate text and UI contrast, keyboard access, focus visibility, semantic structure, reflow, reduced motion and screen-reader behaviour in real browsers.

## 8. Search and sharing foundations

Each page should have:
- Unique, descriptive title and meta description.
- Canonical URL consistent with the final approved hostname.
- Appropriate Open Graph and social metadata.
- Meaningful heading structure.
- Descriptive image alternative text.
- A dedicated approved 1200 × 630 social preview image when supplied.

The current homepage uses the logo as its Open Graph image. Replace this only after an approved dedicated social image is created and committed. Resolve the existing apex/www canonical and CNAME mismatch only after checking GitHub Pages settings and authoritative DNS.

## 9. Build sequence

1. Confirm Phase A content and publication decisions.
2. Establish shared page shell, navigation and footer.
3. Build About, Services, Our People and Contact pages using approved content.
4. Build Insight landing, category and article templates; populate only with approved real content.
5. Refine homepage to connect the complete site.
6. Add metadata and approved imagery.
7. Run source checks, then real-browser, responsive, keyboard, screen-reader, contrast and performance QA.
8. Submit the release candidate for stakeholder review; do not merge to `main` or deploy without approval.

## 10. Outstanding inputs and release gates

| Item | Required action | Control |
|---|---|---|
| Positioning copy | Approve the proposed concise public description | Do not present editorial synthesis as final copy until approved |
| Mission, vision and values | Approve final web presentation | Preserve exact source wording |
| Service groupings and descriptions | Approve groupings and validate descriptions | Groupings are navigation only |
| Additional services | Confirm current availability and publication suitability | Keep unpublished until confirmed |
| Consultant profiles | Approve individual bios, titles, photos and usage permissions | No invented or unapproved personal content |
| Contact details | Confirm which phone, WhatsApp and address details may be public | Email remains primary |
| LinkedIn | Verify official ownership and public-facing URL | No unverified social link |
| Typography | Confirm final Noto Serif + Inter decision and supply licensed font files | Use fallbacks until supplied |
| Domain | Verify GitHub Pages custom domain and DNS | Do not alter CNAME by assumption |
| Insight operations | Confirm editorial owner, review workflow, initial approved articles and cadence | Categories are accepted; content is not implied |
| Legal/privacy | Supply or approve applicable text before data collection | No invented legal policy |
| Visual assets | Supply approved corporate/consultant imagery and social preview | No fabricated evidence imagery |

## 11. Release boundary

This document defines the Stage B design and build direction. It does not certify the site, approve all copy, grant publication permissions, verify domain configuration, authorise third-party services, or approve production deployment.

The working branch remains `website/next-phase-refinement`. The `main` branch must remain untouched until the agreed review and release gates are satisfied.
