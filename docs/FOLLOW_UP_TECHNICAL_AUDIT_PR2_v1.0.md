# Follow-up Technical Audit — PR #2

**Date:** 1 January 2027  
**Branch:** `website/homepage-refinement-v1.0`  
**Pull request:** https://github.com/GreaterHeight/DrTunjiAdeniyi/pull/2  
**Scope:** Additional source inspection after the initial PR #2 source-level QA report.

## Findings

### 1. Typography assets — outstanding

The approved website-specific typography direction is Noto Serif for editorial/display text and Inter for functional/UI text. The current stylesheet uses CSS font-family variables and fallback stacks, but the repository asset inventory does not contain licensed Noto Serif or Inter font files, and the HTML does not load a hosted font stylesheet.

**Impact:** The intended typography cannot be guaranteed across visitors' devices. Where the named fonts are not installed locally, browser fallback fonts (including Georgia and Arial) are used.

**Required action:** Obtain and approve properly licensed WOFF2 font files (including the required weights/styles), add them to the repository, define explicit `@font-face` rules, and test font loading, fallback behaviour, layout shifts and rendering. Do not download or embed fonts from an unverified source.

### 2. Social sharing image — improvement required

The homepage Open Graph image currently points to `https://tunjiadeniyi.africa/assets/taa-logo-master.png`. This is the approved logo asset, not a dedicated social-sharing composition.

**Impact:** Social platforms may display a logo-only preview rather than a designed, correctly proportioned brand preview. The existing `twitter:card` metadata requests a large image card, but the referenced image is not a purpose-designed social card.

**Required action:** Create and approve a dedicated 1200×630 (1.91:1) social-sharing image using the approved brand system and unaltered approved logo artwork. Then update and validate Open Graph and Twitter image metadata. Do not replace or modify the master logo.

### 3. PWA installability — not established

The repository contains icon assets at 192px and 512px, but the inspected HTML does not reference a web app manifest and no manifest file is present in the inspected repository tree.

**Impact:** The presence of icon files alone does not establish PWA installability.

**Required action:** Treat PWA support as unimplemented unless separately required and approved. If required, add a valid web app manifest, reference it from all relevant pages, define appropriate icons and display/start URL settings, and test installability in supported browsers. A service worker is not automatically required for every installability scenario; validate against current browser requirements.

## Existing release gates remain

- Browser-rendered responsive and visual QA.
- Keyboard, assistive-technology and contrast validation.
- Verification of all links, images, font loading and console output.
- Live apex/www domain, HTTPS and redirect verification.
- Approval of corporate content, consultant profiles, public contact details and legal/privacy disclosures.
- Explicit approval before production release.

## Conclusion

These findings are source-inspection results, not browser test results. They do not invalidate the completed source-level checks, but they prevent the project from claiming that the intended typography, social preview or PWA installability is complete.

**Production release remains not approved.**
