# WAHB-57 — Project Status & Roadmap

> Last reviewed: 2026-12-12  
> This document distinguishes verified current components from planned work. It does not imply that planned modules already exist.

## 1. Verified repository state

The `Wahb57/WAHB-57` repository currently contains:
- `README.md`
- `SECURITY.md`
- `.github/workflows/blank.yml`

The GitHub Actions workflow is still the starter template: it checks out the repository and prints placeholder messages. There is no application build or test pipeline yet.

## 2. Verified Supabase state

The selected existing Supabase project is `qxahjosedcyhvtorotrw`. Its public schema currently contains these 12 tables:

1. `profiles`
2. `user_roles`
3. `user_preferences`
4. `discord_accounts`
5. `ai_conversations`
6. `ai_messages`
7. `notifications`
8. `audit_logs`
9. `announcements`
10. `support_tickets`
11. `ticket_messages`
12. `platform_settings`

RLS is enabled on the reviewed tables. The project has three recorded migrations:
- `add_support_content_admin_modules`
- `refine_rls_and_indexes`
- `optimize_new_rls_jwt_checks`

No database tables, rows, policies, or migrations were changed during this review.

## 3. Verified AI function

The active Edge Function is `wahb-ai` (version 2), with JWT verification enabled. It:
- accepts POST requests containing a non-empty `message`;
- limits message length to 12,000 characters;
- reads `OPENAI_API_KEY` from server-side environment variables;
- calls the OpenAI Responses API;
- returns generated text and the response/model identifiers.

The configured model ID `gpt-6-luna` is listed in current OpenAI API pricing documentation; it is not being flagged as an invalid model.

### Gaps to address before production

- CORS currently allows every origin (`*`). Restrict this to the actual WAHB-57 web origins when they are known.
- The function does not currently persist conversations or messages to `ai_conversations` / `ai_messages`.
- Add per-user rate limiting and usage controls before public launch.
- Add consistent request IDs, safe operational logging, and clearer client-facing error handling.
- Test authenticated access, unauthorized requests, malformed input, oversized messages, and upstream failures.

## 4. Implementation roadmap

### Phase 1 — Establish the application foundation
- Confirm the frontend framework and deployment target.
- Add the web application and shared configuration without replacing existing Supabase assets.
- Add environment-variable examples containing names only, never real secrets.
- Replace the placeholder GitHub Actions workflow with lint, type-check, and build steps once the app exists.

### Phase 2 — Authentication and account area
- Connect the frontend to the existing Supabase project.
- Implement sign-in, profile management, and role-aware navigation.
- Keep authorization enforced by database policies and server-side checks, not only by hiding UI elements.

### Phase 3 — Admin dashboard
- Build user, role, announcement, support-ticket, and platform-settings screens against the existing schema.
- Record privileged actions in `audit_logs`.
- Test owner/admin/moderator/member access boundaries.

### Phase 4 — WAHB AI
- Add conversation creation and message persistence.
- Enforce ownership checks for every conversation read/write.
- Restrict CORS, add rate limits, and measure usage.
- Keep the OpenAI API key server-side only.

### Phase 5 — Discord integration
- Implement secure account linking and bot event handling.
- Store only required Discord identifiers and tokens securely.
- Verify ownership and permissions on every account-linking flow.

### Phase 6 — Quality and release
- Add automated tests, CI checks, monitoring, backups, and deployment documentation.
- Run a security review before opening the service to public users.
- Plan the mobile application after the web experience and APIs stabilize.

## 5. Safety and change policy

- Preserve the existing Supabase project and its data.
- Do not drop or rename tables, reset the database, or rewrite migrations as part of routine development.
- Never commit API keys, access tokens, service-role keys, or user secrets.
- Prefer additive, reversible changes and verify each deployment.
- Clearly label unfinished modules as planned, not implemented.
