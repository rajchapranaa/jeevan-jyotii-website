import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, "..", "dist");
const app = express();
app.use(express.json({ limit: "10kb" }));

const PHONE_RE = /^(\+91[\s-]?)?[6-9]\d{9}$/;

// Optional lead capture. Leads are written to leads.jsonl (contains personal data:
// protect this file, or replace with email/CRM delivery).
app.post("/api/contact", (req, res) => {
  const b = req.body || {};
  if (b.website) return res.json({ ok: true }); // honeypot
  const name = String(b.name || "").trim();
  const phone = String(b.phone || "").trim();
  if (name.length < 2 || !PHONE_RE.test(phone)) {
    return res.status(400).json({ ok: false, error: "Invalid name or phone number." });
  }
  const lead = {
    at: new Date().toISOString(),
    name: name.slice(0, 100),
    phone,
    city: String(b.city || "").slice(0, 80),
    type: String(b.type || "").slice(0, 60),
    message: String(b.message || "").slice(0, 1000),
  };
  fs.appendFile(path.join(__dirname, "leads.jsonl"), JSON.stringify(lead) + "\n", (err) => {
    if (err) return res.status(500).json({ ok: false, error: "Could not save request." });
    res.json({ ok: true });
  });
});

app.use(express.static(dist, { maxAge: "7d", index: false }));
app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));