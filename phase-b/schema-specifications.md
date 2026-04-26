# JSON-LD Schema Specifications for SDF Clothing

## @id URI Conventions

- Organization: https://sdfltd.com/#organization
- WebSite: https://sdfltd.com/#website
- Homepage: https://sdfltd.com/#webpage
- Money Pages: https://sdfltd.com/{path}/#webpage
- Services: https://sdfltd.com/{path}/#service
- Blog Posts: https://sdfltd.com/journal/{slug}/#article
- News: https://sdfltd.com/news/{slug}/#article
- Case Studies: https://sdfltd.com/case-studies/{slug}/#article
- Contact: https://sdfltd.com/contact/#webpage

## Homepage Schema (@graph)

**Organization (extends ManufacturingBusiness):**
- name, legalName, url, logo, description, slogan
- foundingDate: "1998-08-22"
- address (PostalAddress with full Dhaka details)
- geo (GeoCoordinates: latitude 23.8138, longitude 90.4252)
- contactPoint (email, phone, contactType, areaServed "Worldwide", availableLanguage "en")
- hasCredential array (10 confirmed certs: GOTS, GRS, OEKO-TEX, ISO 9001, ISO 14001, SA8000, BSCI, SEDEX, WRAP, C-TPAT)
- sameAs (4 social URLs)
- knowsAbout (20+ topics array)
- keywords (industry terms)
- areaServed "Worldwide" + 16 specific countries
- makesOffer (OfferCatalog with services)
- identifier (NAICS 315220, ISIC 1410, SIC 2300, NACE 14.00, HS codes)
- naics, isicV4 properties

**WebSite with SearchAction**
**WebPage (homepage specific)**
**BreadcrumbList**
**FAQPage (homepage FAQ section)**
**SpeakableSpecification (targeting H1, direct answer, quick facts)**

## Money Pages Schema (@graph per page)

**WebPage**
**Service (typed Service with provider @id reference)**
- serviceType, areaServed, description, offers
- hoursAvailable, termsOfService
- audience (BusinessAudience)
**BreadcrumbList**
**FAQPage (page-specific FAQs)**
**Speakable**
**HowTo (where process is step-by-step)**

## Blog Posts Schema

**Article or BlogPosting**
**BreadcrumbList**
**Author (Organization @id reference)**
**Publisher (Organization @id reference)**
**Speakable**

## News Articles Schema

**NewsArticle**
- proper dateline: "DHAKA, Bangladesh — April 19, 2026"
- datePublished, dateModified
**BreadcrumbList**
**Author, Publisher**

## Case Studies Schema

**Article with articleSection "Case Study"**
**Mentions (anonymized client region/brand type)**
**BreadcrumbList**

## Contact Page Schema

**ContactPage**
**Organization reference**

## Implementation Notes

- Validate with Google Rich Results Test
- Use consistent @id URIs throughout
- Ensure all text matches visible content
- Include all 13 confirmed certifications
- Owner to verify: exact worker count (omit from schema), BGMEA/BKMEA membership (add if confirmed)
