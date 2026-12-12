# Barcha Glass & Aluminum Works — Architectural Business Website

A single-page architectural and industrial landing page for **Barcha Glass & Aluminum Works** in Gilgit-Baltistan, Pakistan, designed to present services, fabrication workflows, project placeholders, team placeholders, dual branch locations, and instant WhatsApp inquiries.

---

### User Review & Critical Decisions

> [!IMPORTANT]
> The plan below incorporates all design and functional choices confirmed during clarification, alongside strict factual accuracy constraints (zero fabricated history, metrics, owner names, or project photos).

- **Confirmed Visual Tone**: Alternating dark charcoal (`#111317` / `#181C22`) hero, process band, and footer contrasted with crisp white (`#FFFFFF`) and cool silver-slate (`#F4F6F8`) editorial sections and subtle architectural blue accents (`#1D4ED8` / `#0284C7`).
- **Confirmed Placeholder Strategy**: Clean, architecturally framed placeholder cards clearly marked for `@barcha_glass_house` Instagram photos in the Projects gallery and editable portrait frames in Meet the Owners, backed by a centralized content configuration so real photos and owner profiles can be dropped in without touching layout code.
- **Confirmed Quote & WhatsApp Flow**: Clicking **"Get a Quote"** in the top navigation bar or **"Contact Us on WhatsApp"** in the hero opens the **Danyore branch WhatsApp chat** (`+92 314 9564083`) in one click with a pre-filled inquiry message, while the **floating bottom-right WhatsApp button** opens a lightweight branch-selector popup for choosing between **Danyore** and **N-35 Gilgit**.
- **Recommended Font Pairing**: `Plus Jakarta Sans` for bold architectural display headings paired with `Manrope` for crisp body copy and `tabular-nums` for step indices, phone numbers, and opening hours.

---

### 1. Overview & Core Concept

- **What It Does**: Presents Barcha Glass & Aluminum Works as an established, precision-focused glass fabrication and aluminum installation specialist serving commercial and residential clients across Gilgit-Baltistan.
- **Target Audience / Persona**: Commercial shop owners, architects, builders, and homeowners in Gilgit, Danyore, and surrounding regions seeking custom shopfronts, aluminum doors/windows, insulated glazing, and tailored glass fitting.
- **Key Value**: Pairs strong architectural credibility with frictionless mobile-first WhatsApp conversion and clear visibility into both physical Gilgit-Baltistan branches.

---

### 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Immediate Quote Conversion**: Visitor lands on the dark charcoal hero -> clicks **"Get a Quote"** (sticky navbar) or **"Contact Us on WhatsApp"** (hero) -> immediately launches WhatsApp (`+923149564083`) with a pre-filled service inquiry.
  2. **Service & Process Discovery**: Visitor scrolls smoothly through the sticky header anchors (`About`, `Services`, `Our Projects`, `Our Team`, `Locations`, `Contact`), reviewing the 5-part craftsmanship approach, 4 core service offerings, and the horizontal-to-vertical 4-step workflow.
  3. **Portfolio Inspection**: Visitor filters project categories (`All`, `Commercial Shopfronts`, `Aluminum Windows & Doors`, `Automatic Entrances`, `Glass Partitions`, `Architectural Glass`) and clicks any project card to open a clean Lightbox viewer displaying the framed Instagram placeholder slot, category, description, and direct links to Instagram or WhatsApp.
  4. **Branch Selection & Directions**: Visitor views side-by-side embedded Google Maps and hours for **Danyore** (`Main Chowk Danyore`, Plus Code `W9CH+CFP`) and **N-35 Gilgit** (`N-35, Gilgit`), clicks **"Get Directions"**, or uses the bottom-right floating WhatsApp popup to choose either branch.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Minimalist architectural & industrial editorial—sharp rectilinear geometry (`2px–4px` corner radius), hairline `1px` structural borders, zero pill badges, zero decorative floating elements, and measured gradient scrims over photography.
  - *Color Palette & Mood* (60-30-10 discipline):
    - `--background`: `#FFFFFF` (editorial sections) / `#111317` (deep charcoal hero, process band, and footer)
    - `--surface`: `#F4F6F8` (subtle silver-slate panels) and `#1A1F26` (dark charcoal cards)
    - `--border`: `#E2E6EC` (light hairline dividers) and `#2A313C` (dark architectural dividers)
    - `--foreground`: `#111317` (primary ink) and `#525B68` (muted slate prose)
    - `--accent`: `#1E40AF` / `#0284C7` (cool architectural steel-blue gradient accents and focus rings)
  - *Typography & Hierarchy*: `Plus Jakarta Sans` (weights 600–700, `clamp(2.35rem, 4.2vw, 4rem)` hero display with `text-wrap: balance`) paired with `Manrope` (15–16px body, 1.65 line-height) and `tabular-nums` for numbered steps (`01`–`04`), phone numbers, and schedule hours.
  - *Component Styling & Layout*: Full-bleed dark hero (`16:9` storefront backdrop + contrast scrim), split `items-stretch` About showcase, 2×2 editorial Services grid with `4:3` architectural photography, asymmetric masonry Projects grid, 2-column portrait Owner frames (`3:4`), 6-item line-icon Strength grid, and 2-column Maps section.

