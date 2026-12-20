// End-to-end verification in headless Chromium. Usage: node scripts/verify.mjs [baseUrl]
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.argv[2] ?? "http://127.0.0.1:5173/";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = process.env.ARTIFACTS ?? path.join(ROOT, "artifacts");
const VIDEO_DIR = "/tmp/astra-review-video";
fs.mkdirSync(OUT, { recursive: true });
fs.rmSync(VIDEO_DIR, { recursive: true, force: true });

const SLUGS = [
  "01-designing-an-ai-product-demo",
  "02-we-were-timing-the-caller",
  "03-how-much-space-should-an-ai-guide-take-up",
  "04-one-conversation-multiple-interfaces",
];
const VARIANTS = ["v1", "v2", "v3", "v4"];
const WINNERS = {
  "01-designing-an-ai-product-demo": "v3",
  "02-we-were-timing-the-caller": "v2",
  "03-how-much-space-should-an-ai-guide-take-up": "v3",
  "04-one-conversation-multiple-interfaces": "v3",
};
const sessions = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/critique-sessions.json"), "utf8")).sessions;
const session2 = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/critique-session-2-variants.json"), "utf8"));

let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? "  ✓" : "  ✗"} ${msg}`);
  if (!ok) failures++;
};
const norm = (s) => s.replace(/\s+/g, " ").trim();

function plainBlocks(raw) {
  return raw
    .replace(/<!--[\s\S]*?-->/g, (m) => `\n\n${m}\n\n`)
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .flatMap((block) => {
      const comment = block.match(/^<!--([\s\S]*?)-->$/);
      if (comment) return comment[1].trim() ? [norm(comment[1])] : [];
      return block.split("\n").map((line) => line.trim()).filter(Boolean);
    })
    .flatMap((b) => {
      if (/^```/.test(b) || /^---+$/.test(b) || /^\|?\s*:?-{3,}/.test(b)) return [];
      if (b.startsWith("|")) {
        return b
          .split("|")
          .map((cell) => cell.trim())
          .filter(Boolean)
          .map((cell) =>
            norm(
              cell
                .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
                .replace(/\*\*([^*]+)\*\*/g, "$1")
                .replace(/(^|[^\w*])\*([^*]+)\*(?!\w)/g, "$1$2")
                .replace(/`([^`]+)`/g, "$1"),
            ),
          );
      }
      const c = b.match(/^<!--([\s\S]*?)-->$/);
      if (c) return [norm(c[1])];
      return [
        norm(
          b
            .replace(/^#{1,6}\s+/, "")
            .replace(/^>\s?/, "")
            .replace(/^[-*]\s+/, "")
            .replace(/^\d+\.\s+/, "")
            .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
            .replace(/\*\*([^*]+)\*\*/g, "$1")
            .replace(/(^|[^\w*])\*([^*]+)\*(?!\w)/g, "$1$2")
            .replace(/`([^`]+)`/g, "$1"),
        ),
      ];
    })
    .filter(Boolean);
}

function inOrder(haystack, blocks) {
  let pos = 0;
  const missing = [];
  for (const b of blocks) {
    const at = haystack.indexOf(b, pos);
    if (at === -1) missing.push(b.slice(0, 80));
    else pos = at + b.length;
  }
  return missing;
}

