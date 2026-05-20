# Claude Code Build Spec: Pelvic Floor Pro Provider Network Landing Page

## Project Overview

Build a high-converting, responsive provider landing page for **Pelvic Floor Pro**.

This page is for growing the **Pelvic Floor Pro Provider Network**.

Pelvic Floor Pro is building a network of pelvic health providers who want to:

1. Support patients between visits
2. Give patients trusted pelvic health exercises and education
3. Grow their visibility with people looking for pelvic health support
4. Be part of a provider network focused specifically on pelvic health

This should **not** feel like only a software page.

It should feel like:

> Join a pelvic health provider network designed to help you support more patients and grow your practice.

The page should be inspired by the structure and conversion flow of Berry Street’s provider page, but it should **not copy Berry Street’s text, exact layout, branding, or visual identity**.

The final page should feel like a polished, premium healthcare/wellness landing page built specifically for pelvic health providers.

---

## Primary Positioning

### Main Message

**Grow your pelvic health practice with Pelvic Floor Pro**

### Supporting Message

Join a provider network built to help pelvic PTs and OTs support patients between visits, increase visibility, and connect with people looking for trusted pelvic health guidance.

### Strategic Framing

The page should feel less like:

> Buy our software.

And more like:

> Join a growing pelvic health provider network that helps you support patients and grow your practice.

---

## Audience

Primary audience:

- Independent pelvic floor physical therapists
- Pelvic floor occupational therapists
- Cash-pay pelvic health providers
- Hybrid insurance/cash-pay pelvic health practices
- Small pelvic health clinics
- Growing group practices
- Telehealth pelvic health providers

The page should speak to providers who care about patient outcomes, want patients to follow through at home, and are interested in growing their practice visibility.

---

## Primary Conversion Goals

### Primary CTA

**Join the Provider Network**

### Secondary CTA

**Book a Demo**

### Supporting CTA

**Apply for Free Beta Access**

Use these CTAs consistently throughout the page.

---

## Important Messaging Rules

Do **not** position Pelvic Floor Pro as:

- “Patient management software”
- “A better way to manage your patients”
- “Workflow optimization”
- “A replacement for your EMR”
- “A tool to fix how providers manage care”

That framing can make providers defensive.

Instead, position Pelvic Floor Pro as:

- A provider network
- A patient support resource
- A way to support patients between visits
- A way to help patients follow through at home
- A way for providers to grow visibility
- A pelvic-health-specific platform
- A way to extend care beyond the clinic

Use warm provider-friendly language.

---

## Brand and Design Direction

Use the existing Pelvic Floor Pro style from `pelvicfloorpro.com`.

The current brand should feel:

- Calm
- Trustworthy
- Feminine-clinical
- Warm
- Expert-led
- Modern wellness
- Supportive
- Premium but approachable

Avoid:

- Generic SaaS styling
- Cold tech visuals
- Heavy corporate design
- Overly playful colors
- Overly clinical hospital design

The design should sit between healthcare, wellness, and modern women’s health.

---

## Color System

First, inspect `pelvicfloorpro.com` and extract the existing brand colors.

Create CSS variables in the project for the brand palette.

Suggested variable structure:

```css
:root {
  --pfp-primary: #4E7D73;
  --pfp-primary-dark: #2F5C54;
  --pfp-primary-light: #DDEBE5;
  --pfp-bg-soft: #EEF5F1;
  --pfp-bg-cream: #F8F4ED;
  --pfp-accent: #E6B38A;
  --pfp-text: #243530;
  --pfp-muted: #6C7A75;
  --pfp-border: #D9E4DE;
  --pfp-white: #FFFFFF;
}
```

If you can extract more accurate colors from the site, use those instead.

### Color Usage

- Primary buttons: use `--pfp-primary` or `--pfp-primary-dark`
- Secondary buttons: cream/light background with primary border
- Dark sections: use `--pfp-primary-dark`
- Soft sections: use `--pfp-bg-soft`
- Accent highlights: use `--pfp-accent`
- Body text: use `--pfp-text`
- Muted text: use `--pfp-muted`

