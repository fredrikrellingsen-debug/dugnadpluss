# PLAN.md – DugnadPluss (Komplett dugnadsplattform med unike barnesider og innlogget portal)

## 1. Overordnet mål og verdiforslag
Bygge en komplett, moderne norsk dugnadsplattform (**DugnadPluss**) med samme intuitive oppbygning og flyt som Dugnaden.no, men med egne merkevarefrie/egne produktnavn som gir **mer for pengene** (lavere utsalgspris og/eller større pakninger enn tradisjonelle dugnadsaktører), **unike salgssider for hvert enkelt barn/deltaker** (`/selger/[slug]`), offentlig lagside (`/lag/[lagSlug]`), samt en **innlogget oversiktsportal** (`/min-side`) der både foreldre/deltakere og lagleder ser hva laget har tjent så langt, fremgang mot sparemålet og sitt eget bidrag.

---

## 2. Verktøy-radar (Fase 0) & Plattformvalg
- **Målplattform:** Railway (Spor B standard — klar for `/live` med PostgreSQL).
- **Arkitekturspor:** **Spor B** — `Next.js 15.5 (App Router) + React 19 + TypeScript (strict) + Tailwind CSS v4 + Zod + Prisma-skjema (PostgreSQL-klar for Railway) + sikker lokal persistent datalagring for umiddelbar kjøring uten ekstern DB`.
- **Context7-verifisering (`use context7`):**
  - Verifisert `/vercel/next.js` (Next.js 15+ App Router): `params` og `searchParams` i sider, layouts, `generateMetadata` og Route Handlers er `Promise<...>` og skal alltid `await`-es.
  - Verifisert `next.config.ts`: `images: { unoptimized: true }` for lokale komprimerte WebP-bilder (0 eksterne domener), og globale sikkerhetsheadere (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- **Tilgjengelige verktøy & CLI:** Node `v26.13.1`, npm `11.20.0`, Python `3.12.10`, lokale QA-skript (`check_assets_and_links.py`, `visual_qa.mjs`, `watchdog_check.py`).
- **Miljøvariabler (boolsk sjekk):** `DATABASE_URL=False`, `RAILWAY_API_TOKEN=False`, `DOMENESHOP_TOKEN=False` (lokalt miljø kjører på trygg filbasert store; `prisma/schema.prisma` og `.env.example` er klargjort for Railway PostgreSQL ved `/live`).

---

## 3. Produktsortiment (Egne produktnavn – Mer for pengene)
Ingen merkevarer kopieres. Alle produkter leverer enten **større pakning**, **lavere pris**, eller **begge deler** sammenlignet med bransjestandard:

| Produkt | Kategori | Pakkestørrelse | Utsalgspris | Innkjøp | Fortjeneste til laget | Kundeverdi-fordel | Lokalt bilde |
| :--- | :--- | :--- | ---: | ---: | ---: | :--- | :--- |
| **NordMyk Toalettpapir 3-lags** | Papir | 40 ruller | 390 kr | 220 kr | 170 kr | 8 ekstra ruller + lavere pris | `/images/prod-toalettpapir.webp` |
| **NordMyk Familieballe XL** | Papir | 56 ruller | 450 kr | 240 kr | 210 kr | 8 ekstra ruller + 20 kr rimeligere | `/images/prod-toalettpapir.webp` |
| **FjordTørk Kjøkkenrull Storsekken** | Papir | 36 ruller | 440 kr | 260 kr | 180 kr | 4 ekstra ruller + 30 kr rimeligere | `/images/prod-kjokkenrull.webp` |
| **FjordTørk Senterrull 10-pakk** | Papir | 10 ruller | 390 kr | 220 kr | 170 kr | 2 ekstra ruller + 30 kr rimeligere | `/images/prod-senterrull.webp` |
| **Varde Bambussokker 5-pakk** | Sokker | 5 par (str. 36–40 / 41–45) | 140 kr | 65 kr | 75 kr | 5 par myk bambus til 140 kr | `/images/prod-sokker.webp` |
| **Glød Tennposer Storboks** | Hjem & Sikkerhet | 250 tennposer | 220 kr | 95 kr | 125 kr | 50 ekstra tennposer + 30 kr rimeligere | `/images/prod-tennposer.webp` |
| **TryggHjem Brannteppe XL** | Hjem & Sikkerhet | 1,5 × 1,5 m | 220 kr | 95 kr | 125 kr | Større sikkerhetsflate + lavere pris | `/images/prod-brannteppe.webp` |
| **TryggTur Førstehjelpssett Pluss** | Hjem & Sikkerhet | 24 deler | 220 kr | 95 kr | 125 kr | 10 ekstra deler + lavere pris | `/images/prod-forstehjelp.webp` |

---

## 4. Ruteoversikt og Funksjonalitet
1. **`/` (Forside):** Hero med verdiforslag, 3-stegs «Slik fungerer det», utvalgte bestselgere med synlig «Mer for pengene»-merke og fortjeneste, interaktiv fortjenestekalkulator, direkte forhåndsvisning av ungenes egne salgssider (lenker til `/lag/nordstrand-g2013` og `/selger/[slug]`), trygghetsgarantier og CTA.
2. **`/produkter` (Produktkatalog):** Filtrerbar katalog med alle 8 produkter, pakkestørrelse, salgspris, innkjøpspris, lagets fortjeneste og verdi-sammenligning.
3. **`/kalkulator` (Fortjenestekalkulator):** Interaktiv kalkulator for antall barn/deltakere, pakker per barn og produktvalg med umiddelbar beregning av omsetning og netto fortjeneste.
4. **`/slik-fungerer-det` (Guide):** Steg-for-steg gjennomgang av digital + tradisjonell dugnad, unike lenker for ungene, levering og 14 dagers betalingsfrist.
5. **`/kom-i-gang` (Bestill dugnad):** Validert oppstartsskjema (`POST /api/leads`) for lagleder/foreldrekontakt med Zod, honeypot og bekreftelse.
6. **`/lag/[lagSlug]` (Offentlig lagside):** Viser lagets innsamlingsmål, totalt opptjent hittil, fremdriftsbar og kort for alle ungene på laget med direkte lenke til hver enkelts unike salgsside.
7. **`/selger/[slug]` (Unike sider for ungene):** Personlig salgsside for hvert barn/deltaker (f.eks. `/selger/oliver-nordstrand-g2013`, `/selger/maja-nordstrand-g2013`, `/selger/emil-nordstrand-g2013`, `/selger/sofie-nordstrand-g2013`, `/selger/noah-nordstrand-g2013`, `/selger/ella-nordstrand-g2013` + alle nye barn lagleder oppretter). Viser barnets hilsen, bidrag hittil, lagets mål, deleknapp og direkte bestillingsskjema (`POST /api/orders`) som umiddelbart oppdaterer lagets og barnets tall.
8. **`/min-side` (Innlogget oversiktsportal):**
   - Sikker innlogging (`POST /api/auth/login` med `scrypt`-hashede passord og `HttpOnly` HMAC-signerte cookies + `timingSafeEqual`).
   - Demo-hurtigvalg på innloggingssiden for både **Lagleder** og **Forelder/Barn** slik at portalen kan testes øyeblikkelig.
   - Viser **lagets totale fortjeneste**, fremgang mot sparemål, **ditt eget bidrag** (kr, pakker, prosentandel), direkte lenke + kopier-knapp til din unike salgsside, liste over egne bestillinger, skjema for å registrere manuelt dør-til-dør-salg (`POST /api/orders`), full lagoversikt over alle ungenes bidrag, samt **Lagleder-panel** for å legge til nytt barn (genererer ny unik `/selger/[slug]`-side og konto) og oppdatere sparemål (`POST /api/sellers`, `PATCH /api/team`).
9. **`/personvern` (Personvernerklæring):** Skreddersydd norsk GDPR-erklæring.

---

## 5. Design-tokens (Frisk Dugnadsblå & Varm Oransje – WCAG AA)
- **Bakgrunn:** `#F8FAFC` (frisk lys skiferhvit) / `#FFFFFF` (kort) / `#EFF6FF` (myk isblå seksjon)
- **Primærfarge (Klar Dugnadsblå):** `#1D4ED8` (hover `#1E40AF`, mørk banner `#0F2942`) — høy kontrast mot hvit (`> 6,7:1`)
- **Aksentfarge (Energisk Varm Oransje):** `#EA580C` (hover `#C2410C`, lys badge `#FFF7ED` med tekst `#9A3412` og kant `#FDBA74`)
- **Fortjeneste-/suksessgrønn:** `#15803D` på `#F0FDF4` (for `+kr` og fremdrift)
- **Tekst:** `#0F172A` (hovedtekst), `#334155` (sekundærtekst), `#475569` (dempet tekst)
- **Rammer:** `#E2E8F0` / `#BFDBFE`
- **Typografi:** `Plus Jakarta Sans` (overskrifter & UI) + `Inter` (brødtekst), lastet lokalt via `next/font/google` (ingen ekstern runtime-blokkering).
- **Layout:** `max-w-7xl` (`1280px`) container på PC/TV, tydelig `focus-visible` ring (`2px solid #1D4ED8`), trykkflater `>= 44x44px` på mobil.

---

## 6. Datamodell (`prisma/schema.prisma` + `src/lib/store.ts`)
- **Team:** `id`, `slug`, `name`, `clubName`, `goalAmount`, `description`, `createdAt`
- **User / Seller:** `id`, `email`, `passwordHash`, `role` (`LEADER` | `SELLER`), `name`, `childName`, `sellerSlug`, `personalMessage`, `teamId`, `createdAt`
- **Product:** `id`, `slug`, `name`, `category`, `packSize`, `retailPrice`, `costPrice`, `profitPerUnit`, `valueHighlight`, `description`, `image`, `featured`
- **Order:** `id`, `teamId`, `sellerId`, `buyerName`, `buyerEmail`, `buyerPhone`, `deliveryNote`, `source` (`WEB_LINK` | `MANUAL`), `items` (productId, quantity, retailPrice, profitPerUnit), `totalRetail`, `totalProfit`, `createdAt`
- **Lead (Oppstartsforespørsel):** `id`, `teamName`, `contactName`, `email`, `phone`, `memberCount`, `goalAmount`, `message`, `createdAt`

---

## 7. Selvstendige valg og antagelser
1. **Merkenavn:** Valgte **DugnadPluss** som nøytralt, troverdig norsk merkenavn uten å bruke eksisterende tredjeparts merker.
2. **Kontaktinfo & Org.nr:** Ingen fiktive organisasjonsnumre, adresser eller telefonnumre er diktet opp; kontaktflater bruker tydelig plassholder-merket driftsinfo (`hei@dugnadpluss.no` – byttes ved `/live`).
3. **Demo-lag & ungenes unike sider:** For at brukeren umiddelbart skal kunne teste både ungenes unike salgssider og innlogget portal, er et realistisk eksempel-lag (**Nordstrand G2013 Fotball**, mål `45 000 kr`) med 6 unger/deltakere og realistiske bestillinger forhåndsopprettet som startdata (tydelig merket som eksempeldata på `/min-side`), og nye barn/salg lagres persistent lokalt.
4. **Bilder:** Alle 8 bilder genereres lokalt med `image-generator` og lagres i `public/images/` som komprimerte WebP-filer (`>= 800px` bredde, `0` hotlinks).

---

## 8. Arbeidsplan & Ticket-eierskap (`owned_files`)
- **T1 (`/ny` – Hydrogen worker-ny):** `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.env.example`, `prisma/schema.prisma`, `src/types/index.ts`, `src/app/globals.css`, `src/app/layout.tsx`
- **T2 (`/design` – Image-generator + lokal bildeoptimalisering):** `public/images/*`
- **T3 (`/data` + `/api` – Hydrogen worker-backend):** `src/lib/products.ts`, `src/lib/auth.ts`, `src/lib/store.ts`, `src/lib/validation.ts`, `src/app/api/**`
- **T4 (`/design` + `/tekst` – Hydrogen worker-public-ui):** `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/CalculatorWidget.tsx`, `src/components/ProductCard.tsx`, `src/app/page.tsx`, `src/app/produkter/page.tsx`, `src/app/kalkulator/page.tsx`, `src/app/slik-fungerer-det/page.tsx`, `src/app/kom-i-gang/page.tsx`, `src/app/personvern/page.tsx`
- **T5 (`/design` + `/tekst` – Hydrogen worker-portal-ui):** `src/components/SellerOrderForm.tsx`, `src/components/ShareLinkButton.tsx`, `src/components/PortalClient.tsx`, `src/app/lag/[lagSlug]/page.tsx`, `src/app/selger/[slug]/page.tsx`, `src/app/min-side/page.tsx`
- **T6 (`/seo` – Hydrogen worker-seo):** `src/app/sitemap.ts`, `src/app/robots.ts`, `public/llms.txt`
- **T7 (`/sikker` – Router Neon xhigh):** Sikkerhetsrevisjon av auth, IDOR, mass-assignment, XSS, headere og GDPR (`/personvern`)
- **T8 (`/opt` – Hydrogen worker-opt):** Ytelsesoptimalisering, WebP-størrelser, LCP-priority, lazy loading, bundle-sjekk
- **T9 (`/qa` – Uavhengig 4-plattforms QA-Swarm + Watchdog):** `typecheck`, `build`, `check_assets_and_links.py`, `visual_qa.mjs --matrix=full` (Mobil, Pad, PC, TV), 4 uavhengige QA-workers og `watchdog_check.py`.

---

## 9. Sjekkliste & Arbeidslogg
- [x] Fase 0: Verktøy-radar, `dugnaden.no`-kartlegging og Context7-oppslag
- [x] Fase 1: `PLAN.md` og `.antigravity-state/task_queue.json` opprettet
- [x] T1: Prosjektgrunnmur og kontrakter (`/ny`) — `Next.js 15.5.29`, `React 19`, `TypeScript strict`, `Tailwind v4`, `prisma/schema.prisma`
- [x] T2: Lokale produkt- og hero-bilder i `public/images/` — 8 lokale WebP-bilder (`900x675` / `1344x756`, `9–192 KB`, `0` hotlinks)
- [x] T3: Datamodell, auth og API-ruter (`/data`, `/api`) — `scrypt` + HMAC-SHA256 `HttpOnly`-cookie, 7 API-ruter, persistent lagring med seed for Nordstrand G2013 (6 unger)
- [x] T4: Offentlige sider, kalkulator og produktkatalog (`/design`, `/tekst`)
- [x] T5: Unike barnesider (`/selger/[slug]`), lagside (`/lag/[lagSlug]`) og innlogget portal (`/min-side`)
- [x] T6: SEO (`sitemap.ts`, `robots.ts`, `public/llms.txt`)
- [x] T7: Sikkerhets- og GDPR-herding (`/sikker`) — fail-closed auth, eierskapssjekk mot IDOR, server-side prisberegning, sikkerhetsheadere, `/personvern`
- [x] T8: Obligatorisk ytelsesoptimalisering (`/opt`) — alle bilder `9–192 KB` WebP, First Load JS `103–118 kB`, Windows exFAT `readlink`-kompatibilitet i `scripts/exfat-readlink-fix.cjs`
- [x] T9: Uavhengig 4-plattforms QA-Swarm og Watchdog (`ALL_DONE`) — `tsc --noEmit` (0 feil), `next build` (16/16 sider, 0 feil), `check_assets_and_links.py` (35 filer, 0 feil), `visual_qa.mjs --matrix=full` (14 ruter × 4 plattformer = 70 sjekker, 0 feil), `watchdog_check.py` exit code `0` (`ALL_DONE`).
