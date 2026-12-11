# Unbound Studio

Unbound Studio is a decentralized media studio: record audio/video in the browser, encrypt it client-side (AES-256-GCM), pin the encrypted blob to IPFS, and register/gate access on-chain (Polygon Amoy).

Live demo: https://client-dusky-pi-14.vercel.app

## What it does
- **Local-first recording** — audio/video captured in the browser (MediaRecorder).
- **Client-side encryption** — AES-256-GCM via Web Crypto; only ciphertext is uploaded.
- **Decentralized storage** — encrypted file pinned to IPFS via Pinata.
- **On-chain access control** — content ID + CID registered on a Polygon Amoy smart contract; users can unlock access on-chain.
- **My recordings vault** — encryption key/IV saved in local browser storage so you can decrypt & play your own uploads.

## Project structure
- `client/` — Next.js app (UI + `/api/ipfs` upload route). This is the deployable web app.
- `server/` — small Express server (standalone, not required for the main flow).
- `blockchain/` — Hardhat project / contract artifacts.

## Run locally
### 1) Client (Next.js)
```bash
cd client
npm install
```
Create `client/.env.local`:
```env
PINATA_API_KEY=your_pinata_key
PINATA_SECRET_API_KEY=your_pinata_secret
```
Then:
```bash
npm run dev
# http://localhost:3000
```

### 2) Server (optional)
```bash
cd server
npm install
npm run start
# http://localhost:3002
```

## Deploy (Vercel)
- Import the repo in Vercel and set **Root Directory** to `client`.
- Add env vars: `PINATA_API_KEY`, `PINATA_SECRET_API_KEY`.
- Build command: `npm run build` (default Next.js).

## On-chain notes
- Register/unlock requires MetaMask on **Polygon Amoy** testnet and a small amount of test MATIC.
- Contract address/ABI are configured in `client/lib/web3/contract.ts`.

## Security notes
- Never commit `.env` files (already gitignored).
- Vault keys are stored in browser `localStorage` for demo convenience; clearing browser data or using another device means you’ll need the key to decrypt.
