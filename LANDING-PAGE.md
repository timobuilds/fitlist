# Fitlist — Landing page (v1)

**Purpose:** First-version landing for the MVP. Snappy, minimal scroll, Supreme-style (bold, clean, one accent). One clear promise: save and organize finds from any store.

**Use this file as:** Copy and structure for a single-page HTML (or React/Next) landing. Implement with one strong typeface, dark or light background, minimal body text.

---

## Meta

- **Title:** Fitlist — Save from any store
- **Description:** Save clothes and gear from any store. One list. One click. Try on with AI when you’re ready.
- **OG image:** Optional: simple wordmark or product screenshot.

---

## Structure (top to bottom)

### 1. Hero

**Headline (H1):**  
Save from any store.

**Subline (optional):**  
One list. One click. Try on with AI when you’re ready.

**CTA:**  
[Get the extension] — primary button (links to Chrome Web Store or waitlist)

**Visual:** Optional: short loop of “Add to Fitlist” on a product page → item in list. Or static screenshot of side panel with 3–4 items.

---

### 2. How it works (3 steps)

Minimal copy. No long paragraphs.

**Step 1**  
Install the extension.

**Step 2**  
Click “Add to Fitlist” on any product. Shopify, Amazon, anywhere.

**Step 3**  
See everything in one place. Click through to buy. Try on with AI when you want.

**CTA (repeat):**  
[Get the extension]

---

### 3. Social proof / waitlist (optional)

**Line:**  
New here? Join the list. We’ll tell you when the extension drops.

**Input:** Email (single field)  
**Button:** [Notify me]

**Note:** If extension isn’t live yet, this is the main CTA. If live, primary CTA = “Get the extension.”

---

### 4. Footer

**Line 1:** Fitlist · Save from any store  
**Line 2 (optional):** [Privacy](/) · [Terms](/)

No nav bar. No extra sections. One scroll, one message.

---

## Tone

- Short sentences.
- No hype (“revolutionary”, “game-changing”).
- Confident, minimal. Supreme-style: bold statement, little explanation.
- “Save from any store” = main promise. “Try on with AI” = secondary, “when you’re ready.”

---

## Design notes (for implementation)

- **Layout:** Single column, center-aligned. Generous whitespace.
- **Type:** One bold sans (e.g. Helvetica Neue, Inter, or a condensed sans). Large H1; body small or same weight.
- **Color:** Either (a) black background, white text, one accent (e.g. white or single color for CTA), or (b) white background, black text, one accent. Avoid gradients and multiple colors.
- **CTA button:** Full contrast (e.g. white on black or black on white). No pill shape required; rectangle is fine.
- **No sidebar.** No sticky nav. Optional: minimal header with “Fitlist” wordmark and “Get the extension” link.
- **Mobile:** Same structure; stack steps; CTA full-width or centered.

---

## Copy checklist (for build)

- [ ] H1: “Save from any store.”
- [ ] Subline: “One list. One click. Try on with AI when you’re ready.”
- [ ] CTA: “Get the extension” (or “Notify me” if waitlist).
- [ ] Step 1: “Install the extension.”
- [ ] Step 2: “Click ‘Add to Fitlist’ on any product. Shopify, Amazon, anywhere.”
- [ ] Step 3: “See everything in one place. Click through to buy. Try on with AI when you want.”
- [ ] Waitlist line: “New here? Join the list. We’ll tell you when the extension drops.”
- [ ] Footer: “Fitlist · Save from any store”

---

## References

- [PRD.md](PRD.md) — Product scope and MVP
- [BUILD-OUT-PLAN.md](BUILD-OUT-PLAN.md) — Build sequence and tech roadmap
- [COST-MODEL.md](COST-MODEL.md) — Pricing and infra
- UI ref: [ui-ref/](ui-ref/) for Fitlist app UI (sidebar, grid); landing is separate, minimal.
