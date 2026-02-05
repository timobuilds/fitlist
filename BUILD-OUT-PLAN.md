# Fitlist — Build-out plan & tech roadmap

This document defines the **build sequence** and **tech roadmap** for Fitlist. It ties the [PRD](PRD.md) (features, requirements, tests) to concrete implementation phases, starting with **Phase 0: technical and price validation** before any product build.

**References:**

- [PRD.md](PRD.md) — Features (F1–F9), requirements (REQ-Fx.x), tests (T-Fx.x), phases
- [COST-MODEL.md](COST-MODEL.md) — Decart pricing, Vercel vs Hetzner
- [LANDING-PAGE.md](LANDING-PAGE.md) — v1 landing copy and structure
- [ui-ref/](ui-ref/) — UI reference for extension and app (sidebar, grid, detail modal)

---

## Overview: phase → PRD features

| Build phase | PRD phase | PRD features | Goal |
|-------------|-----------|--------------|------|
| **Phase 0** | 0 | — | Validate Decart cost & quality; no product UI |
| **Phase 1** | 1 (MVP) | F1, F2, F9 | Save from store + view list + affiliate (optional) |
| **Phase 2** | 2 | F3, F5, F6, F7 (partial) | Image try-on, try-on from URL, login & sync, web app |
| **Phase 3** | 3 | F4, F7 (full) | Realtime try-on (desktop), web app polish |
| **Phase 4** | 4 | F8 | Wardrobe + mix-and-match; optional mobile |

---

## Phase 0: Technical & price validation (gate)

**Purpose:** Confirm Decart Lucy is viable for Fitlist (quality + cost) before building extension, backend, or landing. No user-facing product.

**PRD:** Phase 0 (technical validation only). No feature IDs; this is pre-product.

### 0.1 Image try-on (Lucy Pro I2I)

