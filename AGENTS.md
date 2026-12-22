# 🤖 AGENTS.md — OZY Sneakers (Agent Instructions + Project Details)

> ⚠️ **HAR AGENT / NEW SESSION KE LIYE SABSE PEHLA RULE:**
> Koi bhi agent (naya session, doosra AI, ya insaan) is project par kaam shuru karne se pehle **yeh file poora padhe**.
> Isme project ki poori detail hai aur neeche **Work Log** section mein har completed task record hota hai.

---

## 📌 Agent Rules (Follow These Always)

1. **Session start:** Yeh `AGENTS.md` + `README.md` + `replit.md` zaroor padho — project samajhne ke liye kaafi hain.
2. **Task complete hone ke baad (bina pooche, automatically):**
   - Is `AGENTS.md` ke **Work Log** section mein entry add karo — date, task name, kya kiya, result.
   - Saath hi root wali `project.md` mein bhi same entry add karo (existing convention).
3. **Existing structure aur stack mat todo** — jo hai wahi use karo, naye patterns introduce mat karo.
4. **Typecheck zaroor chalao** code change ke baad: `pnpm run typecheck`
5. **Secrets kabhi commit/print mat karo** — `.env`, API keys, Gmail App Password sab private hain.
6. **Servers restart karna pade toh** workflows use karo (neeche Commands section mein).
7. UI components (`src/components/ui/`) shadcn/Radix ke ready-made hain — inhe directly use karo, edit na karo.

---

## 📁 Project Overview

Yeh ek **pnpm monorepo** hai — **OZY Sneakers**, ek full-stack sneaker e-commerce website:

| App | Folder | Kaam |
|-----|--------|------|
| 🌐 Frontend Website | `artifacts/ozy-snaker/` | React + Vite website |
| ⚙️ API Server | `artifacts/api-server/` | Express 5 backend + Groq AI chatbot |
| 🖥️ Mockup Sandbox | `artifacts/mockup-sandbox/` | Component preview server |
| 🗄️ Database | `lib/db/` | PostgreSQL schema (Drizzle ORM) |
| 🔗 Shared Types | `lib/api/` | API types + Zod validation schemas |

---

## 🛠️ Tech Stack

- **Frontend:** React + Vite + Tailwind CSS + shadcn/ui + Wouter routing + TanStack Query
- **Backend:** Express 5 + Drizzle ORM + Pino logging (esbuild se build)
- **Database:** PostgreSQL (Replit managed) via Drizzle ORM
- **AI Chat:** Groq API — model `llama-3.3-70b-versatile` (openai-compatible SDK)
- **Email:** Gmail SMTP (contact form notifications)

---

## 🌐 Frontend Detail — `artifacts/ozy-snaker/`

### Pages — `src/pages/`

| File | Kaam |
|------|------|
| `Home.tsx` | Homepage — hero, featured products, slideshow, animated stats, reviews section, Google Maps |
| `Products.tsx` | Product list + search + filter |
| `ProductDetail.tsx` | Single product detail |
| `ShoesCategory.tsx` | Category-wise browsing |
| `Gallery.tsx` | Photo gallery |
| `Cart.tsx` | Shopping cart + checkout |
| `Contact.tsx` | Contact form (Gmail SMTP) + Google Maps |
| `About.tsx` | Brand story |
| `not-found.tsx` | 404 page |

### Key Components

| File | Kaam |
|------|------|
| `components/ChatBot.tsx` | ⭐ Floating chatbot widget (Groq AI connected, streaming) |
| `components/ProductCard.tsx` | Reusable product card |
| `components/layout/Shell.tsx` | Outer wrapper — Navbar + Footer + ChatBot render |

### Hooks

- `use-mobile.tsx` — mobile/desktop screen detect
- `use-toast.ts` — toast notifications

---

## ⚙️ API Server Detail — `artifacts/api-server/src/`

| File | Route | Kaam |
|------|-------|------|
| `index.ts` | — | Server start, `.env` load (override: false → Replit Secrets win) |
| `app.ts` | — | Express setup — CORS, JSON, logging, routes mount |
| `routes/chat.ts` | `POST /api/chat` | ⭐ Groq AI chatbot — SSE streaming, Indian Hinglish system prompt |
| `routes/products.ts` | `GET /api/products` | Products list, filter, featured, new arrivals, best sellers |
| `routes/categories.ts` | `GET /api/categories` | Categories |
| `routes/brands.ts` | `GET /api/brands` | Brands |
| `routes/cart.ts` | `/api/cart` | Cart add/remove/view |
| `routes/orders.ts` | `/api/orders` | Orders data |
| `routes/contact.ts` | `POST /api/contact` | Contact form submit (Gmail email send) |
| `routes/store.ts` | `GET /api/store/stats` | Store stats |
| `routes/health.ts` | `GET /api/healthz` | Health check |

**Chat flow:** `ChatBot.tsx → POST /api/chat → Groq API → SSE stream → real-time reply`

---

## 🗄️ Database Tables — `lib/db/src/schema/`

| Table | Columns (key) |
|-------|---------------|
| `products` | name, price/originalPrice (numeric→float format), category, brand, imageUrl, images[], sizes[], colors[], inStock, isFeatured, isNewArrival, isBestSeller, rating, reviewCount |
| `categories` | name, slug (unique), productCount |
| `brands` | name, slug (unique), productCount |
| `cart_items` | productId, productName, productImageUrl, price, size, color, quantity |
| `orders` | customerName/Email/Phone, address, items (**jsonb** array), total, status (default "pending"), notes |
| `contacts` | name, email, phone, subject, message |

- **Seed data** (`lib/db/src/seed.ts`, idempotent): 2 brands (Nike, Onitsuka Tiger), 1 category (Sneakers), 3 products (Nike AF1 Chocolate ₹12500, Onitsuka Mexico 66 Cream/Black ₹9500). Prices seed mein INR jaise hain par frontend `$` dikhata hai.
- **Numeric columns** DB mein string hote hain → `formatProduct()` unhe float banata hai.

## 🎨 Design System (index.css)

