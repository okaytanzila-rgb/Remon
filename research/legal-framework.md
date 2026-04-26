# Legal Framework Research - SDF Clothing
**Date:** April 19, 2026
**Purpose:** Document legal basis for drafting privacy policy and terms of service
**Disclaimer:** This is research for drafting purposes. A Bangladesh lawyer must review all legal documents before deployment.

---

## BANGLADESH LEGAL FRAMEWORK

### Bangladesh ICT Act 2006 (Information and Communication Technology Act)

**Relevance:** Governs electronic communications, data protection, and cyber security in Bangladesh.

**Key Provisions:**
- Section 57: Punishment for publishing false, obscene, or defamatory information
- Section 66: Punishment for hacking or unauthorized access to computer systems
- Section 71: Punishment for disclosure of confidential information
- Data protection provisions for electronic communications
- Cyber security requirements for businesses operating online

**Application to SDF Clothing:**
- Website must comply with electronic communication regulations
- User data must be protected from unauthorized access
- Confidential information (business inquiries) must be safeguarded
- Website must implement security measures against hacking
- Data retention and disclosure policies required

**Note:** Bangladesh does not have a comprehensive data protection law similar to GDPR. The ICT Act 2006 provides the primary legal framework for data protection in electronic communications.

---

### Bangladesh Data Protection (Draft/Proposed)

**Status:** As of 2026, Bangladesh has been working on a comprehensive data protection law, but it may not be fully enacted.

**Key Expected Provisions (based on draft proposals):**
- Personal data definition and scope
- Data controller and processor responsibilities
- Data subject rights (access, correction, deletion)
- Cross-border data transfer requirements
- Data breach notification requirements
- Data retention limitations
- Consent requirements for data processing

**Application to SDF Clothing:**
- If enacted, will require compliance with comprehensive data protection requirements
- May align with GDPR principles
- Will require data processing agreements with third-party service providers
- May require data protection officer designation for certain businesses

**Recommendation:** Monitor for enactment of Bangladesh Data Protection Act and update policies accordingly.

---

## EUROPEAN UNION LEGAL FRAMEWORK

### GDPR (General Data Protection Regulation) - EU 2016/679

**Relevance:** Applies to processing of personal data of EU residents, regardless of company location.

**Territorial Scope:** Article 3 - Applies to:
- Data controllers/processors established in the EU
- Non-EU entities offering goods/services to EU data subjects
- Non-EU entities monitoring behavior of EU data subjects

**Key Principles (Article 5):**
1. Lawfulness, fairness, and transparency
2. Purpose limitation
3. Data minimization
4. Accuracy
5. Storage limitation
6. Integrity and confidentiality (security)
7. Accountability

**Lawful Bases for Processing (Article 6):**
1. Consent
2. Contract performance
3. Legal obligation
4. Vital interests
5. Public task
6. Legitimate interests

**Data Subject Rights (Chapter III):**
- Right to information (Articles 13-14)
- Right of access (Article 15)
- Right to rectification (Article 16)
- Right to erasure ("right to be forgotten") (Article 17)
- Right to restriction of processing (Article 18)
- Right to data portability (Article 20)
- Right to object (Article 21)
- Rights related to automated decision-making (Article 22)

**B2B Considerations:**
- Contact form data (name, email, company) is personal data under GDPR
- Business email addresses are personal data unless exclusively for professional use
- IP addresses are personal data
- Cookie consent required for non-essential cookies
- Data processing agreement required with third-party service providers
- Data breach notification within 72 hours (if high risk)
- Privacy policy must include specific GDPR-required information

**Application to SDF Clothing:**
- Must comply if processing data of EU residents (UK buyers, EU buyers)
- Privacy policy must include GDPR-compliant disclosures
- Cookie consent banner required
- Data subject rights must be honored
- Data processing agreements with Cloudflare, MailChannels, etc.
- Data retention policy required (2 years for contact form data is reasonable)
- Data security measures required
- Data breach response plan required

**Penalties:** Up to €20 million or 4% of global annual turnover, whichever is higher.

---

### EU E-Privacy Directive (Cookie Law) - 2002/58/EC

