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
const sessions = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/critique-sessions.json"), "utf8")).sessions;

let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? "  ✓" : "  ✗"} ${msg}`);
  if (!ok) failures++;
};
const norm = (s) => s.replace(/\s+/g, " ").trim();

function plainBlocks(raw) {
  return raw
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b) => {
      const c = b.match(/^<!--([\s\S]*?)-->$/);
      if (c) return norm(c[1]);
      return norm(
        b
          .replace(/^#{1,6}\s+/, "")
          .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
          .replace(/\*\*([^*]+)\*\*/g, "$1")
          .replace(/\*([^*]+)\*/g, "$1")
          .replace(/`([^`]+)`/g, "$1"),
      );
    });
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

const go = async (slug) => {
  await page.goto(`${BASE}#/${slug}`, { waitUntil: "networkidle" });
  await page.waitForSelector(".article .prose");
  await page.waitForTimeout(250);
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

// 1. Rendering: all four case studies verbatim, no console errors.
console.log("\n1. Rendering");
await go(SLUGS[0]);
await page.evaluate(() => localStorage.clear());
for (const slug of SLUGS) {
  await go(slug);
  const raw = fs.readFileSync(path.join(ROOT, "src/content", `${slug}.md`), "utf8");
  const text = norm(await page.locator(".article").evaluate((el) => el.textContent));
  const missing = inOrder(text, plainBlocks(raw));
  check(missing.length === 0, `${slug}: all ${plainBlocks(raw).length} source blocks render verbatim and in order${missing.length ? ` — missing: ${missing.join(" | ")}` : ""}`);
  const visuals = (raw.match(/<!--\s*Visual/g) ?? []).length;
  check((await page.locator(".vslot").count()) === visuals, `${slug}: ${visuals} visual placeholder frames`);
  check(page.url().endsWith(`#/${slug}`), `${slug}: hash route`);
}
await page.reload({ waitUntil: "networkidle" });
check(page.url().endsWith(`#/${SLUGS[3]}`), "refresh stays on the same case study");
await go(SLUGS[0]);
await page.screenshot({ path: path.join(OUT, "01-reader-case-01.png") });

await click(page.getByRole("button", { name: "Suite Notes" }));
const readme = fs.readFileSync(path.join(ROOT, "src/content/README.md"), "utf8");
const notesText = norm(await page.locator(".prose--notes").evaluate((el) => el.textContent));
const notesMissing = inOrder(notesText, plainBlocks(readme));
check(notesMissing.length === 0, `Suite Notes renders README.md verbatim${notesMissing.length ? ` — missing: ${notesMissing.join(" | ")}` : ""}`);
await page.waitForTimeout(450);
await page.screenshot({ path: path.join(OUT, "02-suite-notes.png") });
await page.keyboard.press("Escape");

// 2. Inline highlight & comment.
console.log("\n2. Inline highlight");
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
await page.screenshot({ path: path.join(OUT, "03-selection-popover.png") });
await glide(popBtn);
await popBtn.click();
const composer = page.locator(".card--draft textarea");
await composer.waitFor();
check(await page.locator("mark.hl--draft").count() > 0, "draft highlight is marked in the prose");
const inlineNote = "Open on the trade-off, not the format list. Make the recording-vs-chat contrast one sentence.";
await composer.pressSequentially(inlineNote, { delay: 8 });
await page.keyboard.press("Control+Enter");
await page.waitForTimeout(300);
const markText = norm(await page.locator("mark.hl[data-hl]").allTextContents().then((a) => a.join("")));
check(markText.includes("sales team control over every second"), `saved highlight wraps the selection ("${markText.slice(0, 60)}…")`);
check((await page.locator(".card", { hasText: inlineNote }).count()) === 1, "comment card appears in the margin");
const cardSection = await page.locator(".group", { hasText: inlineNote }).locator(".group__title").textContent();
check(cardSection === "The first design decision was what to put behind the click", `card is grouped under the exact section heading (${cardSection})`);

// 3. Section comment.
console.log("\n3. Section comment");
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
check((await head.locator(".sec-count").textContent()) === "1 note", "section header shows its note count");
await page.screenshot({ path: path.join(OUT, "04-comments-in-margin.png") });

// 4. Persistence after reload.
console.log("\n4. Persistence");
await page.reload({ waitUntil: "networkidle" });
await page.waitForSelector("mark.hl[data-hl]");
const afterReload = norm(await page.locator("mark.hl[data-hl]").allTextContents().then((a) => a.join("")));
check(afterReload === markText, "highlight re-anchors to the same text after reload");
check((await page.locator(".card", { hasText: inlineNote }).count()) === 1, "inline comment persists after reload");
check((await page.locator(".card", { hasText: sectionNote }).count()) === 1, "section comment persists after reload");
const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("interact-review:v1:comments:01-designing-an-ai-product-demo")));
const storedInline = stored.find((c) => c.kind === "inline");check(
  stored.length === 2 &&
    storedInline.anchor.exact === markText &&
    typeof storedInline.anchor.prefix === "string" &&
    storedInline.anchor.suffix.startsWith(" It also means the person watching") &&
    storedInline.sectionHeading === "The first design decision was what to put behind the click",
  "localStorage keeps section heading, exact quote and prefix/suffix context",
);
check((await page.locator(".switcher__tab.is-active .switcher__badge").textContent()) === "2", "switcher badge shows the live comment count");

