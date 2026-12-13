# EB Sales Center

A bilingual, responsive storefront foundation for the EB Sales Center online shopping project.

## Current implementation
- Responsive storefront for mobile and desktop browsers
- English / Dari language switch with LTR and RTL layout
- Product search, category filtering and sample product catalogue
- Interactive shopping bag preview
- Admin workspace preview for sample products

## Important: current project status
This commit replaces the previous simple-store page. The visible website is currently a **frontend prototype**. The product list and cart are demo data in browser memory; there is no live customer database, secure customer login, live order processing, stock synchronization, shipping integration or payment gateway yet. The Admin workspace is a preview and is not protected by real administrator authentication. Do not enter real customer or payment details.

## Production architecture (next implementation phase)
- Mobile application: Flutter for Android and iOS
- Admin dashboard: secure web application with role-based access
- Backend and database: Supabase / PostgreSQL
- Authentication: Supabase Auth with administrator roles
- Payments: a supported payment provider for the operating country, with server-side payment verification

Never store card PINs, banking passwords or full card credentials in this project. Payment confirmation and inventory updates must happen on a trusted server, not in browser JavaScript.

## Publish preview
GitHub Pages can host the current root index.html from the main branch. GitHub Pages does not compile Flutter mobile applications.