---

## Typography Direction

Use a premium but readable type system.

Recommended approach:

- Headings: elegant serif or premium display font
- Body: clean sans-serif
- CTA/buttons: clean sans-serif, medium weight

If using Google Fonts or built-in Next/font:

Suggested pairing:

- Headings: `Playfair Display`, `Cormorant Garamond`, or similar elegant serif
- Body: `Inter`, `Lato`, or similar clean sans-serif

Typography should be spacious, readable, and not overly decorative.

---

## Technical Stack

Use:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Reusable React components
- Semantic HTML
- Accessible color contrast
- Mobile-first responsive design

The page should be production-quality and easy to edit.

---

## Suggested File Structure

```txt
app/
  providers/
    page.tsx

components/
  providers/
    ProviderHeader.tsx
    ProviderHero.tsx
    TrustStrip.tsx
    AudienceCards.tsx
    FeatureGrid.tsx
    ProviderNetworkSection.tsx
    GroupPracticeSection.tsx
    ProductPreviewSection.tsx
    HowItWorksSection.tsx
    FounderSection.tsx
    FAQSection.tsx
    FinalCTA.tsx
    ProviderFooter.tsx

components/ui/
  Button.tsx
  Section.tsx
  Card.tsx
  Accordion.tsx

lib/
  providerPageContent.ts
```

If the app already has an existing structure, adapt to the existing structure instead of creating unnecessary duplicate patterns.

---

## Layout System

Use:

- Max-width container: `1200px` to `1280px`
- Section padding desktop: `96px` to `120px`
- Section padding mobile: `56px` to `72px`
- Rounded card radius: `20px` to `28px`
- Soft shadows
- Subtle organic decorative shapes
- Clean whitespace
- Alternating section backgrounds

The page should have strong visual rhythm:

1. Light hero
2. Trust strip
3. Soft background audience section
4. White feature section
5. Dark provider network section
6. Light product preview
7. Soft how-it-works
8. Founder credibility
9. FAQ
10. Final dark CTA
11. Footer

---

# Page Sections

---

## 1. Header / Navbar

### Requirements

- Sticky top navigation
- White or soft cream background
- Slight backdrop blur
- Subtle bottom border
- Left: Pelvic Floor Pro logo
- Right nav links:
  - How It Works
  - Features
  - Provider Network
  - FAQ
- Primary CTA button:
  - `Join the Provider Network`
- Mobile:
  - Hamburger menu
  - CTA visible inside mobile menu

### Header Behavior

- Smooth-scroll nav links to sections
- Header should remain clean and not take too much vertical space
- Use accessible button labels for mobile menu

---

## 2. Hero Section

### Layout

Desktop:

- Two-column layout
- Left column: text and CTAs
- Right column: app mockup / provider network visual

Mobile:

- Stacked
- Text first
- Visual second

### Hero Copy

Eyebrow:

```txt
For Pelvic Health Providers
```

Headline:

```txt
Grow your pelvic health practice with Pelvic Floor Pro
```

Subheadline:

```txt
Join a provider network built to help pelvic PTs and OTs support patients between visits, increase visibility, and connect with people looking for trusted pelvic health guidance.
```

Hero bullets:

```txt
Free for providers during beta
Built specifically for pelvic health
Help patients follow through at home
Grow your visibility as our provider network expands
```

Primary CTA:

```txt
Join the Provider Network
```

Secondary CTA:

```txt
See How It Works
```

Small trust line:

```txt
Created by Sheree DiBiase PT, PRPC and built around real pelvic health care.
```

### Hero Visual Direction

Use available Pelvic Floor Pro app screenshots if present.

If assets are missing, create a polished placeholder mockup:

- Phone mockup showing:
  - “Guided Exercise Plan”
  - “Pelvic Health Education”
  - “Daily Support”
- Provider card overlay showing:
  - Provider profile
  - Specialty tags
  - “Accepting new patients”
- Soft abstract background shape
- No fake patient data

