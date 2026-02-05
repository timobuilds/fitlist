/**
 * Phase 0 prototype backend: proxies image try-on to Decart Lucy Pro I2I.
 * Keeps DECART_API_KEY server-side. Single route: POST /api/try-on
 */
import "dotenv/config";
import express from "express";
import http from "http";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

const DECART_API_KEY = process.env.DECART_API_KEY;
const DECART_I2I_URL = "https://api.decart.ai/v1/generate/lucy-pro-i2i";

// Health check: confirms server is running (open http://localhost:PORT/api/health)
app.get("/api/health", (req, res) => {
  const port = req.socket?.server?.address?.()?.port ?? PORT;
  res.json({
    ok: true,
    decartConfigured: !!DECART_API_KEY,
    port,
    url: `http://localhost:${port}`,
  });
});

if (!DECART_API_KEY) {
  console.warn("Missing DECART_API_KEY. Set it in .env to use /api/try-on.");
}

app.post("/api/try-on", upload.single("photo"), async (req, res) => {
  if (!DECART_API_KEY) {
    return res.status(503).json({ error: "Server missing DECART_API_KEY" });
  }
  const prompt = req.body.prompt?.trim();
  const resolution = (req.body.resolution || "720p") === "480p" ? "480p" : "720p";
  if (!prompt) {
    return res.status(400).json({ error: "Missing prompt (garment description)" });
  }
  if (!req.file || !req.file.buffer) {
    return res.status(400).json({ error: "Missing photo file" });
  }

  try {
    // Use global FormData/Blob so Node fetch serializes multipart correctly (Decart was rejecting form-data pkg body)
    const form = new FormData();
    form.append("prompt", prompt);
    form.append("resolution", resolution);
    const blob = new Blob([req.file.buffer], { type: req.file.mimetype || "image/jpeg" });
    form.append("data", blob, req.file.originalname || "photo.jpg");

    const decartRes = await fetch(DECART_I2I_URL, {
      method: "POST",
      headers: {
        "X-API-KEY": DECART_API_KEY,
      },
      body: form,
    });

    if (!decartRes.ok) {
      const errText = await decartRes.text();
      console.error("Decart API error:", decartRes.status, errText);
      res.setHeader("Content-Type", "application/json");
      return res.status(decartRes.status).json({ error: errText });
    }

    const contentType = decartRes.headers.get("content-type") || "image/png";
    res.setHeader("Content-Type", contentType);
    res.setHeader("X-Resolution", resolution);
    res.setHeader("X-Cost-USD", resolution === "480p" ? "0.01" : "0.02");
    const buffer = Buffer.from(await decartRes.arrayBuffer());
    res.send(buffer);
  } catch (err) {
    console.error("Try-on error:", err);
    res.status(500).json({ error: err.message || "Try-on failed" });
  }
});

function tryListen(port) {
  const server = http.createServer(app);
  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.warn(`Port ${port} in use, trying ${port + 1}...`);
      tryListen(port + 1);
    } else {
      console.error("Server error:", err);
      process.exit(1);
    }
  });
  server.on("listening", () => {
    const actualPort = server.address().port;
    console.log(`Phase 0 prototype: http://localhost:${actualPort}`);
    console.log("  Health: http://localhost:" + actualPort + "/api/health");
    console.log("  Image try-on: upload photo + garment prompt → POST /api/try-on");
  });
  server.listen(port);
}

tryListen(PORT);
