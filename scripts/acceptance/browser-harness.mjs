import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { sourceDigest } from "./foundation-source.mjs";

export async function createAcceptanceRun(out) {
  await mkdir(out, { recursive: true });
  const fingerprint = await sourceDigest();
  const saveReport = (report) =>
    writeFile(
      resolve(out, "report.json"),
      JSON.stringify(report, null, 2) + "\n",
    );
  await saveReport({
    status: "running",
    sourceDigest: fingerprint,
    generatedAt: new Date().toISOString(),
  });
  const browser = await chromium.launch({
    channel: process.env.DS_BROWSER_CHANNEL || undefined,
  });
  return { fingerprint, browser, saveReport };
}

export async function createAcceptancePage(
  browser,
  base,
  width,
  readySelector,
) {
  const page = await browser.newPage({
    viewport: { width, height: 1100 },
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultNavigationTimeout(120000);
  await page.goto(base);
  await page.locator(readySelector).waitFor();
  await page.waitForFunction(
    () =>
      document.documentElement.classList.contains("density-default") &&
      document.documentElement.classList.contains("vx-font-default"),
  );
  return { page, errors };
}
