# WAHB-57 Deployment Guide

This repository currently contains a Next.js application and a GitHub Actions workflow that runs TypeScript checks and a production build. The workflow does **not** publish the application to a hosting provider.

## 1. Required services

- A supported Node.js hosting provider for the Next.js application.
- The existing Supabase project: `qxahjosedcyhvtorotrw`.
- An OpenAI API project with an API key for the `wahb-ai` Edge Function.

Do not create a second Supabase project for this deployment. Keep the existing database and its Row Level Security policies.

## 2. Application environment variables

Configure these variables in the hosting provider's project settings for **Preview** and **Production** as appropriate:

| Variable | Required | Where it is used |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Browser and server Supabase clients |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes | Browser and server Supabase clients |
| `OPENAI_API_KEY` | No for the Next.js app | Server-side Edge Function secret; do not add it as a public variable |
| `OPENAI_MODEL` | Optional | Edge Function model override |

Use the existing project URL:

```text
https://qxahjosedcyhvtorotrw.supabase.co
```

Get the publishable key from the Supabase project API settings. It is intended for public clients when RLS is correctly enabled. Never use a Supabase secret/service-role key in a `NEXT_PUBLIC_*` variable.

## 3. Edge Function secret

The deployed `wahb-ai` Edge Function reads `OPENAI_API_KEY` from its server-side environment. Add that secret in Supabase Dashboard → Edge Functions → Secrets. Do not put the value in Git, GitHub Actions logs, source files, or chat messages.

The function currently defaults to `gpt-6-luna`; set `OPENAI_MODEL` only if you intentionally want to override that model. Setting Edge Function secrets does not require a function redeploy.

## 4. Build and deploy

1. Connect the existing GitHub repository `Wahb57/WAHB-57` to the chosen Next.js hosting provider.
2. Use the repository root as the application root.
3. Use the standard Next.js build command: `npm run build`.
4. Set the two required Supabase application variables before the first deployment.
5. Deploy the `main` branch only after the provider reports a successful build.
6. Configure the production site URL in Supabase Auth → URL Configuration:
   - Site URL: the production origin.
   - Add the production callback/redirect URLs actually used by the application.
7. Keep Preview and Production environment variables separate where the provider supports environments.

No hosting provider or production domain is currently configured by this repository's CI workflow. A successful GitHub Actions build is not evidence that a live deployment exists.

## 5. Post-deployment smoke tests

Run these tests against the deployed site using a dedicated test account:

- [ ] Home page loads over HTTPS.
- [ ] Login page loads.
- [ ] A valid test account can sign in and reach the dashboard.
- [ ] An unauthenticated visitor is redirected away from protected pages.
- [ ] The assistant page loads for the signed-in test account.
- [ ] A short assistant message receives a response from `wahb-ai`.
- [ ] User and assistant messages are saved and can be reloaded.
- [ ] A user cannot read another user's conversations.
- [ ] Sign-out clears the session.
- [ ] Browser and server logs contain no leaked secrets.

Do not use real customer data for the initial smoke test. Remove any test account and test conversation only after confirming they are disposable and no real user data is attached.

## 6. Current verified state

- GitHub Actions type check and production build: passed on the latest verified commit recorded in the project handoff.
- Supabase project: active and healthy.
- `wahb-ai`: active, JWT verification enabled.
- Supabase security advisor: no current security findings in the last check.
- Live hosting deployment: not verified.
- End-to-end login and assistant request: not yet verified.
- The Supabase database was not modified by this guide.
