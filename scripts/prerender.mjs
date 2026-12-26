import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(distDir, "ssr");

await build({
  root: rootDir,
  logLevel: "silent",
  build: {
    ssr: path.join(rootDir, "src/entry-server.jsx"),
    outDir: ssrDir,
    emptyOutDir: true,
  },
});

const serverEntry = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
const { render } = await import(serverEntry);

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

// Prerender "/"
const homeHtml = render("/");
const outHome = template.replace('<div id="root"></div>', `<div id="root">${homeHtml}</div>`);
fs.writeFileSync(path.join(distDir, "index.html"), outHome, "utf8");

// Prerender "/privacy"
const privacyHtml = render("/privacy");
const privacyTitle = "Privacy Policy | Jeevan Jyotii Foundation, Meerut";
const privacyDesc =
  "Read the confidentiality and privacy policy of Jeevan Jyotii Foundation Nasha Mukti Kendra in Meerut, Uttar Pradesh.";
const privacyUrl = "https://www.jeevanjyotii.in/privacy";

let outPrivacy = template
  .replace('<div id="root"></div>', `<div id="root">${privacyHtml}</div>`)
  .replace(/<title>.*?<\/title>/, `<title>${privacyTitle}</title>`)
  .replace(
    /<meta name="description" content=".*?" \/>/,
    `<meta name="description" content="${privacyDesc}" />`,
  )
  .replace(
    /<link rel="canonical" href=".*?" \/>/,
    `<link rel="canonical" href="${privacyUrl}" />`,
  )
  .replace(
    /<meta property="og:title" content=".*?" \/>/,
    `<meta property="og:title" content="${privacyTitle}" />`,
  )
  .replace(
    /<meta property="og:description" content=".*?" \/>/,
    `<meta property="og:description" content="${privacyDesc}" />`,
  )
  .replace(
    /<meta property="og:url" content=".*?" \/>/,
    `<meta property="og:url" content="${privacyUrl}" />`,
  )
  .replace(
    /<meta name="twitter:title" content=".*?" \/>/,
    `<meta name="twitter:title" content="${privacyTitle}" />`,
  )
  .replace(
    /<meta name="twitter:description" content=".*?" \/>/,
    `<meta name="twitter:description" content="${privacyDesc}" />`,
  );

fs.mkdirSync(path.join(distDir, "privacy"), { recursive: true });
fs.writeFileSync(path.join(distDir, "privacy", "index.html"), outPrivacy, "utf8");

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log("Prerendered / and /privacy into dist/");
