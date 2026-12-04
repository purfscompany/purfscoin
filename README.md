# PURFS COIN — UI prototype

Next.js 14 interface prototype for PURFS COIN (PFS).

## Pages included
Dashboard, Mining, Wallet, Referral, Rewards, Withdraw, History, Profile, Settings, Help Center.

## Navigation and motion
- Desktop: rounded-corner sidebar navigation.
- Mobile: floating bottom navigation with an All pages sheet.
- Motion uses restrained fades, transitions, icon micro-interactions, and a slow ambient coin halo. No bounce or vertical bobbing animations.
- Respects `prefers-reduced-motion`.

## Important
This is a front-end prototype only. Mining and balance are browser-side simulations. There is no real token, wallet connection, backend reward ledger, or withdrawal functionality. Do not present demo balances as withdrawable cryptocurrency.

## Run locally
```bash
npm install
npm run dev
```

Open http://localhost:3000.