The visual should communicate both:

1. Patients use the app at home
2. Providers gain visibility through the network

---

## 3. Trust / Credibility Strip

### Purpose

Quickly establish credibility and relevance.

### Layout

A slim horizontal band under the hero.

Desktop:

- 4 columns

Mobile:

- 2x2 or stacked

### Items

```txt
Built specifically for pelvic health
35+ years of pelvic floor expertise
Symptom-focused exercise plans
Provider network expanding over time
```

Use small icons.

---

## 4. Audience Cards Section

### Section ID

`provider-network`

### Background

Soft green or cream background.

### Section Heading

```txt
Built for pelvic health providers who want to grow
```

### Section Subheading

```txt
Whether you’re a solo provider, cash-pay practice, or growing clinic, Pelvic Floor Pro helps you give patients more support while increasing your visibility in the pelvic health space.
```

### Cards

#### Card 1

Title:

```txt
Independent Pelvic PTs & OTs
```

Copy:

```txt
Give your patients a trusted resource between visits while becoming part of a growing pelvic health provider network.
```

#### Card 2

Title:

```txt
Cash-Pay & Hybrid Practices
```

Copy:

```txt
Add more value to your patient experience and create new ways for people to discover your services.
```

#### Card 3

Title:

```txt
Group Practices
```

Copy:

```txt
Give your team a consistent support tool while positioning your practice for more patient demand as the network grows.
```

### Design

- 3-card grid
- Rounded cards
- Subtle hover lift
- Small icon per card
- Keep copy short

---

## 5. Feature Grid Section

### Section ID

`features`

### Background

White or very light cream.

### Heading

```txt
Everything you need to support patients and grow your reach
```

### Subheading

```txt
Pelvic Floor Pro helps providers extend care outside the treatment room while building visibility in a pelvic-health-specific network.
```

### Feature Cards

#### Feature 1

Title:

```txt
Provider Network Visibility
```

Copy:

```txt
Create a presence inside a pelvic health platform designed to connect patients with trusted providers over time.
```

#### Feature 2

Title:

```txt
Patient Support Between Visits
```

Copy:

```txt
Give patients guided exercises and education they can use at home after they leave the clinic.
```

#### Feature 3

Title:

```txt
Guided Exercise Plans
```

Copy:

```txt
Offer step-by-step pelvic floor exercise plans tailored to common symptoms and patient goals.
```

#### Feature 4

Title:

```txt
Better Patient Follow-Through
```

Copy:

```txt
Make it easier for patients to stay engaged with the recommendations you give them.
```

#### Feature 5

Title:

```txt
Pelvic Health Education
```

Copy:

```txt
Support patients with clear, approachable education built specifically around pelvic floor dysfunction.
```

#### Feature 6

Title:

```txt
Practice Growth Support
```

Copy:

```txt
As Pelvic Floor Pro grows, participating providers can benefit from increased visibility, patient interest, and future referral opportunities.
```

### Design

- 6 cards
- Desktop: 3 columns x 2 rows
- Tablet: 2 columns
- Mobile: 1 column
- Icons should be line-based and simple
- Use alternating subtle tints

---

## 6. Provider Network Section

### Background

Dark primary green.

### Purpose

Make the page clearly about joining a network, not just using a tool.

### Heading

```txt
A provider network built around pelvic health
```

### Subheading

```txt
Pelvic Floor Pro is building a trusted place where patients can learn, exercise, and connect with pelvic health experts.
```

### Layout

3 columns/cards inside the dark section.

#### Column 1

Title:

```txt
Patients get support
```

Copy:

```txt
Patients use Pelvic Floor Pro for guided exercises, education, and symptom-specific pelvic health support.
```

#### Column 2

Title:

```txt
Providers gain visibility
```

Copy:

```txt
Providers in the network can be positioned in front of people actively looking for pelvic health guidance.
```

#### Column 3

Title:

```txt
Practices grow
```

Copy:

```txt
As patient demand grows, the network creates new opportunities for providers to reach and support more people.
```

