# Source-Level QA Report — Homepage Refinement PR #2

**Date:** 1 January 2027  
**Branch:** `website/homepage-refinement-v1.0`  
**Pull request:** https://github.com/GreaterHeight/DrTunjiAdeniyi/pull/2

## Scope
Freshly fetched the six HTML pages, shared stylesheet, JavaScript and referenced logo/favicon assets from the PR branch. This is source-level inspection only; it is not browser-rendered validation.

## Results

### Page structure
All six pages (`/`, `/about/`, `/services/`, `/our-people/`, `/insights/`, `/contact/`) were confirmed to contain:
- `lang="en-GB"`
- Exactly one H1
- A canonical link
- A skip link
- A main landmark
- A page title
- A meta description

### Homepage content
- One H1.
- Twelve service cards.
- Six business-approach principles.
- Five consultant cards.
- Mission statement matches the approved British-English wording.
- Service introduction wording was corrected from “business divisions” to “twelve service areas”, avoiding confusion with the three website navigation groupings.

### Navigation script
Source inspection confirms:
- Mobile navigation toggles `aria-expanded` and the `is-open` class.
- Escape closes an open menu and returns focus to the toggle on mobile.
- Selecting a navigation link closes the menu.
- Clicking outside closes the menu.
- Resizing to desktop closes the mobile menu.
- Active-page links receive `aria-current="page"`.

### Referenced assets
The following assets were fetched successfully from the PR branch:
- `assets/favicon-32.png`
- `assets/apple-touch-icon.png`
- `assets/taa-logo-master.png`

## Limitations
- HTML was inspected as source, not parsed/rendered in a browser.
- No actual internal-link navigation test was performed.
- CSS layout, logo proportions, typography and responsive breakpoints remain visually unverified.
- Keyboard, screen-reader, colour-contrast and reduced-motion behaviour have not been exercised in a browser.
- No performance metrics or Core Web Vitals were measured.
- Live DNS, HTTPS and www-to-apex redirect remain unverified.

## Conclusion
**Source-level structure and content checks: PASS for the checks listed above.**  
**Browser visual QA and accessibility validation: NOT VERIFIED.**  
**Production release: NOT APPROVED.**

This report supplements, and does not replace, the browser QA attempt report.
