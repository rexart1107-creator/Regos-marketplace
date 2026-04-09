# Comic Marketplace for Rwandan Comic Creators — Unified DESIGN.md

## Functional Requirements

**Marketplace Focus**
- Platform for Rwandan comic creators to publish, sell, and promote their comics.
- Readers can browse, preview, and unlock comics from multiple creators.
- Each creator has a dedicated profile page showcasing their comics, characters, and merchandise.

**User Roles & Signup**
- Users can sign up as either a Creator or a Reader.
- Creators can upload comics, manage characters, view sales/analytics, and offer merchandise.
- Readers can subscribe, purchase coins, unlock comics, and follow creators.

**Subscription Model**
- Two subscription tiers:
  - Premium (No Ads): 5000 RWF/month — unlocks all paid comics, ad-free experience.
  - Ad-Supported: 1000 RWF/month — unlocks all paid comics, but with ads.
- Subscriptions are managed and enforced via Supabase and the app’s access logic.

**Payment Integration**
- Integrate Pesapal for payments (mobile money and card).
- Payment success/failure handled via Next.js API routes and callbacks.
- Payment confirmation emails sent via Resend.

**Comic Library & Unlocks**
- Comics stored in Supabase Storage (images, PDFs, etc).
- Comics have metadata: title, description, cover image, tags, retro/kids flags, etc.
- Readers can unlock comics via subscription or coins.
- Archive and extras sections for special content.

**Character & Merch Management**
- Creators can upload/manage characters (name, image, popularity).
- Creators can offer merchandise linked to their comics/characters.

**Wallet & Coins**
- Readers have a wallet balance (coins).
- Coins can be purchased and used to unlock comics or extras.
- Wallet balance and transactions managed via Supabase.

**Admin Dashboard**
- Admins can view/manage all users, subscriptions, comics, and creators.
- Upload new comics and characters.
- View analytics (basic).

**Email Notifications**
- Automated emails for payment confirmation, subscription status, etc.
- Uses Resend for transactional emails.

**Access Control**
- Only subscribed users can access paid comics.
- Non-subscribers see a paywall and are prompted to subscribe.

**Responsive UI**
- Built with Next.js 14 (App Router), React 18, TypeScript.
- Minimal styling (raw HTML/CSS, no frameworks).
- Mobile-friendly layout.

**Error Handling**
- Graceful error messages for failed payments, missing comics, etc.
- Fallback images for missing covers.

**Deployment**
- Deployed on Vercel.
- Environment variables for Supabase and Pesapal keys.
- .env.local for local dev, Vercel dashboard for production.

**Environment Variables**
- `NEXT_PUBLIC_SUPABASE_URL=https://ggkdeqhkftogcrkasvqe.supabase.co`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_m3up-yY3PtEcIjMdmBJzJQ_rOYsM0R9`
- `SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdna2RlcWhrZnRvZ2Nya2FzdnFlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NTIwNzgyNSwiZXhwIjoyMDkwNzgzODI1fQ.RxPjP13J7aUALBcDtfVi4VxwumOkfOLbsX4FKk6haYA`
- (Add any Pesapal and Resend keys as needed for payments and email)

**Key API Routes**
- `/api/subscriptions` — Manage/check user subscriptions
- `/api/comics/[id]` — Fetch comic data
- `/api/pesapal` — Initiate payment (mobile money & card)
- `/api/pesapal/callback` — Handle payment callback
- `/api/storage/[...path]` — Serve files from Supabase Storage

---