CTA:

```txt
Join the Provider Network
```

### Design

- Dark green background
- Cream/white cards or bordered translucent cards
- Accent button
- Soft decorative circles or organic shapes
- This should be one of the most visually powerful sections on the page

---

## 7. Group Practice Section

### Background

Soft green or white.

### Layout

Desktop:

- Left: rounded image or visual card
- Right: copy and benefits

Mobile:

- Stacked

### Heading

```txt
Specialized support for growing pelvic health practices
```

### Copy

```txt
Pelvic Floor Pro helps practices give patients a better between-visit experience while building a stronger presence in the pelvic health market.
```

### Benefits

```txt
Give patients a consistent support resource across your team
Increase your practice visibility as the provider network grows
Help patients continue their care outside the clinic
Support demand generation for pelvic health services
```

CTA:

```txt
Talk to Us About Joining the Network
```

### Visual Direction

Use one of:

- Provider/team photo
- Founder/provider photo
- App screenshot collage
- Abstract provider profile dashboard mockup

Avoid fake patient information.

---

## 8. Social Proof / Provider Interest Section

### Important Rule

Do **not** invent fake testimonials, names, statistics, or case studies.

If real testimonials are not available, use “provider interest” cards instead of fake quotes.

### Section Heading

```txt
Why providers are joining the network
```

### Subheading

```txt
Pelvic health providers are looking for better ways to support patients between visits and grow visibility in a trusted, specialty-focused platform.
```

### Cards

#### Card 1

Title:

```txt
Patients need more support between visits
```

Copy:

```txt
Most of the work happens after the appointment. Pelvic Floor Pro gives patients a place to continue learning and exercising at home.
```

#### Card 2

Title:

```txt
Home programs need better follow-through
```

Copy:

```txt
Providers can recommend a resource that makes exercises and education easier for patients to access consistently.
```

#### Card 3

Title:

```txt
Pelvic health needs more visibility
```

Copy:

```txt
The provider network helps create a clearer path for patients to discover trusted pelvic health support.
```

### Optional Placeholder Area

Add a clearly labeled placeholder section:

```txt
Provider testimonials coming soon
```

Include 3 cards labeled:

```txt
Add approved provider quote here
```

Only include this if it looks tasteful and clearly unfinished for editing.

---

## 9. Product Preview Section

### Background

White.

### Layout

Desktop:

- Left: copy
- Right: phone/desktop mockup

Mobile:

- Stacked

### Heading

```txt
See Pelvic Floor Pro in action
```

### Copy

```txt
Pelvic Floor Pro gives patients a guided experience they can use at home while helping providers extend care beyond the appointment.
```

### Bullets

```txt
Guided video-based exercises
Symptom-focused support
Simple patient experience
Built for pelvic health
```

Primary CTA:

```txt
Request a Demo
```

Secondary CTA:

```txt
Join the Provider Network
```

### Visual Direction

Use:

- Phone mockup
- Dashboard preview
- Exercise plan screen
- Education module screen
- Provider profile preview

If there are no real assets, build clean placeholder UI cards that look like product mockups.

---

## 10. How It Works Section

### Section ID

`how-it-works`

### Background

Soft green.

### Heading

```txt
How it works
```

### Subheading

```txt
A simple way to support patients and grow your presence in pelvic health.
```

### Steps

#### Step 1

Title:

```txt
Join the provider network
```

Copy:

```txt
Apply for free beta access and create your provider presence inside Pelvic Floor Pro.
```

#### Step 2

Title:

```txt
Support patients between visits
```

Copy:

```txt
Recommend guided exercises and education that patients can access from home.
```

#### Step 3

Title:

```txt
Grow visibility over time
```

Copy:

```txt
As Pelvic Floor Pro grows, network providers can benefit from increased patient awareness and future referral opportunities.
```

CTA:

```txt
Apply for Free Beta Access
```

### Visual Direction

Add a warm visual to the right:

- Provider image
- App mockup
- Patient using phone at home
- Clean illustrated timeline

---