const OVERLAY = () => {
  const install = () => {
    if (document.getElementById("__cursor")) return;
    const c = document.createElement("div");
    c.id = "__cursor";
    c.style.cssText =
      "position:fixed;z-index:2147483647;left:0;top:0;width:18px;height:18px;margin:-3px 0 0 -3px;pointer-events:none;transition:transform .05s linear";
    c.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 18 18"><path d="M2 2l5.5 13 2-5.5 5.5-2z" fill="#171614" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>';
    document.documentElement.appendChild(c);
    window.addEventListener("mousemove", (e) => (c.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`), true);
    const label = document.createElement("div");
    label.style.cssText =
      "position:fixed;z-index:2147483647;left:50%;bottom:72px;transform:translateX(-50%);padding:6px 12px;border-radius:8px;background:rgba(23,22,20,.86);color:#fff;font:600 14px/1.2 system-ui;pointer-events:none;opacity:0;transition:opacity .15s";
    document.documentElement.appendChild(label);
    let t;
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.target instanceof HTMLInputElement && e.target.type === "password") return;
        const special = e.key === "Enter" || e.key === "Escape" || e.key.startsWith("Arrow") || e.metaKey || e.ctrlKey;
        if (!special || ["Control", "Meta", "Shift", "Alt"].includes(e.key)) return;
        const mods = `${e.ctrlKey ? "Ctrl " : ""}${e.metaKey ? "⌘ " : ""}${e.shiftKey ? "⇧ " : ""}`;
        const key = { Enter: "↵", Escape: "Esc", ArrowLeft: "←", ArrowRight: "→", ArrowUp: "↑", ArrowDown: "↓" }[e.key] ?? e.key;
        label.textContent = mods + key;
        label.style.opacity = "1";
        clearTimeout(t);
        t = setTimeout(() => (label.style.opacity = "0"), 1000);
      },
      true,
    );
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install);
  else install();
};

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  acceptDownloads: true,
  recordVideo: { dir: VIDEO_DIR, size: { width: 1440, height: 900 } },
});
await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: new URL(BASE).origin });
await context.addInitScript(OVERLAY);
const page = await context.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
page.on("response", (res) => {
  if (res.status() === 404 && res.url().startsWith(new URL(BASE).origin)) errors.push(`404 ${res.url()}`);
});

const go = async (slug, variant) => {
  const hash = variant ? `#/interact-ai/${slug}/${variant}` : `#/interact-ai/${slug}`;
  await page.goto(`${BASE}${hash}`, { waitUntil: "networkidle" });
  await page.waitForSelector(".article .prose");
  await page.waitForTimeout(200);
};
const glide = async (locator) => {
  const box = await locator.boundingBox();
  if (box) await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 12 });
};
const click = async (locator) => {
  await locator.scrollIntoViewIfNeeded();
  await glide(locator);
  await locator.click();
};

console.log("\n1. Rendering all 16 variants verbatim");
await page.goto(BASE, { waitUntil: "networkidle" });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: "networkidle" });
await page.waitForSelector(".article .prose");
check(page.url().includes(`#/interact-ai/${SLUGS[0]}/${WINNERS[SLUGS[0]]}`), `default route opens the winning variant (${WINNERS[SLUGS[0]]})`);
check((await page.locator(".company-switch__btn.is-active").textContent()) === "Interact AI", "Interact AI is the default company");
check((await page.locator(".variant-pill.is-active .variant-pill__win").count()) === 1, "winning variant pill shows a Winner indicator");

for (const variant of VARIANTS) {
  for (const slug of SLUGS) {
    await go(slug, variant);
    const raw = fs.readFileSync(path.join(ROOT, "src/content/interact-ai", variant, `${slug}.md`), "utf8");
    const text = norm(await page.locator(".article").evaluate((el) => el.textContent));
    const missing = inOrder(text, plainBlocks(raw));
    check(
      missing.length === 0,
      `${variant}/${slug}: all ${plainBlocks(raw).length} source blocks render verbatim and in order${missing.length ? ` — missing: ${missing.join(" | ")}` : ""}`,
    );
    const visuals = (raw.match(/<!--\s*Visual/g) ?? []).length;
    check((await page.locator(".vslot").count()) === visuals, `${variant}/${slug}: ${visuals} visual placeholder frames`);
    check(page.url().includes(`#/interact-ai/${slug}/${variant}`), `${variant}/${slug}: hash route`);
  }
}
await go(SLUGS[3], "v4");
await page.reload({ waitUntil: "networkidle" });
check(page.url().includes(`#/interact-ai/${SLUGS[3]}/v4`), "refresh stays on the same case study and variant");
await go(SLUGS[0], "v1");
await page.screenshot({ path: path.join(OUT, "01-reader-case-01.png") });

await click(page.getByRole("button", { name: "Suite Notes" }));
const readme = fs.readFileSync(path.join(ROOT, "src/content/README.md"), "utf8");
const notesText = norm(await page.locator(".prose--notes").evaluate((el) => el.textContent));
const notesMissing = inOrder(notesText, plainBlocks(readme));
check(notesMissing.length === 0, `Suite Notes renders README.md verbatim${notesMissing.length ? ` — missing: ${notesMissing.join(" | ")}` : ""}`);
await page.keyboard.press("Escape");

