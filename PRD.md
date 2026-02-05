# Fitlist — Product Requirements Document

## Vision & positioning

- **Product:** Fitlist — save and organize clothing (and related) finds from any store in one place; optional AI try-on.
- **First value:** Save and organize finds from any store (wish list). Try-on is a later, validated layer.
- **Monetization (v1):** Affiliate links to retailers (negotiate with main partners). No user subscription in MVP.
- **Hosting:** Vercel or VPS (e.g. Hetzner). See [COST-MODEL.md](COST-MODEL.md).

---

## Jobs to be done (JTBD)


| Job                | When / context                            | Outcome                                                                                             |
| ------------------ | ----------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **Collect**        | “I see something I like while browsing”   | I save it in one place so I don’t lose it and can compare later.                                    |
| **Organize**       | “I have a bunch of saved items”           | I see them in one list (and later: by store, category, etc.) so I can decide what to buy or try on. |
| **Try on (later)** | “I want to see how this would look on me” | I get a photo or live view of me “wearing” the item so I can decide before buying.                  |


---

## User journeys

### 1. Collect from store (Chrome)

Browse Shopify / Amazon / etc. → see product → click “Add to Fitlist” (or use extension) → item appears in Fitlist (list / side panel).

**JTBD:** Collect.

### 2. View / organize list (extension or web)

Open Fitlist → see saved items (thumbnails, title, price, link) → click link to return to store or “Try on” (when available).

**JTBD:** Organize.

### 3. Try on from list (later)

Open item → “Try on” → upload selfie or use camera → get one image (or live) try-on → save or share.

**JTBD:** Try on.

### 4. Try on from URL (possible v1)

Paste product URL (or image) → “Try on” → same flow. No need to “save” first.

**JTBD:** Try on + low-friction first use.

### 5. Wardrobe + mix-and-match (later)

Add own clothes (photo + metadata) → try on combinations.

**JTBD:** Organize + Try on (deferred).

---

## Feature pyramid (full vs MVP)

**Full pyramid (later phases):**

- Save from any store (extension).
- One list (wish list) with thumbnails, title, price, link.
- Image try-on (one photo → one result).
- Realtime try-on (camera → live).
- Web app: login, full list, try-on.
- Mobile: camera wardrobe, selfie try-on.
- Wardrobe: own clothes, sale price, mix-and-match.
- Categories / filters, sharing, affiliate revenue.

**MVP sliver (Phase 0–1):**

- **Phase 0:** Technical validation only: cost per image try-on (Lucy Pro I2I), optional Realtime cost check; no product UI.
- **Phase 1 (MVP):**
  - **Save:** Chrome extension that adds current product (image, title, price, URL) to “my list” (local or simple backend).
  - **Organize:** One view (side panel or single web page) showing saved items; click through to product URL (affiliate when available).
  - **Optional for MVP:** Single “Try on” flow (e.g. paste URL or pick from list → upload selfie → one image try-on) to validate demand and cost.
- **Out of MVP:** Login, Realtime, mobile app, wardrobe, web dashboard, multiple lists.

---

## Features: value, phase, requirements, tests

### F1. Save product from store (extension)

- **JTBD:** Collect.
- **Value:** Core habit; fills the list; enables affiliate and try-on later.
- **Phase:** 1 (MVP).

**Requirements:**


| ID       | Requirement                                                                |
| -------- | -------------------------------------------------------------------------- |
| REQ-F1.1 | Content script on configurable host patterns (e.g. Shopify, Amazon).       |
| REQ-F1.2 | Extract: at least product URL, image URL, title; price when available.     |
| REQ-F1.3 | One action (e.g. “Add to Fitlist”) adds item to list without leaving page. |
| REQ-F1.4 | List persisted (local storage or backend); no login required for MVP.      |


**Tests:**


| ID     | Test                                                                                     |
| ------ | ---------------------------------------------------------------------------------------- |
| T-F1.1 | On a test product page, click add → item appears in list with correct URL, image, title. |
| T-F1.2 | Add 5 items from 2 different domains → all appear; links open correct product pages.     |
| T-F1.3 | Reload extension or reopen list → items still present.                                   |


