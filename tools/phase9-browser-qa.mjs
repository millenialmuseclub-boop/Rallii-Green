import { chromium } from "file:///C:/Users/Jordann%20Lopez/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs";
import { mkdir } from "node:fs/promises";

await mkdir("artifacts/phase9", { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const baseUrl = process.env.QA_BASE_URL ?? "http://localhost:3011";
const report = [];
for (const width of [390, 768, 1024, 1440]) {
  const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 } });
  const errors = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 20000 });
  await page.waitForTimeout(700);
  const home = await page.evaluate(() => ({ title: document.title, body: document.body.innerText.length, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth, catalogueTop: Math.round(document.querySelector("#catalogue")?.getBoundingClientRect().top ?? -1), showAll: /show all/i.test(document.body.innerText), pagination: document.querySelectorAll(".catalogue-pagination button").length, photos: document.querySelectorAll("img.course-photo").length, overlays: document.querySelectorAll("[data-nextjs-dialog]").length }));
  await page.screenshot({ path: `artifacts/phase9/discover-${width}.png`, fullPage: true });
  await page.goto(`${baseUrl}/map`, { waitUntil: "domcontentloaded", timeout: 20000 });
  await page.waitForTimeout(1200);
  const map = await page.evaluate(() => ({ body: document.body.innerText.length, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth, canvas: document.querySelectorAll(".maplibregl-canvas").length, clusters: document.querySelectorAll(".maplibregl-canvas").length ? "rendered" : "unavailable", accessibleList: document.querySelectorAll(".map-course-list article").length, resultText: document.querySelector(".map-controls p")?.textContent, overlays: document.querySelectorAll("[data-nextjs-dialog]").length }));
  await page.screenshot({ path: `artifacts/phase9/map-${width}.png`, fullPage: false });
  report.push({ width, home, map, errors: [...new Set(errors)] });
  await page.close();
}
await browser.close();
console.log(JSON.stringify(report, null, 2));
