# Duplicate Files Cleanup Plan
**Date:** April 19, 2026
**Status:** Awaiting User Approval

---

## Files Analysis

### Files Present in phase-b/content/

**Main Content Files:**
- about.md ✓ (matches expected /about)
- apparel-manufacturers.md ✓ (matches expected /apparel-manufacturers)
- case-studies.md ✓ (matches expected /case-studies)
- clothing-manufacturers.md ✓ (matches expected /clothing-manufacturers)
- contact.md ✓ (matches expected /contact)
- cookie-policy.md ✓ (matches expected /cookie-policy)
- decoration-techniques.md ✓ (matches expected /decoration-techniques - newly created)
- fabric-capabilities.md ✓ (matches expected /fabric-capabilities - newly created)
- faq.md ✓ (matches expected /faq)
- fashion-manufacturers.md ✓ (matches expected /fashion-manufacturers)
- garments-factory.md ✓ (matches expected /garments-factory)
- garments-manufacturers.md ✓ (matches expected /garments-manufacturers)
- homepage.md ✓ (matches expected /)
- low-moq-clothing-manufacturers.md ✓ (matches expected /low-moq-clothing-manufacturers)
- oem-clothing-manufacturers.md ✓ (matches expected /oem-clothing-manufacturers)
- our-story.md ⚠️ (NOT in expected structure - separate from about.md)
- privacy.md ✓ (matches expected /privacy-policy)
- private-label-clothing-manufacturers.md ✓ (matches expected /private-label-clothing-manufacturers)
- products-we-manufacture.md ✓ (matches expected /products-we-manufacture - newly created)
- sustainable-clothing-manufacturers.md ✓ (matches expected /sustainable-clothing-manufacturers)
- terms.md ⚠️ (filename doesn't match expected /terms-and-conditions)
- textile-manufacturers.md ✓ (matches expected /textile-manufacturers)

**Case Studies:**
- case-studies/gots-organic-cotton-hoodies.md ✓
- case-studies/performance-activewear.md ✓
- case-studies/womens-knitwear-range.md ✓

**Journal:**
- journal/13-clothing-manufacturer-certifications-verify.md ✓
- journal/clothing-production-cost-guide-2026.md ✓
- journal/eu-epr-explained-2026.md ✓
- journal/how-to-choose-clothing-manufacturer-bangladesh.md ✓
- journal/lead-time-optimization.md ✓
- journal/lead-time-shipping-bangladesh-usa-eu-uk.md ✓
- journal/moq-explained-fashion-startups.md ✓
- journal/private-label-success-stories.md ✓
- journal/private-label-vs-oem-cut-and-sew-guide.md ✓
- journal/quality-control-best-practices.md ✓
- journal/sustainable-materials-guide.md ✓
- journal.md ✓

**News:**
- news/digital-transformation-initiative-2026.md ✓
- news/eu-epr-compliance-2026-press-release.md ✓
- news/sdf-clothing-announces-expansion.md ✓
- news/sdf-clothing-launches-eu-compliance-suite.md ✓
- news.md ✓

**Tools:**
- tools/eu-readiness-checker.md ✓
- tools/lead-time-estimator.md ✓
- tools/moq-calculator.md ✓
- tools/price-calculator.md ✓

---

## Issues Identified

### Issue 1: our-story.md
**Status:** NOT in expected structure
**Description:** The file `our-story.md` exists but is not included in the keyword-page-mapping.md structure. The mapping only includes `/about` as page #15.
**Analysis:** 
- about.md is a comprehensive about page with mission, values, manufacturing capabilities, certifications, and global reach
- our-story.md is a narrative story page focusing on company history from 1998 to today
**Recommendation:** DELETE our-story.md - it's not in the planned site structure and about.md already covers the company story comprehensively.

### Issue 2: terms.md filename
**Status:** Filename mismatch
**Description:** The file is named `terms.md` but the keyword-page-mapping.md expects `/terms-and-conditions` as page #43.
**Recommendation:** RENAME terms.md to terms-and-conditions.md to match the expected structure.

---

## Cleanup Actions Required

### Action 1: Delete our-story.md
**File:** c:/Users/Remon/Desktop/Remon/phase-b/content/our-story.md
**Reason:** Not in planned site structure; about.md already covers company information
**Impact:** None - content is redundant with about.md

### Action 2: Rename terms.md to terms-and-conditions.md
**From:** c:/Users/Remon/Desktop/Remon/phase-b/content/terms.md
**To:** c:/Users/Remon/Desktop/Remon/phase-b/content/terms-and-conditions.md
**Reason:** Match expected structure from keyword-page-mapping.md
**Impact:** Requires URL update if any internal links reference /terms

---

## Missing Files (Not Duplicates, But Not Yet Created)

The following files from the keyword-page-mapping.md are not yet present in phase-b/content:

**Service Pages:**
- /custom-apparel-manufacturers (page #30)
- /small-batch-clothing-manufacturer (page #31)
- /bulk-clothing-manufacturers (page #32)
- /cut-and-sew-manufacturers (page #33)

**About/Capability Pages:**
- /capabilities (page #28)
- /process (page #29)
- /quality (page #30)
- /certifications (page #31)
- /request-quote (page #33)

**Tools:**
- /tools/fabric-weight-converter (page #39)
- /tools/size-chart-generator (page #40)
- /tools/country-hs-code-lookup (page #41)

**Legal:**
- /terms-and-conditions (will be renamed from terms.md)

**Utility:**
- /sitemap
- /offline
- /404
- /500
- /news-sitemap.xml

---

## Approval Required

**User Approval Needed For:**
1. DELETE our-story.md
2. RENAME terms.md to terms-and-conditions.md

**Do NOT proceed with deletions or renames until user approval is received.**
