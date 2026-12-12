# Security Policy

## Scope

This repository is part of the WAHB-57 platform. Security-sensitive areas include authentication, authorization, Supabase Row Level Security (RLS), Edge Functions, Discord integrations, and handling of API credentials.

## Reporting a Vulnerability

Please do not disclose suspected vulnerabilities publicly or include secrets, access tokens, personal data, or production records in an issue.

For a private report, contact the repository owner through a private channel or use GitHub's private vulnerability reporting feature if it is enabled for this repository. Include:

- A concise description and affected component.
- Reproduction steps using a test account and non-production data.
- The potential impact.
- Any suggested mitigation, if known.

The maintainers should acknowledge a report and coordinate a fix and disclosure timeline with the reporter. Do not attempt to access, modify, or extract data belonging to other users.

## Security Requirements

- Never commit `.env` files, API keys, service-role keys, bot tokens, or other credentials.
- Keep Supabase RLS enabled on exposed tables and review policies whenever schema changes.
- Keep privileged operations on trusted server-side code.
- Validate authentication, authorization, input size, and input shape at service boundaries.
- Require JWT verification for authenticated Edge Functions unless a documented public endpoint has a reviewed alternative.
- Use migrations for database changes and verify the resulting policies and grants.
- Test authorization boundaries with separate user accounts before release.

## Supported Versions

This project is in active development. No production release line is currently declared as supported. Security fixes should target the current default branch until versioned releases are published.