---

### F2. View and open saved list

- **JTBD:** Organize.
- **Value:** Single place to see “what I saved”; click-through to buy (affiliate).
- **Phase:** 1 (MVP).

**Requirements:**


| ID       | Requirement                                                                  |
| -------- | ---------------------------------------------------------------------------- |
| REQ-F2.1 | List shows thumbnail, title, price (if stored), link to product.             |
| REQ-F2.2 | Click item opens product URL in new tab (affiliate link when negotiated).    |
| REQ-F2.3 | List is readable in extension side panel or single web page; minimal scroll. |


**Tests:**


| ID     | Test                                                                              |
| ------ | --------------------------------------------------------------------------------- |
| T-F2.1 | With 3 saved items, list shows 3 entries with correct data.                       |
| T-F2.2 | Click item → correct product page opens; if affiliate, URL contains affiliate id. |
| T-F2.3 | Empty state: clear message and CTA to browse and add.                             |


---

### F3. Image try-on (one photo → one result)

- **JTBD:** Try on.
- **Value:** Differentiator; can drive engagement and affiliate conversions.
- **Phase:** After Phase 0 validation; can be “MVP optional” or Phase 2.

**Requirements:**


| ID       | Requirement                                                                      |
| -------- | -------------------------------------------------------------------------------- |
| REQ-F3.1 | User provides one “person” image (upload or camera capture).                     |
| REQ-F3.2 | Garment from: selected list item (title/image) or pasted URL/image.              |
| REQ-F3.3 | Backend calls Decart Lucy Pro I2I; returns one image; display and optional save. |
| REQ-F3.4 | Cost tracked per request (e.g. 720p = $0.02/inference).                          |


**Tests:**


| ID     | Test                                                                            |
| ------ | ------------------------------------------------------------------------------- |
| T-F3.1 | Upload selfie + select saved item → result image shows plausible outfit change. |
| T-F3.2 | Invalid image or API error → clear error; no silent failure.                    |
| T-F3.3 | One try-on costs ~$0.01 (480p) or ~$0.02 (720p).                                |


---

### F4. Realtime try-on (camera → live)

- **JTBD:** Try on (richer).
- **Value:** “See myself live”; deferred until image try-on and cost validated.
- **Phase:** After image try-on and Realtime cost/quality validated; desktop-first.

**Requirements:**


| ID       | Requirement                                                                              |
| -------- | ---------------------------------------------------------------------------------------- |
| REQ-F4.1 | Camera stream → Decart Realtime (e.g. lucy_v2v_720p_rt or lucy_2_rt); show output in UI. |
| REQ-F4.2 | Garment prompt or reference image; optional switch garment during session.               |
| REQ-F4.3 | Billing per second ($0.01 or $0.05/sec depending on model); show or cap usage.           |


**Tests:**


| ID     | Test                                                                  |
| ------ | --------------------------------------------------------------------- |
| T-F4.1 | Start session → live output visible; change prompt → output updates.  |
| T-F4.2 | 60-second session cost matches Decart pricing.                        |
| T-F4.3 | Mobile: document support and latency; optional “desktop only” for v1. |


---

### F5. Try-on from URL (no save required)

- **JTBD:** Try on + first-session value.
- **Value:** Someone can try on without building a list first.
- **Phase:** 2 or MVP-optional.

**Requirements:**


| ID       | Requirement                                                       |
| -------- | ----------------------------------------------------------------- |
| REQ-F5.1 | Input: product URL or image.                                      |
| REQ-F5.2 | Scrape or accept image + title; run same image try-on flow as F3. |
| REQ-F5.3 | Option to “Save to Fitlist” after try-on.                         |


**Tests:**


| ID     | Test                                                                 |
| ------ | -------------------------------------------------------------------- |
| T-F5.1 | Paste Shopify product URL → try-on runs with that product.           |
| T-F5.2 | Invalid URL → clear error and fallback (e.g. “Paste image instead”). |


---

### F6. Login & sync (web + extension)

- **JTBD:** Organize across devices; own “my list” long-term.
- **Value:** Retention; path to paid or premium later.
- **Phase:** 2.