// 5. Click-through between highlight and card, editing.
console.log("\n5. Linking and editing");
await click(page.locator("mark.hl[data-hl]").first());
check(await page.locator(".card--active", { hasText: inlineNote }).isVisible(), "clicking a highlight activates its card");
await click(page.locator(".card", { hasText: sectionNote }).getByRole("button", { name: "Go to section" }));
await page.waitForTimeout(150);
check(await head.evaluate((el) => el.classList.contains("pulse")), "clicking a card scrolls to and pulses its section");
await page.waitForTimeout(900);
await click(page.locator(".card", { hasText: inlineNote }).getByRole("button", { name: "Show in text" }));
await page.waitForTimeout(150);
check(await page.locator("mark.hl.pulse").count() > 0, "clicking a card pulses the highlighted text");
await click(page.locator(".card", { hasText: inlineNote }).getByRole("button", { name: "Edit" }));
const editedNote = `${inlineNote} Keep it under 30 words.`;
await page.locator(".card textarea").fill(editedNote);
await click(page.getByRole("button", { name: "Update" }));
check((await page.locator(".card", { hasText: "Keep it under 30 words." }).count()) === 1, "editing a comment updates it");

// 6. AI critiques toggle.
console.log("\n6. AI critiques");
check((await page.locator("mark.hl--ai").count()) === 0, "AI critiques are hidden while the toggle is off");
await click(page.locator(".toggle"));
await page.waitForTimeout(300);
for (const slug of SLUGS) {
  await go(slug);
  const items = sessions.flatMap((s) => s.items).filter((i) => i.caseStudySlug === slug);
  const withQuote = items.filter((i) => i.quote.trim()).length;
  const marked = await page.evaluate(() => new Set([...document.querySelectorAll("mark.hl--ai")].map((m) => m.dataset.crit)).size);
  const cards = await page.locator(".card--ai").count();
  const warns = await page.locator(".card--ai .card__warn").count();
  check(marked === withQuote && cards === items.length && warns === 0, `${slug}: ${marked}/${withQuote} quotes highlighted inline, ${cards}/${items.length} critique cards, ${warns} placement warnings`);
  const tabAi = await page.locator(".switcher__tab.is-active .switcher__badge--ai").textContent();
  check(tabAi === String(items.length), `${slug}: switcher shows ${tabAi} AI critiques`);
  if (slug === SLUGS[1]) await page.screenshot({ path: path.join(OUT, "06-ai-critiques-case-02.png") });
}
await go(SLUGS[0]);
const firstAi = page.locator("mark.hl--ai").first();
await firstAi.scrollIntoViewIfNeeded();
await page.waitForTimeout(200);
await page.screenshot({ path: path.join(OUT, "05-ai-critiques-case-01.png") });
await click(firstAi);
check(await page.locator(".card--ai.card--active").isVisible(), "clicking a slate highlight activates its critique card");