console.log("\n2. Company switcher");
await click(page.getByRole("tab", { name: "WizCommerce" }));
await page.waitForSelector(".article .prose");
check(page.url().includes("#/wizcommerce/"), "WizCommerce tab opens the WizCommerce reader");
check((await page.locator(".switcher__tab").count()) === 6, "WizCommerce shows all 6 case studies");
check((await page.locator(".variant-pill").count()) === 4, "WizCommerce shows 4 variant pills");
await click(page.getByRole("tab", { name: "Interact AI" }));
await page.waitForSelector(".article .prose");
check((await page.locator(".company-switch__btn.is-active").textContent()) === "Interact AI", "company switcher returns to Interact AI");

console.log("\n3. Variant persistence");
await go(SLUGS[1], "v4");
await page.reload({ waitUntil: "networkidle" });
check(page.url().includes("/v4"), "reload keeps the last selected variant from the hash");
await page.goto(`${BASE}#/interact-ai/${SLUGS[1]}`, { waitUntil: "networkidle" });
await page.waitForSelector(".article .prose");
check(page.url().includes("/v4"), "opening a case study without a variant restores the last selected variant");
const storedVariant = await page.evaluate((slug) => localStorage.getItem(`interact-review:v2:variant:interact-ai:${slug}`), SLUGS[1]);
check(storedVariant === "v4", "localStorage remembers the last selected variant");

console.log("\n4. Inline highlight on v1");
await go(SLUGS[0], "v1");
if (await page.locator(".toggle.is-on").count()) await click(page.locator(".toggle"));
const phrase = "A recording gives a sales team control over every second of a demo.";
const rects = await page.evaluate((phrase) => {
  const walker = document.createTreeWalker(document.querySelector(".article"), NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode;
    const i = n.nodeValue.indexOf(phrase);
    if (i >= 0) {
      n.parentElement.scrollIntoView({ block: "center" });
      const r = document.createRange();
      r.setStart(n, i);
      r.setEnd(n, i + phrase.length);
      const rs = r.getClientRects();
      const a = rs[0];
      const b = rs[rs.length - 1];
      return { x1: a.left + 1, y1: a.top + a.height / 2, x2: b.right - 1, y2: b.top + b.height / 2 };
    }
  }
  return null;
}, phrase);
await page.mouse.move(rects.x1 - 40, rects.y1 + 30, { steps: 8 });
await page.mouse.move(rects.x1, rects.y1, { steps: 8 });
await page.mouse.down();
await page.mouse.move(rects.x2, rects.y2, { steps: 24 });
await page.mouse.up();
const popBtn = page.getByRole("button", { name: "Highlight & Comment" });
await popBtn.waitFor({ timeout: 3000 });
check(await popBtn.isVisible(), "selecting text shows the Highlight & Comment popover");
await glide(popBtn);
await popBtn.click();
const composer = page.locator(".card--draft textarea");
await composer.waitFor();
const inlineNote = "Open on the trade-off, not the format list. Make the recording-vs-chat contrast one sentence.";
await composer.pressSequentially(inlineNote, { delay: 8 });
await page.keyboard.press("Control+Enter");
await page.waitForTimeout(300);
const markText = norm(await page.locator("mark.hl[data-hl]").allTextContents().then((a) => a.join("")));
check(markText.includes("sales team control over every second"), `saved highlight wraps the selection ("${markText.slice(0, 60)}…")`);
check((await page.locator(".card", { hasText: inlineNote }).count()) === 1, "comment card appears in the margin");

console.log("\n5. Section comment + persistence");
const head = page.locator(".sec-head", { hasText: "A guide can know the answer and still have nothing to show" });
await head.scrollIntoViewIfNeeded();
await glide(head.locator("h2"));
await page.waitForTimeout(250);
await click(head.getByRole("button", { name: "+ Comment on section" }));
const sectionNote = "This section needs a sentence on what changed after these two sessions: what did we fix?";
await page.locator(".card--draft textarea").pressSequentially(sectionNote, { delay: 8 });
await click(page.getByRole("button", { name: "Save comment" }));
await page.waitForTimeout(300);
check((await page.locator(".card", { hasText: sectionNote }).count()) === 1, "section comment saved");
await page.reload({ waitUntil: "networkidle" });
await page.waitForSelector("mark.hl[data-hl]");
check((await page.locator(".card", { hasText: inlineNote }).count()) === 1, "inline comment persists after reload");
check((await page.locator(".card", { hasText: sectionNote }).count()) === 1, "section comment persists after reload");
const stored = await page.evaluate(() =>
  JSON.parse(localStorage.getItem("interact-review:v2:comments:interact-ai:01-designing-an-ai-product-demo:v1")),
);
check(stored?.length === 2, "localStorage keys comments by company, case study and variant");
await go(SLUGS[0], "v3");
check((await page.locator(".card", { hasText: inlineNote }).count()) === 0, "v1 comments stay off the v3 variant");
await go(SLUGS[0], "v1");

