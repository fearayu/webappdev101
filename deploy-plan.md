# Deploy Plan

This repository is a Vite + React static application. The deploy process uses Cloudflare Pages.

## Required tools

- Node.js
- npm or pnpm
- Cloudflare API token with Pages permissions
- Cloudflare Account ID

## Steps

1. Install project dependencies
   - `npm install`
2. Build the app
   - `npm run build`
3. Publish to Cloudflare Pages
   - `npx wrangler pages publish dist --project-name webappdev101`

## Environment variables

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`

## GitHub Actions

The repository contains a GitHub Actions workflow to publish on push to `main`.

Secrets required:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`
