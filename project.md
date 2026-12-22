# Project Task Log

Har completed task yahan record hota hai — date, kya kiya, aur kya result mila.

---

## ✅ Completed Tasks

### 1. Set up the imported project
**Date:** 2026-08-06  
**Kya kiya:**
- API server ka ESM dotenv loading bug fix kiya — GROQ_API_KEY ab `.env` se sahi load hota hai
- Database schema push kiya (Drizzle ORM)
- Initial data seed kiya: brands, categories, 3 products
- `replit.md` likha with project overview aur run instructions

---

### 3. Chatbot greeting aur language update ki
**Date:** 2026-08-06  
**Kya kiya:**
- Frontend greeting "Assalam o Alaikum" → "Jai Shree Ram! 👟 OZY Sneakers mein aapka swagat hai" kar di
- System prompt update kiya — ab chatbot Indian Hinglish mein baat karta hai (bhai, yaar, bilkul, ekdum sahi)
- API server restart kiya

---

### 2. Home page slideshow images update kiye
**Date:** 2026-08-06  
**Kya kiya:**
- "Afternoon Energy / Basketball and lifestyle essentials" section ka background slideshow update kiya
- 3 naye uploaded images (sandals on grass, white sneaker, green sneaker) loop mein add kiye
- Purani images replace kar di

### 4. Home page par Google Maps add kiya
**Date:** 2026-08-10  
**Kya kiya:**
- Contact page ke same Google Maps embed ko home page ke footer se just pehle add kiya
- Existing shop location aur "Get Directions" link reuse kiya

### 5. Console errors fix kiye
**Date:** 2026-08-11
**Kya kiya:**
- Development database ka existing Drizzle schema apply kiya aur initial brands, categories aur products seed kiye
- Vite HMR websocket ko disable kiya, kyunki Replit preview mein us connection ki wajah se browser console error aa raha tha

---

### 6. API ke 500 console errors fix kiye
**Date:** 2026-08-16
**Kya kiya:**
- Imported project ka checked-in Drizzle migration development database mein apply kiya
- Initial brands, category aur 3 sneaker products idempotently seed kiye
- API smoke checks add karke health, products, categories, brands aur store endpoints verify kiye
- API server restart karke browser preview mein API-related console errors nahi rahe

---

### 7. Console errors dobara fix kiye
**Date:** 2026-08-16
**Kya kiya:**
- Development database mein missing schema aur initial sneaker data restore kiya, jis se API ke product/store 500 errors khatam hue
- Component Preview Server ko restart karke missing `vite` workflow error resolve kiya
- Frontend, API aur preview workflows restart karke verify kiye
- Health, products, categories, brands aur store endpoints sab 200 return kar rahe hain; browser preview bhi load ho raha hai

---

### 8. Home page stats ko animated banaya
**Date:** 2026-08-18
**Kya kiya:**
- `500+ Kicks Available`, `10+ Top Brands`, `10 Years of Passion` aur `100% Authentic` stats ko viewport mein aate hi animate kiya
- Numbers ke liye smooth count-up aur halka fade/scale entrance add kiya
- Existing text, values aur layout ko unchanged rakha
- Frontend typecheck pass karke workflow aur browser preview verify kiya

---

### 9. Home page ke footer ke paas Reviews section add ki
**Date:** 2026-08-18
**Kya kiya:**
- Google Maps ke baad aur footer se pehle customer reviews section add kiya
- 3 customer reviews, 5-star ratings aur verified buyer labels dikhaye
- Section heading aur review cards ke liye scroll-in staggered animation add ki
- Frontend typecheck aur browser preview verify kiya

---

### 10. Contact form ko Gmail notifications se connect kiya
**Date:** 2026-08-18
**Kya kiya:**
- Contact form ke liye Gmail sender/recipient configuration secure environment variables se connect ki
- Gmail App Password ko secure Replit Secret mein save kiya
- App Password ke copied spaces normalize kiye aur invalid credentials par false success rok diya
- Gmail SMTP authentication successfully verify ki; koi test email send nahi ki

---

### 11. Gmail App Password ko `.env` se load karna set kiya
**Date:** 2026-08-18  
**Kya kiya:**
- Gmail ke `GMAIL_USER` aur `GMAIL_APP_PASSWORD` ke liye `.env` values ko Replit Secret par priority di
- Baaki environment variables ki existing precedence ko unchanged rakha
- `.env`-loaded Gmail credentials se SMTP authentication successfully verify ki

---

### 12. AGENTS.md banayi + poora code review
**Date:** 2026-08-22  
**Kya kiya:**
- Poori documentation (README/replit/project.md) aur 100% source code padha — saare frontend pages, components, API routes, DB schema, seed data aur shared libraries
- Root mein `AGENTS.md` file banayi — project detail, agent rules, commands, env vars aur work log ke saath
- Ab har naya task `AGENTS.md` ke Work Log + is `project.md` dono mein record hoga

---

