# Phase 0 — Try-on validation prototype

Validate **Decart Lucy Pro I2I** for Fitlist: image try-on quality and cost before building the extension or backend.

See [BUILD-OUT-PLAN.md](../BUILD-OUT-PLAN.md) Phase 0 and [COST-MODEL.md](../COST-MODEL.md).

## What this does

- **0.1 Image try-on:** Upload a photo (person) + garment description → backend proxies to Decart `lucy-pro-i2i` → display result.
- **Cost:** 480p = $0.01/image, 720p = $0.02/image (confirm against your Decart usage).

## Run locally

1. **API key:** Get a key at [platform.decart.ai](https://platform.decart.ai). Copy `.env.example` to `.env` and set `DECART_API_KEY=your-key`.

2. **Install and start** (in your own terminal):
   ```bash
   cd phase0-prototype
   npm install
   npm start
   ```
   You should see: `Phase 0 prototype: http://localhost:3000`

3. **Check the server:** Open http://localhost:3000/api/health — you should see `{"ok":true,"decartConfigured":true,"port":3000}`.

4. **Open the app:** [http://localhost:3000](http://localhost:3000). Upload a photo, enter a garment prompt (e.g. “Change the shirt to a red blazer”), choose 480p or 720p, click **Try on**.

### Troubleshooting

- **"This page isn't working" / "localhost unable to handle this request"** — The Node server is not running. Run `npm start` in a terminal on your machine (Terminal.app, iTerm, or Cursor's integrated terminal).
- **Port 3000 in use?** Set `PORT=3001` in `.env`, then open http://localhost:3001.
- **Try-on returns an error** — The red message on the page shows the server/Decart response. Check that `DECART_API_KEY` in `.env` is correct and has credits.

## Validation checklist (Phase 0.3 gate)

- [ ] **Quality:** Pose and identity preserved? Garment change recognizable and plausible?
- [ ] **Latency:** Time to first result acceptable for a “try-on” flow?
- [ ] **Cost:** Run 10–20 inferences; confirm $0.01 (480p) / $0.02 (720p) per image in Decart dashboard.
- [ ] **Go/no-go:** Proceed to Phase 1 with or without try-on in MVP.

## Realtime (Phase 0.2, optional)

Realtime try-on (camera → live stream) is not included in this repo yet. To add it:

- Backend: `POST /api/realtime-token` that uses `@decartai/sdk` and `client.tokens.create()`.
- Frontend: Page that gets token, uses `getUserMedia` + Decart Realtime SDK, displays stream. See [Decart Realtime docs](https://docs.platform.decart.ai/sdks/javascript-realtime).

Cost: $0.01/sec (base) or $0.05/sec (V2 with image reference).
