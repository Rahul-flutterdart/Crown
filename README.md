# Crown & Crop International — SvelteKit Frontend

Premium B2B global agricultural import-export website built with **SvelteKit (Svelte 5)**, **TypeScript**, and **Tailwind CSS v4**.

This Phase 1 delivery completes the entire **frontend** experience, intentionally focused on **one active flagship product (`Dehydrated Onion Flakes`)** with a scalable data architecture ready to expand into additional products and wire into a backend/database in Phase 2.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run check
npm run build
npm run preview
```

## Pages Implemented

- `/` — Home (Hero, Business Intro, Active Product Spotlight, Scalable Categories Roadmap, Why Choose Us, 6-Step Export Process, Interactive World Target Markets Map, Quality Commitment, CTA)
- `/about` — About Us (Company Overview, Vision, Mission, Philosophy, Sourcing/Quality/Trade Approach, original Crown & Crop International emblem card)
- `/products` — Scalable Product Catalogue (1 active product: Dehydrated Onion Flakes + Planned Expansion categories)
- `/products/dehydrated-onion-flakes` — Product Detail Page (interactive gallery, 5 product forms, honest specification table showing *"Available on request"* for unconfirmed parameters, packaging options, applications, JSON-LD schema)
- `/quality` — Quality Assurance (8 checkpoints + honest certification disclosure table)
- `/processing-packaging` — Processing & Packaging (dehydration workflow, 20 kg / 25 kg bulk export formats, storage guidelines)
- `/export-markets` — Export Markets (interactive SVG world map + target corridor cards)
- `/logistics` — Logistics & Supply Chain (8-step international trade workflow + export documents checklist)
- `/sustainability` — Sustainability Principles
- `/insights` & `/insights/[slug]` — Searchable, category-filtered editorial hub (marked as Editorial Drafts)
- `/contact` — Contact Us (validated inquiry form with localStorage preview persistence)
- `/request-a-quote` — B2B RFQ System (13 fields, URL pre-fill, spec file upload validation, honeypot spam trap, unique `CCI-RFQ-YYYY-XXXX` reference ID, copyable confirmation receipt)
- `/privacy-policy` & `/terms` — Draft B2B legal templates
- `/sitemap.xml` — Dynamic XML sitemap (+ `static/robots.txt`)

## How to Add More Products Later

Append a new product object to `PRODUCTS` in `src/lib/data/products.ts` (and update `activeProductCount` / `status` inside `PRODUCT_CATEGORIES`). All navigation dropdowns, catalogue listings, product detail pages (`/products/[slug]`), and `sitemap.xml` update automatically.

## Editable Company Placeholders

Update `src/lib/data/company.ts` when real details are finalized:
- `phonePlaceholder` — Phone / WhatsApp number
- `officeAddress` — Registered office address in India
- `linkedinUrl` — Official LinkedIn company page URL
- `domain` — Final production domain

## Phase 2 (Backend & Admin Dashboard — Next Step)

When ready to connect the backend, `src/lib/types/index.ts` and `src/lib/data/*` are structured to swap cleanly onto PostgreSQL / Supabase APIs for:
- `users`, `roles`, `products`, `product_categories`, `product_specifications`, `product_images`
- `inquiries`, `inquiry_items`, `inquiry_status_history`, `uploaded_documents`
- `company_information`, `blog_posts`, `blog_categories`
- Transactional email notifications (e.g., Resend) for RFQ & contact submissions
- Secure authenticated Admin Dashboard for managing products, specs, inquiries, and editorial posts
