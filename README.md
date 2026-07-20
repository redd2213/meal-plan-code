<div align="center">

# AI Meal Planner

**AI-generated weekly meal plans, tailored to your diet, calories, and preferences.**

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-Billing-635BFF?logo=stripe)
![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF)

</div>

---

## What it does

Sign up, tell it your diet type, daily calorie goal, allergies, and preferred cuisine, and this AI Meal Planner hands back a full 7-day meal plan generated on the spot by an LLM.

## Features

- **Authentication** - email/password and Google sign-in via Clerk, with middleware-protected routes
- **Subscriptions** - weekly, monthly, and yearly tiers through Stripe Checkout, with webhook-driven status syncing
- **Account management** - change plan or unsubscribe directly from the profile page, backed by Stripe's subscription API
- **AI meal plan generation** - a structured weekly plan generated per request based on diet type, calorie target, allergies, cuisine, and snack preference
- **Persistent profiles** - user and subscription state stored in PostgreSQL via Prisma

> **On the AI model:** this project calls OpenRouter rather than a single hardcoded provider, since free-tier model availability shifts frequently. The active model is a plain config value in the generation route — swap it any time a given free model gets deprecated or rate-limited, no other code changes needed.

## Getting started

**1. Clone and install**
```bash
git clone https://github.com/redd2213/meal-plan-code.git
cd meal-plan-code
npm install
```

**2. Environment variables**

Create a `.env` file in the project root:
```env
DATABASE_URL=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_BASE_URL=http://localhost:3000
OPEN_ROUTER_API_KEY=
```

**3. Set up the database**
```bash
npx prisma generate
npx prisma migrate dev
```

**4. Run it**
```bash
npm run dev
```

**5. (Optional) Test Stripe webhooks locally**

With the [Stripe CLI](https://stripe.com/docs/stripe-cli) installed:
```bash
stripe listen --forward-to localhost:3000/api/webhook
```
Copy the printed `whsec_...` value into `STRIPE_WEBHOOK_SECRET`.

## Requirements

- Node.js 18.18 or later
- A PostgreSQL database
- Clerk, Stripe, and OpenRouter accounts (all have free tiers to get started)

---

<div align="center">

Initial project structure by [machadop1407](https://github.com/machadop1407).

</div>
