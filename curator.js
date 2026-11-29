/* ArungPalakka Apparel — Kurator Heritage (agent rule-based, tanpa LLM, tanpa dependensi)
   Memakai yang sudah ada di script.js: products[] (+tags), openProduct, priceHTML, openApprovalGate, trapFocus.
   Prinsip: agent menyarankan, manusia memutuskan. Selalu ada "Ulangi" dan "Matikan". */
(function(){
 /* ---- nilai yang boleh diubah ---- */
 const CURATOR_NAME = "Kurator Heritage";          // atau "Pak Arung"
 const OFF_KEY = "ap-curator-off";                  // kunci sessionStorage untuk "Matikan"
 const SCROLL_TRIGGER = 0.3;                        // pil muncul setelah scroll 30%

 /* Pohon keputusan (md §5.5). Bobot tag: pilihan pertama (keperluan) 2, pilihan kedua (warna) 1. */
 const FLOW = {
  start: {
   text: "Halo. Mau kaos untuk apa?",
   chips: [
    { label: "Kerja kasual",    tags: ["minimal", "netral"] },
    { label: "Ngumpul santai",  tags: ["streetwear", "berani"] },
    { label: "Statement piece", tags: ["full-print", "heroic"] }
   ]
  },
  color: {
   text: "Warna dominan?",
   chips: [
    { label: "Netral (hitam/putih)", tags: ["netral"] },
    { label: "Berani (maroon/emas)", tags: ["berani"] }
   ]
  }
 };

 const $ = id => document.getElementById(id);
 const pill = $("agentPill"), overlay = $("curatorOverlay"), sheet = $("curatorSheet"), bodyEl = $("curatorBody");
 if (!pill || !overlay || !sheet || !bodyEl || typeof products === "undefined") return;

 $("curatorTitle").textContent = CURATOR_NAME;
 const countEl = $("agentPillCount");
 if (countEl) countEl.textContent = products.reduce((n, p) => n + p.imgs.length, 0);

 const safe = (fn) => { try { return fn() } catch (e) { return null } };
 let dismissed = safe(() => sessionStorage.getItem(OFF_KEY) === "1") === true;
 let armed = false, scrolled = false, isOpen = false, lastTrigger = null, hideTimer = 0;
 let answers = [];

 /* ---------- rekomendasi: skor tag, selalu menghasilkan 3 kandidat ---------- */
 function recommend() {
  const w = {};
  answers.forEach((a, i) => a.tags.forEach(t => { w[t] = Math.max(w[t] || 0, i === 0 ? 2 : 1) }));
  const scored = products
   .map(p => ({ p, s: (p.tags || []).reduce((n, t) => n + (w[t] || 0), 0) }))
   .filter(x => x.s > 0)
   .sort((a, b) => b.s - a.s || a.p.id - b.p.id)
   .map(x => x.p);
  for (const p of products) { if (scored.length >= 3) break; if (!scored.includes(p)) scored.push(p) }
  return scored.slice(0, 3);
 }

 /* ---------- tampilan ---------- */
 const say = (text) => `<p class="curator-say" tabindex="-1">${text}</p>`;
 function renderStep(key) {
  const step = FLOW[key];
  const recap = answers.length ? `<p class="curator-recap">Pilihan Anda: <b>${answers.map(a => a.label).join(" · ")}</b></p>` : "";
  bodyEl.innerHTML = say(step.text) + recap +
   `<div class="curator-chips">${step.chips.map((c, i) => `<button class="curator-chip" type="button" data-i="${i}">${c.label}</button>`).join("")}</div>`;
  bodyEl.querySelectorAll(".curator-chip").forEach(b => b.addEventListener("click", () => {
   answers.push(step.chips[+b.dataset.i]);
   key === "start" ? renderStep("color") : renderResults();
  }));
  focusSay();
 }
 function renderResults() {
  const picks = recommend();
  bodyEl.innerHTML = say("Tiga koleksi ini paling sejalan dengan pilihan Anda. Keputusan akhir tetap di tangan Anda.") +
   `<div class="curator-cards">${picks.map(p => `
    <article class="curator-card glass-card" data-id="${p.id}">
     <img src="assets/tees/t/${String(p.cover).padStart(2, "0")}.webp" alt="Kaos ${p.name}" loading="lazy" decoding="async">
     <div class="cc-info">
      <h4>${p.name}</h4>
      <div class="cc-price">${priceHTML(p)}</div>
      <div class="reasons-chips">${(REASONS[p.id] || ["Pilihan kurator"]).map(r => `<button class="reason-chip" type="button" data-act="detail">${r}</button>`).join("")}</div>
      <div class="cc-actions">
       <button class="button button-light" type="button" data-act="detail">Lihat detail</button>
       <button class="button button-lime" type="button" data-act="pick">Biar saya pilih</button>
      </div>
     </div>
    </article>`).join("")}</div>`;
  bodyEl.querySelectorAll(".curator-card").forEach(card => {
   const p = products.find(x => x.id === +card.dataset.id);
   card.querySelectorAll("[data-act]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.act === "detail") { closeSheet(false); openProduct(p.id) }
    else openApprovalGate({ p, n: p.cover, size: "XL", qty: 1, editable: true });
   }));
  });
  focusSay();
 }
 function focusSay() { const el = bodyEl.querySelector(".curator-say"); if (el) el.focus({ preventScroll: true }); bodyEl.scrollTop = 0 }
 function reset() { answers = []; renderStep("start") }

 /* ---------- buka / tutup sheet ---------- */
 function openSheet(trigger) {
  if (isOpen) return;
  isOpen = true; lastTrigger = trigger || document.activeElement;
  clearTimeout(hideTimer);
  reset();
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("open"));
  document.body.style.overflow = "hidden";
  updatePill();
  focusSay();
 }
 function closeSheet(restoreFocus = true) {
  if (!isOpen) return;
  isOpen = false;
  overlay.classList.remove("open");
  hideTimer = setTimeout(() => { overlay.hidden = true }, 450);
  document.body.style.overflow = "";
  updatePill();
  if (restoreFocus && lastTrigger && document.contains(lastTrigger) && lastTrigger.offsetParent !== null) lastTrigger.focus();
 }
 trapFocus(sheet, () => closeSheet());
 $("curatorClose").addEventListener("click", () => closeSheet());
 $("curatorRedo").addEventListener("click", reset);                   // "Ulangi": selalu terlihat di dasar sheet
 overlay.addEventListener("click", e => { if (e.target === overlay) closeSheet() });
 $("curatorOff").addEventListener("click", () => {          // "Matikan": pil tidak muncul lagi di sesi ini
  dismissed = true; safe(() => sessionStorage.setItem(OFF_KEY, "1"));
  closeSheet(false); updatePill();
 });

 /* tiga titik masuk: pil melayang, tombol di Shop, kartu di Bento */
 pill.addEventListener("click", () => openSheet(pill));
 [$("openCurator"), $("openCuratorBento")].forEach(b => b && b.addEventListener("click", () => openSheet(b)));

 /* ---------- pil melayang: hanya setelah enterStore() + scroll 30% ---------- */
 function updatePill() { pill.classList.toggle("show", armed && scrolled && !dismissed && !isOpen) }
 let ticking = false;
 function readScroll() {
  ticking = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  scrolled = max > 0 && (window.pageYOffset || document.documentElement.scrollTop || 0) / max >= SCROLL_TRIGGER;
  updatePill();
 }
 addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(readScroll) } }, { passive: true });
 addEventListener("resize", () => { if (!ticking) { ticking = true; requestAnimationFrame(readScroll) } }, { passive: true });
 window.curatorArm = () => { armed = true; readScroll() };   // dipanggil enterStore() 1,2 dtk setelah toko tampil
})();