**Requirements:**


| ID       | Requirement                                                 |
| -------- | ----------------------------------------------------------- |
| REQ-F6.1 | Auth (e.g. email/password or OAuth); session or JWT.        |
| REQ-F6.2 | List stored per user; extension and web share same list.    |
| REQ-F6.3 | Extension works offline with local cache; sync when online. |


**Tests:**


| ID     | Test                                                       |
| ------ | ---------------------------------------------------------- |
| T-F6.1 | Add item in extension → appears in web app when logged in. |
| T-F6.2 | Add item in web → appears in extension after refresh/sync. |


---

### F7. Web app (full list + try-on)

- **JTBD:** Organize + Try on without extension.
- **Value:** Use Fitlist on any device; single “source of truth” for list.
- **Phase:** 2–3.

**Requirements:**


| ID       | Requirement                                            |
| -------- | ------------------------------------------------------ |
| REQ-F7.1 | Same list as extension (when logged in).               |
| REQ-F7.2 | Add/edit/delete items; link to product (affiliate).    |
| REQ-F7.3 | Image try-on from web (upload selfie or webcam frame). |


**Tests:**


| ID     | Test                                                               |
| ------ | ------------------------------------------------------------------ |
| T-F7.1 | Full CRUD on list in web; changes reflect in extension after sync. |
| T-F7.2 | Try-on from web produces same quality/cost as extension.           |


---

### F8. Wardrobe (own clothes + mix-and-match)

- **JTBD:** Organize + Try on (own inventory).
- **Value:** Stickiness; optional resale/marketplace later.
- **Phase:** 3+.

**Requirements:**


| ID       | Requirement                                                |
| -------- | ---------------------------------------------------------- |
| REQ-F8.1 | Upload/capture photo; name, category; optional sale price. |
| REQ-F8.2 | Use wardrobe items in image (and later Realtime) try-on.   |
| REQ-F8.3 | Mix-and-match: e.g. top from wardrobe + bottom from list.  |


**Tests:**


| ID     | Test                                                      |
| ------ | --------------------------------------------------------- |
| T-F8.1 | Add wardrobe item → appears in try-on selector.           |
| T-F8.2 | Try-on with wardrobe item uses correct image/description. |


---

### F9. Affiliate links

- **JTBD:** Monetization.
- **Value:** Revenue per click or purchase.
- **Phase:** 1 (MVP) if possible; else 2.

**Requirements:**


| ID       | Requirement                                                                       |
| -------- | --------------------------------------------------------------------------------- |
| REQ-F9.1 | Product links in list (and web) use affiliate parameters for negotiated partners. |
| REQ-F9.2 | Track which links are affiliate; optional simple analytics (clicks).              |


**Tests:**


| ID     | Test                                                                       |
| ------ | -------------------------------------------------------------------------- |
| T-F9.1 | For configured domains, stored product URL is replaced with affiliate URL. |
| T-F9.2 | Click-through lands on retailer with correct affiliate id.                 |


---

## Phase summary


| Phase       | Focus                             | Features                                                                            |
| ----------- | --------------------------------- | ----------------------------------------------------------------------------------- |
| **0**       | Technical validation              | Cost per image try-on (and optional Realtime); no user-facing product.              |
| **1 (MVP)** | Save + organize + optional try-on | F1 Save, F2 List, F9 Affiliate; optional F3 Image try-on and/or F5 Try-on from URL. |
| **2**       | Try-on + account                  | F3, F5, F6 Login & sync, F7 Web app.                                                |
| **3**       | Realtime + mobile                 | F4 Realtime (desktop); F7 polish; optional mobile.                                  |
| **4**       | Wardrobe                          | F8 Wardrobe + mix-and-match.                                                        |


---

## References

- [BUILD-OUT-PLAN.md](BUILD-OUT-PLAN.md) — Build sequence, tech roadmap, Phase 0 validation, mapping to this PRD
- [COST-MODEL.md](COST-MODEL.md) — Decart pricing, Vercel vs Hetzner
- [LANDING-PAGE.md](LANDING-PAGE.md) — Landing copy and structure for v1