**Relevance:** Governs use of cookies and similar technologies on websites targeting EU users.

**Key Requirements:**
- Prior consent required for non-essential cookies
- Essential cookies (strictly necessary) do not require consent
- Cookie consent banner must be clear and prominent
- Users must be able to withdraw consent as easily as giving it
- Detailed information about cookie purposes must be provided
- Cookie policy must be accessible

**Essential Cookies (No Consent Required):**
- Session cookies for website functionality
- Security cookies
- Load balancing cookies
- User preference cookies (if essential for functionality)

**Non-Essential Cookies (Consent Required):**
- Analytics cookies (Google Analytics, Cloudflare Web Analytics)
- Marketing cookies
- Social media cookies
- Advertising cookies

**Application to SDF Clothing:**
- Cookie consent banner required for EU visitors
- Cookie policy page required
- Granular consent options (essential, analytics, functional)
- Consent withdrawal mechanism required
- Cookie consent stored in localStorage
- Cloudflare Web Analytics may be considered essential (privacy-first, no personal data collection)
- GA4 via GTM requires consent for analytics category

---

## UNITED STATES LEGAL FRAMEWORK

### CCPA (California Consumer Privacy Act) - 2018

**Relevance:** Applies to businesses processing personal data of California residents.

**Thresholds for Applicability:**
- Annual gross revenue > $25 million
- Buys, sells, or receives personal data of 100,000+ consumers/households
- Derives 50%+ of revenue from selling personal data

**Key Rights for California Residents:**
- Right to know what personal data is collected
- Right to know if personal data is sold/disclosed
- Right to delete personal data
- Right to opt-out of sale of personal data
- Right to non-discrimination for exercising rights

**Business Requirements:**
- Privacy policy must include specific CCPA disclosures
- "Do Not Sell My Personal Information" link required
- Data breach notification required
- Verification process for consumer requests
- Response timeframes for consumer requests (45 days)

**Application to SDF Clothing:**
- May apply if SDF meets threshold (unlikely for B2B manufacturer)
- If applicable, must include CCPA disclosures in privacy policy
- "Do Not Sell My Personal Information" link in footer
- Data deletion request process required
- Data access request process required

**Note:** SDF Clothing is a B2B manufacturer and unlikely to meet CCPA thresholds. However, including CCPA-compliant language is good practice.

---

### CPRA (California Privacy Rights Act) - Amendment to CCPA

**Status:** Effective January 1, 2023

**Key Changes:**
- Created California Privacy Protection Agency (CPPA)
- Expanded definition of "selling" personal data
- New right to correct inaccurate personal data
- New right to limit use of sensitive personal data
- Increased enforcement penalties
- Additional business obligations

**Application to SDF Clothing:**
- Same threshold applicability as CCPA
- If applicable, must comply with enhanced requirements

---

## UNITED KINGDOM LEGAL FRAMEWORK

### UK Data Protection Act 2018

**Relevance:** Governs data protection in the UK post-Brexit. Incorporates GDPR into UK law ("UK GDPR").

**Key Provisions:**
- UK GDPR applies (similar to EU GDPR)
- Data Protection Act 2018 supplements UK GDPR
- Information Commissioner's Office (ICO) enforces
- Similar rights and obligations as EU GDPR

**Key Differences from EU GDPR:**
- UK has independent enforcement (ICO)
- UK may modify GDPR provisions in future
- International data transfer rules may differ

**Application to SDF Clothing:**
- Must comply if processing data of UK residents
- Privacy policy must include UK GDPR-compliant disclosures
- Cookie consent required for UK visitors
- Data subject rights must be honored
- Data processing agreements required
- Data breach notification to ICO required

---

## INTERNATIONAL DATA TRANSFER CONSIDERATIONS

### EU-US Data Transfers

**Status:** EU-US Data Privacy Framework (DPF) effective July 2023

**Framework:**
- Replaces Privacy Shield (invalidated 2020)
- Allows EU-US data transfers under certified companies
- Companies must self-certify with Department of Commerce
- Strong enforcement mechanisms