## 11. Founder Credibility Section

### Background

Cream or white.

### Layout

Desktop:

- Left: founder image
- Right: copy

Mobile:

- Stacked

### Heading

```txt
Created by a pelvic floor expert
```

### Copy

```txt
Pelvic Floor Pro was created by Sheree DiBiase PT, PRPC to make pelvic floor support more accessible and easier to continue outside the clinic. With 35+ years of experience in pelvic health, the mission is to help more people get support while giving providers better tools to guide care.
```

### Founder Card

Name:

```txt
Sheree DiBiase PT, PRPC
```

Title:

```txt
Founder of Pelvic Floor Pro
```

### Design

- Use Sheree’s actual image if available from the site assets
- Rounded image container
- Small credential card overlay
- Keep tone warm and credible

---

## 12. FAQ Section

### Section ID

`faq`

### Background

Soft green or white.

Use accordion UI.

Create two FAQ groups:

1. Individual Providers
2. Group Practices

---

### FAQ Group 1: Individual Providers

#### FAQ 1

Question:

```txt
Is Pelvic Floor Pro free for providers?
```

Answer:

```txt
Yes. During beta, we’re inviting providers to explore Pelvic Floor Pro at no cost and share feedback as we grow the provider network.
```

#### FAQ 2

Question:

```txt
Who is the provider network for?
```

Answer:

```txt
The provider network is designed for pelvic PTs, pelvic OTs, pelvic health practices, and other qualified pelvic health professionals who want to support patients between visits and grow their visibility.
```

#### FAQ 3

Question:

```txt
Does Pelvic Floor Pro replace my EMR or practice software?
```

Answer:

```txt
No. Pelvic Floor Pro is designed to complement your care by giving patients exercises, education, and support outside the clinic. It is not intended to replace your EMR.
```

#### FAQ 4

Question:

```txt
How do patients use Pelvic Floor Pro?
```

Answer:

```txt
Patients use Pelvic Floor Pro to access guided exercise plans, pelvic health education, and symptom-focused support from their phone.
```

#### FAQ 5

Question:

```txt
Can Pelvic Floor Pro help my practice grow?
```

Answer:

```txt
The goal of the provider network is to help trusted pelvic health providers gain visibility as Pelvic Floor Pro reaches more people looking for support.
```

---

### FAQ Group 2: Group Practices

#### FAQ 1

Question:

```txt
Can multiple providers use Pelvic Floor Pro?
```

Answer:

```txt
Yes. Pelvic Floor Pro is being built to support both individual providers and growing pelvic health practices.
```

#### FAQ 2

Question:

```txt
Is there a group practice option?
```

Answer:

```txt
Yes. If you run a group practice, we’d love to talk about how Pelvic Floor Pro could support your team, your patients, and your growth goals.
```

#### FAQ 3

Question:

```txt
Can this help standardize patient support across our team?
```

Answer:

```txt
Yes. Pelvic Floor Pro can give your team a consistent patient support resource for guided exercises and education between visits.
```

#### FAQ 4

Question:

```txt
Do you offer virtual provider connections?
```

Answer:

```txt
Provider connection features are expanding over time. Pelvic Floor Pro is actively growing this side of the platform as the provider network develops.
```

---

## 13. Final CTA Section

### Background

Dark primary green.

### Design

Strong, simple, high-contrast closing section.

Include subtle organic shapes or soft circular decorations.

### Headline

```txt
Join the pelvic health provider network
```

### Subheadline

```txt
Help patients get better support between visits while growing your visibility in a platform built specifically for pelvic health.
```

### Primary CTA

```txt
Join the Provider Network
```

### Secondary CTA

```txt
Book a Demo
```

### Trust Line

```txt
Free for providers during beta.
```

---

## 14. Footer

### Footer Columns

#### Company

- About
- Contact

#### Providers

- For Providers
- Group Practices
- FAQ
- Join the Provider Network

#### Resources

- Pelvic Floor Exercises for Incontinence
- Pelvic Floor Exercises for Constipation
- Pelvic Floor Exercises for Painful Intercourse

