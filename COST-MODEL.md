# Fitlist — Cost model

Cost assumptions for Fitlist MVP and scale: Decart API (try-on), infrastructure (Vercel vs Hetzner VPS), and a simple business-model view. All figures are approximate; validate with current vendor pricing before committing.

---

## 1. Decart API pricing

**Source:** [Decart Pricing — docs.platform.decart.ai](https://docs.platform.decart.ai/getting-started/pricing)

Pay-as-you-go. No subscriptions or minimums. Image = per generation; video/realtime = per second.

### Image models (try-on: Lucy Pro I2I)

| Model | Type | 480p | 720p | Use in Fitlist |
|-------|------|------|------|-----------------|
| **Lucy Pro I2I** | Image editing | $0.01/image | $0.02/image | Single-photo try-on |

- **Fitlist image try-on:** 1 inference = 1 user photo + garment prompt (and optional ref image).  
- **Cost per try-on:** **$0.01** (480p) or **$0.02** (720p).

**Reference:** [Image Editing — Decart](https://docs.platform.decart.ai/models/image/image-editing), [Generate Lucy Pro I2I API](https://docs.platform.decart.ai/api-reference/generate-lucy-pro-i2i).

### Realtime models (live try-on, later)

| Model | Type | 720p | Use in Fitlist |
|-------|------|------|-----------------|
| **Video Editing** | Realtime video editing | $0.01/sec | Live camera try-on (base) |
| **Video Editing V2** | Realtime + image reference | $0.05/sec | Live try-on with garment image |

- **Fitlist realtime:** e.g. 60 sec session = **$0.60** (base) or **$3.00** (V2 with ref).  
- Realtime is **not in MVP**; validate after image try-on.

**Reference:** [Realtime Video Editing — Decart](https://docs.platform.decart.ai/models/realtime/video-editing), [Realtime Overview](https://docs.platform.decart.ai/models/realtime/overview).

### Other links

- [Decart Platform](https://platform.decart.ai) — signup, dashboard, API key  
- [Decart API — Getting started](https://docs.platform.decart.ai/getting-started/overview)  
- [Decart Pricing (full)](https://docs.platform.decart.ai/getting-started/pricing)  
- [FAQ](https://docs.platform.decart.ai/resources/faq)

---

## 2. Infrastructure: Vercel vs Hetzner VPS

Comparison for running Fitlist: landing page + small backend (API, auth, Decart proxy). Both are viable; choice depends on whether you prefer managed (Vercel) or fixed-cost, full-control (Hetzner).

### Vercel

| Item | Detail | Reference |
|------|--------|-----------|
| **What it is** | Managed frontend + serverless functions (Node, etc.). Deploy via Git or CLI. | [Vercel](https://vercel.com) |
| **Pricing** | Free tier (hobby); Pro ~$20/mo per member; usage-based for serverless invocations, bandwidth. | [Vercel Pricing](https://vercel.com/pricing) |
| **Fitlist use** | Host landing (static or Next/React). API routes for auth, list CRUD, Decart proxy, Realtime token. No server to maintain. | — |
| **SSL** | Automatic (they issue and renew). | — |
| **Scaling** | Automatic; you pay for usage. | — |
| **Rough monthly cost (MVP)** | $0 (hobby) or ~$20 (Pro). Serverless cost grows with try-on volume (invocations + bandwidth). | — |

**Links:**

- [Vercel](https://vercel.com)  
- [Vercel Pricing](https://vercel.com/pricing)  
- [Vercel Docs](https://vercel.com/docs)

### Hetzner VPS (or “server”)

| Item | Detail | Reference |
|------|--------|-----------|
| **What it is** | Virtual private server. You get a Linux box; you install Nginx, Node, etc. SSH in (e.g. with [Termius](https://termius.com)). | [Hetzner Cloud](https://www.hetzner.com/cloud) |
| **Pricing** | CX22/cpx11 tier ~€4–5/mo (or similar); fixed monthly. | [Hetzner Pricing](https://www.hetzner.com/cloud#pricing) |
| **Fitlist use** | One server: Nginx (static landing + reverse proxy) + Node (or similar) API for auth, list CRUD, Decart proxy, Realtime token. “Code on the server” workflow: edit files via SSH + Cursor/Claude Code, refresh browser. | — |
| **SSL** | You (or AI) set up e.g. Certbot/Let’s Encrypt. | — |
| **Scaling** | Manual: bigger box or more servers. | — |
| **Rough monthly cost (MVP)** | ~€4–6/mo (~$5–7) fixed. | — |

**Links:**

- [Hetzner Cloud](https://www.hetzner.com/cloud)  
- [Hetzner Cloud Pricing](https://www.hetzner.com/cloud#pricing)  
- [Hetzner Docs](https://docs.hetzner.com)  
- [Termius](https://termius.com) — SSH client  
- [DigitalOcean Droplets](https://www.digitalocean.com/pricing/droplets) — alternative (~$6/mo basic droplet)

### Side-by-side (MVP)

| | Vercel | Hetzner VPS |
|--|--------|--------------|
| **Monthly cost (MVP)** | $0–20 + usage | ~$5–7 fixed |
| **Deploy model** | Git push → build → deploy | SSH, edit on server, no pipeline |
| **SSL** | Automatic | You set up (e.g. Certbot) |
| **Ops** | None (managed) | You manage OS, Nginx, process manager, backups |
| **Scaling** | Automatic (pay per use) | Manual (upgrade or add servers) |
| **Best for** | No server admin; Git-based workflow | Fixed cost; “code on server” workflow; full control |

---

## 3. Fitlist cost per user (illustrative)

**Assumptions:**

- **Image try-on only in MVP:** Lucy Pro I2I at 720p = **$0.02** per try-on.
- **Realtime:** Not in MVP; when used, assume $0.01/sec (base model).
- **Infrastructure:** Either Vercel (usage-based) or Hetzner ~$5–7/mo fixed. Dominant variable cost is Decart, not hosting.

**Per-user (MVP, image try-on):**

| Scenario | Try-ons/month | Decart cost/user/mo |
|----------|----------------|---------------------|
| Light | 5 | $0.10 |
| Medium | 20 | $0.40 |
| Heavy | 50 | $1.00 |

**Free tier (e.g. 5 free try-ons):** 5 × $0.02 = **$0.10** one-time Decart cost per user who uses all five.

**Realtime (later):** 1 min session = $0.60 (base) or $3.00 (V2). Cap or monetize (e.g. premium) to avoid runaway cost.

---

## 4. Business model (high level)

- **Revenue (v1):** Affiliate from product links (negotiate with Shopify, Amazon, etc.). Revenue per click or per purchase.
- **Costs:** Decart (per try-on) + infrastructure (Vercel or Hetzner).
- **Target:** Affiliate revenue per converting user > Decart cost for free try-ons + infra. Example: 5 free try-ons = $0.10; if affiliate yields $0.50+ per converting user and conversion rate is reasonable, model works. Track: try-ons per user, clicks to retailer, conversions.
- **Later:** Paid try-ons (e.g. after N free), subscription, or Realtime as premium.

---

## 5. Reference links (summary)

**Decart**

- [Pricing](https://docs.platform.decart.ai/getting-started/pricing)  
- [Platform (signup)](https://platform.decart.ai)  
- [Image Editing (Lucy Pro I2I)](https://docs.platform.decart.ai/models/image/image-editing)  
- [Realtime Video Editing](https://docs.platform.decart.ai/models/realtime/video-editing)  
- [API Reference — Generate Lucy Pro I2I](https://docs.platform.decart.ai/api-reference/generate-lucy-pro-i2i)

**Infrastructure**

- [Vercel](https://vercel.com) · [Vercel Pricing](https://vercel.com/pricing)  
- [Hetzner Cloud](https://www.hetzner.com/cloud) · [Hetzner Pricing](https://www.hetzner.com/cloud#pricing)  
- [DigitalOcean Droplets](https://www.digitalocean.com/pricing/droplets)  
- [Termius](https://termius.com)

**Fitlist**

- [PRD.md](PRD.md)  
- [BUILD-OUT-PLAN.md](BUILD-OUT-PLAN.md)  
- [LANDING-PAGE.md](LANDING-PAGE.md)
