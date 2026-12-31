# Run

1. `pnpm install`
2. Copy `.env.example` to `.env.local` and set ADMIN_KEY.
3. `pnpm dev`, then open http://localhost:3000 (bookings at /admin).

# Deploy on Vercel

Add all three variables from `.env.example` in Project Settings, then deploy. Without the Upstash values, the form asks visitors to use WhatsApp.