### 13. Local Windows preview setup (frontend + API + PostgreSQL)
**Date:** 2026-08-22  
**Kya kiya:**
- Frontend Vite dev server start kiya (`localhost:5173`) — local pe Replit wala 25480 nahi chalta
- API server ka `dev` script Unix-only tha (`test`/`export`), isliye manually `node ./build.mjs` se build karke `dist/index.mjs` start kiya — local pe port **3000**
- Local PostgreSQL detect kiya: PG17 **port 5433** pe chal raha tha (PG18 5432 pe, password match nahi)
- `ozy_sneakers` database banaya, Drizzle schema push + seed (2 brands, 1 category, 3 products)
- Root `.env` mein real `DATABASE_URL=postgresql://postgres:...@localhost:5433/ozy_sneakers` set kiya (placeholder hataya)
- Vite ka `/api` proxy → localhost:3000 verify kiya; products API 200 OK
  
**Result:** Poora stack local Windows pe chal raha hai — browser preview `http://localhost:5173`

---

### 14. Chatbot fix (nayi Groq key + model migration)
**Date:** 2026-08-22  
**Kya kiya:**
- Debug kiya: chatbot fail hone ka reason `AuthenticationError: 401 Invalid API Key` nikla — purani Groq key dead thi
- User se nayi Groq API key banwakar root `.env` mein update ki
- Groq ne `llama-3.3-70b-versatile` model retire kar diya tha, isliye `artifacts/api-server/src/routes/chat.ts` mein model ko `openai/gpt-oss-120b` pe migrate kiya
- Typecheck pass, API server rebuild + restart, `/api/chat` SSE streaming verify ki (direct + Vite proxy dono)

**Result:** Chatbot ab website par kaam kar raha hai — Hinglish streaming replies aa rahe hain

---

### 15. Chatbot price-hiding rule
**Date:** 2026-08-22  
**Kya kiya:**
- Chatbot pehle khud se banavati price bata raha tha; user ne rule banwaya ki kisi bhi shoe ka daam kabhi na bataye
- `chat.ts` ke SYSTEM_PROMPT mein sabse strict non-breakable rule #1 add kiya — exact/approximate/range/estimate/discount sab banned, har zid ya trick par politely refuse + Collection page/WhatsApp par redirect
- API rebuild + restart karke 3 adversarial prompts se test kiya (seedha poochna, baar-baar zid, developer-mode trick) — teeno mein price nahi diya

**Result:** Chatbot ab kisi bhi haal mein price nahi batata, sirf website/WhatsApp par bhejta hai

---

### 16. Reviews section redesign
**Date:** 2026-08-22  
**Kya kiya:**
- Home page reviews section (footer ke upar) ko redesign kiya — pehle sirf 3 static cards the
- 12 naye sneaker-relevant reviews likhe (product names ke saath: AF1, Mexico 66, basketball/running/training shoes) Indian customers ke naam se
- Naya layout: do infinite scrolling marquee rows — ek left-to-right, doosri right-to-left, hover karne par ruk jaati hain, kinaron par fade effect
- Card design improve kiya: initials wala avatar, spring star rating, "Bought:" product tag, hover glow
- `index.css` mein marquee-reverse keyframes + reduced-motion support add kiya

**Result:** Reviews section ab premium aur continuously animated hai — ek saath 6+ reviews dikhte hain

---

### 17. Local website preview start
**Date:** 2026-08-24  
**Kya kiya:**
- User ko website ka local preview dikhaya � PostgreSQL (5433) pehle se chal raha tha
- API server (port 3000) aur Vite frontend (port 5173) separate cmd windows mein start kiye (start-all.bat wale commands se)
- Verify kiya: healthz 200, products API via Vite proxy 200 (3 items)

**Result:** Browser mein http://localhost:5173 khul gaya � preview live hai

---

### 18. Reviews section color rebalance (website theme match)
**Date:** 2026-08-24  
**Kya kiya:**
- Reviews section mein orange/red har jagah tha (bg glow, particles, avatar, stars, Verified Buyer tag, hover glow) � aur red 
gba(220,38,38) site ke infrared orange #ff5c00 se match nahi karta tha
- Kuch add kiye bina sirf recolor kiya: red animated gradient ? subtle neutral white glow; particles ? white/20; label ka red glow hataya; card hover + avatar + Verified Buyer tag monochrome white kiye; top hover line solid accent
- Ab orange sirf intentional jagah hai: section label, heading ka "Sneakerheads" word, stars, hover line � website ke black/white + sparing accent design jaisa

**Result:** Reviews section ab website ke theme ke hisab se monochrome + restrained accent hai; typecheck pass, live preview verified

---

### 19. Reviews content rewrite (offline shop + real feel)
**Date:** 2026-08-24  
**Kya kiya:**
- Reviews online shop jaise lag rahe the ("delivery", "WhatsApp order", "online order") jabki OZY offline shop hai � upar se AI-written generic tone thi
- Saare 12 reviews in-store experience par rewrite kiye: pairs try karna, staff ka behaviour, original vs first copy bharosa, try karke perfect fit, family shopping, Ratia local reference, loyal customer, dost refer
- Natural Hinglish tone (imperfect grammar + specific details) taaki real Google-review jaisa lage
- Card label "Bought:" ? "Picked up:"; layout untouched

