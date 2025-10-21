This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Clerk setup

This project uses Clerk for authentication. To run the app locally and in production you must provide Clerk keys:

1. Create or sign in to your instance at https://dashboard.clerk.com
2. From the dashboard, copy these keys:
	- Publishable key (client-side) -> set NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
	- Secret key (server-side) -> set CLERK_SECRET_KEY
3. Locally: create a `.env.local` at the project root and paste the keys (don't commit `.env.local`). See `.env.example` for the variable names.
4. Production: set the same environment variables in your hosting provider (Vercel, Netlify, Fly, etc.).

Note: Never commit secret keys to the repository. Use `.env.example` as a template only.
