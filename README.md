## Setup Instructions
1. Clone repo: `git clone https://github.com/AB1234567-PROG/Restroworks`
2. Install: `pnpm install`
3. Copy `.env.local` to `.env` and fill PAYLOAD_SECRET, DATABASE_URI (MongoDB).
4. Run dev: `pnpm dev` (starts at localhost:3000, CMS at /admin).
5. Seed data: Login to /admin, create pages (e.g., home with blocks), translate 1-2 blocks to Spanish.

## CMS Modeling Choices
- Pages collection for dynamic pages, with localized blocks for modularity.
- Blocks (Hero, etc.) for reusable content.
- SEO via plugin, forms via form-builder (create 'Contact Form' in CMS).

## How to Create/Edit Pages and Blocks
- In /admin, go to Pages > Create New. Add title, slug, layout blocks.
- For translation: Switch locale in CMS, edit fields.
- Contact form: Create in Forms collection, embed ID in frontend for rendering/submission.