console.log("\n6. Session 1 critiques on v1");
await click(page.locator(".session-btn"));
await click(page.getByRole("menuitemradio", { name: /Session 1/ }));
await page.waitForTimeout(250);
if (!(await page.locator(".toggle.is-on").count())) await click(page.locator(".toggle"));
await page.waitForTimeout(250);
for (const slug of SLUGS) {
  await go(slug, "v1");
  const items = sessions.flatMap((s) => s.items).filter((i) => i.caseStudySlug === slug);
  const withQuote = items.filter((i) => i.quote.trim()).length;
  const marked = await page.evaluate(() => new Set([...document.querySelectorAll("mark.hl--ai")].map((m) => m.dataset.crit)).size);
  const cards = await page.locator(".card--ai").count();
  const warns = await page.locator(".card--ai .card__warn").count();
  check(marked === withQuote && cards === items.length && warns === 0, `session 1 ${slug}: ${marked}/${withQuote} quotes, ${cards}/${items.length} cards, ${warns} warnings`);
}
await go(SLUGS[0], "v3");
check((await page.locator(".card--ai").count()) === 0, "Session 1 critiques stay on v1 and hide on other variants");

console.log("\n7. Session 2 · 84 critiques across 16 files");
await click(page.locator(".session-btn"));
await click(page.getByRole("menuitemradio", { name: /Session 2/ }));
await page.waitForTimeout(250);
if (!(await page.locator(".toggle.is-on").count())) await click(page.locator(".toggle"));
let placed = 0;
let warnTotal = 0;
for (const variant of VARIANTS) {
  for (const slug of SLUGS) {
    await go(slug, variant);
    const items = session2.critiques.filter((i) => i.case_study_id === slug && i.variant_id === variant);
    const withQuote = items.filter((i) => i.quote.trim()).length;
    const marked = await page.evaluate(() => new Set([...document.querySelectorAll("mark.hl--ai")].map((m) => m.dataset.crit)).size);
    const cards = await page.locator(".card--ai").count();
    const warns = await page.locator(".card--ai .card__warn").count();
    placed += cards;
    warnTotal += warns;
    check(
      marked === withQuote && cards === items.length && warns === 0,
      `session 2 ${variant}/${slug}: ${marked}/${withQuote} quotes, ${cards}/${items.length} cards, ${warns} warnings`,
    );
  }
}
check(placed === 84, `all 84 Session 2 critiques place (${placed})`);
check(warnTotal === 0, `Session 2 quote-match warnings: ${warnTotal}`);
await go(SLUGS[0], "v3");
await page.screenshot({ path: path.join(OUT, "05-session-2-v3.png") });

console.log("\n8. Rankings panel");
await click(page.getByRole("button", { name: "Rankings" }));
await page.waitForSelector(".rankings");
check((await page.locator(".rank-row").count()) === 4, "case-study rankings list all 4 variants");
check((await page.locator(".rank-row.is-winner").count()) === 1, "rankings mark the winning variant");
check((await page.locator(".rankings__note").textContent()).includes("Lead with v3"), "case-study hybrid recommendation is shown");
await click(page.getByRole("tab", { name: "Portfolio overview" }));
check((await page.locator(".rankings__card").count()) === 4, "portfolio overview lists all 4 case studies");
check((await page.locator(".rankings__note").textContent()).includes("Ship a deliberate hybrid"), "portfolio-level pick is shown");
await page.screenshot({ path: path.join(OUT, "06-rankings.png") });
await page.keyboard.press("Escape");