#### Legal

- Terms
- Privacy Policy

### Bottom Row

```txt
© 2026 Pelvic Floor Pro. All rights reserved.
```

Include social icons only if real links are available.

---

# Component Requirements

Build reusable components:

## Button Component

Variants:

- Primary
- Secondary
- Outline
- Ghost

States:

- Hover
- Focus
- Disabled

## Card Component

Use for:

- Audience cards
- Feature cards
- Provider network cards
- Social proof cards

## Accordion Component

Use for FAQ.

Must be accessible:

- Keyboard navigable
- Proper ARIA attributes
- Smooth open/close animation

## Section Component

Reusable wrapper for:

- Background color
- Container width
- Padding
- Section ID

---

# Interaction Requirements

Add:

- Smooth scroll for nav anchors
- Card hover lift
- Button hover states
- Accordion animation
- Optional subtle fade-in on scroll

Keep animations tasteful and minimal.

Do not add heavy animation libraries unless already used in the project.

---

# Mobile Requirements

Mobile must be excellent.

Ensure:

- Hero stacks cleanly
- CTA appears early
- Buttons are thumb-friendly
- Cards become one column
- Feature grid becomes one column
- FAQ accordions are easy to tap
- Header menu works smoothly
- Mockups scale without overflow
- Text is readable and not cramped

---

# Accessibility Requirements

Use:

- Semantic HTML
- Proper heading order
- Accessible buttons
- `alt` text for images
- Good color contrast
- Focus states
- Keyboard-friendly accordion and menu
- No text embedded inside images

---

# SEO Requirements

Add metadata for the provider landing page.

Suggested title:

```txt
For Providers | Pelvic Floor Pro
```

Suggested description:

```txt
Join the Pelvic Floor Pro provider network and help patients get better pelvic health support between visits while growing your practice visibility.
```

Use one H1 only:

```txt
Grow your pelvic health practice with Pelvic Floor Pro
```

Use descriptive H2s for each section.

---

# Content Rules

Do not invent:

- Fake testimonials
- Fake case studies
- Fake revenue results
- Fake provider numbers
- Fake patient numbers
- Fake clinical outcomes
- Fake logos
- Fake certifications

If real testimonials are unavailable, use provider-interest cards instead.

If proof needs to be added later, leave clearly labeled placeholders.

---

# Form / CTA Behavior

For now, wire CTA buttons to placeholder links.

Use these placeholder hrefs:

```txt
/join-provider-network
/book-demo
#how-it-works
#features
#faq
```

If the app already has actual links or forms, use the existing route structure.

For the primary CTA, create a clear pathway for a future form that collects:

- Name
- Email
- Practice name
- Provider type
- Location
- Website
- Solo or group practice
- Interested in beta access?
- Message

Do not build a full backend unless asked.

---

# Image / Asset Notes

Use existing Pelvic Floor Pro assets where available:

- Logo
- App screenshots
- Founder image
- App store badges if relevant
- Any current brand imagery

If assets are missing:

- Use clean placeholder mockups
- Use simple gradient cards
- Use abstract shapes
- Use royalty-free placeholder image paths clearly marked for replacement

Do not use random copyrighted images.

---

# Final Quality Bar

The page should feel:

- Launch-ready
- Premium
- Specific to pelvic health
- Clear for providers
- Warm and trustworthy
- Growth-oriented
- Easy to understand within 5 seconds

The page should immediately answer:

1. What is this?
   - A pelvic health provider network from Pelvic Floor Pro.

2. Who is it for?
   - Pelvic PTs, OTs, solo providers, and group practices.

3. Why should I care?
   - It helps me support patients between visits and grow my visibility.

4. What should I do next?
   - Join the Provider Network or Book a Demo.

---

# Final Instruction

Build the page now with polished styling, responsive layout, reusable components, and placeholder-safe content. After building, provide a short summary of:

1. Files created or modified
2. Where to update real images
3. Where to add testimonials later
4. Where CTA links/forms are configured