- **Build:** Minimal app (single HTML page or tiny Vite/React app):
  - Input: user photo (upload or paste) + garment description (text) or garment image.
  - Call Decart Process API [`/v1/generate/lucy-pro-i2i`](https://docs.platform.decart.ai/api-reference/generate-lucy-pro-i2i) (direct from a small backend proxy that holds API key, or local-only with key in env).
  - Output: display result image; note resolution (480p vs 720p).
- **Validate:** Quality of “outfit swap” (pose/identity preserved? garment recognizable?). Latency acceptable?
- **Cost:** Confirm **$0.01** (480p) / **$0.02** (720p) per image. Run 10–20 inferences; compare to [COST-MODEL.md](COST-MODEL.md).

**Deliverable:** Working image try-on prototype; go/no-go on quality; confirmed cost per inference.

### 0.2 Realtime try-on (optional in Phase 0)

- **Build:** Same or separate minimal page: camera → Decart Realtime (e.g. `lucy_v2v_720p_rt`) with a garment prompt; show live output. Use client token from a minimal backend (e.g. one serverless function or small Node route that calls `client.tokens.create()`).
- **Validate:** Latency, stability, quality of “change shirt” style prompts. Mobile browser support if relevant later.
- **Cost:** Confirm **$0.01/sec** (base) or **$0.05/sec** (V2); e.g. 60 sec = $0.60 or $3.00. See [COST-MODEL.md](COST-MODEL.md).

**Deliverable:** Optional Realtime prototype; notes on viability for desktop/mobile; confirmed per-second cost.

### 0.3 Gate for Phase 1

- **Go:** Image try-on quality and cost are acceptable; decision to ship MVP with or without try-on in v1.
- **No-go:** Iterate on prompts/model or defer try-on; still ship Phase 1 (save + list only).

---

## Phase 1: MVP — Save & organize (extension)

**Purpose:** Ship the first value: save products from any store and view one list. Optional: affiliate links. Optional: single image try-on (if Phase 0 passed and you want it in v1).

**PRD features:** **F1** (Save product from store), **F2** (View and open saved list), **F9** (Affiliate links — if negotiated).

### 1.1 Extension shell

- **Build:** Manifest V3; side panel (or popup); service worker; storage (e.g. `chrome.storage.local`).
- **UI:** Layout per [ui-ref/](ui-ref/): header, left sidebar (e.g. “Wish list” active), main area as grid. Empty state when no items.
- **Storage schema:** List of items: `{ id, imageUrl, title, price, productUrl, domain, addedAt }`. No login in MVP.
- **PRD:** Supports F1 (REQ-F1.4), F2 (REQ-F2.1, REQ-F2.3). Tests: T-F2.3 (empty state).

**Deliverable:** Extension loads; side panel opens; list read/write from storage.

### 1.2 Product capture (content script)

- **Build:** Content script on 1–2 host patterns (e.g. Shopify product pages, Amazon). Extract product URL, image URL, title, price (when available). One action: “Add to Fitlist” (injected button or via side panel “Add current page”).
- **PRD:** F1 — REQ-F1.1, REQ-F1.2, REQ-F1.3, REQ-F1.4. Tests: T-F1.1, T-F1.2, T-F1.3.

**Deliverable:** On a test product page, user adds item; item appears in list with correct data; list persists.

### 1.3 List view & click-through

- **Build:** Side panel (or single web page) lists saved items: thumbnail, title, price, link. Click item → open product URL in new tab. If affiliate negotiated, use affiliate URL (REQ-F9.1).
- **PRD:** F2 — REQ-F2.1, REQ-F2.2. F9 — REQ-F9.1, REQ-F9.2 (optional). Tests: T-F2.1, T-F2.2, T-F9.1, T-F9.2.

**Deliverable:** User sees list; click-through goes to product (or affiliate) page.

### 1.4 Landing page (v1)

- **Build:** Single-page landing per [LANDING-PAGE.md](LANDING-PAGE.md): hero (“Save from any store”), 3 steps, CTA (“Get the extension” or waitlist). Deploy on Vercel or Hetzner (static).
- **Deliverable:** Live landing; clear path to install or join waitlist.

**Phase 1 summary:** MVP shippable: collect + organize + optional affiliate + optional landing. Try-on only if Phase 0 passed and you include it in v1 (then see Phase 2.1–2.2).

---

## Phase 2: Try-on + backend + account

**Purpose:** Image try-on (from list or from URL), backend for Decart proxy (and optional auth), login & sync, web app for list + try-on.

**PRD features:** **F3** (Image try-on), **F5** (Try-on from URL), **F6** (Login & sync), **F7** (Web app — list + try-on).

### 2.1 Backend (Decart proxy + optional auth)

- **Build:** Backend (Vercel serverless or Hetzner Node):
  - **Decart proxy:** POST endpoint (e.g. `/api/try-on`) — accepts user photo + garment description (and optional garment image); calls Decart Lucy Pro I2I; returns result image. Auth optional (e.g. API key or session).
  - **Realtime token (for Phase 3):** POST `/api/realtime-token` → create client token; return to client.
  - **Auth (if doing F6):** Signup/login (email+password or OAuth); issue session or JWT.
  - **Fitlist API (if doing F6/F7):** Wishlist CRUD (and image storage if needed); per-user when logged in.
- **PRD:** Unblocks F3, F5, F4 (later). When auth/API added: F6, F7.

**Deliverable:** Backend deployed; `/api/try-on` working; optional auth + Fitlist API.

### 2.2 Image try-on in extension (and/or web)

- **Build:** In extension: “Try on” tab or flow. User selects list item (or pastes URL — F5); provides user photo (upload or one-frame camera); request to backend `/api/try-on`; display result; “Save image” / “Try another.” If try-on from URL (F5): accept product URL or image; scrape or use image; same try-on flow; optional “Save to Fitlist.”
- **PRD:** F3 — REQ-F3.1, REQ-F3.2, REQ-F3.3, REQ-F3.4. F5 — REQ-F5.1, REQ-F5.2, REQ-F5.3. Tests: T-F3.1, T-F3.2, T-F3.3, T-F5.1, T-F5.2.

**Deliverable:** User can try on from list or from URL; result shown and saveable; cost per request known.

### 2.3 Login & sync (extension + backend)

- **Build:** Extension: login/signup UI (or link to web); store session/JWT; when logged in, sync list to backend (Fitlist API). Offline: local cache; sync when online. Web app: same auth; load list from API.
- **PRD:** F6 — REQ-F6.1, REQ-F6.2, REQ-F6.3. Tests: T-F6.1, T-F6.2.

**Deliverable:** User can log in; list syncs between extension and backend; extension works offline with cache.

### 2.4 Web app (list + try-on)

- **Build:** Web app (same stack as landing or separate): login; list view (same as extension); add/edit/delete items; link to product (affiliate); “Try on” using same backend (upload selfie or webcam frame).
- **PRD:** F7 — REQ-F7.1, REQ-F7.2, REQ-F7.3. Tests: T-F7.1, T-F7.2.

**Deliverable:** User can manage Fitlist and run image try-on from the web; data matches extension when logged in.

**Phase 2 summary:** Image try-on live; backend in place; optional account and web app; Realtime and wardrobe still out of scope.

---

## Phase 3: Realtime try-on + web polish

**Purpose:** Live camera try-on (desktop-first); full web app experience; Realtime cost/quality already validated in Phase 0.

**PRD features:** **F4** (Realtime try-on), **F7** (full).

### 3.1 Realtime try-on (desktop)

- **Build:** Try-on in dedicated tab (or full-page in web): camera → Decart Realtime (Lucy); get client token from backend; show live output; garment prompt or reference image; optional “switch garment” (setPrompt/setImage); screenshot/save. Cap or meter usage (e.g. per-second cost).
- **PRD:** F4 — REQ-F4.1, REQ-F4.2, REQ-F4.3. Tests: T-F4.1, T-F4.2, T-F4.3.

**Deliverable:** User can do live try-on from extension or web; usage/cost visible or capped.

### 3.2 Web app polish

- **Build:** UI per [ui-ref/](ui-ref/): sidebar states, grid, detail modal; error handling; performance.
- **PRD:** F7 (full). Tests: T-F7.1, T-F7.2.

**Phase 3 summary:** Realtime try-on shipped (desktop); web app at “full” scope; mobile and wardrobe next.

---

## Phase 4: Wardrobe + optional mobile

**Purpose:** Users add their own clothes; use in try-on and mix-and-match. Optional: mobile (PWA or native) for wardrobe capture and selfie try-on.

**PRD features:** **F8** (Wardrobe).

### 4.1 Wardrobe (add, edit, use in try-on)

- **Build:** Backend: wardrobe CRUD + image storage. Extension/web: “My wardrobe” — add item (upload or camera); name, category, optional sale price; list and edit/delete; use wardrobe item in image and Realtime try-on (prompt or reference image). Mix-and-match: e.g. top from wardrobe + bottom from list.
- **PRD:** F8 — REQ-F8.1, REQ-F8.2, REQ-F8.3. Tests: T-F8.1, T-F8.2.

**Deliverable:** Wardrobe items can be added, edited, and used in try-on; mix-and-match supported.

### 4.2 Mobile (optional)

- **Build:** PWA or native app: auth; camera to photograph wardrobe; add to wardrobe; list view (wardrobe + wish list); selfie try-on (image try-on via backend). Realtime on mobile only if validated in Phase 0.
- **PRD:** Same F8 + F3/F4 as appropriate; mobile-specific flows.

**Phase 4 summary:** Wardrobe and mix-and-match live; optional mobile for wardrobe + selfie try-on.

---

## Dependency overview

```
Phase 0 (validation)
    ↓
Phase 1 (extension: save + list + affiliate + landing)
    ↓
Phase 2 (backend + image try-on + login/sync + web app)
    ↓
Phase 3 (Realtime try-on + web polish)
    ↓
Phase 4 (wardrobe + optional mobile)
```

- **Phase 1** does not depend on Phase 0 for “save + list”; only try-on in v1 depends on Phase 0.
- **Phase 2** backend is required for any try-on (image); auth/API required for F6/F7.
- **Phase 3** Realtime depends on Phase 0 Realtime validation and Phase 2 backend (token endpoint).
- **Phase 4** wardrobe depends on Phase 2 backend (API + storage) and try-on flows (F3/F4).

---

## Test and acceptance (PRD references)

For each phase, acceptance = all relevant **PRD tests** for the features in that phase:

| Phase | PRD tests |
|-------|-----------|
| Phase 0 | N/A (validation only) |
| Phase 1 | T-F1.1, T-F1.2, T-F1.3, T-F2.1, T-F2.2, T-F2.3, T-F9.1, T-F9.2 (if F9 in scope) |
| Phase 2 | T-F3.1, T-F3.2, T-F3.3, T-F5.1, T-F5.2, T-F6.1, T-F6.2, T-F7.1, T-F7.2 |
| Phase 3 | T-F4.1, T-F4.2, T-F4.3; F7 polish |
| Phase 4 | T-F8.1, T-F8.2 |

Full requirement and test text: [PRD.md](PRD.md).

---

## References

- [PRD.md](PRD.md) — Features F1–F9, requirements, tests, phase summary
- [COST-MODEL.md](COST-MODEL.md) — Decart pricing, Vercel vs Hetzner
- [LANDING-PAGE.md](LANDING-PAGE.md) — v1 landing
- [ui-ref/](ui-ref/) — UI reference for extension and app
- Decart: [Pricing](https://docs.platform.decart.ai/getting-started/pricing), [Image Editing](https://docs.platform.decart.ai/models/image/image-editing), [Realtime Video Editing](https://docs.platform.decart.ai/models/realtime/video-editing)