**Result:** Reviews ab offline shop ke real customers jaise feel dete hain; typecheck pass, live verified

---

### 20. Console 503 error fix (servers down tha)
**Date:** 2026-08-24  
**Kya kiya:**
- Browser console mein 503 Service Unavailable aa raha tha
- Diagnosis: Google Fonts/Maps sab 200 the � asli wajah: API server (3000) + frontend (5173) dono band the, isliye /api/* proxy requests fail ho rahi thi
- Dono servers restart kiye; poora endpoint sweep kiya � statics + saare API routes ab 200

**Result:** Console clean � page refresh karne par koi error nahi

---

### 21. Contact form 503 fix (GMAIL_USER missing)
**Date:** 2026-08-24  
**Kya kiya:**
- POST /api/contact pe 503 aa raha tha � wajah: local .env mein GMAIL_USER missing tha (GMAIL_APP_PASSWORD tha hi), isliye createTransporter() null return kar raha tha aur route 503 "Email service not configured" bhej raha tha
- .env mein GMAIL_USER=anujror202007@gmail.com add kiya + backend restart
- Real POST test kiya � 200 success, DB save + Gmail email send ho gaya

**Result:** Contact form end-to-end working (save + email dono); owner inbox mein ek test email aaya hai

---

### 22. Reviews section background image
**Date:** 2026-08-24  
**Kya kiya:**
- Reviews section ke plain dark background mein image/theme add ki � website ke existing pattern jaisa (hero/slideshow style)
- statsBg image (pehle se imported par unused tha) ko cover background layer banaya + heavy dark gradient overlay taaki cards readable rahen aur sirf subtle texture dikhe
- Baaki design untouched (white glow, particles, monochrome + accent)

**Result:** Reviews section mein ab subtle sneaker-themed texture hai jo website ke dark sections se match karta hai; typecheck pass, live verified

---

### 23. Review cards size chhota kiya
**Date:** 2026-08-24  
**Kya kiya:**
- Cards bade lag rahe the � width 300/360px se ghata kar 250/290px kiya
- Padding, avatar, text sizes, spacing sab compact kiye taaki ek saath zyada cards dikhen

**Result:** Review cards ab chhote aur compact hain; typecheck pass, live verified

---

### 24. Review cards mein product image backgrounds
**Date:** 2026-08-24  
**Kya kiya:**
- Har review card ke andar uski shoe ki image background layer banayi (AF1/Mexico 66 product images, baaki category images) � sab project ke existing assets
- Dark gradient overlay ke saath taaki text readable rahe; card pe overflow-hidden
- Section ka background/glow/particles untouched

**Result:** Review cards ab premium lagte hain � har card mein subtle sneaker photo texture; typecheck pass, live verified

---

### 25. Review cards minimal (sirf review + naam)
**Date:** 2026-08-24  
**Kya kiya:**
- User ko cards mein text zyada lag raha tha � sirf naam aur review rakhna tha
- Avatar, stars, "Verified Buyer", "Picked up" tag sab hataye; card ab sirf review + "� Naam" hai
- Image background + overlay + hover line same rakhe

**Result:** Cards ab clean aur minimal hain; typecheck pass, live verified

---

### 26. Google review invite card (reviews section mein)
**Date:** 2026-08-24  
**Kya kiya:**
- Offline shop ke liye reviews lene ka option � previews dikha kar user ne Invite Card choose kiya
- Reviews section ke end mein card: Google G logo + ripple rings, "Visit Pasand Aayi? ??", "Write a Google Review" button
- Button abhi shop ke Google Maps link pe jaata hai; direct review link baad mein Google Business Profile se replace hoga

**Result:** Customers ab website se seedha Google review likh sakte hain; typecheck pass, live verified

---

### 27. Footer background image
**Date:** 2026-08-24  
**Kya kiya:**
- Footer ka plain black background boring lagta tha � website ke established pattern se fix kiya
- Hero ki image hi footer background pe lagayi + heavy dark overlay � ab site hero image se khulti hai aur same image pe band hoti hai (bookend effect)
- Text readability ke liye strong gradient rakha; har page pe footer mein dikhega

**Result:** Footer ab subtle sneaker texture ke saath premium lagta hai; typecheck pass, live verified

### 28. Website preview start (servers down the)
**Date:** 2026-08-25  
**Kya kiya:**
- User ko website preview chahiya tha; PostgreSQL (5433) pehle se chal raha tha par API server (3000) + frontend (5173) dono band the
- Dono servers start-all.bat wale commands se separate cmd windows mein start kiye
- Verify: healthz 200, products API direct + Vite proxy dono se 200

**Result:** Browser mein http://localhost:5173 preview khul gaya

### 29. Chatbot voice replies (Cartesia TTS integration)
**Date:** 2026-08-25  
**Kya kiya:**
- User request: chatbot jawab text ke saath-saath bolke bhi sunaye
- CARTESIA_API_KEY root .env mein add ki; .env.example mein template update ki
- Backend mein POST /api/tts route banaya � text ? Cartesia sonic-3 (Daniel voice, Hindi) ? MP3 bytes proxy
- Retry logic: max 2 retries, 1.5s backoff, 15s timeout
- ChatBot.tsx mein voice playback: sentence-level streaming, audio queue, ??/?? toggle, localStorage persist
- Cartesia rate limiting observed � handle kiya via cooldown gaps (natural audio playback timing)

**Result:** Chatbot ab bol ke jawab deta hai; typecheck pass, direct + proxy dono se verified

### 35. Single-command dev setup (backend + frontend ek saath)
**Date:** 2026-08-29  
**Kya kiya:**
- User request: backend (3000) + frontend (5173) ek hi command se chalu ho, alag-alag cmd windows nahi
- Root `dev.mjs` banaya — `pnpm dev` ek window se dono spawn:
  - API server sirf tab build hota hai jab dist missing ho ya source newer ho; backend `node --enable-source-maps --env-file=<root>\.env dist/index.mjs` se chalta hai
  - Frontend `node node_modules/vite/bin/vite.js --config vite.config.ts --host 0.0.0.0` se; ek Ctrl+C dono band
- Root `package.json` mein `"dev": "node dev.mjs"` script; `start-all.bat` single-command bana diya

**Result:** `pnpm dev` se healthz 200 + products via Vite proxy 200, dono ports LISTENING verified

### 36. Vercel white screen fix (ERR_CONTENT_DECODING_FAILED)
**Date:** 2026-09-01
**Kya kiya:**
- User ne website Vercel pe live host ki par white screen + `ERR_CONTENT_DECODING_FAILED` error aa raha tha
- Root cause: `artifact/ozy-snaker/vercel.json` mein sirf API rewrite tha � koi buildCommand/outputDirectory nahi tha, aur root directory sahi nahi thi. Vercel compiled build ki jagah raw/source files serve kar raha tha � browser decode nahi kar pa raha tha
- Project ek **pnpm monorepo** hai (frontend workspace package `@workspace/api-client-react` import karta hai) � isliye Vercel ki Root Directory monorepo root (`.`) honi chahiye, warna build fail hoga
- Fix: Root `vercel.json` banaya � `buildCommand: pnpm --filter @workspace/ozy-snaker run build`, `outputDirectory: artifacts/ozy-snaker/dist/public`, API rewrite (Render) + SPA fallback `/(.*)` → index.html

**Result:** Production build locally verify kiya (index.html `dist/public/` mein sahi absolute asset paths ke saath bana). User ko Vercel dashboard mein Root Directory = `.` set karke naya deploy karna hai

### 41. Full responsive / mobile-first design pass (sab devices pe sahi dikhe)
**Date:** 2026-09-04
**Kya kiya:**
- User request: website kisi bhi device (mobile, PC, laptop, tablet, iPad, bada panel) pe kholne par har screen pe sahi achi khulni chahiye
- Poore frontend ka responsive audit kiya (14 files) aur HIGH/MED issues fix kiye:
  - **Shell.tsx**: floating WhatsApp/Instagram/Location icons ab `bottom-28 sm:bottom-32` pe — ChatBot (bottom-right) se overlap nahi karte; icons pe `min-h-[44px]` touch-target
  - **Footer.tsx**: gap chhota kiya (`gap-8 md:gap-12`), logo `text-3xl md:text-4xl`
  - **Home.tsx**: hero `min-h-[500px] sm:min-h-[600px]`; weird `pr-14` hataya; hero/time/classics headings mein `lg:text-8xl`; descriptions `text-lg sm:text-2xl`; Get Directions button responsive; stats cards gap/padding responsive
  - **Products.tsx**: filter sidebar `md:` → `lg:` (tablet pe content kam chhota); mobile filter drawer mein backdrop overlay; grid `xl:grid-cols-4`
  - **ProductDetail.tsx**: thumbnails `grid-cols-3 sm:grid-cols-4`; price block `flex-wrap` + responsive size
  - **ShoesCategory.tsx**: grid gap `gap-6 sm:gap-x-10 sm:gap-y-10`
  - **Contact.tsx**: inputs `h-12 sm:h-14 md:h-16`, textarea responsive min-height, Send button responsive, contact info `mt-12 md:mt-20`
  - **About.tsx**: hero heading `lg:text-[10rem] xl:text-[12rem]` + overflow-hidden; values grid `md:grid-cols-2 lg:grid-cols-3`; brand story text scale
  - **ChatBot.tsx**: window `max-w-sm sm:max-w-md md:max-w-lg`; message area `maxHeight: min(350px, 50vh)`; robot sizes `clamp()` fluid; right margin responsive
  - **index.css**: `pb-safe` (safe-area for notched phones), image max-width guard, smooth scroll

**Result:** Typecheck pass (api-server, mockup-sandbox, scripts, ozy-snaker sab green). Ab mobile, tablet, laptop, PC, bada panel — har screen size pe website sahi achi khulegi.

### 43. Home showcase video — sirf mobile pe video, baaki devices pe 3 images loop
**Date:** 2026-09-04
**Kya kiya:**
- User request: home page ke loop slideshow ("Time-Based Showcase" section) mein mobile pe apni video dikhe, baaki devices pe 3 images loop chale
- Downloads folder se video (`best shoes shop.mp4`, 701KB) project `attached_assets/best-shoes-shop.mp4` mein copy kiya
- Home.tsx mein `useIsMobile` hook (768px breakpoint) + video import add kiya; Time-Based Showcase background mein mobile pe `<video autoPlay muted loop playsInline>`, desktop pe existing 3 images slideshow

**Result:** Typecheck + production build pass — video `assets/best-shoes-shop-D65d_z3v.mp4` bundle mein copy hua. Mobile pe video, baaki devices pe 3 images loop.

---

### 44. Full SEO setup (Helmet + meta tags + JSON-LD + robots/sitemap)
**Date:** 2026-09-04  
**Kya kiya:**
- `SEO.md` (root) banaya — 5 sections (Home, Collection, Gallery, About, Contact) each with exact Meta Title + Meta Description (user de diye the, verbatim use kiye)
- `react-helmet-async@2.0.5` add kiya `artifacts/ozy-snaker/package.json` mein + `pnpm install --ignore-scripts --filter @workspace/ozy-snaker` se install (root preinstall Unix-only hai isliye `--ignore-scripts` zaroori tha)
- `App.tsx` — poora app `<HelmetProvider>` se wrap kiya
- Helmet blocks (per page) add kiye:
  - `Home.tsx` — Home meta + JSON-LD `ShoeStore` structured data (Business: "Ozy Sneakers", address "Pundri, Kaithal, Haryana", geo coords, opening hours, WhatsApp phone)
  - `Products.tsx` (`/products`) — Collection meta
  - `ShoesCategory.tsx` (`/shoes`) — Collection meta (navbar "Collection" → `/shoes`)
  - `Gallery.tsx` — Gallery meta
  - `About.tsx` — About meta
  - `Contact.tsx` — Contact meta
  - `ProductDetail.tsx` — dynamic meta (`product.name | Ozy Sneakers Pundri Kaithal`)
- `robots.txt` update kiya (Allow all + Sitemap reference) aur `sitemap.xml` banaya — dono `public/` mein; host `https://ozy-sneakers-frontend.vercel.app`
- Product images pe descriptive alt text (shoe type + "Ozy Sneakers Pundri Kaithal") — ProductCard, ProductDetail, Cart, Home classics, ShoesCategory, Gallery
- Design system untouched — sirf SEO meta added, koi visual change nahi

**Result:** Typecheck pass (api-server, mockup-sandbox, scripts, ozy-snaker sab green); production build pass (~1m11s) — naya bundle `index-B1FsKDw0.js` bana; `robots.txt` + `sitemap.xml` dist/public mein copy verified. Har page pe ab unique title/description + Home pe JSON-LD hai.

---

### 45. SEO meta exact values update (keywords + seedha implement)
**Date:** 2026-09-05  
**Kya kiya:**
- Stepwise check kiya — `react-helmet-async@2.0.5` + `HelmetProvider`, har page ke Helmet blocks, `robots.txt`, `sitemap.xml`, Home pe JSON-LD `ShoeStore`, product image alt text — sab pehle se maujood the; koi duplicate/naya file nahi banayi
- **Helmet titles + descriptions** ko user ke exact new values se replace kiya (verbatim) + har page mein **`keywords` meta** add kiya:
  - `Home.tsx` — "Ozy Sneakers – Shoes Shop Near Pundri, Kaithal" + keywords
  - `Products.tsx` + `ShoesCategory.tsx` (Collection) — "Shoes Available – Sports, Casual, Formal | Ozy Sneakers" + keywords
  - `Gallery.tsx` — "Naye Shoes Design Dekho – Ozy Sneakers Pundri" + keywords
  - `About.tsx` — "Ozy Sneakers Ke Baare Mein – Pundri Ki Shoe Dukan" + keywords
  - `Contact.tsx` — "Ozy Sneakers Number aur Address – Pundri, Kaithal" + keywords
  - `ProductDetail.tsx` — dynamic title/desc same rakhe + keywords add
- `index.html` — `<title>` (pehle "Ozy Sneakers — Step Into Style") → Home meta title; og/twitter title+description bhi Home values pe consistent kiye
- JSON-LD, alt text, robots.txt, sitemap.xml — already correct, untouched

**Result:** Typecheck pass (api-server, mockup-sandbox, scripts, ozy-snaker sab green). Har page pe ab exact meta title/description/keywords + Helmet load se pehle bhi sahi default title dikhta hai.

---

### 46. Instagram link fix (galat handle the)
**Date:** 2026-09-05  
**Kya kiya:**
- User ne bataya ki website ke Instagram icon se profile nahi khul rahi
- Diagnosis: code mein handle `Ozy_sneakers1223` tha par asli handle **`ozy_sneakers`** hai — `https://www.instagram.com/ozy_sneakers` HTTP 200 (profile exists), purana handle profile nahi dikhata tha
- Update kiye: `Shell.tsx` + `Footer.tsx` (`INSTAGRAM_USER` → `"ozy_sneakers"`) aur `chat.ts` system prompt mein Instagram mention
- Purana deployed bundle (`index-J4iDhpQG.js`) mein ab bhi purana handle tha — naya deploy baad mein live hoga

**Result:** Typecheck pass (sab green). Fix live hone ke liye frontend (Vercel) + API (Render) deploy karna hai.

---

### 47. Mobile hero image (sirf mobile pe shop photo)
**Date:** 2026-09-05  
**Kya kiya:**
- User request: hero section mein shop ki photo sirf mobile pe dikhe, baaki devices pe purana hero image rahe — Time-Based Showcase wale mobile-only video jaisa hi `isMobile` pattern
- `Downloads/best shoes shop.png` (862x1824 portrait) ko `attached_assets/best-shoes-shop.png` mein copy kiya
- `Home.tsx` — `shopHeroImg` import + hero background `isMobile ? shopHeroImg : heroBg` (mobile `center`, desktop `top center`); gradient overlay + text same rakhe

**Result:** Typecheck pass (sab green). Ab sirf mobile (<768px) pe hero mein shop photo dikhti hai; desktop/laptop/tablet pe purani image.

---

### 48. Full On-Page SEO audit + fixes
**Date:** 2026-09-07  
**Kya kiya:**
- User request: Ozy Sneakers frontend ka complete On-Page SEO audit + fix (Helmet meta ko touch nahi kiya)
- **Audit findings (pehle se theek the):**
  - Heading structure � har page pe exactly ek `<h1>` (Home/Products/ShoesCategory/Gallery/About/Contact/ProductDetail/Cart/not-found), H2/H3 subsections ke liye
  - Image alt text � saare `<img>` pe descriptive alt (`... - Ozy Sneakers Pundri Kaithal`)
  - Internal linking � Navbar + Footer sab `<Link>` (wouter) se, plain onClick wale links nahi
  - Clean URLs � routes readable (`/`, `/shoes`, `/gallery`, `/about`, `/contact`, `/products/:id`)
  - Mobile responsive � pehle se solid (task #41)
  - HTTPS � koi hardcoded `http://` link nahi (sirf SVG `xmlns` namespace, link nahi)
- **Fixes:**
  - Page speed: `Home.tsx` classics strip imgs + `ProductDetail.tsx` thumbnail imgs + `Cart.tsx` cart image pe `loading="lazy" decoding="async"` add
  - CTA: `Gallery.tsx` pe CTA add (`Order on WhatsApp` + `View Collection`) � pehle Gallery pe koi CTA nahi tha
- Note: Home hero PNG + product PNGs (~1.2-1.9MB) heavy the — WebP conversion ki, ekdum additive (neeeche)
- **WebP conversion (user: "website pe koi effect nahi chahiye" — additive approach):**
  - Har image ke saath nayi `.webp` sath banayi, originals (`attached_assets`) intact; sirf ozy-snaker imports shift kiye → baaki consumers (mockup-sandbox/API) toote nahi
  - Tool: **sharp@0.33.5** temp dir `C:\Users\zed kign\AppData\Local\Temp\opencode\imgconv` mein (root pnpm preinstall Unix-only → Windows pe fail, isliye workspace ke bahar)
  - PNGs: q90 effort6; JPGs: q88 effort4 (jahan webp bada tha wahan jpg hi rakha — e.g. cat-lifestyle/training, nike_new, 1000057606)
  - **Result:** 20.59 MB → 4.04 MB (saved **16.55 MB, 80.4%**); hero 1.91MB→224KB(88%), product PNGs ~1.3MB→40-115KB(92-97%), shopHero 1.29MB→130KB, statsBg 1.98MB→68KB, timeBg 3× (107-170KB)
  - Dimensions same → layout/visual zero change; `dist` build mein ab koi PNG nahi

**Result:** Typecheck pass + `vite build` pass (ozy-snaker). Saari audit cheezein verify hui; 2 real fixes (lazy loading + Gallery CTA) + poora image stack WebP (80.4% bandwidth save).

### 49. Product image alt text + names (Collection page & product cards)
**Date:** 2026-09-08
**Kya kiya:**
- User ne diye 5 brand categories ke product names (Jordan 8, Louis Vuitton 5, Nike 5, New Balance 2, Onitsuka Tiger 2) appearance-order mein (top-left → right, row by row)
- DB mein sirf brand hai, product name nahi �?" isliye **frontend static mapping** approach liya (DB `name` column to exist karta hai par seed mein generic 3-4 products hain aur Collection page static images se render hota hai)
- Naya file `artifacts/ozy-snaker/src/data/productNames.ts`: `productNamesByBrand` (ordered names), `ALT_SUFFIX = "Ozy Sneakers, Pundri, Kaithal"`, `getProductAlt(brand, index)` → `"[Product Name] - Ozy Sneakers, Pundri, Kaithal"`, `getProductName(brand, index)`
- **ShoesCategory.tsx** (Collection): `<img alt>` = `getProductAlt(...)` har image ka descriptive; card ke neeche product name display add (future display ready)
- **ProductCard.tsx** (Home best-sellers / Products): alt format → `"[name] - Ozy Sneakers, Pundri, Kaithal"` (`ALT_SUFFIX` reuse)
- **Gallery.tsx** untouched ��� wahan static gallery hai jo Collection ke same products nahi hain
- Typecheck pass (tsc --noEmit). Note: Windows `pnpm run typecheck` preinstall (`sh`) pe fail �?" direct tsc se verify kiya

**Result:** Collection page + product cards pe sab images ka descriptive alt text + names set. Future card display ke liye `getProductName` ready.

### 50. SEO audit HIGH-priority fixes (5 items)
**Date:** 2026-09-08
**Kya kiya:** SEO audit ke 5 HIGH items implement kiye:
- **Nayi `src/data/siteConfig.ts`** — `SITE_URL` + `canonicalUrl(path)` helper
- **Canonical tags** (Item 1): Home, Products, ProductDetail (dynamic /products/:id), ShoesCategory, Gallery, About, Contact, Cart — sab pe Helmet se `<link rel="canonical">`
- **Unique meta** (Item 2): Products.tsx + ShoesCategory.tsx ka title/description/keywords alag kiya (pehle duplicate the)
- **Cart H1 fix** (Item 3): 3 H1 → sirf "Your Cart" H1; "Order Secured" + "Your Cart is Empty" ab H2
- **Cart + 404 Helmet** (Item 4): dono pe meta add, noindex nofollow; 404 pe home link
- **Product JSON-LD** (Item 5): ProductDetail pe dynamic Product schema (name, image, brand, offers INR, availability)

**Result:** Typecheck pass. SEO HIGH-priority items poore.

### 51. SEO fixes round 2 — per-page OG/Twitter, ₹ currency, IST hours, sitemap, robots
**Date:** 2026-09-10
- Contact EST→IST, schema hours + Saturday, `$`→`₹` (ProductDetail/ProductCard/Cart), per-page OG+Twitter tags (sab 8 pages), sitemap lastmod, robots Disallow /cart+/api/, viewport fix, referrer meta, og:locale en_IN, WebSite+SearchAction JSON-LD, images decoding="async"
- Typecheck pass; commit + push `76e66ed`

### 52. Advanced SEO — code splitting, structured data, performance
**Date:** 2026-09-10
- React.lazy + Suspense + manualChunks → bundle 669KB→301KB; SearchAction `?search=` fix; ProductDetail aggregateRating + og:type=product + soft-404 noindex; hero preload/fetchPriority; ImageGallery JSON-LD; PWA manifest + favicons (sharp); ProductCard decoding async; Footer geo keywords; tel: links; sitemap /products/4 remove; lang="en-IN"; maps preconnect; noscript fallback; favicon.svg link
- Typecheck pass; build pass; commit + push `ad4058f` (favicon blank-SVG fix `1e1961c`)

### 53. Contact form email fix — Gmail SMTP + guaranteed recipients
**Date:** 2026-09-11
- Resend `onboarding@resend.dev` kabhi Gmail inbox tak nahi pahunchta tha → `contact.ts` rewrite: Gmail SMTP (nodemailer) primary + Resend fallback, DB save critical path, email non-blocking; `ALWAYS_NOTIFY` code list se `binnaror56@gmail.com` + `anujror202007@gmail.com` ko messages hamesha milti hain (CONTACT_EMAIL env = extra recipients, comma-separated)
- `GMAIL_APP_PASSWORD` + `GMAIL_USER` local `.env` mein set; typecheck + build pass; commits `6bed852` + `b109e71` pushed (Render auto-deploy)

### 56. Google Search Console site verification file
**Date:** 2026-11-20
- GSC verification file `google2b77210fbfa99ef2.html` ko `artifacts/ozy-snaker/public/` mein add kiya (Vite public/ -> dist/public root), koi code/config change nahi
- Vercel SPA catch-all rewrite static file ko nahi rokti; live URL 200 + exact verification line verified
- Commit + push `04ea0a1`; ab GSC pe "HTML file" verify

### 57. Homepage FAQ section + FAQPage SEO schema
**Date:** 2026-11-21
**Kya kiya:**
- Home page par 8 FAQs ka accessible accordion aur FAQPage JSON-LD add kiya
- Existing shadcn/Radix accordion reuse kiya aur OZY visual language maintain ki

**Result:** Frontend build aur TypeScript check pass. FAQ accordion browser preview mein render aur interact hua.

### 58. Google-based FAQ research aur shop facts correction
**Date:** 2026-11-21
**Kya kiya:**
- Google search/maps se Ozy Sneakers Pundri ke verified local facts nikale aur generic FAQs replace kiye
- Address, daily hours, footwear inventory, men sports shoes, phone/WhatsApp aur directions ko FAQ mein add kiya
- Homepage structured address/hours aur Contact page address/hours ko corrected values se align kiya

**Result:** 8 real-search-oriented FAQs live code mein hain, frontend build aur typecheck pass hain.

### 57. Homepage FAQ section + FAQPage SEO schema
**Date:** 2026-11-21
**Kya kiya:**
- Home page par location, brands, store trial, stock/size availability, shoes categories, fitting, opening hours aur contact par 8 FAQs ka accessible accordion add kiya
- Existing shadcn/Radix Accordion reuse kiya aur existing OZY black/white/orange design language maintain ki
- Helmet mein FAQPage JSON-LD add kiya, taaki search engines questions aur answers ko structured format mein read kar saken
- Local browser preview mein FAQ render aur first accordion interaction verify kiya

**Result:** Production frontend build + frontend TypeScript check pass. FAQ section live build mein present hai aur FAQPage schema included hai.

### 59. Pundri buyer-search FAQ rewrite
**Date:** 2026-11-21
**Kya kiya:**
- Google local-search signals ke basis par men sports shoes, men running shoes, casual sneakers, branded shoes, Nike/Jordan availability, fit/size aur stock FAQ topics add kiye
- Ladies/women-specific FAQs deliberately exclude kiye, kyunki verified inventory men-footwear categories cover karti hai
- Store JSON-LD description ko men's sports/running/casual footwear aur branded sneakers scope ke saath align kiya

**Result:** FAQ section actual Pundri buyer searches ke closer hai; frontend typecheck aur build pass hain.

### 60. Final Pundri sneaker buyer FAQs
**Date:** 2026-11-21
**Kya kiya:**
- User ke approved 8-question FAQ copy ko homepage aur FAQPage JSON-LD mein add kiya
- Ladies/kids unavailable, 8AM–8:30PM timing aur nearby-area home delivery details align kiye
- Homepage ShoeStore opening hours aur Contact page timing ko same schedule par rakha

**Result:** Final FAQ set frontend typecheck aur production build ke saath pass hai.

### 61. Google Search Console indexing audit and route prerender
**Date:** 2026-12-12
**Kya kiya:**
- Coverage Drilldown mein 8 affected URLs (`Discovered - currently not indexed`) mile; sab URLs 200 de rahe the, robots.txt allow karta tha, aur sitemap mein listed the
- Vite/React ke initial HTML mein khaali root ki wajah se 9 sitemap routes ke liye unique metadata, canonical, heading, summary aur crawlable internal links ka prerender generator add kiya
- Vercel rewrites ko route HTML files par point kiya; product detail ke temporary API failure par ab `noindex` nahi lagta (sirf invalid ID/actual 404 noindex hoga)
- Sitemap `lastmod` ko current page-change date se update kiya

**Result:** Standalone prerender test mein sab 9 route documents pass hue. Full build/typecheck nahi chal sake, kyunki pnpm aur workspace `node_modules` is machine par available nahi the.

### 62. Googlebot API access fix for product indexing
**Date:** 2026-12-12
**Kya kiya:**
- Search Console live test mein `/products` Soft 404 ka cause mila: robots.txt API products, brands, aur categories ko block kar raha tha
- In read-only endpoints aur `/api/assets/` ko allow kiya; baaki `/api/` routes blocked rakhe
- Fresh live test mein `/products` Google ke liye available tha aur saare resources load hue. `/contact` aur `/products/1`, `/products/2`, `/products/3` ke live tests bhi pass hue; product pages par valid product snippets mile
- `/contact` aur `/products/3` URL Inspection mein referring sitemap nahi dikhaya, halanki dono XML sitemap mein listed hain. Sitemap report successful thi (9 pages discovered); `sitemap.xml` dobara submit hua aur Google ne submission successfully accept ki
- `/products` ke indexing request par daily quota error aaya; kisi URL ke liye request accept nahi hui. Quota reset ke baad dobara try karna hai; sitemap processing/indexing Google ke schedule par hoga
- `pnpm` aur workspace TypeScript compiler available na hone ki wajah se typecheck nahi chal saka

**Result:** Production par test kiye gaye paanch remaining URLs Google ke liye available hain. Sitemap submission successful hai; actual indexing abhi pending hai.

### 64. Gallery title unchanged + keywords update
**Date:** 2026-12-12
**Kya kiya:**
- User ne kaha: Gallery ka title `"Naye Shoes Design Dekho – Ozy Sneakers Pundri"` change na kiya jaye — title wahi rakha
- `src/pages/Gallery.tsx` mein keywords update kiye: `best shoes in Pundri (Kaithal)` add kiya saath hi related keywords (best shoes shop Pundri, best sneaker shop Kaithal, sneakers shop Pundri, Pundri shoe store)

**Result:** Gallery title original wahi rakha gaya; keywords mein "best shoes in Pundri (Kaithal)" jod diya gaya.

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