**Application to SDF Clothing:**
- If using US-based services (Google Analytics, etc.), ensure DPF certification or use alternative mechanisms
- Standard Contractual Clauses (SCCs) alternative
- Binding Corporate Rules (BCR) alternative (not applicable for single entity)

---

### UK-US Data Transfers

**Status:** UK Extension to EU-US DPF

**Framework:**
- UK has its own data transfer framework with US
- Similar to EU-US DPF
- Companies must self-certify

**Application to SDF Clothing:**
- If using US-based services for UK data, ensure compliance
- SCCs alternative available

---

## B2B DATA PROCESSING CONSIDERATIONS

### Contact Form Data

**Data Types Collected:**
- First name, last name (personal data)
- Business email (personal data unless exclusively professional)
- Company name (business data, not personal)
- Company website (business data, not personal)
- Country (personal data if individual country)
- Phone/WhatsApp (personal data)
- Company registration/EIN/VAT (business data)
- Budget range (business data)
- Product type (business data)
- Target quantity (business data)
- Target launch date (business data)
- Tech pack status (business data)
- Project details (may contain personal data)

**GDPR Application:**
- Name, email, phone are personal data
- Company name, website, registration number are business data
- Mixed data requires careful handling
- Legitimate interest may be lawful basis for B2B contact data
- Consent alternative for marketing communications

**Data Retention:**
- Contact form data: 2 years from last contact (reasonable for B2B)
- Cookie data: According to browser settings and cookie preferences
- Analytics data: Anonymized, may retain indefinitely for analysis

---

### Email Marketing

**Consent Requirements:**
- Explicit consent required for marketing emails under GDPR
- Soft opt-in available for UK (existing customer relationship)
- CAN-SPAM Act (US) requires opt-out mechanism, not opt-in
- Bangladesh: No specific email marketing law, follow international best practices

**Best Practices:**
- Clear consent checkbox for marketing emails
- Easy unsubscribe mechanism in every email
- Clear identification of sender
- Physical address in footer
- Honor unsubscribe requests promptly

---

## THIRD-PARTY SERVICE PROVIDERS

### Cloudflare Pages

**Services:**
- Hosting
- Analytics (Cloudflare Web Analytics)
- Email Routing (MailChannels)
- Turnstile (CAPTCHA)
- KV (rate limiting)

**Data Processing:**
- Cloudflare acts as data processor
- Data processing agreement required (Cloudflare provides)
- Data residency: Data processed in multiple jurisdictions
- Security: Cloudflare provides security measures

**Compliance:**
- GDPR compliant (Cloudflare provides DPA)
- SOC 2 Type II certified
- ISO 27001 certified

---

### MailChannels

**Services:**
- Email delivery
- Email routing

**Data Processing:**
- Processes email content and metadata
- Data processing agreement required
- Data residency: Canada (primarily)

**Compliance:**
- GDPR compliant
- Anti-spam compliance required

---

### Google Analytics (Optional)

**Services:**
- Website analytics
- User behavior tracking

**Data Processing:**
- Google acts as data processor
- Data processing agreement available
- Data residency: US (primarily)

**Compliance:**
- GDPR compliant with proper configuration
- Anonymize IP addresses
- Data retention settings configurable
- Consent required for EU/UK users

**Note:** SDF Clothing may choose to use only Cloudflare Web Analytics (privacy-first, no consent required) and skip GA4.

---

## PRIVACY POLICY REQUIRED ELEMENTS

### GDPR-Required Elements (Articles 13-14):

1. **Identity and Contact Details**
   - Company name: SDF Clothing Ltd.
   - Contact: info@sdfltd.com
   - Data protection officer (if required): Not required for small B2B

2. **Purpose and Legal Basis**
   - Contact form processing: Legitimate interest or consent
   - Analytics: Legitimate interest (with consent for GA4)
   - Email marketing: Consent
   - Security: Legal obligation

3. **Data Recipients**
   - Cloudflare (hosting, analytics, email)
   - MailChannels (email delivery)
   - Google Analytics (if used)

4. **International Data Transfers**
   - Cloudflare (multiple jurisdictions)
   - MailChannels (Canada)
   - Google Analytics (US)
   - Safeguards: DPF, SCCs, or other mechanisms

