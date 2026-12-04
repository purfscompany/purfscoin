# PURFS COIN — Miner Prototype

Starter website for the PURFS COIN community mining interface.

## Status
This is a **frontend-only prototype**. Mining balance is simulated in the browser and is not a blockchain token, transferable asset, or withdrawable balance. Do not use it to promise financial returns.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy
Import this repository into Vercel. Framework preset: Next.js. Build command: `npm run build`.

## Planned integrations
- Telegram Mini App authentication (server-side `initData` verification)
- Firebase Authentication and Cloud Firestore via server-side API
- TON Connect and a reviewed Jetton contract on testnet first

## Security notes
- Never put Firebase Admin service-account credentials or wallet seed phrases in frontend code or GitHub.
- Do not trust a balance, mining duration, referral, or Telegram user ID sent by the browser.
- Implement rewards on a trusted server with rate limits, atomic Firestore transactions, and audit logs before real users.
- Review the MIT license and third-party dependencies of any source code incorporated.
