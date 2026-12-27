# Deriv OAuth migration — Stage 1

This build replaces the old Deriv login (numeric app ID, `oauth.deriv.com`) with Deriv's new
OAuth 2.0 + PKCE flow (`auth.deriv.com`, `api.derivws.com`). Your app ID is set in
`src/utils/deriv-oauth.ts` (`DERIV_CLIENT_ID`) and `server/index.js` (`DERIV_CLIENT_ID` env var).

## Run locally

1. `npm install`
2. Terminal 1: `npm run start:api` (Express server on port 3001, handles the token exchange)
3. Terminal 2: `npm start` (site on http://localhost:5000, `/api` is proxied to port 3001)
4. Your Deriv app must list `http://localhost:5000/callback` as a redirect URL (exact match).

## What works in Stage 1

- Log in / sign up through Deriv (header buttons, `/login`, `/login?signup=1`), callback at `/callback`.
- Your Deriv accounts (demo/real, balance) load after login and show in the header, with an account
  switcher and Log out.
- Analysis Tool and Signals read live ticks from Deriv's public market-data socket (no login needed).
- The site no longer force-redirects logged-out visitors to the login page.

## Not migrated yet (Stage 2)

- Bot Builder / run panel / trading, Charts, Copy Trading still use the old socket
  (`src/external/bot-skeleton/services/api/appId.js`) and the old numeric app ID in
  `src/components/shared/utils/config/config.ts` (125748, which is NOT your app). They don't use your
  new login yet, and real trading from the bot builder will not work until Stage 2.
- Stage 2 will use `getAuthenticatedSocketUrl()` in `src/utils/deriv-oauth.ts` (one-time connection
  URL per account) and update the trade request format (e.g. `underlying_symbol`).

## Deploying

The token exchange must run on a server. Host `server/index.js` (or port the three `/api/deriv/*`
routes to a Cloudflare/Vercel function) and make sure `/api/*` reaches it. Add your live
`https://yourdomain/callback` to the Deriv app's redirect URLs.

## Other changes

- Removed the previous owner's partner/affiliate tracking from the sign-up link. Add your own
  tracking parameters in `startDerivLogin` (`src/utils/deriv-oauth.ts`) if you have a partner account.
- The access token is kept in `localStorage` (`deriv_oauth_session`) and lasts as long as Deriv
  says (`expires_in`). There are no refresh tokens; users log in again when it expires.