- **Interactive Feedback & Motion**:
  - Sticky navbar smoothly transitions from transparent over the dark hero to solid charcoal with a crisp bottom hairline border on scroll.
  - Subtle CSS/IntersectionObserver reveal (`opacity` + `12px` upward translation, compositor-only, respecting `prefers-reduced-motion`).
  - Gentle `1.03x` image zoom inside framed overflow-hidden containers (`200ms` easing).
  - Keyboard-accessible Lightbox (`Esc` to close, prev/next navigation) and lightweight bottom-right WhatsApp branch popup.

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1: Bespoke Editorial Visuals vs. Placeholder Integrity**
  - *Chosen Approach*: Generate high-fidelity architectural glass and aluminum imagery for the Hero background, About workshop split, and 4 Service offerings, while keeping the **Projects Portfolio** and **Meet the Owners** sections as clearly labeled, cleanly framed placeholder cards referencing `@barcha_glass_house`.
  - *Why*: Maintains strong first-impression impact and visual polish while strictly honoring the requirement never to pass generic stock imagery off as real completed company projects or invent owner identities.
  - *Alternatives Considered*: Using placeholder boxes everywhere (leaves the hero and services visually flat) or generating fake project/owner photos (violates factual accuracy).

- **Decision 2: Centralized Editable Business Data Module**
  - *Chosen Approach*: Isolate all project slots, owner placeholder profiles, service details, branch metadata, and WhatsApp URL builders in a clean typed configuration structure.
  - *Why*: Makes replacing Instagram project image URLs, owner names, portraits, and bios effortless without editing UI components.
  - *Alternatives Considered*: Hardcoding text and image paths directly inside JSX markup.

- **Decision 3: Direct Danyore Quote CTA vs. Dual-Branch Selector Popup**
  - *Chosen Approach*: Header **"Get a Quote"** and Hero **"Contact Us on WhatsApp"** open Danyore WhatsApp directly (`+923149564083`), while the floating bottom-right WhatsApp launcher and Section 10 expose both **Danyore** and **N-35 Gilgit**.
  - *Why*: Reduces friction for primary header/hero conversions while still giving visitors an intuitive choice between both physical branches from anywhere on the page.

---

### 4. Technical Architecture & Data Strategy

- **Architecture & Component Diagram**:
```
┌─────────────────────────────────────────────────────────────────────────┐
│                      Central Business Content Store                     │
│  (Services · Approach · Project Slots · Owner Slots · Branches · Links) │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ passes typed data & WhatsApp URL builders
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         Single-Page App Shell                           │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ Sticky Navbar (Logo · 7 Section Anchors · Mobile Drawer · Quote)  │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                                                         │
│  ┌──────────────────────┐   ┌───────────────────┐   ┌────────────────┐  │
│  │ Dark Hero & Scrim    │ → │ About Split View  │ → │ Services Grid  │  │
│  │ (Explore + WhatsApp) │   │ (5-Step Approach) │   │ (01–04 Cards)  │  │
│  └──────────────────────┘   └───────────────────┘   └────────────────┘  │
│                                                                         │
│  ┌──────────────────────┐   ┌───────────────────┐   ┌────────────────┐  │
│  │ Dark Process Band    │ → │ Projects Masonry  │ → │ Owners Section │  │
│  │ (01–04 Timeline)     │   │ (Filter + Modal)  │   │ (Editable 3:4) │  │
│  └──────────────────────┘   └───────────────────┘   └────────────────┘  │
│                                                                         │
│  ┌──────────────────────┐   ┌───────────────────┐   ┌────────────────┐  │
│  │ Why Choose Us (6×)   │ → │ Dual Maps & Hours │ → │ Contact + WA   │  │
│  │ (Line Icons Grid)    │   │ (Danyore & N-35)  │   │ & Dark Footer  │  │
│  └──────────────────────┘   └───────────────────┘   └────────────────┘  │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ Floating Bottom-Right WhatsApp Widget (2-Branch Selector Popup)   │  │
│  └───────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

- **Data Model & State**:
  - *Static Business Configuration*: Typed entries for the 4 services, 4 workflow stages, 6 project slots (each with `id`, `title`, `category`, `description`, `instagramHandle`, and optional `imageUrl`), editable owner slots (`id`, `namePlaceholder`, `rolePlaceholder`, `bioPlaceholder`, `imageUrl`), and the 2 branches (`Danyore` & `N-35 Gilgit` with exact phone numbers, Google Maps embed/directions URLs, Plus Code, and N-35 schedule).
  - *Client UI State*:
    - `isScrolled`: Tracks scroll position (`> 32px`) to transition navbar background smoothly.
    - `mobileMenuOpen`: Toggles responsive navigation drawer on narrow viewports.
    - `activeCategory`: Filters Projects gallery tabs (`All` + 5 categories).
    - `selectedProject`: Controls the accessible Lightbox modal (`null` or active project index, supporting keyboard Escape and Next/Prev stepping).
    - `whatsappPopupOpen`: Toggles the lightweight floating dual-branch WhatsApp selector popup.

- **Interactive Component & State Mapping**:
  - *Navigation & Mobile Drawer*: Clicking any anchor closes the mobile drawer if open and performs smooth scrolling with sticky-header offset (`scroll-mt-20`).
  - *Project Filter & Lightbox*: Category buttons update `activeCategory` immediately; clicking any project card sets `selectedProject` and locks background scroll while open, offering prev/next navigation, close button, backdrop click, and an Instagram/WhatsApp action.
  - *Floating WhatsApp Popup*: Clicking the bottom-right button toggles `whatsappPopupOpen`; clicking outside or pressing `Escape` dismisses it; clicking either branch option opens `https://wa.me/92...` with a properly URL-encoded greeting in a new tab (`rel="noopener noreferrer"`).
  - *Google Maps Embeds*: Uses standard Google Maps search/embed query URLs (`https://maps.google.com/maps?q=...&output=embed`) built strictly from the provided addresses and Plus Code (`W9CH+CFP, Danyor` and `N-35, Gilgit, Pakistan`) alongside explicit `"Get Directions"` anchor buttons.