console.log("\n9. Export tags company and variant");
await go(SLUGS[0], "v1");
await click(page.getByRole("tab", { name: /AI Critiques/ }));
const aiCards = page.locator(".card--ai");
await click(aiCards.nth(0).locator(".include"));
await click(aiCards.nth(1).locator(".include"));
const [dl] = await Promise.all([page.waitForEvent("download"), click(page.locator(".split__main"))]);
check(dl.suggestedFilename() === `astra-feedback-interact-ai-${SLUGS[0]}-v1.md`, `download filename ${dl.suggestedFilename()}`);
const mdPath = path.join(OUT, dl.suggestedFilename());
await dl.saveAs(mdPath);
const md = fs.readFileSync(mdPath, "utf8");
check(md.includes("**Company:** Interact AI (`interact-ai`)"), "export tags the company");
check(md.includes("**Variant:** v1"), "export tags the variant id");
check(md.includes("`interact-ai/v1/01-designing-an-ai-product-demo.md`"), "export names the variant source path");
check(md.includes(inlineNote) && md.includes(sectionNote), "export includes Atul's comments");
check((md.match(/AI Critique — /g) ?? []).length === 2, "export includes only the selected critiques");

console.log("\n10. Import, clear, drawer");
await click(page.locator(".session-btn"));
await click(page.getByRole("menuitem", { name: "Executive summary" }));
check((await page.locator(".summary__body").count()) > 0, "executive summary opens for the active session");
await page.keyboard.press("Escape");
const adhoc = {
  sessionId: "session-import-test",
  label: "Import test",
  reviewer: "Verification script",
  createdAt: new Date().toISOString(),
  summary: "Ad-hoc import check.",
  items: [{ ...sessions[0].items[1], id: "crit-02-x", title: "Imported critique", variantId: "v1" }],
};
const importFile = "/tmp/astra-import-session.json";
fs.writeFileSync(importFile, JSON.stringify(adhoc));
await page.locator('[data-testid="critique-import"]').setInputFiles(importFile);
await page.waitForTimeout(300);
check((await page.locator(".card--ai", { hasText: "Imported critique" }).count()) === 1, "Import Critique JSON loads a single session object");
await click(page.locator(".session-btn"));
await click(page.getByRole("menuitem", { name: "Remove imported session" }));
check((await page.locator(".card--ai", { hasText: "Imported critique" }).count()) === 0, "imported session can be removed");