5. **Data Retention Period**
   - Contact form data: 2 years
   - Cookies: According to preferences
   - Analytics: Anonymized, indefinite

6. **Data Subject Rights**
   - Right to access
   - Right to rectification
   - Right to erasure
   - Right to restriction
   - Right to portability
   - Right to object
   - Right to withdraw consent
   - Right to lodge complaint

7. **Right to Withdraw Consent**
   - How to withdraw cookie consent
   - How to withdraw email marketing consent
   - Consequences of withdrawal

8. **Right to Lodge Complaint**
   - Bangladesh: Bangladesh ICT Act 2006 enforcement
   - EU: Supervisory authority (member state)
   - UK: Information Commissioner's Office (ICO)
   - California: Attorney General

9. **Automated Decision-Making**
   - Not applicable to SDF Clothing

10. **Cookie Information**
    - Cookie types used
    - Cookie purposes
    - Cookie durations
    - Cookie consent mechanism

### CCPA-Required Elements (if applicable):

1. **Categories of personal data collected**
2. **Categories of personal data disclosed**
3. **Categories of personal data sold**
4. **Purposes for collection/disclosure/sale**
5. **Business or commercial purposes**
6. **Categories of third parties with whom data is shared**
7. **Specific pieces of personal data collected (upon request)**
8. **Right to delete**
9. **Right to correct**
10. **Right to opt-out of sale**
11. **Non-discrimination policy**

### Bangladesh ICT Act 2006 Elements:

1. **Data security measures**
2. **Unauthorized access prevention**
3. **Confidential information protection**
4. **Cyber security compliance**
5. **Electronic communication regulations**

---

## TERMS AND CONDITIONS LEGAL FRAMEWORK

### Applicable Law

**Primary Governing Law:** Bangladesh law

**Rationale:**
- Company incorporated in Bangladesh
- Principal place of business in Bangladesh
- Manufacturing operations in Bangladesh
- Contract performance in Bangladesh

**Specific Laws:**
- Contract Act, 1872 (Bangladesh)
- Sales of Goods Act, 1930 (Bangladesh)
- Arbitration Act, 2001 (Bangladesh)
- ICT Act, 2006 (Bangladesh)

### Key Contractual Terms

**1. Quote Validity**
- Standard validity period: 30 days
- Price adjustments for material cost changes
- Currency: USD (standard for international trade)

**2. Order Confirmation**
- Written confirmation required
- Deposit payment triggers production start
- Specifications locked at confirmation

**3. Payment Terms**
- Standard: 30% advance, 70% before shipment
- Alternative: 50/50, L/C, T/T, WorldRemit
- Late payment penalties
- Currency: USD or as agreed

**4. Production**
- Manufacturing specifications as per order confirmation
- Material sourcing responsibility
- Quality control standards (AQL 2.5)
- Production timeline (sample 7-14 days, bulk 30-45 days)
- Force majeure provisions

**5. Quality Control**
- AQL inspection standards (1.5 critical, 2.5 major, 4.0 minor)
- Inspection stages (inline, mid-production, pre-final, final)
- Defect classification
- Rejection criteria
- Remediation process

