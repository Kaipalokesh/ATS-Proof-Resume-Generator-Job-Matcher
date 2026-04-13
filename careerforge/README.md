# CareerForge Pro — MERN + AI Stack
> ATS-Proof Resume Generator | Zaalima Development Pvt. Ltd.

## Quick Start
```bash
npm run install:all
cp server/.env.example server/.env   # fill in keys
npm run dev
```
- Client → http://localhost:3000
- Server → http://localhost:5000/api/health

## Env Variables (server/.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=changeme
OPENAI_API_KEY=sk-...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRO_PRICE_ID=price_...
CLIENT_URL=http://localhost:3000
```

## Stack
- **DB**: MongoDB Atlas
- **Backend**: Node.js + Express + LangChain.js
- **AI**: OpenAI GPT-4 + SSE streaming
- **Frontend**: React 18 + Context/useReducer
- **PDF**: Puppeteer (Headless Chrome)
- **Payments**: Stripe Checkout + Webhooks