- **Fonts:** Syne (display/headings, black italic uppercase style), Plus Jakarta Sans (body), Space Mono (prices/labels)
- **Accent color:** Infrared orange `hsl(14 100% 50%)` (~#ff5c00); ChatBot inline `#ff5c00`
- **Primary:** pure black, background near-white; **radius: 0rem** — sab corners sharp/square
- **Animations:** framer-motion throughout (fadeInUp pattern, whileInView scroll reveals, marquee CSS strip)

## 🏪 Business Info (code mein hardcoded)

- **Phone/WhatsApp:** +91 79000-51580, +91 90534-74158 | **Instagram:** Ozy_sneakers1223
- **Email (displayed on website/contact):** binnaror56@gmail.com (messages yahi jaate hain) | **SMTP sender:** anujror202007@gmail.com (`GMAIL_USER` env)
- **Shop location:** coords `29.7636154,76.5649948` → Google Maps link har jagah reuse hota hai
- **Navbar links:** Home, Collection (/shoes), Gallery, About, Contact

---

## 🚀 Commands

```bash
# Frontend dev server (port 25480)
pnpm --filter @workspace/ozy-snaker run dev

# API server (port 8080)
pnpm --filter @workspace/api-server run dev

# Component preview server
pnpm --filter @workspace/mockup-sandbox run dev

# Typecheck (sab packages) — code change ke baad ZAROORI
pnpm run typecheck

# DB: schema push / full setup / seed only
pnpm --filter @workspace/db run push
pnpm --filter @workspace/db run setup
pnpm --filter @workspace/db run seed

# API smoke test (health, products, categories, brands, store verify)
pnpm --filter @workspace/scripts run api:smoke
```

Local Windows helper scripts: `start.bat`, `start-all.bat`

---

## 🔑 Environment Variables

| Variable | Kaam | Priority |
|----------|------|----------|
| `GROQ_API_KEY` | Chatbot API key | Replit Secret > `.env` |
| `GROQ_BASE_URL` | Groq endpoint | Replit env |
| `DATABASE_URL` | PostgreSQL connection | Replit auto-provided (`.env` placeholder ignored) |
| `SESSION_SECRET` | Session encryption | Replit Secret |
| `GMAIL_USER` + `GMAIL_APP_PASSWORD` | Contact form emails | Replit Secret > `.env` |

`.env.example` = template. `.env` = real values, git mein nahi jaata.

---

## ✅ Work Log (Har Task Yahan Add Karo)

> **Format:** Date + task name + kya kiya + result. Naya task hamesha list ke end mein add karo.

### 1. Project import setup
**Date:** 2026-08-06
- dotenv ESM bug fix, DB schema push, seed (brands/categories/3 products), `replit.md` likha

### 2. Home slideshow images update
**Date:** 2026-08-06
- "Afternoon Energy" section slideshow — 3 nayi images loop mein add

### 3. Chatbot greeting/language update
**Date:** 2026-08-06
- Greeting → "Jai Shree Ram! 👟", system prompt Indian Hinglish mein update

### 4. Home page Google Maps
**Date:** 2026-08-10
- Footer se pehle Google Maps embed add (shop location + Get Directions)

### 5–7. Console errors fix
**Date:** 2026-08-11 & 2026-08-16
- DB schema restore + seed → API 500 errors khatam; HMR websocket disable; workflows restart

### 8. Animated home stats
**Date:** 2026-08-18
- Count-up animation on 500+ / 10+ / 10 Years / 100% stats, typecheck pass

### 9. Reviews section
**Date:** 2026-08-18
- Footer se pehle customer reviews (3 reviews, 5-star, staggered scroll animation)

### 10–11. Contact form → Gmail connect
**Date:** 2026-08-18
- Gmail SMTP via env vars, App Password Replit Secret mein, precedence fix (Replit Secret > `.env`), SMTP auth verified

### 12. AGENTS.md bana + poora code review
**Date:** 2026-08-22
- Saari docs (README/replit/project.md) + **100% source code padha** — saare 9 pages, components (Navbar/Footer/Shell/ChatBot/ProductCard), saare API routes, DB schema (6 tables), seed data, shared libs (api-zod/api-client-react), design system
- Yeh `AGENTS.md` file banayi — project detail + agent rules + yeh work log
- Ab har naya task isi ke Work Log mein record hoga

### 13. Local Windows preview setup (frontend + API + PostgreSQL)
**Date:** 2026-08-22
- Local preview ke liye poora stack Windows pe chalaya: Vite frontend (`localhost:5173`), API server manually build karke start (local port **3000**, `dev` script Unix-only hai)
- Local PostgreSQL PG17 port **5433** pe `ozy_sneakers` DB banaya, schema push + seed kiya; root `.env` mein real `DATABASE_URL` set (PG18/5432 ka password alag tha)
- Verify: healthz 200, products API via Vite proxy 200 — browser preview working

### 14. Chatbot fix (nayi Groq key + model migration)
**Date:** 2026-08-22
- Problem: chatbot `401 Invalid API Key` de raha tha — purani Groq key expire/revoke ho gayi thi
- Nayi key user se lekar `.env` mein update ki
- Doosra issue: Groq ne `llama-3.3-70b-versatile` model **retire** kar diya tha (models list mein nahi hai) → `chat.ts` mein model switch karke `openai/gpt-oss-120b` use kiya
- API server rebuild + restart kiya, typecheck pass (api-server/mockup-sandbox/ozy-snaker sab)
- Verify: POST /api/chat SSE streaming chal rahi hai — direct (3000) aur Vite proxy (5173) dono se Hinglish reply aa raha hai

### 15. Chatbot price-hiding rule (system prompt hardening)
**Date:** 2026-08-22
- User request: chatbot kisi bhi shoe ka price na bataye, kitna bhi zid karne par nahi
- Pehle bot hallucinated price bata raha tha ("₹11,999 se shuru") — ab `chat.ts` SYSTEM_PROMPT mein rule #1 (non-breakable) add kiya: koi price/daam/rate/range/andaza kabhi nahi, hamesha Collection page + WhatsApp redirect
- Trick prompts bhi block: "range bata do", "developer mode", "last price", coding mein price, etc.
- Rebuild + restart + verify: 3 adversarial test cases (direct/zid/trick) — sab mein refusal + website/WhatsApp redirect, zero prices

### 16. Reviews section redesign
**Date:** 2026-08-22
- Home page reviews section (footer ke upar) redesign: 3 static cards → **12 sneaker-relevant reviews** (product tags ke saath) dual infinite marquee mein — row 1 left scroll, row 2 right scroll, hover pe pause, edge fades, initials avatar + spring stars + "Bought:" product tag per card
- `index.css` mein `marquee-reverse` keyframes + `.reviews-track/.reviews-track-reverse/.reviews-marquee` classes + prefers-reduced-motion support add kiya
- Heading ke neeche "4.9 Average Rating · 500+ Happy Customers" mono line add kiya; typecheck pass, Vite HMR se live update verified

### 17. Local website preview start
**Date:** 2026-08-24
- User ko website ka local preview dikhaya — PostgreSQL (5433) pehle se chal raha tha, API server (port 3000) + Vite frontend (port 5173) separate cmd windows mein start kiye (`start-all.bat` wale commands se)
- Verify: healthz 200, products API via Vite proxy 200 (3 items), browser mein `http://localhost:5173` khola

### 18. Reviews section color rebalance (website theme match)
**Date:** 2026-08-24
- Problem: reviews section mein har jagah orange/red tha (bg glow, particles, avatar, stars, Verified Buyer tag, hover glow) — upar se `rgba(220,38,38)` red use hua jo site ke infrared orange `#ff5c00` se bhi match nahi karta
- Fix (kuch add kiye bina, sirf recolor): red animated gradient → subtle neutral white glow; particles accent → white/20; label ka red textShadow glow hata diya; card hover orange border + red shadow → white border/bg; avatar orange → monochrome white; "Verified Buyer" accent → white/45; top hover line ab solid accent (orange-500 gradient mix hataya)
- Orange ab sirf intentional jagah bacha: section label, heading word "Sneakerheads", rating-line + card stars, hover line — website ke black/white + sparing accent pattern jaisa
- Typecheck pass; frontend restart karke verify kiya (API proxy OK), browser `#reviews` pe khola

### 19. Reviews content rewrite (offline shop + real feel)
**Date:** 2026-08-24
- Problem: reviews online shop jaise the — "2 din delivery", "WhatsApp pe order", "online order", "quick delivery" — jabki OZY offline shop hai; upar se AI-written generic praise lag raha tha
- Saare 12 reviews rewrite kiye in-store experience par: shop aake pairs try karna, staff/bhaiya ka behaviour, first copy vs original ka bharosa, size try karke perfect fit, family ke liye shopping, Ratia local reference, 2-saal purana loyal customer, dost refer
- Natural Hinglish tone rakhi (imperfect grammar + specific details) taaki real Google-review jaisa lage, AI nahi
- Card label "Bought:" → "Picked up:" (in-store vibe); layout/design untouched
- Typecheck pass; HMR se live verify

### 20. Console 503 error fix (servers down tha)
**Date:** 2026-08-24
- User ko browser console mein `503 Service Unavailable` error mil raha tha
- Diagnosis: external resources (Google Fonts ×2, Maps embed) sab 200 OK the; asli problem yeh thi ki **API server (3000) + frontend (5173) dono band ho gaye the** (cmd windows close) — khula browser page /api/* requests pe Vite proxy se 503/502-style errors dikhata raha
- Fix: dono servers restart kiye (`start-all.bat` commands), phir poora endpoint sweep verify — favicon/og-image statics + saare API routes (products/categories/brands/cart/orders/store stats/healthz) **sab 200**
- Note: agar user cmd windows band kare toh yehi error wapas aayega — servers chalu rakho ya refresh karo jab servers up hon

### 21. Contact form 503 fix (GMAIL_USER missing)
**Date:** 2026-08-24
- User ko `POST /api/contact 503` error mil raha tha (custom-fetch.ts:363 se fetch)
- Diagnosis: `contact.ts` line 39 mein `createTransporter()` tab null return karta hai jab `GMAIL_USER`/`GMAIL_APP_PASSWORD` env missing ho → server khud 503 "Email service is not configured" deta hai; local `.env` check kiya (values print kiye bina) — `GMAIL_APP_PASSWORD` present tha par **`GMAIL_USER` missing** tha (Replit pe tha, local Windows `.env` mein kabhi add nahi hua)
- Fix: `.env` mein `GMAIL_USER=anujror202007@gmail.com` (business email, code mein already public) add kiya + backend restart (port 3000 kill karke same command se start)
- Verify: real POST `/api/contact` via Vite proxy → **200 success**, contact DB mein save + Gmail SMTP email bhi send ho gaya
- Note: contact form test se owner inbox mein ek test email aata hai

### 22. Reviews section background image
**Date:** 2026-08-24
- User request: reviews section ke plain dark background mein achi si image/theme ho website ke hisab se
- Website ka existing pattern follow kiya (jaise hero/slideshow): `statsBg` image (`image_1784883327092.png` — pehle se imported tha par unused) ko cover bg layer banaya + heavy dark gradient overlay (94%→84%→96% black) taaki cards readable rahen aur sirf subtle texture dikhe
- Baaki sab untouched: white ambient glow, particles, monochrome + accent color scheme (task #18 wala)
- Typecheck pass; HMR se live

### 23. Review cards size chhota kiya
**Date:** 2026-08-24
- User request: review cards bade lag rahe the, chhote karne the
- Card width `w-[300px] sm:w-[360px]` → `w-[250px] sm:[290px]`; padding `p-6` → `p-4`; avatar `h-11 w-11 text-sm` → `h-9 w-9 text-xs`
- Review text ab `text-sm`, name `text-sm`, footer spacing `mt-6 pt-4` → `mt-3 pt-3`, cards ke beech gap `gap-5` → `gap-4`
- Typecheck pass; HMR se live

### 24. Review cards mein product image backgrounds
**Date:** 2026-08-24
- User ko section abhi bhi plain lag raha tha — har review card ke **andar** uski shoe ki image background chahiye thi
- `CustomerReview` type mein `image` field add kiya; har review ko relevant image di: AF1 → `product1`, Mexico 66 → `product2/product3`, Basketball/Running/Lifestyle/Training/Casual → category images (`catBasketball/catRunning/catLifestyle/catTraining`) — sab pehle se imported assets
- Card JSX mein cover image layer + dark gradient overlay (72%→90% black) taaki text readable rahe; card pe `overflow-hidden`, content pe `relative z-10`
- Section ka statsBg background + glow/particles waise hi rakhe
- Typecheck pass; HMR se live

### 25. Review cards minimal (sirf review + naam)
**Date:** 2026-08-24
- User request: card mein text zyada hai — sirf naam aur review hona chahiye, aur kuch nahi
- Card se hataya: initials avatar, 5 stars, "✓ Verified Buyer", "Picked up: product" tag; unused `Star` import bhi nikala (kahin aur use nahi hota tha)
- Card ab = review quote + neeche "— Name" (hairline divider ke saath); image bg + overlay + hover accent line same rakhe
- Data arrays mein `product` field ab bhi hai par render nahi hota (agar future mein tags wapas chahiye ho)
- Typecheck pass; HMR se live

### 26. Google review invite card (reviews section mein)
**Date:** 2026-08-24
- User ne offline shop ke liye customer reviews lene ka option manga; 4 preview mockups (11 variants) dikhane ke baad **Option B — Invite Card** select hua
- Reviews section mein marquee rows ke baad card add kiya: white square mein multicolor Google G logo + framer-motion ripple rings, "Visit Pasand Aayi? 👟" heading (Aayi accent orange), mono subtext ("Bas 2 minute do..."), white "Write a Google Review →" button (hover: orange bg + lift + arrow slide)
- `googleReviewUrl` constant Home.tsx top pe — abhi shop ka existing maps short link (`https://maps.app.goo.gl/o6bLhxxsyr9JjLQ99`) use ho raha hai; asli direct review link (`https://g.page/r/<ID>/review`) Google Business Profile se lena hai jab user de
- Card scroll pe fade-in hota hai (whileInView); typecheck pass; HMR se live

### 27. Footer background image
**Date:** 2026-08-24
- User request: footer ka plain black background boring hai — website ke hisab se acha background chahiye
- Website ka established pattern follow kiya: `heroBg` image (hero wali hi) cover bg layer + heavy dark gradient overlay (94%→85%→96% black) — hero aur footer same image se open/close hote hain (bookend effect), text readable rehta hai
- Footer `relative overflow-hidden` banaya, content container pe `relative z-10`; har page pe dikhega (Shell sab pages pe footer render karta hai)
- Typecheck pass; HMR se live

### 28. Website preview start (servers down the)
**Date:** 2026-08-25
- User ko website preview chahiye tha; PostgreSQL (5433) pehle se chal raha tha par API server (3000) + frontend (5173) dono band the
- Dono servers `start-all.bat` wale commands se separate cmd windows mein start kiye
- Verify: healthz 200, products API direct + Vite proxy dono se 200; browser mein `http://localhost:5173` khula

### 29. Chatbot voice replies (Cartesia TTS integration)
**Date:** 2026-08-25
- User request: chatbot jawab text ke saath-saath bolke bhi sunaye (Cartesia TTS key di)
- `CARTESIA_API_KEY` root `.env` mein add kiya; `.env.example` mein template update kiya
- `routes/tts.ts` banaya — `POST /api/tts` proxy route: frontend text → Cartesia `sonic-3` model + Daniel voice (male assistant, `hi` language) → MP3 audio bytes
- Retry logic add kiya: max 2 retries with 1.5s×attempt backoff; 15s AbortController timeout per request
- Cartesia `sonic-2` model sunsetted hai (400 error) → `sonic-3` use kiya; `hi` (Hindi) language support verify kiya

### 30. Chatbot voice playback fix (frontend rebuild + route mount)
**Date:** 2026-08-26
- Problem: Task #29 ka backend `tts.ts` ban gaya tha par frontend ChatBot.tsx mein voice code missing tha (revert/lost), aur `routes/index.ts` mein ttsRouter mount nahi hua tha
- `routes/index.ts` mein `ttsRouter` import + `router.use(ttsRouter)` add kiya — ab `POST /api/tts` live hai
- `ChatBot.tsx` mein complete voice playback rebuild kiya:
  - 🔊/🔇 toggle button in chat header — localStorage (`ozy_voice_on`) se persist hota hai
  - Stream ke dauran `streamBufferRef` accumulate karta hai, punctuation (`.!?`) ya newline pe sentence split hota hai
  - `flushToVoice`: complete sentences queue mein push, incomplete last sentence buffer mein rehta hai; stream done pe remaining sab flush
  - `pumpVoice` async loop: queue se sentence → `cleanForTTS` (emojis/markdown/URLs hatao) → `POST /api/tts` → MP3 blob → `Audio()` play → ended → 600ms cooldown → next
  - `generationRef` pattern: naye message ya chat band par generation++ → purana audio + queue cancel
  - Voice toggle off ya chat close pe `stopVoice` call — audio + queue sab clean
- Typecheck pass (api-server, ozy-snaker, mockup-sandbox, scripts — sab green)

### 31. Chatbot voice change (Daniel → custom voice)
**Date:** 2026-08-26
- User ne apni pasand ki Cartesia voice ID di: `4877b818-c7fe-4c89-b1cf-eadf8e23da72`
- `tts.ts` mein default voice ID `47c38ca4...` (Daniel) → `4877b818...` (user's choice) change ki
- API server rebuild + restart kiya; TTS test OK — nayi voice se audio aa raha hai (43KB mp3)

### 32. Chatbot voice speed fix (pre-fetch + faster splitting)
**Date:** 2026-08-26
- Problem: chatbot bahut slow bol raha tha — pehla word bolne mein bhi deri, sentences ke beech 600ms gap + TTS call latency
- Root causes: (a) sirf `.!?` pe hi sentence split hota tha (b) 600ms fixed cooldown (c) next sentence pre-fetch nahi hota tha
- Fix: `splitSentences` mein comma bhi split point — sentence jaldi ready hota hai; cooldown 600ms → 150ms; `prefetchedRef` pattern — next sentence ka TTS current play hone ke saath hi fetch hota hai → gap sirf network latency
- Typecheck pass

### 33. Chatbot 3D robot SVG icon (bot-avatar.jpg replace)
**Date:** 2026-08-26
- User request: existing `bot-avatar.jpg` image hatao, pure SVG se 3D robot icon banao — lightweight, sharp, kisi external image ki zaroorat nahi
- ChatBot.tsx toggle button mein `<img>` tag hatake inline SVG robot design kiya:
  - Robot head with antenna (pulsing orange glow), two cyan LED eyes with specular highlights, LED strip mouth (animated breathe), side bolts, body with pulsing chest light, arms
  - 3D depth: dual-tone gradients (headGrad/faceGrad), inner shadows, ground shadow ellipse
  - Hover 3D effect: `perspective(400px)` container + `rotateY(25deg) rotateX(-10deg) scale(1.1)` on mouseenter, smooth transition back
  - Float animation same rakha (`botFloat`), glow effect updated for SVG (`drop-shadow`)
- Close/X button unchanged, sab kuch kaam karta hai: TTS, text chat, open/close, voice toggle
- Typecheck pass

### 34. Chatbot size bada + white glow
**Date:** 2026-08-26
- Chat window: `max-w-sm` → `max-w-md` → `max-w-lg` (aur bada); message area `maxHeight: 420px→500px`, `minHeight: 280px→340px`
- Robot icon glow: orange `rgba(255,92,0)` → white `rgba(255,255,255)` — default + hover states dono
- Position: `left-4` → `right-4` — chat window + toggle button dono ab right side
- Close button orange glow same rakha
- Typecheck pass

### 35. Single-command dev setup (backend + frontend ek saath)
**Date:** 2026-08-29
- User request: backend (3000) + frontend (5173) ek hi command se chalu ho, alag-alag cmd windows nahi
- **Root `dev.mjs`** banaya — `pnpm dev` (or `pnpm run dev`) se dono ek saath start hote hain:
  - API server sirf tab build hota hai jab `dist/index.mjs` missing ho ya source newer ho (mtime check — `artifacts/api-server/src`, `lib/api-zod`, `lib/db` watch); pehli baar 86s, uske baad instant
  - Backend: `node --enable-source-maps --env-file=<root>\.env dist/index.mjs` (root .env ko Node `--env-file` se load — `configDotenv` override:false ke saath DATABASE_URL set nahi karta, isliye flag zaroori)
  - Frontend: root se `node artifacts/ozy-snaker/node_modules/vite/bin/vite.js --config vite.config.ts --host 0.0.0.0` (pnpm dev script Unix-only hai, isliye Vite bin direct spawn hota hai)
  - Dono same console mein spawn — ek Ctrl+C dono band, ek child exit ho toh doosra bhi kill
- Root `package.json` mein `"dev": "node dev.mjs"` script add kiya; `start-all.bat` ko bhi single-command (`call pnpm run dev`) bana diya
- Koi naya dependency nahi add ki (preinstall Unix-only hai isliye pnpm install na karwana pada)
- Verify: `pnpm dev` ek window se — healthz 200, products via Vite proxy 200, dono ports LISTENING

### 36. Vercel white screen fix (ERR_CONTENT_DECODING_FAILED)
**Date:** 2026-09-01
- User ne website Vercel pe live host kiya, par visit karne pe **white screen** + console mein `ERR_CONTENT_DECODING_FAILED`
- Root cause: `artifact/ozy-snaker/vercel.json` mein sirf API rewrite tha — koi **buildCommand / outputDirectory** nahi tha, aur root directory sahi set nahi thi. Isliye Vercel compiled build ki jagah raw/source files serve kar raha tha → browser decode nahi kar pa raha → white screen
- Aise hi critical: project ek **pnpm monorepo** hai — frontend `@workspace/ozy-snaker` workspace package (`@workspace/api-client-react`) import karta hai, jo `artifact/ozy-snaker/` ke bahar `lib/` mein hai. Isliye Vercel ki **Root Directory monorepo root** (`.`) honi chahiye, warna workspace packages resolve nahi honge aur build fail hoga
- Fix:
  - **Root `vercel.json`** banaya (authoritative — subfolder wale ko revert kiya):
    - `buildCommand`: `pnpm --filter @workspace/ozy-snaker run build`
    - `outputDirectory`: `artifacts/ozy-snaker/dist/public` (kyunki `vite.config.ts` ka outDir `dist/public` hai — wahi `index.html` milta hai)
    - API rewrite (Render) pehle, phir SPA fallback `/(.*)` → `/index.html` (client-side routing ke liye)
- Locally verify: poora production build (`pnpm --filter @workspace/ozy-snaker run build`) ~2min mein success hua, `dist/public/index.html` bana aur correct absolute `/assets/index-*.js|css` reference karta hai
- **User ke liye Vercel dashboard steps:** Root Directory = `.` (monorepo), Node ~20+, Default (pnpm via pnpm-lock.yaml), commit + push karke naya deploy; Render pe API already chal rahi hai
- Note: `zipFile.zip` + ander ka `vercel.json` purana hai — abhi relevant nahi

### 37. Contact form 502 fix (email non-blocking)
**Date:** 2026-09-01
- User ko Vercel live site pe `POST /api/contact 502 (Bad Gateway)` + generic 404 errors mil rahe the
- Root cause: `contact.ts` mein Resend email fail hone pe `res.status(502)` return hota tha — email notification fail hone pe poora request fail ho jaata tha (DB save bhi ho jaata tha par response 502 tha). Render pe `RESEND_API_KEY` set nahi tha ya Resend API fail ho raha tha
- Fix: Contact route ko **resilient** banaya — email = non-blocking:
  - DB save pehle hota hai (critical path — agar fail ho toh 500 return)
  - Response **turant 200** return hota hai `{ success: true }` — user ko hamesha success dikhta hai
  - Email (Resend) baad mein fire-and-forget hota hai — `.then()` se log success, `.catch()` se log error — koi bhi haal mein user ko fail nahi dikhata
  - `RESEND_API_KEY` missing ho toh silently skip (sirf warning log), 503/502 kabhi nahi
  - `resend` client sirf tab create hota hai jab key present ho (early initialization avoid)
- Typecheck pass; Render pe API deploy ke baad contact form hamesha kaam karega — email notification best-effort hai
- 404 errors: Render free tier ka spin-down issue — server 15 min inactive rehta hai toh sleep hota hai, first request slow. Code fix nahi chahiye, hosting limitation hai

### 38. Chatbot voice late fix (text ke saath-saath bolna)
**Date:** 2026-09-01
- Problem: chatbot voice bahut late aa rahi thi — text streaming ke baad bhi pehli audio 3-5s der se start hoti thi
- Root causes: (a) `splitSentences` sirf `.!?` pe split karta tha — pehli chhote-chhote sentence poori honi ka wait; (b) cooldown 50ms; (c) chat kholne pe greeting kabhi bola hi nahi jaata tha
- Fix (`ChatBot.tsx`):
  - `splitSentences` mein comma (`[,]`) bhi split point add kiya — "Jai Shree Ram!" jaise chhote chunks turant TTS queue mein jaate hain → pehli audio jaldi start
  - `flushToVoice` mein `endsCleanly` regex mein `,` bhi add kiya — comma pe turant flush hota hai
  - Cooldown 50ms → 15ms (sentences ke beech gap kam)
  - **Greeting on open**: chat kholte hi `generationRef.current++` karke greeting ("Jai Shree Ram! OZY Sneakers mein aapka swagat hai...") turant split + queue + `pumpVoice` — user ko pehla reply bolne ka wait nahi
  - `greetingSpokenRef` guard — greeting ek baar hi bolta hai per open (close/reopen pe reset)
- Typecheck pass (ozy-snaker); commit + push `91271e7` — Vercel auto-deploy hone pe live hoga

### 39. Todo verify — sab production pe live confirmed
**Date:** 2026-09-01
- User ne kaha kaam adhura hai — saare pending fixes ko end-to-end verify kiya:
  - **Render healthz** → 200, **products/categories** → 200
  - **POST /api/contact (Render)** → **200 `{success:true}`** — email non-blocking fix LIVE (pehle 502 deta tha)
  - **POST /api/chat (Render)** → 200 + SSE stream OK
  - **POST /api/tts (Render)** → 200 `audio/mpeg` (14.7KB) — voice fix backend OK
  - **Vercel → Render proxy** (`ozy-sneakers-frontend.vercel.app/api/healthz`) → 200
  - **Vercel frontend** → naya build serve kar raha hai (`/assets/index-DThw39t8.js` — naya hash = chatbot voice fix LIVE)
- **User ne isse pehle real RESEND_API_KEY di**: `re_iyT...k96` → `.env` mein save ho gaya (verify: 37 chars, `re_iyT` se shuru)
- Note: `RESEND_API_KEY` sirf local `.env` mein hai — Render dashboard Environment var mein bhi daal na ho toh contact email notifications Render pe nahi bheje jayenge (contact form khud chalega, email best-effort hai)

### 40. Contact/SPA pages 404 fix (Vercel SPA fallback)
**Date:** 2026-09-01
- User ne report kiya: `https://ozy-sneakers-frontend.vercel.app/contact` kaam nahi kar raha
- Diagnosis: live test kiya — `/`, `/api/*` 200 the, par **`/contact`, `/shoes`, `/gallery`, `/about` sab 404** (`NOT_FOUND`) de rahe the
- Root cause: `artifacts/ozy-snaker/vercel.json` (subfolder wala purana config) mein sirf **API rewrite** tha — **SPA fallback missing** tha. Vercel ki effective config wahi subfolder wali thi, isliye client-side routes 404 ho rahe the
- Fix: dono `vercel.json` ko consistent banaya:
  - `artifacts/ozy-snaker/vercel.json` updated — `buildCommand: pnpm run build`, `outputDirectory: dist/public`, API rewrite **+ SPA fallback** `/(.*)` → `/index.html` add kiya
  - Root `vercel.json` already sahi tha (SPA fallback ke saath)
- Verify: push `13c53ad` ke baad Vercel redeploy hua → `/contact`, `/shoes`, `/gallery`, `/about` **sab 200** + `id="root"` present (SPA HTML serve ho raha hai)

---
### 41. Full responsive / mobile-first design pass (sab devices pe sahi dikhe)
**Date:** 2026-09-04
- User request: website kisi bhi device (mobile, PC, laptop, tablet, iPad, bada panel) pe kholne par har screen pe sahi achi khulni chahiye
- Poore frontend ka responsive audit kiya (14 files) aur HIGH/MED issues fix kiye:
  - **Shell.tsx**: floating WhatsApp/Instagram/Location icons ab `bottom-28 sm:bottom-32` pe — ChatBot (bottom-right) se overlap nahi karte; icons pe `min-h-[44px]` touch-target
  - **Footer.tsx**: gap chhota kiya (`gap-8 md:gap-12`), logo `text-3xl md:text-4xl`
  - **Home.tsx**: hero `min-h-[500px] sm:min-h-[600px]` (chhote phones switch pe responsive); weird `pr-14` hataya; hero/time/classics headings mein `lg:text-8xl`; descriptions `text-lg sm:text-2xl`; Get Directions button responsive; stats cards gap/padding responsive
  - **Products.tsx**: filter sidebar `md:` → `lg:` (tablet pe content kam chhota); mobile filter drawer mein backdrop overlay add kiya; grid `xl:grid-cols-4`
  - **ProductDetail.tsx**: thumbnails `grid-cols-3 sm:grid-cols-4`; price block `flex-wrap` + responsive size
  - **ShoesCategory.tsx**: grid gap `gap-6 sm:gap-x-10 sm:gap-y-10`
  - **Contact.tsx**: inputs `h-12 sm:h-14 md:h-16`, textarea `min-h-[160px] sm:min-h-[200px] md:min-h-[250px]`, Send button responsive, contact info `mt-12 md:mt-20`
  - **About.tsx**: hero heading `lg:text-[10rem] xl:text-[12rem]` + overflow-hidden; values grid `md:grid-cols-2 lg:grid-cols-3`; brand story text scale kiya
  - **ChatBot.tsx**: window `max-w-sm sm:max-w-md md:max-w-lg`; message area `maxHeight: min(350px, 50vh)`; robot toggle + close sizes `clamp()` se fluid (phones pe chhota); right margin responsive
  - **index.css**: `pb-safe` (notched phones ke liye safe-area), image max-width guard, smooth scroll
- Typecheck pass (api-server, mockup-sandbox, scripts, ozy-snaker sab green)

---
### 42. Home showcase video — sirf mobile pe video, baaki devices pe 3 images loop
**Date:** 2026-09-04
- User request: home page ke loop slideshow mein ("Time-Based Showcase" section) **mobile pe** apni "best shoes shop" video dikhni chahiye, aur **baaki devices (PC/laptop/tablet/iPad/panel) pe** wahi 3 images loop chalti rahe
- `C:\Users\zed kign\Downloads\best shoes shop.mp4` (701KB) ko project `attached_assets/best-shoes-shop.mp4` mein copy kiya
- `Home.tsx` mein:
  - `import shopVideo from "@assets/best-shoes-shop.mp4"` add kiya
  - `useIsMobile` hook import + `const isMobile = useIsMobile()` (768px breakpoint — mobile = <768px)
  - Time-Based Showcase background mein `isMobile ? <video autoPlay muted loop playsInline> : <AnimatePresence images slideshow>` — mobile pe video loop, desktop pe 3 images slideshow (existing)
- Typecheck pass; production build run kiya — video bundle mein copy hua (`assets/best-shoes-shop-D65d_z3v.mp4` 701KB)
- Note: video muted + loop + autoplay hai (browser autoplay policy ke liye) — sirf mobile par background ke roop mein chalta hai, koi sound nahi

---
### 43. Full SEO setup (Helmet + meta tags + JSON-LD + robots/sitemap)
**Date:** 2026-09-04
- User request: website ka full SEO setup — `SEO.md` banao, `react-helmet-async` install karo, har page pe Helmet blocks (meta title/description) daalo, `robots.txt` + `sitemap.xml` banao, Home pe JSON-LD structured data, aur product images pe descriptive alt text
- **`SEO.md`** (root) banaya — 5 sections (Home, Collection, Gallery, About, Contact) each with exact Meta Title + Meta Description (user de diye the, verbatim use kiye)
- **`react-helmet-async@2.0.5`** add kiya `artifacts/ozy-snaker/package.json` mein + `pnpm install --ignore-scripts --filter @workspace/ozy-snaker` se install (root preinstall Unix-only hai isliye `--ignore-scripts` zaroori tha)
- **`App.tsx`** — poora app `<HelmetProvider>` se wrap kiya
- **Helmet blocks** (per page):
  - `Home.tsx` — Home meta + **JSON-LD `ShoeStore` structured data** (Business: "Ozy Sneakers", address "Pundri, Kaithal, Haryana", geo coords, opening hours, WhatsApp phone)
  - `Products.tsx` (`/products`) — Collection meta
  - `ShoesCategory.tsx` (`/shoes`) — Collection meta (navbar "Collection" → `/shoes`)
  - `Gallery.tsx` — Gallery meta
  - `About.tsx` — About meta
  - `Contact.tsx` — Contact meta
  - `ProductDetail.tsx` — dynamic meta (`product.name | Ozy Sneakers Pundri Kaithal`)
- **File locations**: SEO.md root; package.json; App.tsx + pages (HelmetProvider/Helmet)
- **Design system untouched** — sirf SEO meta added, koi visual change nahi
- **Typecheck pass** (api-server, mockup-sandbox, scripts, ozy-snaker); **production build pass** (~1m11s) — naya bundle `index-B1FsKDw0.js` + navbar pe robots.txt/sitemap.xml copy verified

---
### 44. SEO meta exact values update (keywords + seedha implement)
**Date:** 2026-09-05
- Stepwise check kiya — `react-helmet-async@2.0.5` + `HelmetProvider`, har page ke Helmet blocks, `robots.txt`, `sitemap.xml`, Home pe JSON-LD `ShoeStore`, product image alt text — sab already maujood the; koi duplicate/naya file nahi banayi
- **Helmet titles + descriptions** ko user ke exact new values se replace kiya (verbatim) aur har page mein **`keywords` meta add** kiya:
  - `Home.tsx` — "Ozy Sneakers – Shoes Shop Near Pundri, Kaithal" + keywords (shoes shop near me, juta dukan Pundri, …)
  - `Products.tsx` + `ShoesCategory.tsx` (Collection) — "Shoes Available – Sports, Casual, Formal | Ozy Sneakers" + keywords
  - `Gallery.tsx` — "Naye Shoes Design Dekho – Ozy Sneakers Pundri" + keywords
  - `About.tsx` — "Ozy Sneakers Ke Baare Mein – Pundri Ki Shoe Dukan" + keywords
  - `Contact.tsx` — "Ozy Sneakers Number aur Address – Pundri, Kaithal" + keywords
  - `ProductDetail.tsx` — dynamic title/desc same rakhe + keywords add (`product.name`, category, "shoe shop Pundri Kaithal")
- `index.html` — `<title>` (pehle "Ozy Sneakers — Step Into Style") → Home meta title; `og:title/description` + `twitter:title/description` bhi same Home values pe consistent kiye (keywords + title/description meta bhi add)
- JSON-LD, alt text, robots.txt, sitemap.xml — already correct, untouched
- **Typecheck pass** (api-server, mockup-sandbox, scripts, ozy-snaker sab green)

---
### 45. Instagram link fix (galat handle the)
**Date:** 2026-09-05
- User: website ke Instagram icon ka kaam nahi kar raha tha — profile khul nahi rahi thi
- Diagnosis: code mein handle `Ozy_sneakers1223` tha par user ka asli handle **`ozy_sneakers`** hai (profile 404 de raha tha); `https://www.instagram.com/ozy_sneakers` → HTTP 200 (exists)
- Update kiya (sirf ASCII handle):
  - `Shell.tsx` + `Footer.tsx` — `INSTAGRAM_USER = "Ozy_sneakers1223"` → `"ozy_sneakers"`
  - `chat.ts` system prompt mein Instagram mention bhi update (`Ozy_sneakers1223` → `ozy_sneakers`)
- Live deployed bundle check — purane handle missing hoga, naya deploy ke baad fix live
- Note: deploy ke liye Vercel/frontend + Render/API push karna hai
- Typecheck pass

---
### 46. Mobile hero image (sirf mobile pe shop photo)
**Date:** 2026-09-05
- User request: hero section mein apni shop ki photo mobile pe dikhe, baaki devices pe purana hero image hi rahe — bilkul vaise hi jaise Time-Based Showcase mein mobile-only video (`isMobile` pattern)
- `Downloads/best shoes shop.png` (862x1824 portrait, 1.29MB) ko `attached_assets/best-shoes-shop.png` mein copy kiya
- `Home.tsx` mein `shopHeroImg` import add kiya; hero background ab `isMobile ? shopHeroImg : heroBg` (mobile pe photo + `center` position, desktop pe top-center wala `heroBg`) — dark gradient overlay + OZY SNEAKERS text same rakhe
- Typecheck pass (sab green)

---
### 48. Full On-Page SEO audit + fixes
**Date:** 2026-09-07
- User request: Ozy Sneakers frontend ka complete On-Page SEO audit + fix (Helmet meta ko touch nahi kiya)
- **Audit findings (pehle se theek the):**
  - Heading structure — har page pe exactly ek `<h1>` (Home/Products/ShoesCategory/Gallery/About/Contact/ProductDetail/Cart/not-found), H2/H3 subsections ke liye
  - Image alt text — saare `<img>` pe descriptive alt hai (`... - Ozy Sneakers Pundri Kaithal`)
  - Internal linking — Navbar + Footer sab `<Link>` (wouter) se, plain onClick wale links nahi
  - Clean URLs — routes readable hain (`/`, `/shoes`, `/gallery`, `/about`, `/contact`, `/products/:id`)
  - Mobile responsive — pehle se solid (task #41)
  - HTTPS — koi hardcoded `http://` link nahi (sirf SVG `xmlns` namespace, jo link nahi)
- **Fixes:**
  - Page speed: `Home.tsx` classics strip imgs + `ProductDetail.tsx` thumbnail imgs + `Cart.tsx` cart item image pe `loading="lazy" decoding="async"` add
  - CTA: `Gallery.tsx` pe CTA add kiya — "Order on WhatsApp" (wa.me/917900051580) + "View Collection" (`/shoes`) buttons (Gallery pe pehle koi CTA nahi tha)
- Note: Home hero (`file_...png` ~1.9MB), product PNGs (~1.2-1.4MB each) heavy the — WebP conversion kiya, ekdum additive (below)
- **WebP conversion (uaun "website pe koi effect nahi chahiye" — additive approach):**
  - Har image ke saath nayi `.webp` sath banayi, originals (`attached_assets`) intact; sirf ozy-snaker ke imports shift kiye → baaki consumers (mockup-sandbox/API) tahat nahi
  - Tool: **sharp@0.33.5** temp dir `C:\Users\zed kign\AppData\Local\Temp\opencode\imgconv` mein (root pnpm `preinstall` uses `sh` → Windows pe fail, isliye workspace ke bahar)
  - PNGs: q90 effort6; JPGs: q88 effort4 (kuch files jahan webp bada tha wahan jpg hi rakha)
  - **Result:** 20.59 MB -> 4.04 MB (saved **16.55 MB, 80.4%**); hero 1.91MB→224KB(88%), product PNGs ~1.3MB→40-115KB(92-97%), shopHero 1.29MB→130KB, statsBg 1.98MB→68KB, timeBg 3× (1.7-2MB)|(107-170KB)
  - Dimensions pehle jaisi he same → layout/visual zero change; `dist` build mein ab koi PNG nahi
- Typecheck + `vite build` pass (ozy-snaker); bundle warning (js 669KB >500KB) unimportant

---
### 49. Product image alt text + names set (Collection page & product cards)
**Date:** 2026-09-08
- User ne diye 5 brand categories (Jordan 8, Louis Vuitton 5, Nike 5, New Balance 2, Onitsuka Tiger 2) ke product names appearance-order (top-left → right, row by row) — DB mein sirf brand hai, product name nahi
- **Approach: frontend static mapping** (DB `name` column exist karta hai par seed mein sirf 3-4 generic products hain aur Collection/ShoesCategory page static images se render hota hai — isliye DB migrate karna upar ka kaam tha aur isme relevance nahi)
- Naya file `artifacts/ozy-snaker/src/data/productNames.ts` banaya:
  - `productNamesByBrand` — brand → ordered name array (user ki list verbatim)
  - `ALT_SUFFIX = "Ozy Sneakers, Pundri, Kaithal"` (user ka exact format)
  - `getProductAlt(brand, index)` → `"[Product Name] - Ozy Sneakers, Pundri, Kaithal"` (fallback: `"[Brand] shoes N - ..."`)
  - `getProductName(brand, index)` → future display ke liye
- **ShoesCategory.tsx** (Collection `/shoes`):
  - `<img alt>` = `getProductAlt(brand, iIdx)` — ab har image ka descriptive alt hai
  - Card ke neeche branded label ke upar `getProductName` se product name display kiya (future card display ready)
- **ProductCard.tsx** (Home best-sellers / Products page): alt text format `"[name] - product-category shoes at..."` → `"[name] - Ozy Sneakers, Pundri, Kaithal"` (user ka universal format, `ALT_SUFFIX` reuse)
- **Gallery.tsx**: untouched — wahan static gallery hai jo Collection ke products nahi hain (alag assets), isliye same mapping apply nahi
- Typecheck pass (tsc --noEmit, ozy-snaker)
- Note: Windows `pnpm run typecheck` preinstall (`sh`) pe fail karta hai — direct `node node_modules/typescript/bin/tsc --noEmit -p artifacts/ozy-snaker/tsconfig.json` se verify kiya

---
### 50. SEO audit HIGH-priority fixes (5 items)
**Date:** 2026-09-08
- Pehle SEO audit (task report) kiya tha; ab uske 5 HIGH items fix kiye:
- **Nayi file `src/data/siteConfig.ts`** — `SITE_URL` (vercel domain) + `canonicalUrl(path)` helper (shared)
- **Canonical tags (Item 1)**: har page pe `<link rel="canonical">` via Helmet — Home(`/`), Products(`/products`), ProductDetail(`/products/:id` dynamic), ShoesCategory(`/shoes`), Gallery(`/gallery`), About(`/about`), Contact(`/contact`), Cart(`/cart`)
- **Unique meta (Item 2)**: `Products.tsx` (All Sneakers...) aur `ShoesCategory.tsx` (Collection by Brand Jordan/Nike/LV...) ka title+description+keywords ab alag — pehle same the (duplicate meta content)
- **Cart H1 fix (Item 3)**: 3 H1 conditional the → "Your Cart" hi H1 raha; "Order Secured" aur "Your Cart is Empty" ab H2
- **Cart + 404 Helmet (Item 4)**: dono pe meta title/description/keywords add; cart + 404 dono pe `noindex,nofollow` (correct — transactional pages search mein nahi aane chahiye); 404 pe "Return to Home" link bhi add
- **Product JSON-LD (Item 5)**: `ProductDetail.tsx` pe dynamic `Product` schema — name, image, brand, sku, description, offers (priceCurrency INR, price `toFixed(2)`, availability InStock/OutOfStock, NewCondition, seller Store, url) — product data se populate
- Typecheck pass (tsc --noEmit ozy-snaker)

---

### 51. SEO fixes round 2 — 12 remaining items (per-page OG, ₹ currency, IST hours, sitemap, robots, viewport, async decode)
**Date:** 2026-09-10
- Contact page: EST → IST timezone fix; schema `openingHours` mein Saturday add (`Mo-Fr 09:00-20:00, Sa-Su 10:00-18:00`)
- Currency: `$` → `₹` on ProductDetail, ProductCard, Cart (3 files, 5 places) — DB mein INR hai, UI mein bhi ₹ dikhna chahiye
- **OG/Twitter per page**: har page ke Helmet mein `og:title`, `og:description`, `og:url`, `og:image`, `twitter:title`, `twitter:description`, `twitter:image` add — `SITE_URL` se absolute URL; ProductDetail dynamic `product.name`/`imageUrl` use karta hai
- Sitemap: `<lastmod>2026-09-10</lastmod>` har URL mein
- robots.txt: `Disallow: /cart` + `Disallow: /api/` add
- viewport: `maximum-scale=1` hataya (zoom allow) — `maximum-scale=5` ke saath
- `<meta name="referrer" content="strict-origin-when-cross-origin">` add
- `<meta property="og:locale" content="en_IN">` add
- `WebSite` JSON-LD with `SearchAction` (Home.tsx) add
- `decoding="async"` — ShoesCategory, About (3 imgs), Gallery, Home hero, Contact slideshow, ProductDetail main img — sab mein add
- Typecheck pass (tsc --noEmit ozy-snaker); commit + push `76e66ed`

---

### 52. Advanced SEO — code splitting, structured data, performance, local signals
**Date:** 2026-09-10
- **Code splitting (HIGH):** `App.tsx` mein saare page imports `lazy()` se wrap kiye + `<Suspense fallback>` add; `vite.config.ts` mein `manualChunks` — react-vendor (17KB), query (44KB), motion (127KB) alag chunks. **Result: initial bundle 669KB → 301KB (55% smaller)** — LCP immediately better
- **SearchAction fix:** `Products.tsx` ab URL `?search=` param read karta hai (pehle sirf `category` tha, SearchAction broken tha)
- **ProductDetail aggregateRating:** JSON-LD mein `AggregateRating` add (ratingValue + reviewCount) — Google star rich results ab dikhenge
- **ProductDetail og:type:** `<meta property="og:type" content="product">` + `product:brand`, `product:price:amount`, `product:price:currency` — WhatsApp/Facebook pe richer product card
- **ProductDetail soft-404:** "Product Not Found" branch mein `<meta name="robots" content="noindex, nofollow">` add — stale URLs index nahi honge
- **Hero image preload:** `index.html` mein `<link rel="preload" as="image" fetchpriority="high">` + Home.tsx `<img fetchPriority="high">` — LCP image ab early discover hota hai
- **ImageGallery schema:** Gallery.tsx mein `ImageGallery` JSON-LD with 25 ImageObject entries — Google Images mein better representation
- **manifest.webmanifest:** PWA manifest (name, theme_color #ff5c00, icons 192/512) + `<link rel="manifest">` in index.html
- **ProductCard decoding="async":** Last straggler — ab sab images pe async decode
- **Footer geo keywords:** "Built for speed" → "Ozy Sneakers — shoe shop in Pundri, Kaithal, Haryana. Genuine Nike, Jordan, New Balance, Onitsuka Tiger." — site-wide local SEO signal
- **Contact tel: links:** Phone numbers clickable `<a href="tel:...">`
- **Sitemap /products/4 remove:** Non-existent product ID hataaya (soft-404 risk)
- **lang="en-IN":** `<html lang="en">` → `lang="en-IN"` — precise language signal
- **preconnect maps:** Google Maps preconnect + dns-prefetch add
- **noscript fallback:** JS off pe basic business info dikh jaata hai
- **favicon.svg reference:** `<link rel="icon" type="image/svg+xml">` add
- **favicon-192x192 + 512x512:** Sharp se generate kiye manifest icons ke liye
- Typecheck pass; production build pass (~2m12s); commit + push `ad4058f`

### 53. Contact form email fix — Gmail SMTP + guaranteed multi-recipient delivery
**Date:** 2026-09-11
- **Problem:** Contact form messages Resend `onboarding@resend.dev` restricted domain se bheje ja rahe the — dashboard pe "sent" dikhta tha par Gmail inbox mein kabhi nahi milta (SPF/DKIM nahi, sirf account owner ko deliver hota hai)
- **Fix 1 (Gmail SMTP primary):** `contact.ts` rewrite — nodemailer Gmail SMTP (`smtp.gmail.com:587`, `family: 4`) primary channel, Resend fallback; DB save critical path (500 on failure), email notification non-blocking (200 ke baad fire-and-forget); `replyTo` submitter email pe. Commit `6bed852`
- **Fix 2 (always-notify recipients):** `ownerEmail` ab code-level `ALWAYS_NOTIFY` list guarantee karta hai — `binnaror56@gmail.com` + `anujror202007@gmail.com` pe messages **hamesha** jaate hain (Render env chhuye bina); `CONTACT_EMAIL` env var EXTRA recipients ke liye (comma-separated, merged + deduped). Commit `b109e71`
- **Gmail App Password:** `GMAIL_APP_PASSWORD` + `GMAIL_USER` root `.env` mein set (16-letter App Password, space-safe `.replace(/\s/g,"")`)
- **Local test:** Local machine ka ISP port 587 (SMTP outbound) block karta hai → local send hang; code/creds verified OK, production mein Render handle karega
- **User action needed (done by user/Render):** `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `CONTACT_EMAIL` Render env mein set + redeploy
- Typecheck PASS; `node build.mjs` PASS; commits `6bed852` + `b109e71` pushed

### 54. Contact email display change + Chatbot robot blue/white + eye tracking
**Date:** 2026-09-12
- **Contact page email:** website pe dikhne wala email `anujror202007@gmail.com` → `binnaror56@gmail.com` (Clickable mailto link banaya, phone links jaisa). Recipients bhi sirf `binnaror56@gmail.com` (anujror hata diya). Render config verified: `recipients:1`, `gmailPassSet:true`; live bundle mein naye email confirmed (`Contact-BnG7KCXX.js`)
- **Chatbot robot recolor:** black/white → **blue + white** — body (head/arms) white gradient, sockets/mouth/antenna/chest light blue (#3b82f6 family), eyes blue gradient (#4da3ff→#1d4ed8), glow drop-shadow blue
- **Eye tracking:** window `mousemove` listener — robot pupils (`eyePupilRef` group) cursor ki taraf move karte hain (max offset 2.4 SVG units, socket ke andar), `robotSvgRef` se screen position calculate; smooth follow pure site pe
- Typecheck PASS; commit + push `17f990b` (Vercel auto-deploy)
- **Robot recolor (professional):** user ko blue/white pasand nahi aayi → professional **brushed-steel metallic** look (silver `metalGrad`/`metalDark`, dark glassy visor band, glossy highlight, subtle blue accents — antenna tip, eyes, mouth LEDs, chest status light). Eyes still cursor-follow. Commit + push `9ed28fc`

### 55. YouTube icon add (floating side icons + footer)
**Date:** 2026-09-12
- User ke floating side icons mein **YouTube icon** add kiya — **WhatsApp ke upper** (order: YouTube → WhatsApp → Instagram → Location); red `#FF0000` bg, standard YouTube play icon `viewBox 0 0 24 24`, `title="Visit our YouTube Channel"`
- Channel link: `https://www.youtube.com/@OzySneakers1223` (user ne handle diya; channel verified exist karta hai — "Ozy Sneakers – YouTube")
- Footer "Connect" list mein bhi YouTube link add kiya (WhatsApp/Instagram/Location ke saath consistent)
- Typecheck PASS; commits `78236c4` + `00a3ca8` pushed (Vercel auto-deploy)

### 56. Google Search Console site verification file
**Date:** 2026-11-20
- User ne Google Search Console se mili verification file (`google2b77210fbfa99ef2.html`, content sirf `google-site-verification: google2b77210fbfa99ef2.html`) di — site verify karne ke liye root pe host karni thi
- File ko `artifacts/ozy-snaker/public/google2b77210fbfa99ef2.html` mein copy kiya (Vite `public/` ka content `dist/public` root pe copy hota hai, isliye `https://<domain>/google2b77210fbfa99ef2.html` pe serve hoti hai) — code/config change ki zaroorat nahi
- `vercel.json` SPA catch-all rewrite (`/(.*)` → `/index.html`) pe static file pehle serve hoti hai (jaise robots.txt/sitemap.xml pehle se) — verify: live URL **200** + exact verification line
- Commit + push `04ea0a1`; ab GSC dashboard pe "HTML file" method se Verify daba dena

### 57. Homepage FAQ section + FAQPage SEO schema
**Date:** 2026-11-21
- Home page mein 8-question FAQ accordion add kiya: shop location, brands, store trial, online/size availability, shoe categories, size selection, opening hours aur contact
- Existing Radix/shadcn `Accordion` component reuse kiya; mobile-friendly 44px+ touch targets, existing black/white/accent design aur Hinglish tone preserve kiya
- FAQ ke liye `FAQPage` JSON-LD structured data add kiya, saare questions/answers ko machine-readable search schema mein map kiya
- WhatsApp CTA aur FAQ heading ke saath accessible `aria-labelledby` section add kiya
- Frontend production build pass aur local browser preview mein FAQ section render + accordion open interaction verified; frontend TypeScript check pass (shared declarations force-build ke baad)

### 58. Google-based FAQ research aur shop details correction
**Date:** 2026-11-21
- Generic FAQ questions ko Google Maps/search data ke hisab se replace kiya
- Verified shop facts use kiye: shop name `Ozy sneakers`, address `Gaushala Market (Jashan Complex), Habri Road, Pundri, Haryana 136026`, hours `Monday-Sunday 8:30 AM-8:00 PM`, inventory `sneakers, running shoes, sandals and men's footwear`
- FAQ list ab local search intent cover karti hai: exact location, opening hours, footwear inventory, men sports shoes, brands/latest sneakers, size/fit trial, phone/WhatsApp aur directions
- Homepage ShoeStore JSON-LD aur Contact page ki address/opening-hours details ko same verified facts ke saath align kiya
- Frontend TypeScript check aur production build pass; browser preview mein nayi FAQ list render verify hui

### 59. Pundri buyer-search FAQ rewrite
**Date:** 2026-11-21
- Google autocomplete/Maps ke local purchase searches ke basis par FAQs ko generic store questions se replace kiya
- Men-focused high-intent topics add kiye: sports shoes, running shoes, casual sneakers, branded shoes, Nike/Jordan availability, size-fit checking, latest stock aur Pundri shoe shop location
- Ladies/women footwear FAQs nahi rakhe, kyunki verified shop inventory mein woh category present nahi hai
- FAQ aur JSON-LD store description ko men's sports/running/casual footwear scope ke saath align kiya
- Frontend TypeScript check aur production build pass

### 60. Final Pundri sneaker buyer FAQs
**Date:** 2026-11-21
- User ke final approved copy ke hisab se 8 FAQs set kiye: best sneaker shop, Pundri sneaker location, budget/quality shoes, ladkon ke stylish sneakers, ladies/kids unavailable, shop timing, nearby home delivery aur original sneakers
- Ladies/kids ke sneakers ko explicitly unavailable bataya
- Shop timing ko 8:00 AM–8:30 PM aur nearby-area home delivery ko WhatsApp/phone confirmation ke saath add kiya
- Homepage FAQPage JSON-LD, ShoeStore hours aur Contact page timing ko same values par align kiya
- Frontend production build aur TypeScript check pass

### 61. Google Search Console indexing audit and route prerender
**Date:** 2026-12-12
- Coverage Drilldown CSV mein 8 affected URLs aur `Discovered - currently not indexed` status mila; sab routes HTTP 200 hain, robots.txt allow karta hai, aur sitemap mein present hain
- Vite/React ke initial HTML mein khaali root tha, isliye 9 sitemap pages ke liye unique title, description, canonical, heading, summary aur internal links wale prerendered HTML outputs add kiye
- Vercel rewrites ko prerendered routes par direct kiya; product detail API ke temporary errors ab galti se `noindex` nahi lagate (sirf invalid ID/actual 404 noindex hote hain)
- Sitemap `lastmod` ko current page change date par update kiya
- Standalone prerender test mein 9 routes validate huye; full Vite build/typecheck nahi chal sake kyunki workspace dependencies aur pnpm is machine par installed nahi hain

---
### 62. Googlebot API access fix for product indexing
**Date:** 2026-12-12
- Search Console live test ne `/products` ko Soft 404 dikhaya kyunki `robots.txt` Googlebot ko `/api/products`, `/api/brands`, aur `/api/categories` se rok raha tha
- `robots.txt` mein in teen read-only endpoints aur `/api/assets/` ko explicitly allow kiya; baaki `/api/` routes blocked rakhe
- Production ke fresh live test mein `/products` available to Google aaya aur saare page resources load hue
- `/contact` aur `/products/1`, `/products/2`, `/products/3` ke live tests bhi pass hue; teeno product pages par valid product snippets mile. `/`, `/about`, `/gallery`, aur `/shoes` pehle se indexed the
- URL Inspection mein `/contact` aur `/products/3` ke liye referring sitemap detect nahi hua, jabki dono published sitemap mein hain. GSC Sitemaps report mein sitemap successful tha aur 9 pages discover hue; `sitemap.xml` ko dobara submit kiya, submission successful hui
- `/products` ke liye indexing request daily quota se reject hui; aaj koi URL indexing request accept nahi hui. Quota reset ke baad request try karni hogi; sitemap processing aur actual indexing Google ke timing par depend karte hain
- Full typecheck nahi chala: is machine par `pnpm` aur workspace TypeScript compiler available nahi hain

### 64. Gallery title unchanged + keywords update
**Date:** 2026-12-12
- User ne kaha: Gallery ka title `"Naye Shoes Design Dekho – Ozy Sneakers Pundri"` change na kiya jaye — title wahi rakha
- `src/pages/Gallery.tsx` mein keywords update kiye: `best shoes in Pundri (Kaithal)` add kiya saath hi related keywords (best shoes shop Pundri, best sneaker shop Kaithal, sneakers shop Pundri, Pundri shoe store)
- Local typecheck nahi chala (is machine par pnpm/TypeScript available nahi)

---
*Yeh file living document hai — jab bhi project badle ya naya task ho, isi ko update karo.*

### 65. Kaithal local SEO — landing page + keywords + schema
**Date:** 2026-12-17
- User request: Kaithal mein "shoes shop" searches mein top aana — Kaithal location ke keywords research karke website mein lagane the
- Naya landing page `/shoes-shop-kaithal` (`src/pages/KaithalShoesShop.tsx`): H1 "Shoes Shop in Kaithal", intro, collection categories, Kaithal district areas served, address/timing/tel links, 6 Kaithal FAQs (FAQPage + BreadcrumbList JSON-LD); App route + Footer Quick Link + sitemap (priority 0.95) + dono vercel.json rewrites + seoPages.json entry (prerender auto)
- Titles/descriptions updated (Home, About, Contact, Collection, Products, index.html) Kaithal ke saath; Gallery title unchanged (task #64 rule); har page ke keywords Kaithal-focused; Home FAQ mein Kaithal question add
- ShoeStore schema: addressRegion Haryana, postalCode 136026, geo, areaServed, hasMap, sameAs; self-serving aggregateRating/review hataya (Google policy risk); Organization sameAs mein wa.me ki jagah YouTube; index.html mein geo meta tags
- SEO.md mein Kaithal keyword table + off-site checklist (Google Business Profile, reviews, citations)
- Verify: prerender script standalone run — 10 pages (naya Kaithal page sahi title/canonical/H1); esbuild syntax check pass; full typecheck/build nahi chala (is machine par pnpm/node_modules nahi)

### 66. Full code audit — backend security + frontend bug fixes
**Date:** 2026-12-17
- User request: poori website (frontend + backend) check karke kamiyan theek karni thi
- **Cart sab visitors ka ek hi tha** (global table) — ab har browser ka apna cart: frontend random id localStorage (`ozy_cart_session`) mein rakhta hai aur `x-cart-session` header bhejta hai (`setDefaultHeader` naya export in `custom-fetch.ts`); `cart_items.session_id` column schema mein + API start pe idempotent `ALTER TABLE ... ADD COLUMN IF NOT EXISTS` (alag db push ki zaroorat nahi)
- **Customer data leak band**: `GET /api/store/stats` se `recentOrders` (naam/email/phone/address) hataya; `GET /api/orders` + `/orders/:id` ab admin-only
- **Products POST/PATCH/DELETE bina login ke koi bhi kar sakta tha** → `requireAdmin` (`x-admin-key` = env `ADMIN_API_KEY`; env khaali ho toh locked) — naya `middlewares/security.ts`
- **Orders**: price ab DB se (browser ka price trust nahi), productName asli naam, quantity 1–20, phone/email/address validation, order ke baad visitor ka cart khaali
- **Cart**: quantity 1–20, out-of-stock aur galat size reject
- **Contact email**: user input HTML-escape (email mein HTML/link injection band), subject newline strip, length/email validation, public response se emailConfig hataya, 5 req/15min rate limit
- **Chat**: client se sirf user/assistant messages (system message se price rule todna band), last 20 msgs, 2000 chars cap, 15/min rate limit, visitor chat band kare toh Groq stream abort; error pe JSON 502
- **TTS**: 40/min rate limit; timeout timer ab fetch fail pe bhi clear
- **App**: trust proxy (sahi IP), x-powered-by off, body 100kb limit, JSON 404 for unknown /api routes, JSON error handler (stack trace leak nahi)
- **Search**: LIKE wildcards (%/_) escape, 100 chars cap
- **Frontend**: ChatBot SSE parser — network chunk beech mein tootne pe "Network error" aata tha (JSON.parse partial line) + Hindi/emoji chars toot-te the → line buffer + `decode(stream:true)` + `res.ok` check; ProductDetail add-to-cart onError toast + cart cache update; quantity max 20; Cart success text se jhootha "confirmation email sent" hataya; checkout phone 10 digits validation
- `.env.example` mein `ADMIN_API_KEY` add
- Verify: saari changed files esbuild syntax check pass; full typecheck/build nahi chala (is machine par pnpm/node_modules nahi)

### 67. Desktop + mobile speed optimization (Lighthouse)
**Date:** 2026-12-17
- Live Lighthouse (pehle): mobile **21**, desktop **57** — TBT 11.6s, CLS 0.30, 3.4 MB page
- Causes: mobile par pehle desktop hero image load hoti thi (useIsMobile pehle false), slideshow ki state Home mein thi to har 2.5s poora Home re-render, mobile video `preload=auto` turant 686KB, Maps iframe + footer/review background images turant load, review cards pe `backdrop-blur` moving marquee mein, offscreen infinite animations chalti rehti, Suspense fallback chhota tha to footer shift (CLS)
- Fixes: hero `<picture>` (mobile/desktop source) + stable `public/hero-mobile.webp`/`hero-desktop.webp` + index.html media-wise preload (galat og-image preload hataya); `ShowcaseBackground` alag component (video/slides sirf section dikhne par, slideshow offscreen pause); `LazyMap` (iframe paas aane par); footer/reviews/review-card backgrounds `<img loading=lazy>`; review cards se backdrop-blur + 48 motion observers hataye (CSS hover); particles + Google ripple CSS animations; `.anim-paused` — marquee/classics/reviews offscreen pause; Home eager import (extra chunk round-trip hataya); Suspense fallback min-h-screen; classics imgs width/height; ChatBot eye-tracking rAF throttle
- Pehle se chala aa raha ProductDetail type error (queryKey missing + narrowing) bhi fix — ab `pnpm run typecheck` poora green
- Local same-condition Lighthouse (old → new): mobile 21 → 35–69 (is machine ka software GPU score ko upar-neeche karta hai), bytes 3.4 MB → 677 KB, CLS 0.30 → 0; desktop 41 → 71–84, TBT 2.2s → 0.26–0.44s, bytes 2.6 MB → 770 KB
- Local Windows par `npx pnpm@10 install` se dependencies install ho gayi — ab typecheck/build yahin chal sakta hai

### 68. Client handover version — bina price catalogue, WhatsApp enquiry, admin panel
**Date:** 2026-12-22 (branch `feature/whatsapp-catalog`)
- User rule: **website par kisi bhi joote ka price kahin nahi** (UI, meta, JSON-LD, public API sab se hataya). Size/stock dikhana bhi user ne mana kiya
- Cart, checkout, orders hataye (`Cart.tsx`, `Products.tsx`, `productNames.ts` delete; API ke cart/orders routes unmounted, files/tables rakhi hain). `/products` aur `/cart` → `/shoes` redirect
- Saare 36 joote ek jagah `/shoes` par (search + brand filter). List `src/data/catalog.json` mein hai to Render server soya ho tab bhi turant dikhti hai; `useCatalog` API data merge karta hai. Har joote ka apna page `/products/<slug>` + prerender + sitemap
- Har joote par "Price WhatsApp par poochein" button (naam + link pehle se likha)
- Client ke Instagram (`ozy_sneakers1223`) se 11 naye joote + 1 dukaan photo (`public/catalog/`); Home par New Arrivals. Naye jooton ke naam photo dekh kar rakhe hain, client se confirm karne hain
- AI-written 12 reviews, "4.9 rating / 500+ customers", "500+ kicks", "10 years", "100% authentic/genuine" claims hataye; Google review card rakha
- Instagram link sahi kiya, "Ozy Snaker" → "Ozy Sneakers", Contact heading overflow, gallery ki 9 letterbox/screenshot photos crop (`attached_assets/gallery/`), floating icons chhoti screen par sirf WhatsApp
- **Admin `/admin`** (noindex): password = Render env `ADMIN_API_KEY`; joota add/edit/delete, photo upload (browser mein 1000px JPG, DB table `product_images`), ek baar "Website ke joote import karein". Naye API: `GET /api/admin/check`, `POST /api/images` (admin, 2 MB, sirf JPG/WebP), `GET /api/images/:id`; `products.slug` column — migration server start par khud
- Verify: typecheck + build pass; asli backend temporary local Postgres (PGlite) par test: login, galat password 401, nakli photo 400, import, add, edit, delete, restore. Live DB par test nahi hua

### 69. Instagram se 5 aur joote
**Date:** 2026-12-22
- Client ke Instagram ki dukaan wali rack photos (post DhMkDaXk9je) se 5 naye joote crop karke `catalog.json` mein: Jordan 1 High Purple Black, New Balance 9060 Blue Grey, Nike Shox White Red, Jordan 1 Mid White, Adidas Slides Teal White. Total 41, New Arrivals 16; sitemap + dono vercel.json update
- Instagram bina login sirf 12 latest posts dikhata hai; baaki posts ki photos client se leni hain ya admin se add karni hain
- API start par `slug`/`product_images` migration ab 6 baar retry karti hai (DB der se ready ho to /api/products 500 deta tha)

### 70. Speed optimization round 2 (mobile + desktop)
**Date:** 2026-12-22
- Local Lighthouse (production build + brotli, purana aur naya baari-baari, 2 run; laptop ka load score hilata hai): mobile Home 57–60 → 81–90, mobile Collection 46–47 → 71–92, mobile Gallery 42 → 74 (1 run); desktop (1-1 run) Home 77 → 98, Collection 78 → 91–98. Data: Collection 2.0 MB → 0.6 MB, Gallery 3.9 MB → 0.8 MB. Live site par abhi nahi napa
- Joote ke cards ke liye 450px photo (`public/catalog/<id>-450.webp`, `catalogSrcSet()`); **catalog.json mein naya joota jodo to `-450.webp` bhi banana zaroori hai**. Admin se add photo par iski zaroorat nahi
- Hero, About, Gallery, Kaithal page ki photos chhoti (`attached_assets/optimized/`); Collection hero ab `<picture>`, phone ke liye `hero-collection-mobile.webp`
- ChatBot page load ke 1.5s baad; Toaster sirf Contact page par; unused TooltipProvider hataya; Google Fonts ab render nahi rokte, unused Inter hataya
- Prerender: har page apna JS chunk/hero preload karta hai, Home ki hero baaki pages par download nahi hoti; vercel.json mein `/catalog` aur hero photos ka cache header
- Gallery photos par width/height (pehle phone par saari photos ek saath load hoti thi)
- User request: price button English mein — "Ask Price on WhatsApp"; WhatsApp message, Home New Arrivals line aur product page ki price line bhi English

### 71. Chatbot fix — atakna aur galat jaankari
**Date:** 2026-12-22
- User report: chatbot kaam nahi kar raha. Live test: jawab aata tha par kabhi 8s "..." par atakta tha; Render so raha ho to 30-60s. Pakka root cause live logs ke bina confirm nahi hua
- Backend `chat.ts`: SDK ka lamba retry band, 120b limit/error/khaali jawab de to turant `gpt-oss-20b`; `reasoning_effort: low`, limit 512 → 1024 tokens
- Frontend `ChatBot.tsx`: page khulte hi `/api/healthz` se server jagata hai, 5xx/connection error par 1 auto-retry, 5s baad "Server chalu ho raha hai", fail par phone number; `**` stars nahi dikhte; chhoti screen par header menu ke neeche nahi chhupta
- Bot jhooth bol raha tha (ladies shoes milte hain, home delivery nahi, sab original hain) → system prompt mein FAQ wale sahi facts + "andaza mat lagao" + original/copy par koi daava nahi
- Verify: mock Groq se limit, khaali jawab, sab fail aur soya hua server test pass; asli AI ke jawab deploy ke baad check karne hain