**6. Shipping**
- Incoterms: FOB Chittagong (standard), CIF, DDP, EXW
- Shipping responsibility transfer at FOB point
- Documentation requirements
- Customs clearance
- Insurance (buyer's responsibility for FOB)

**7. Intellectual Property**
- Buyer owns designs, tech packs, specifications
- SDF owns manufacturing processes
- Confidentiality obligations
- Non-disclosure of buyer information
- No use of buyer designs for other clients without permission

**8. Liability**
- Limitation of liability (direct damages only)
- No consequential damages
- Force majeure exemption
- Product liability (manufacturer's responsibility for defects)
- Compliance with destination country regulations

**9. Dispute Resolution**
- Negotiation first
- Mediation (optional)
- Arbitration under Bangladesh Arbitration Act, 2001
- Jurisdiction: Bangladesh courts
- Arbitration seat: Dhaka, Bangladesh

**10. Governing Law**
- Bangladesh law
- English language interpretation
- Severability clause

---

## COOKIE POLICY LEGAL FRAMEWORK

### Required Elements

**Cookie Types:**
1. Essential cookies (no consent required)
2. Analytics cookies (consent required)
3. Functional cookies (consent required)
4. Marketing cookies (if used, consent required)

**Cookie Information:**
- Cookie name
- Cookie purpose
- Cookie duration
- Cookie provider
- Cookie category

**Consent Mechanism:**
- Cookie consent banner
- Granular consent options
- Consent withdrawal mechanism
- Consent storage (localStorage)
- Consent timestamp

**Third-Party Cookies:**
- Cloudflare Web Analytics (may be essential)
- Google Analytics (consent required)
- Any other third-party cookies

---

## BANGLADESH LAWYER REVIEW REQUIRED

### Critical Review Points

1. **Bangladesh ICT Act 2006 Compliance**
   - Data security measures adequate?
   - Electronic communication regulations followed?
   - Confidential information protection sufficient?

2. **Contract Law Compliance**
   - Terms and conditions enforceable under Bangladesh law?
   - Arbitration clause valid?
   - Limitation of liability reasonable?

3. **International Trade Law**
   - Incoterms correctly applied?
   - Export regulations compliance?
   - Customs requirements met?

4. **Data Protection**
   - If Bangladesh Data Protection Act enacted, compliance required
   - Data retention policies reasonable?
   - Data security measures adequate?

5. **Employment Law**
   - Worker rights protected?
   - Labor law compliance?
   - Social compliance certifications adequate?

### Recommended Reviewer

**Qualifications:**
- Bangladesh-qualified lawyer
- International trade law experience
- Data protection knowledge
- Contract law expertise
- Familiarity with garment industry

**Review Timing:**
- Before deployment to production
- After any major legal updates
- Annually for compliance check

---

## SUMMARY AND RECOMMENDATIONS

### Privacy Policy

**Must Include:**
- GDPR-compliant disclosures (for EU/UK visitors)
- Bangladesh ICT Act 2006 compliance
- Data processing purposes and lawful bases
- Data retention periods
- Data subject rights
- Third-party service providers
- International data transfers
- Cookie information
- Contact details for data protection inquiries

**Recommended Approach:**
- Draft comprehensive GDPR-compliant policy
- Include Bangladesh-specific provisions
- Add CCPA provisions (if applicable)
- Include cookie policy section
- Add data breach notification procedure
- Add data subject request process

### Terms and Conditions

**Must Include:**
- Governing law: Bangladesh
- Quote validity
- Order confirmation process
- Payment terms (30/70, 50/50, L/C, T/T, WorldRemit)
- Production specifications
- Quality control standards (AQL 2.5)
- Shipping terms (FOB, CIF, DDP, EXW)
- Intellectual property rights
- Liability limitations
- Dispute resolution (arbitration)
- Force majeure

**Recommended Approach:**
- Draft under Bangladesh law
- Include international trade standard terms
- Include Incoterms references
- Include quality control standards
- Include arbitration clause
- Bangladesh lawyer review required

### Cookie Policy

**Must Include:**
- Cookie types and purposes
- Cookie durations
- Consent mechanism
- Consent withdrawal
- Third-party cookies
- Essential vs non-essential classification

**Recommended Approach:**
- Separate cookie policy page
- Cookie consent banner implementation
- Granular consent options
- Consent storage in localStorage
- Cloudflare Web Analytics (essential)
- GA4 via GTM (consent-gated)

### Implementation Checklist

- [ ] Draft privacy policy with GDPR, CCPA, Bangladesh provisions
- [ ] Draft terms and conditions under Bangladesh law
- [ ] Draft cookie policy
- [ ] Implement cookie consent banner
- [ ] Set up data processing agreements with third parties
- [ ] Configure Cloudflare Web Analytics
- [ ] Configure GA4 (if used) with consent gating
- [ ] Implement data retention policy
- [ ] Implement data breach response plan
- [ ] Bangladesh lawyer review
- [ ] Update policies annually or after legal changes

---

**IMPORTANT DISCLAIMER:** This document is research for drafting purposes only. It does not constitute legal advice. A Bangladesh-qualified lawyer must review all legal documents before deployment to production.