await click(page.getByRole("tab", { name: /My Notes/ }));
check((await page.locator(".card--ai").count()) === 0 && (await page.locator(".card").count()) === 2, "My Notes filter shows only Atul's comments");
await click(page.getByRole("tab", { name: /AI Critiques/ }));
check((await page.locator(".card").count()) === 9 && (await page.locator(".card--ai").count()) === 9, "AI Critiques filter shows only critiques");

// 7. Include selected critiques in the export.
console.log("\n7. Export");
const aiCards = page.locator(".card--ai");
const pickTitles = [];
for (const i of [0, 3]) {
  const card = aiCards.nth(i);
  await card.scrollIntoViewIfNeeded();
  pickTitles.push(await card.locator(".card__title").textContent());
  await click(card.locator(".include"));
}
check((await page.locator(".include-bar").textContent()).includes("2 of 9"), "include bar counts 2 of 9 selected");
await page.reload({ waitUntil: "networkidle" });
check((await page.locator(".include input:checked").count()) === 2, "Include in Astra Export choices persist after reload");
await click(page.getByRole("tab", { name: /^All/ }));
await page.screenshot({ path: path.join(OUT, "07-included-critiques.png") });

const [dl] = await Promise.all([page.waitForEvent("download"), click(page.locator(".split__main"))]);
check(dl.suggestedFilename() === `astra-feedback-${SLUGS[0]}.md`, `download filename ${dl.suggestedFilename()}`);
const mdPath = path.join(OUT, dl.suggestedFilename());
await dl.saveAs(mdPath);
const md = fs.readFileSync(mdPath, "utf8");
check(md.startsWith("# Revision feedback — Case Study 01: Designing an AI that can give a product demo"), "export header has the case study title");
check(md.includes("`case-studies/01-designing-an-ai-product-demo.md`"), "export names the exact source file path");
check(/\*\*Total comments:\*\* 4 \(1 inline highlight · 1 section comment · 2 selected AI critiques\)/.test(md), "export counts comments and selected critiques");
check(md.includes("## The first design decision was what to put behind the click"), "export groups by exact section heading");
check(md.includes("### 1. Inline Highlight") || md.includes("Inline Highlight"), "export labels Inline Highlight");
check(md.includes(`> “${markText}”`), "export quotes the exact highlighted excerpt");
check(md.includes(editedNote), "export includes Atul's (edited) comment");
check(md.includes("Section Comment") && md.includes("## A guide can know the answer and still have nothing to show") && md.includes(sectionNote), "export includes the section comment under its heading");
for (const t of pickTitles) check(md.includes(`AI Critique — ${t}`), `export includes selected critique “${t.slice(0, 50)}…”`);
check((md.match(/AI Critique — /g) ?? []).length === 2, "export includes only the 2 selected critiques");
check(md.includes("**Suggested fix:**") && md.includes("**Critique:**"), "critiques include critique and suggested fix");
check(md.includes("## Instructions for GPT-6.3 Astra") && md.includes("Preserve the overall voice"), "export ends with instructions for Astra");
const headingOrder = [...md.matchAll(/^## (.+)$/gm)].map((m) => m[1]).filter((h) => !h.startsWith("Instructions"));
const sectionOrder = ["Opening", "The first design decision", "A demo author", "Sometimes the best", "I drew the line", "A guide can know"];
const idx = headingOrder.map((h) => sectionOrder.findIndex((s) => h.startsWith(s)));
check(idx.every((v, i) => i === 0 || v > idx[i - 1]), `export sections are in reading order (${headingOrder.length} sections)`);

await click(page.getByRole("button", { name: "Copy for Astra" }));
await page.waitForTimeout(300);
const clip = await page.evaluate(() => navigator.clipboard.readText());
check(clip.replace(/\*\*Exported:\*\*.*\n/, "") === md.replace(/\*\*Exported:\*\*.*\n/, ""), "Copy for Astra copies the same Markdown");

await click(page.getByRole("button", { name: "More export options" }));
await page.screenshot({ path: path.join(OUT, "08-export-menu.png") });
const [dlAll] = await Promise.all([page.waitForEvent("download"), click(page.getByRole("menuitem", { name: /Export All 4/ }))]);
const allPath = path.join(OUT, dlAll.suggestedFilename());
await dlAll.saveAs(allPath);
const allMd = fs.readFileSync(allPath, "utf8");
check(dlAll.suggestedFilename() === "astra-feedback-all-case-studies.md", "Export All 4 downloads astra-feedback-all-case-studies.md");
check(SLUGS.every((s) => allMd.includes(`case-studies/${s}.md`)) && allMd.includes("# Case Study 04:"), "Export All 4 covers every case study");

// 8. Sessions: executive summary and ad-hoc import.
console.log("\n8. Sessions");
await click(page.locator(".session-btn"));
await click(page.getByRole("menuitem", { name: "Executive summary" }));
check((await page.locator(".summary__body").textContent()).startsWith("This suite is better written"), "executive summary opens for the active session");
await page.waitForTimeout(450);
await page.screenshot({ path: path.join(OUT, "09-executive-summary.png") });
await page.keyboard.press("Escape");
const adhoc = {
  sessionId: "session-02",
  label: "Session 2 — Import test",
  reviewer: "Verification script",
  createdAt: new Date().toISOString(),
  summary: "Ad-hoc import check.",
  items: [{ ...sessions[0].items[1], id: "crit-02-x", title: "Imported critique" }],
};
const importFile = "/tmp/astra-import-session-02.json";
fs.writeFileSync(importFile, JSON.stringify(adhoc));
await page.locator('[data-testid="critique-import"]').setInputFiles(importFile);
await page.waitForTimeout(300);
check((await page.locator(".card--ai", { hasText: "Imported critique" }).count()) === 1, "Import Critique JSON loads a single session object");
await click(page.locator(".session-btn"));
check((await page.getByRole("menuitemradio", { name: /All Sessions/ }).count()) === 1, "session dropdown offers All Sessions once there are two");
await click(page.getByRole("menuitem", { name: "Remove imported session" }));
check((await page.locator(".card--ai", { hasText: "Imported critique" }).count()) === 0, "imported session can be removed");

// 9. Clear all with confirmation, on a fresh case.
console.log("\n9. Clear all");
await go(SLUGS[2]);
await page.evaluate(() =>
  localStorage.setItem(
    "interact-review:v1:comments:03-how-much-space-should-an-ai-guide-take-up",
    JSON.stringify([{ id: "tmp1", caseSlug: "03-how-much-space-should-an-ai-guide-take-up", kind: "section", sectionSlug: "opening", sectionIndex: 0, sectionHeading: "How much space should an AI guide take up?", body: "temp", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }]),
  ),
);
await page.reload({ waitUntil: "networkidle" });
await click(page.getByRole("tab", { name: /My Notes/ }));
await click(page.getByRole("button", { name: "Clear all" }));
check(await page.getByRole("alertdialog").isVisible(), "Clear all asks for confirmation");
await click(page.getByRole("alertdialog").getByRole("button", { name: "Clear all" }));
check((await page.locator(".card:not(.card--ai)").count()) === 0, "Clear all removes comments on this case study only");
await go(SLUGS[0]);
check((await page.locator(".card", { hasText: sectionNote }).count()) === 1, "other case studies keep their comments");

// 10. Narrow viewport drawer.
await page.setViewportSize({ width: 1100, height: 860 });
await page.waitForTimeout(300);
check(!(await page.locator(".margin").evaluate((el) => el.classList.contains("is-open"))), "margin collapses into a drawer below 1280px");
await click(page.locator(".count-pill"));
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(OUT, "10-drawer-1100.png") });
await page.setViewportSize({ width: 1440, height: 900 });

check(errors.length === 0, `no console errors${errors.length ? `: ${errors.join(" | ")}` : ""}`);

const video = page.video();
await context.close();
await browser.close();
if (!failures && video) {
  fs.copyFileSync(await video.path(), path.join(OUT, "astra-review-walkthrough.webm"));
}
console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
