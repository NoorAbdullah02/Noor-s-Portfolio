import { readFile } from "fs/promises";
import { createPageRenderer } from "./lib/pageMeta.js";
import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";
import express from "express";
import cors from "cors";
import compression from "compression";
import rateLimit from "express-rate-limit";

import githubRoutes from "./routes/github.js";
import contactRoutes from "./routes/contact.js";
import visitRoutes from "./routes/visit.js";
import adminRoutes from "./routes/admin.js";
import chatRoutes from "./routes/chat.js";
import { initDatabase, hasDatabase } from "./lib/db.js";
import { startBriefingScheduler } from "./lib/insights.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

// Trust exactly one hop (the hosting platform's own load balancer/proxy) so
// req.ip reflects the real client IP without letting clients spoof X-Forwarded-For.
app.set("trust proxy", 1);

const clientDist = path.join(__dirname, "../../frontend/dist");
// Serve the built frontend whenever it's present (production builds, or a
// local `npm run build`), regardless of how NODE_ENV happens to be set by
// the hosting platform — this is what makes "deploy the backend" also
// serve the latest frontend automatically.
const hasClientBuild = existsSync(path.join(clientDist, "index.html"));

// Baseline security headers (kept dependency-free; no CSP because the site loads
// Google Fonts and inline styles from Tailwind/Framer Motion).
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  });
  if (req.secure) res.set("Strict-Transport-Security", "max-age=15552000; includeSubDomains");
  if (req.path === "/admin" || req.path.startsWith("/admin/") || req.path.startsWith("/api/")) {
    res.set("X-Robots-Tag", "noindex, nofollow");
  }
  next();
});

app.use(compression());
app.use(express.json({ limit: "100kb" }));

if (!hasClientBuild) {
  app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
}

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many messages sent. Please try again later." },
});

const visitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
});

const adminLoginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many attempts. Please try again later." },
});

const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 400,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests. Please slow down." },
});

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many chat requests. Please wait a moment." },
});

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/github", githubRoutes);
app.use("/api/contact", contactLimiter, contactRoutes);
app.use("/api/visit", visitLimiter, visitRoutes);
app.use("/api/admin/login", adminLoginLimiter);
app.use("/api/admin", adminLimiter, adminRoutes);
app.use("/api/chat", chatLimiter, chatRoutes);

app.use("/api", (req, res) => res.status(404).json({ message: "Not found" }));

app.use("/api", (err, req, res, next) => {
  if (res.headersSent) return next(err);
  console.error(`API error on ${req.method} ${req.originalUrl}:`, err.message);
  res.status(err.status === 400 ? 400 : 500).json({ message: "Something went wrong on the server. Please try again." });
});

if (hasClientBuild) {
  // Vite fingerprints everything in /assets, so it can be cached for a year;
  // other files (images, CV) get a shorter cache and index.html is never cached.
  app.use(
    express.static(clientDist, {
      index: false,
      setHeaders(res, filePath) {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        } else if (filePath.endsWith(".html")) {
          res.setHeader("Cache-Control", "no-cache");
        } else {
          res.setHeader("Cache-Control", "public, max-age=86400");
        }
      },
    })
  );
  // Built in the background; until then (or if it fails) every path gets the default page.
  let renderPage = () => null;
  readFile(path.join(clientDist, "index.html"), "utf8")
    .then(createPageRenderer)
    .then((render) => { renderPage = render; })
    .catch((err) => console.error("Per-page meta tags unavailable:", err.message));

  // A file that an older deploy had is gone: say so, rather than answering with the page.
  app.use("/assets", (req, res) => res.status(404).set("Cache-Control", "no-store").type("txt").send("Not found"));

  app.get(/^(?!\/api).*/, (req, res) => {
    res.set("Cache-Control", "no-cache");
    const html = renderPage(req.path);
    if (html) return res.type("html").send(html);
    res.sendFile("index.html", { root: clientDist });
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} (${hasClientBuild ? "serving built frontend" : "API only — run the Vite dev server separately"})`);
  if (hasDatabase()) {
    initDatabase().catch((err) => console.error("Postgres connection failed:", err.message));
  } else {
    console.warn("DATABASE_URL not set — using local JSON files for storage.");
  }
  startBriefingScheduler();
});
