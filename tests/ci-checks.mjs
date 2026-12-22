// CI checks for Olee & Liny's Haunted Study Quest.
// Runs the app in headless Chromium against a local static server and
// asserts the behaviors the .kiro specs require. Exits non-zero on failure.
import { chromium } from "playwright";

const BASE = process.env.BASE_URL || "http://127.0.0.1:8000";
let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"}: ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures++;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const consoleErrors = [];
page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
page.on("pageerror", (e) => consoleErrors.push(String(e)));

await page.goto(BASE + "/index.html", { waitUntil: "load" });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: "load" });

// 1. Fresh state: glow 0, everLit false.
let s = await page.evaluate(() => window.hsaq.getState());
check("fresh lantern glow is 0", s.lantern.glow === 0 && s.lantern.everLit === false);

// 2. Check Reading -> glow 1, everLit true, 10 points.
await page.evaluate(() => {
  const boxes = [...document.querySelectorAll("#checklist .task-toggle")];
  const reading = boxes.find((b) => b.textContent.includes("Reading")) || boxes[0];
  reading.click();
});
await page.waitForTimeout(150);
s = await page.evaluate(() => window.hsaq.getState());
check("first task lights lantern", s.lantern.glow === 1 && s.lantern.everLit === true);
const monthAfterCheck = await page.evaluate(() => window.hsaq.getState().lantern.monthStudyDates.length);
check("month ledger records the study day", monthAfterCheck === 1, `ledger=${monthAfterCheck}`);

// 3. Uncheck last task today -> clears today from lantern, month count, and grown-ups view; survives reload.
await page.evaluate(() => {
  const boxes = [...document.querySelectorAll("#checklist .task-toggle")];
  const reading = boxes.find((b) => b.textContent.includes("Reading")) || boxes[0];
  reading.click();
});
await page.waitForTimeout(150);
await page.reload({ waitUntil: "load" });
s = await page.evaluate(() => window.hsaq.getState());
const summaryAfterUncheck = await page.evaluate(() => {
  const st = window.hsaq.getState();
  return window.hsaq.summarize(st, st.today.date);
});
const monthTextAfterUncheck = await page.evaluate(
  () => document.querySelector("#streak-lantern .month-count").textContent
);
check(
  "unticking last task clears month count + survives reload",
  s.lantern.monthStudyDates.length === 0 && monthTextAfterUncheck === "Study days this month: 0",
  `ledger=${s.lantern.monthStudyDates.length}, text=${monthTextAfterUncheck}`
);
check(
  "unticking last task clears lantern glow and matches grown-ups view",
  s.lantern.glow === 0 &&
    s.lantern.everLit === false &&
    s.lantern.lastStudyDate === null &&
    summaryAfterUncheck.weekDays === 0 &&
    summaryAfterUncheck.last30Days === 0 &&
    summaryAfterUncheck.glow === 0,
  JSON.stringify({ lantern: s.lantern, summary: summaryAfterUncheck })
);

// 4. Parent view: no storage write while open; deferred save flushes on close.
const before = await page.evaluate(() => localStorage.getItem(window.hsaq.STORAGE_KEY));
await page.click(".parent-toggle");
await page.waitForTimeout(150);
await page.evaluate(() => {
  const boxes = [...document.querySelectorAll("#checklist .task-toggle")];
  boxes[0].click();
});
await page.waitForTimeout(150);
const during = await page.evaluate(() => localStorage.getItem(window.hsaq.STORAGE_KEY));
check("no save while parent view open", during === before);
await page.evaluate(() => {
  const close = [...document.querySelectorAll("#parent-view button")].find((b) => /close/i.test(b.textContent));
  close.click();
});
await page.waitForTimeout(150);
const after = await page.evaluate(() => localStorage.getItem(window.hsaq.STORAGE_KEY));
check("deferred save flushes on close", after !== before);

// 5. Simultaneous unlocks both celebrate.
await page.evaluate(() => {
  const st = window.hsaq.getState();
  st.points.byDate = { "2020-01-01": { task: 100, bonus: 0 } };
  st.costumes.unlocked = [];
  st.today.tasks.forEach((t) => (t.done = false));
  window.hsaq.saveState(st);
});
await page.reload({ waitUntil: "load" });
await page.waitForTimeout(200);
const notice = await page.evaluate(() => document.body.innerText);
check("both simultaneous unlocks celebrated", notice.includes("Pumpkin cap unlocked for Olee") && notice.includes("witch hat unlocked for Liny"));

// 6. All costume images load.
const imgs = await page.evaluate(() =>
  [...document.querySelectorAll(".costume-tile img")].map((i) => ({ src: i.getAttribute("src"), ok: i.complete && i.naturalWidth > 0 }))
);
check("8 costume images load", imgs.length === 8 && imgs.every((i) => i.ok), JSON.stringify(imgs.filter((i) => !i.ok)));

// 7. 320px: no horizontal overflow.
await page.setViewportSize({ width: 320, height: 700 });
await page.waitForTimeout(150);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
check("no horizontal overflow at 320px", overflow);

// 8. No console errors throughout.
check("zero console/page errors", consoleErrors.length === 0, consoleErrors.join(" | "));

await browser.close();
console.log(failures === 0 ? "ALL CHECKS PASSED" : `${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