await go(SLUGS[2], "v1");
await page.evaluate(() =>
  localStorage.setItem(
    "interact-review:v2:comments:interact-ai:03-how-much-space-should-an-ai-guide-take-up:v1",
    JSON.stringify([
      {
        id: "tmp1",
        caseSlug: "03-how-much-space-should-an-ai-guide-take-up",
        kind: "section",
        sectionSlug: "opening",
        sectionIndex: 0,
        sectionHeading: "How much space should an AI guide take up?",
        body: "temp",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]),
  ),
);
await page.reload({ waitUntil: "networkidle" });
await click(page.getByRole("tab", { name: /My Notes/ }));
await click(page.getByRole("button", { name: "Clear all" }));
check(await page.getByRole("alertdialog").isVisible(), "Clear all asks for confirmation");
await click(page.getByRole("alertdialog").getByRole("button", { name: "Clear all" }));
check((await page.locator(".card:not(.card--ai)").count()) === 0, "Clear all removes comments on this variant only");
await go(SLUGS[0], "v1");
check((await page.locator(".card", { hasText: sectionNote }).count()) === 1, "other case studies keep their comments");

await page.setViewportSize({ width: 1100, height: 860 });
await page.waitForTimeout(300);
check(!(await page.locator(".margin").evaluate((el) => el.classList.contains("is-open"))), "margin collapses into a drawer below 1280px");
await page.setViewportSize({ width: 1440, height: 900 });

console.log("\n11. Side Projects");
const side = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/critique-side-projects.json"), "utf8"));
const SIDE_SLUGS = ["interview-copilot", "shopify-widgets", "analytics-lab", "mascot-studio", "gradient-builder"];
const SIDE_VARIANTS = ["v1-showcase-story", "v2-builder-teardown", "v3-craft-essay"];
await click(page.getByRole("tab", { name: "Side Projects" }));
await page.waitForSelector(".article .prose");
check(page.url().includes("#/side-projects/"), "Side Projects tab opens the side-projects route");
check((await page.locator(".company-switch__btn.is-active").textContent()) === "Side Projects", "Side Projects is the active company");
check((await page.locator(".switcher__tab").count()) === 5, "Side Projects shows all 5 projects");
check((await page.locator(".variant-pill").count()) === 3, "Side Projects shows 3 variant pills");

for (const slug of SIDE_SLUGS) {
  for (const variant of SIDE_VARIANTS) {
    await page.goto(`${BASE}#/side-projects/${slug}/${variant}`, { waitUntil: "networkidle" });
    await page.waitForSelector(".article .prose");
    const raw = fs.readFileSync(path.join(ROOT, "src/content/side-projects", slug, `${variant}.md`), "utf8");
    const text = norm(await page.locator(".article").evaluate((el) => el.textContent));
    const missing = inOrder(text, plainBlocks(raw));
    check(missing.length === 0, `${slug}/${variant}: renders verbatim${missing.length ? ` — missing: ${missing.join(" | ")}` : ""}`);
  }
}

if (!(await page.locator(".toggle.is-on").count())) await click(page.locator(".toggle"));
await click(page.getByRole("tab", { name: /^All/ }));
let sidePlaced = 0;
let sideWarns = 0;
for (const slug of SIDE_SLUGS) {
  for (const variant of SIDE_VARIANTS) {
    await page.goto(`${BASE}#/side-projects/${slug}/${variant}`, { waitUntil: "networkidle" });
    await page.waitForSelector(".article .prose");
    await page.waitForTimeout(150);
    const project = side.projects.find((p) => p.slug === slug);
    const items = project.variants.find((v) => v.variant_id === variant).inline_comments;
    const cards = await page.locator(".card--ai").count();
    const warns = await page.locator(".card--ai .card__warn").count();
    const marked = await page.evaluate(() => new Set([...document.querySelectorAll("mark.hl--ai")].map((m) => m.dataset.crit)).size);
    sidePlaced += cards;
    sideWarns += warns;
    check(cards === items.length && warns === 0, `${slug}/${variant}: ${marked}/${items.length} quotes highlighted, ${cards} cards, ${warns} warnings`);
  }
}
check(sidePlaced === 84, `all 84 Side Projects critiques place (${sidePlaced})`);
check(sideWarns === 0, `Side Projects quote-match warnings: ${sideWarns}`);

await page.goto(`${BASE}#/side-projects/interview-copilot/v2-builder-teardown`, { waitUntil: "networkidle" });
await page.waitForSelector(".article .prose");
await click(page.getByRole("button", { name: "Rankings" }));
await page.waitForSelector(".rankings");
check((await page.locator(".rank-row").count()) === 3, "Side Projects rankings list 3 variants");
check((await page.locator(".rankings__lead").textContent()).includes("homepage (flagship)"), "Interview Copilot placement is shown");
await click(page.getByRole("tab", { name: "Portfolio strategy" }));
check((await page.locator(".rankings__note").first().textContent()).includes("Five side projects, fifteen drafts"), "Side Projects executive summary is shown");
check((await page.getByRole("button", { name: "Open full critique report" }).count()) === 1, "full critique report is reachable");
await page.keyboard.press("Escape");

await page.goto(`${BASE}#/side-projects/interview-copilot/v1-showcase-story`, { waitUntil: "networkidle" });
await page.waitForSelector(".article .prose");
const sidePhrase = await page.evaluate(() => {
  const text = document.querySelector(".article .prose")?.textContent ?? "";
  return text.replace(/\s+/g, " ").trim().slice(40, 90);
});
check(sidePhrase.length > 10, "Side Projects article has selectable text");

console.log("\n12. WizCommerce");
const wiz = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/critique-wizcommerce.json"), "utf8"));
const WIZ_SLUGS = ["01-wizstudio", "02-wizorder-trade-show", "03-wizshop", "04-kai", "05-everything-i-designed", "06-micro-stories"];
const WIZ_VARIANTS = [
  ["v1", "v1"],
  ["v2-executive-teardown", "v2-executive-teardown"],
  ["v3-craft-essay", "v3-craft-essay"],
  ["v4-narrative-build-log", "v4-narrative-build-log"],
];
await click(page.getByRole("tab", { name: "WizCommerce" }));
await page.waitForSelector(".article .prose");
check(page.url().includes("#/wizcommerce/"), "WizCommerce tab opens after Side Projects");
check((await page.locator(".company-switch__btn.is-active").textContent()) === "WizCommerce", "WizCommerce is the active company");
check((await page.locator(".switcher__tab").count()) === 6, "WizCommerce still shows 6 case studies");
check((await page.locator(".variant-pill").count()) === 4, "WizCommerce still shows 4 variant pills");

for (const slug of WIZ_SLUGS) {
  for (const [variant, folder] of WIZ_VARIANTS) {
    await page.goto(`${BASE}#/wizcommerce/${slug}/${variant}`, { waitUntil: "networkidle" });
    await page.waitForSelector(".article .prose");
    const raw = fs.readFileSync(path.join(ROOT, "src/content/wizcommerce", folder, `${slug}.md`), "utf8");
    const text = norm(await page.locator(".article").evaluate((el) => el.textContent));
    const missing = inOrder(text, plainBlocks(raw));
    check(missing.length === 0, `${slug}/${variant}: renders verbatim${missing.length ? ` — missing: ${missing.join(" | ")}` : ""}`);
    check((await page.locator(".article").textContent()).trim().length > 40, `${slug}/${variant}: draft is readable`);
  }
}

if (!(await page.locator(".toggle.is-on").count())) await click(page.locator(".toggle"));
await click(page.getByRole("tab", { name: /^All/ }));
let wizPlaced = 0;
let wizWarns = 0;
for (const slug of WIZ_SLUGS) {
  for (const [variant] of WIZ_VARIANTS) {
    await page.goto(`${BASE}#/wizcommerce/${slug}/${variant}`, { waitUntil: "networkidle" });
    await page.waitForSelector(".article .prose");
    await page.waitForTimeout(150);
    const project = wiz.projects.find((p) => p.slug === slug);
    const items = project.variants.find((v) => v.variant_id === variant).inline_comments;
    const cards = await page.locator(".card--ai").count();
    const warns = await page.locator(".card--ai .card__warn").count();
    wizPlaced += cards;
    wizWarns += warns;
    check(cards === items.length && warns === 0, `${slug}/${variant}: ${cards}/${items.length} cards, ${warns} warnings`);
  }
}
check(wizPlaced === 65, `all 65 WizCommerce critiques place (${wizPlaced})`);
check(wizWarns === 0, `WizCommerce quote-match warnings: ${wizWarns}`);

await page.goto(`${BASE}#/wizcommerce/01-wizstudio/v4-narrative-build-log`, { waitUntil: "networkidle" });
await page.waitForSelector(".article .prose");
check((await page.locator(".variant-pill.is-active .variant-pill__win").count()) === 1, "WizStudio winner badge is shown");
await click(page.getByRole("button", { name: "Rankings" }));
await page.waitForSelector(".rankings");
check((await page.locator(".rank-row").count()) === 4, "WizCommerce rankings list 4 variants");
check((await page.locator(".rankings__lead").textContent()).includes("flagship"), "WizStudio placement is shown");
await click(page.getByRole("tab", { name: "Portfolio strategy" }));
check((await page.locator(".rankings__note").first().textContent()).length > 40, "WizCommerce executive summary is shown");
check((await page.getByRole("button", { name: "Open full critique report" }).count()) === 1, "WizCommerce critique report is reachable");
await click(page.getByRole("button", { name: "Open full critique report" }));
await page.waitForSelector(".sheet");
check((await page.locator(".sheet__title").textContent()).includes("WizCommerce critique report"), "full WizCommerce critique report opens");
await page.keyboard.press("Escape");

await click(page.getByRole("tab", { name: "Interact AI" }));
await page.waitForSelector(".article .prose");
check(page.url().includes("#/interact-ai/"), "switching back to Interact AI restores the reader");
await page.goto(`${BASE}#/interact-ai/${SLUGS[0]}/v1`, { waitUntil: "networkidle" });
await click(page.locator(".session-btn"));
await click(page.getByRole("menuitemradio", { name: /Session 2/ }));
if (!(await page.locator(".toggle.is-on").count())) await click(page.locator(".toggle"));
await click(page.getByRole("tab", { name: /^All/ }));
await page.waitForTimeout(200);
check((await page.locator(".card--ai").count()) === 5, "Interact AI Session 2 critiques remain intact on case 01 v1");

check(errors.length === 0, `no console errors${errors.length ? `: ${errors.join(" | ")}` : ""}`);

const video = page.video();
await context.close();
await browser.close();
if (!failures && video) {
  fs.copyFileSync(await video.path(), path.join(OUT, "astra-review-walkthrough.webm"));
}
console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
