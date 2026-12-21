{
const items = window.PROJEKTY || [];

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ytId = u => { const m = String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : null; };
const vmId = u => { const m = String(u).match(/vimeo\.com\/(?:video\/)?(\d+)/); return m ? m[1] : null; };
const isFile = u => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(u) || /filedn\.|pcloud/i.test(u);

const mas = document.getElementById("mas");
const ART = window.ART || [];
const ART_TBC = true; // art: na razie "coming soon" zamiast projektów (zmień na false, żeby pokazać projekty)
const ptile = p => `<button class="t proj" data-p="${esc(p.id)}" aria-label="${esc(p.title)}"><span class="pi" style="aspect-ratio:${+p.r || 0.8}"><img src="${esc(p.cover)}" alt="" loading="lazy"></span><span class="pc">${esc(p.title)}<span>${esc(p.year || "")}</span></span></button>`;
const altOf = it => {
  const t = (it.title || "").replace(/\n/g, " ");
  if (it.type === "foto") return "Ania Bajorek, photography" + (t ? " – " + t : "");
  const kind = {teledyski: "music video", reklamy: "commercial", kampanie: "social campaign"}[it.cat] || "film";
  return "Ania Bajorek, director – " + it.artist + (t ? " " + t : "") + " (" + kind + ")";
};
const tile = (it, i, r) => `<button class="t" data-i="${i}" style="aspect-ratio:${+(r || it.r)}" aria-label="${esc(it.artist)}, ${esc(it.title.replace(/\n/g, " "))}" ${editing ? 'draggable="true"' : ''}>
  <span class="num">${order.indexOf(i) + 1}</span><span class="mv"><span data-mv="-1" title="Earlier">←</span><span data-mv="1" title="Later">→</span><span data-wd="1" title="Full width on/off">⤢</span></span>
  ${it.thumb ? `<img src="${esc(it.thumb)}" alt="${esc(altOf(it))}" ${i > 5 ? 'loading="lazy"' : ''}>` : `<span class="ph">photo</span>`}
  ${it.type === "foto" && !it.title ? "" : `<span class="ov"><b>${esc(it.title).replace(/\n/g, "<br>")}</b><span>${esc(it.artist)}${it.note ? " · " + esc(it.note) : ""}</span></span>`}
</button>`;
let filter = "all", cols = 0, view = "work", proj = null, editing = false;
const KEY = "pf-layout-v1";
const BASE = window.LAYOUT || {};
let LOC = {}; try { LOC = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(LOC)); } catch (e) {} };
const secKey = () => proj ? "art-" + proj : (filter === "all" ? "work" : filter);
const tIdx = t => items.findIndex(it => it.thumb === t);
const defWide = (it, k) => k === "work" ? !!it.wide : k.startsWith("art-") ? false : !!it.wide || (Array.isArray(it.wideIn) && it.wideIn.includes(k));
const getOrder = k => { const src = (LOC[k] && LOC[k].order) || (BASE[k] && BASE[k].order) || []; const ids = src.map(tIdx).filter(i => i >= 0); return ids.concat(items.map((_, i) => i).filter(i => !ids.includes(i))); };
const getWide = k => { const src = (LOC[k] && LOC[k].wide) || (BASE[k] && BASE[k].wide); return src ? new Set(src.map(tIdx).filter(i => i >= 0)) : new Set(items.map((_, i) => i).filter(i => defWide(items[i], k))); };
const setSec = (k, order, wide) => { const pos = (LOC[k] && LOC[k].pos) || (BASE[k] && BASE[k].pos); LOC[k] = {order: order.map(i => items[i].thumb), wide: [...wide].map(i => items[i].thumb)}; if (pos) LOC[k].pos = pos; save(); };
const getPos = k => (LOC[k] && LOC[k].pos) || (BASE[k] && BASE[k].pos) || {};
const setPos = (k, pos) => { const cur = LOC[k] || {order: order.map(i => items[i].thumb), wide: [...wideSet].map(i => items[i].thumb)}; cur.pos = pos; LOC[k] = cur; save(); };
let order = getOrder("work"), wideSet = getWide("work");
const layout = force => {
  const n = innerWidth > 1000 ? 3 : innerWidth > 600 ? ((filter === "foto" && view !== "art") || proj ? 3 : 2) : ((view === "work" && !proj && (filter === "all" || filter === "foto")) ? 2 : 1);
  if (!(view === "art" && !proj)) { const k = secKey(); order = getOrder(k); wideSet = getWide(k); }
  if (n === cols && !force) return; cols = n;
  let html = "", c = null, pend = [], wait = 0;
  const flush = () => {
    if (c && c.some(x => x.list.length)) {
      const H = Math.max(...c.map(x => x.h));
      c.forEach(x => {
        const d = H - x.h; const v = [...x.list].reverse().find(t => t.i != null && items[t.i].type !== "foto");
        if (v && d > 0.005 && d < 0.12) v.r = 1 / (1 / v.r + d);
      });
      html += `<div class="blk">${c.map(x => `<div class="col">${x.list.map(t => tile(items[t.i], t.i, t.r)).join("")}</div>`).join("")}</div>`;
    }
    c = Array.from({length: n}, () => ({h: 0, list: []}));
  };
  const even = () => { const hs = c.map(x => x.h); return Math.max(...hs) - Math.min(...hs) < 0.45; };
  const putWide = () => { wait = 0; while (pend.length) { flush(); const i = pend.shift(); html += tile(items[i], i).replace('class="t"', 'class="t full"'); } };
  flush();
  const isWide = it => wideSet.has(items.indexOf(it));
  if (view === "art" && !proj) {
    if (ART_TBC) { mas.innerHTML = '<div class="artvid"><video src="video/woda.mp4" poster="thumbs/woda-poster.jpg" autoplay muted loop playsinline></video><p class="tbc">coming soon</p></div>'; document.documentElement.style.setProperty("--hh", document.querySelector("header").offsetHeight + "px"); return; }
    flush();
    ART.forEach(p => { const k = c.reduce((m, x, j) => x.h < c[m].h ? j : m, 0); c[k].list.push({p}); c[k].h += 1 / (+p.r || 0.8) + 0.12; });
    html += `<div class="blk">${c.map(x => `<div class="col">${x.list.map(t => ptile(t.p)).join("")}</div>`).join("")}</div>`;
    c = null; mas.innerHTML = html || ""; if (!ART.length) mas.innerHTML = '<p style="padding:40px var(--pad);color:var(--dim)">Coming soon.</p>'; return;
  }
  const seq = proj ? order.filter(i => items[i].project === proj) : order;
  const L = seq.filter(i => { const it = items[i]; if (Array.isArray(it.hideIn) && it.hideIn.includes(secKey())) return false; return proj || !(it.cat === "art" || (filter === "all" && it.hideInWork) || (filter !== "all" && it.cat !== filter && it.type !== filter)); });
  if (proj && (n > 1 || ((ART.find(x => x.id === proj) || {}).style === "wystawa"))) {
    // projekt: rytm rzędów różnej wielkości (2 duże, 3 mniejsze, 1 pojedyncze na środku…)
    const P = ART.find(x => x.id === proj) || {}, style = P.style || "rytm";
    const W = i => tile(items[i], i).replace('class="t"', 'class="t full"');
    const T = (i, g) => tile(items[i], i).replace('style="', `style="--r:${g};`);
    const solo = (i, w) => `<div class="solo" style="width:min(${w}%, calc(var(--lbh,80vh) * ${+items[i].r}))">${tile(items[i], i)}</div>`;
    html = "";
    if (style === "ksiazka") { // jedno zdjęcie na raz, duże, z dużymi odstępami – jak książka
      L.forEach(i => { html += isWide(items[i]) ? W(i) : `<div class="book">${solo(i, items[i].r < 1 ? 46 : 70)}</div>`; });
      mas.innerHTML = html; return;
    }
    if (style === "dyptyki") { // pary obok siebie z oddechem
      for (let q = 0; q < L.length; q += 2) { const pr = L.slice(q, q + 2); html += `<div class="dyp">${pr.map(i => `<div class="dc">${solo(i, 100)}</div>`).join("")}</div>`; }
      mas.innerHTML = html; return;
    }
    if (style === "pasek") { // poziomy pasek przewijany w bok
      html = `<div class="strip">${L.map(i => tile(items[i], i).replace('style="', `style="height:min(72vh,640px);width:auto;`)).join("")}</div>`;
      mas.innerHTML = html; return;
    }
    if (style === "wystawa") { // jak ściana na wystawie (Tillmans): w pionie, różne wielkości, rozstrzelone, bez rzędów
      const Wc = mas.clientWidth || innerWidth, pad = Wc * 0.04, gapY = innerHeight * 0.05;
      const SZ = [0.45, 0.26, 0.56, 0.21, 0.38, 0.31, 0.52, 0.19, 0.42, 0.35], XP = [0.08, 0.78, 0.4, 0.96, 0.18, 0.6, 0.02, 0.88, 0.3, 0.7], GY = [1, 2.6, 0.4, 1.8, 3.2, 0.8, 2.2, 1.2];
      const placed = []; let out = "";
      L.forEach((i, q) => {
        const it = items[i], r = +it.r;
        let w = Math.min(0.92, (isWide(it) ? 0.7 : SZ[(q * 3 + 1) % SZ.length]) * (Wc < 700 ? 1.9 : 1)) * (Wc - 2 * pad);
        if (w / r > innerHeight * 0.8) w = innerHeight * 0.8 * r;
        let h = w / r, x = pad + XP[(q * 7) % XP.length] * (Wc - 2 * pad - w);
        const sp = Wc >= 700 && getPos(secKey())[it.thumb];
        if (sp) { x = sp[0] * Wc; w = sp[2] * Wc; h = w / r; const y0 = sp[1] * Wc; placed.push({x, y: y0, w, h}); out += tile(it, i).replace(' draggable="true"', "").replace('style="', `style="position:absolute;left:${x.toFixed(1)}px;top:${y0.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;`).replace('</button>', '<span class="rs"></span></button>'); return; }
        let y = 0; placed.forEach(b => { if (x < b.x + b.w + Wc * 0.03 && b.x < x + w + Wc * 0.03) y = Math.max(y, b.y + b.h); });
        const last = placed[placed.length - 1]; if (last) y = Math.max(y, last.y + last.h * 0.35);
        y += gapY * GY[q % GY.length];
        placed.push({x, y, w, h});
        out += tile(it, i).replace(' draggable="true"', "").replace('style="', `style="position:absolute;left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;`).replace('</button>', '<span class="rs"></span></button>');
      });
      const H = Math.max(0, ...placed.map(b => b.y + b.h)) + gapY * 2;
      mas.innerHTML = `<div class="wall" style="height:${H.toFixed(0)}px">${out}</div>`; return;
    }
    if (style === "siatka") { // równa siatka kwadratów
      html = `<div class="sq">${L.map(i => tile(items[i], i).replace('style="aspect-ratio:', 'style="--x:')).join("")}</div>`;
      mas.innerHTML = html; return;
    }
    const PAT = n === 3 ? [2, 3, 1, 3] : [2, 1, 2];
    const rest = L.slice(); let pi = 0;
    while (rest.length) {
      if (isWide(items[rest[0]])) { html += W(rest.shift()); continue; }
      const k = PAT[pi++ % PAT.length], row = [];
      while (row.length < k && rest.length && !isWide(items[rest[0]])) row.push(rest.shift());
      if (row.length === 1) { const it = items[row[0]]; html += `<div class="solo" style="width:min(${n === 3 ? 60 : 78}%, calc(var(--lbh,80vh) * ${+it.r}))">${tile(it, row[0])}</div>`; }
      else html += `<div class="jrow">${row.map(i => T(i, +items[i].r)).join("")}</div>`;
    }
    mas.innerHTML = html || '<p style="padding:40px var(--pad);color:var(--dim)">Coming soon.</p>';
    return;
  }
  if (filter !== "all" && filter !== "foto" && !proj && n > 1) {
    const nonw = L.filter(i => !isWide(items[i])), units = [], taken = new Set();
    const PAT = n === 3 ? ["mos", "row2", "mosR", "row3", "row2"] : ["mos", "row2", "mosR", "row2"];
    let pi = 0;
    const next = (p, cond, k) => nonw.slice(p + 1).filter(j => !taken.has(j) && cond(items[j])).slice(0, k);
    nonw.forEach((i, p) => {
      if (taken.has(i)) return; taken.add(i);
      const it = items[i];
      if (it.r < 1) {
        const nx = nonw.slice(p + 1).find(j => !taken.has(j));
        if (nx != null && items[nx].r <= 1.2) { taken.add(nx); units.push({row: [i, nx]}); return; }
        const hs = next(p, x => x.r > 1.2, 2);
        if (hs.length === 2) { hs.forEach(j => taken.add(j)); units.push({a: i, st: hs, side: units.length % 2}); return; }
        const vs = next(p, x => x.r < 1, n === 3 ? 2 : 1); vs.forEach(j => taken.add(j)); units.push({row: [i, ...vs]}); return;
      }
      const kind = PAT[pi++ % PAT.length];
      if (kind.startsWith("mos")) { const st = next(p, x => x.r > 1.2, 2); if (st.length === 2) { st.forEach(j => taken.add(j)); units.push({a: i, st, side: kind === "mosR" ? 1 : 0}); return; } }
      const k = kind === "row3" ? 2 : 1, more = next(p, x => x.r > 1, k); more.forEach(j => taken.add(j));
      units.push({row: [i, ...more]});
    });
    const cnt = u => u.row ? u.row.length : 3;
    const after = units.map(() => []), first = [];
    L.forEach((i, p) => { if (!isWide(items[i])) return; const k = L.slice(0, p).filter(j => !isWide(items[j])).length; if (!k) { first.push(i); return; } let acc = 0, ui = units.findIndex(u => (acc += cnt(u)) >= k); after[ui < 0 ? units.length - 1 : ui].push(i); });
    const W = i => tile(items[i], i).replace('class="t"', 'class="t full"');
    const T = (i, g) => tile(items[i], i).replace('style="', `style="--r:${g};`);
    html = first.map(W).join("") + units.map((u, ui) => {
      let h;
      if (u.row) h = u.row.length === 1 ? W(u.row[0]) : `<div class="jrow">${u.row.map(i => T(i, +items[i].r)).join("")}</div>`;
      else { const H = u.st.reduce((a, j) => a + 1 / items[j].r, 0), an = T(u.a, items[u.a].r * H), st = `<div class="stk">${u.st.map(j => tile(items[j], j)).join("")}</div>`; h = `<div class="mos">${u.side ? st + an : an + st}</div>`; }
      return h + after[ui].map(W).join("");
    }).join("");
    mas.innerHTML = html || '<p style="padding:40px var(--pad);color:var(--dim)">Coming soon.</p>';
    return;
  }
  const used = new Set();
  const place = (k, j) => { used.add(j); c[k].list.push({i: j, r: items[j].r}); c[k].h += 1 / items[j].r; };
  L.forEach((i, p) => {
    if (used.has(i)) return; const it = items[i];
    if (isWide(it)) {
      if (n > 1) for (let g = 0; g < 14; g++) {
        const hs = c.map(x => x.h), mx = Math.max(...hs), k = hs.indexOf(Math.min(...hs)), d = mx - hs[k];
        if (d < 0.15) break;
        let best = -1, bd = 1e9;
        for (let q = p + 1; q < L.length && q < p + 16; q++) { const j = L[q]; if (used.has(j) || isWide(items[j])) continue; const hh = 1 / items[j].r; if (hh <= d + 0.3 && Math.abs(d - hh) < bd) { bd = Math.abs(d - hh); best = j; } }
        if (best < 0) break; place(k, best);
      }
      flush(); used.add(i); html += tile(it, i).replace('class="t"', 'class="t full"'); return;
    }
    const k = c.reduce((m, x, j) => x.h < c[m].h ? j : m, 0); place(k, i);
  });
  flush();
  mas.innerHTML = html;
  if (!mas.querySelector(".t")) mas.innerHTML = '<p style="padding:40px var(--pad);color:var(--dim)">Coming soon.</p>';
};
const move = (i, to) => { order.splice(order.indexOf(i), 1); order.splice(Math.max(0, Math.min(to, order.length)), 0, i); setSec(secKey(), order, wideSet); layout(true); };
mas.addEventListener("click", e => {
  const t = e.target.closest(".t"); if (!t) return;
  if (t.dataset.p) { location.hash = "art-" + t.dataset.p; scrollTo(0, 0); return; }
  const i = +t.dataset.i;
  if (editing && e.target.closest("[data-wd]")) { wideSet.has(i) ? wideSet.delete(i) : wideSet.add(i); setSec(secKey(), order, wideSet); layout(true); return; }
  if (editing) { const m = e.target.closest("[data-mv]"); if (m) { const vis = [...mas.querySelectorAll(".t")].map(x => +x.dataset.i).sort((a, b) => order.indexOf(a) - order.indexOf(b)); const k = vis.indexOf(i) + +m.dataset.mv; if (k >= 0 && k < vis.length) move(i, order.indexOf(vis[k])); } return; }
  show(i);
});
// swobodne przesuwanie i skalowanie zdjęć w projekcie o stylu "wystawa" (tryb edycji)
let fd = null;
mas.addEventListener("pointerdown", e => {
  const t = e.target.closest(".wall .t"); if (!editing || !t || e.target.closest("[data-mv],[data-wd]")) return;
  e.preventDefault(); const r = e.target.classList.contains("rs");
  fd = {t, r, x0: e.clientX, y0: e.clientY, l: t.offsetLeft, tp: t.offsetTop, w: t.offsetWidth, ar: t.offsetWidth / t.offsetHeight, moved: false};
  try { t.setPointerCapture(e.pointerId); } catch (er) {} t.classList.add("drag");
});
mas.addEventListener("pointermove", e => {
  if (!fd) return; const dx = e.clientX - fd.x0, dy = e.clientY - fd.y0; if (Math.abs(dx) + Math.abs(dy) > 3) fd.moved = true;
  if (fd.r) { const w = Math.max(60, fd.w + dx); fd.t.style.width = w + "px"; fd.t.style.height = (w / fd.ar) + "px"; }
  else { fd.t.style.left = Math.max(0, fd.l + dx) + "px"; fd.t.style.top = Math.max(0, fd.tp + dy) + "px"; }
});
const endFd = () => {
  if (!fd) return; const t = fd.t, moved = fd.moved; t.classList.remove("drag"); fd = null; if (!moved) return;
  const wall = mas.querySelector(".wall"), Wc = wall.clientWidth, pos = {};
  wall.querySelectorAll(".t").forEach(x => { pos[items[+x.dataset.i].thumb] = [+(x.offsetLeft / Wc).toFixed(4), +(x.offsetTop / Wc).toFixed(4), +(x.offsetWidth / Wc).toFixed(4)]; });
  setPos(secKey(), pos); layout(true);
};
mas.addEventListener("pointerup", endFd); mas.addEventListener("pointercancel", endFd);
mas.addEventListener("click", e => { if (editing && e.target.closest(".wall .t")) e.stopImmediatePropagation(); }, true);
let dragI = null;
mas.addEventListener("dragstart", e => { const t = e.target.closest(".t"); if (!t) return; dragI = +t.dataset.i; t.classList.add("drag"); e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", "x"); } catch (er) {} });
mas.addEventListener("dragend", () => { dragI = null; mas.querySelectorAll(".drag,.tgt-a,.tgt-b").forEach(x => x.classList.remove("drag", "tgt-a", "tgt-b")); });
const side = (t, e) => { const r = t.getBoundingClientRect(); return (e.clientX - r.left) / r.width > .5 ? "a" : "b"; };
mas.addEventListener("dragover", e => { const t = e.target.closest(".t"); if (dragI === null || !t) return; e.preventDefault(); mas.querySelectorAll(".tgt-a,.tgt-b").forEach(x => x.classList.remove("tgt-a", "tgt-b")); if (+t.dataset.i !== dragI) t.classList.add("tgt-" + side(t, e)); });
mas.addEventListener("drop", e => { const t = e.target.closest(".t"); if (dragI === null || !t) return; e.preventDefault(); const j = +t.dataset.i; if (j === dragI) return; const after = side(t, e) === "a"; order.splice(order.indexOf(dragI), 1); order.splice(order.indexOf(j) + (after ? 1 : 0), 0, dragI); dragI = null; setSec(secKey(), order, wideSet); layout(true); });
const setEdit = on => { editing = on; document.body.classList.toggle("edit", on); layout(true); };
const edlink = document.getElementById("edlink");
if (location.hash === "#edit" || window.EDIT_LINK) edlink.classList.add("show");
edlink.addEventListener("click", () => { setEdit(true); scrollTo(0, 0); });
document.getElementById("ed-done").addEventListener("click", () => setEdit(false));
document.getElementById("ed-reset").addEventListener("click", () => { delete LOC[secKey()]; save(); layout(true); });
document.getElementById("ed-copy").addEventListener("click", async e => {
  const all = Object.assign({}, BASE, LOC);
  const txt = "window.LAYOUT = " + JSON.stringify(all, null, 1) + ";\n";
  try { await navigator.clipboard.writeText(txt); e.target.textContent = "Copied ✓"; } catch (er) { e.target.textContent = "Copy failed"; }
  setTimeout(() => e.target.textContent = "Copy layout", 2000);
});
const route = () => {
  const h = location.hash.slice(1);
  proj = h.startsWith("art-") && ART.some(p => p.id === h.slice(4)) ? h.slice(4) : null;
  view = h === "bio" ? "bio" : h === "contact" ? "contact" : h === "art" || proj ? "art" : "work";
  if ((view === "bio" || view === "contact") && editing) setEdit(false);
  document.documentElement.style.setProperty("--hh", document.querySelector("header").offsetHeight + "px");
  document.getElementById("contact-v").hidden = view !== "contact";
  document.getElementById("nav-contact").classList.toggle("on", view === "contact");
  document.getElementById("bio-v").hidden = view !== "bio";
  document.getElementById("mas").hidden = view === "bio" || view === "contact";
  document.getElementById("nav-bio").classList.toggle("on", view === "bio");
  if (view === "art" && !proj && editing) setEdit(false);
  document.body.classList.toggle("art", view === "art");
  document.getElementById("art-h").hidden = !(view === "art" && !proj) || ART_TBC;
  const ph = document.getElementById("ph-head"); ph.hidden = !proj;
  if (proj) { const p = ART.find(x => x.id === proj); ph.innerHTML = `<a href="#art">← projects</a><h1>${esc(p.title)}</h1>${p.text ? `<p>${esc(p.text)}</p>` : ""}`; }
  document.getElementById("nav-art").classList.toggle("on", view === "art");
  document.querySelectorAll("nav .f").forEach(x => x.classList.toggle("on", view === "work" && x.dataset.f === filter));
  layout(true);
};
addEventListener("hashchange", route);
document.getElementById("home").addEventListener("click", e => {
  e.preventDefault(); filter = "all";
  history.pushState(null, "", location.pathname + location.search); route(); scrollTo(0, 0);
});
document.querySelectorAll("nav .f").forEach(b => b.addEventListener("click", () => {
  if (view === "art" || view === "bio" || view === "contact") { filter = b.dataset.f; history.pushState(null, "", location.pathname + location.search); route(); scrollTo(0, 0); return; }
  filter = b.dataset.f; document.querySelectorAll("nav .f").forEach(x => x.classList.toggle("on", x === b)); layout(true);
}));
let rzW = innerWidth; addEventListener("resize", () => { if (proj && innerWidth !== rzW) { rzW = innerWidth; layout(true); } else layout(); });

const lb = document.getElementById("lb"), media = document.getElementById("lb-media"), link = document.getElementById("lb-link"), ti = document.getElementById("lb-ti");
let cur = 0;
// proporcje filmów z Vimeo (szerokość/wysokość), żeby okno odtwarzacza pasowało do filmu, a nie do kafelka
const VR = {"138330201":2.3407,"170956086":1.7778,"207103421":1.9722,"216638705":1.7778,"216643815":2.6962,"231055932":1.775,"231082670":2.3933,"236055157":1.7778,"255361025":1.7778,"279985952":1.7778,"285997322":1.7778,"286002671":1.7778,"292939176":1.7778,"317053881":1.7778,"369581893":2.3933,"864430621":1.775,"884371989":1.775,"956997255":1.775,"957047481":1.775,"1058548819":1.775,"1066294436":1.775,"1077943093":1.775,"1234369406":0.5634,"1234371884":0.5634,"1234374660":0.5634,"1234375431":0.5634};
const show = i => {
  cur = i; const it = items[i], u = it.video || "";
  const isF = it.type === "foto" && !u;
  const rr = (vmId(u) && VR[vmId(u)]) || (isF ? (it.r || 1.5) : (it.r < 1 ? it.r : 16/9));
  media.style.aspectRatio = rr; media.style.width = (isF || rr < 1.7) ? "min(100%, calc(var(--lbh,80vh) * " + rr + "))" : ""; media.style.background = isF ? "transparent" : ""; media.style.margin = "0 auto";
  ti.innerHTML = `<b>${esc(it.artist)}</b> — ${esc(it.title).replace(/\n/g, " ")} <span>${esc(it.note || "")}</span>`;
  media.innerHTML = ""; link.hidden = !u; link.href = u || "#";
  if (ytId(u) || vmId(u)) {
    const f = document.createElement("iframe");
    f.src = ytId(u) ? "https://www.youtube.com/embed/" + ytId(u) + "?autoplay=1" : "https://player.vimeo.com/video/" + vmId(u) + "?autoplay=1";
    f.allow = "autoplay; fullscreen; picture-in-picture"; f.allowFullscreen = true; media.append(f);
  } else if (it.type === "foto") {
    if (it.thumb || it.full) { const im = document.createElement("img"); im.onload = () => { const q = im.naturalWidth / im.naturalHeight; if (q && cur === i) { media.style.aspectRatio = q; media.style.width = "min(100%, calc(var(--lbh,80vh) * " + q + "))"; } }; im.onerror = () => { if (im.src.indexOf(it.thumb) < 0 && it.thumb) im.src = it.thumb; }; im.src = it.full || it.thumb; im.alt = it.title; media.append(im); } else { const n = document.createElement("div"); n.className = "lb-note"; n.textContent = "Photo coming soon."; media.append(n); }
  } else if (u && isFile(u)) {
    const v = document.createElement("video"); v.src = u; v.controls = true; v.autoplay = true; v.playsInline = true; v.preload = "auto"; v.poster = it.thumb; media.append(v);
  } else {
    const im = document.createElement("img"); im.src = it.thumb; im.alt = ""; media.append(im);
    const n = document.createElement("div"); n.className = "lb-note"; n.textContent = "Video coming soon."; media.append(n);
  }
  if (!lb.open) { lb.showModal(); lb.focus(); }
};
const vis = () => [...mas.querySelectorAll(".t")].map(t => +t.dataset.i).sort((a, b) => a - b);
const step = d => { const v = vis(); show(v[(v.indexOf(cur) + d + v.length) % v.length]); };
document.getElementById("lb-prev").addEventListener("click", () => step(-1));
document.getElementById("lb-next").addEventListener("click", () => step(1));
document.getElementById("lb-close").addEventListener("click", () => lb.close());
lb.addEventListener("close", () => { media.innerHTML = ""; });
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
document.addEventListener("keydown", e => { if (!lb.open) return; if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
route();
document.getElementById("y").textContent = new Date().getFullYear();

/* ==== ruchome kafelki: krótkie pętle z teledysków grają cały czas, gdy kafelek jest widoczny (tylko komputer) ==== */
const LOOPS = {"thumbs/amnesty.jpg":"video/loops/amnesty.mp4","thumbs/biedronka-kids.jpg":"video/loops/biedronka-kids.mp4","thumbs/dayup.jpg":"video/loops/dayup.mp4","thumbs/hfpc-film2.jpg":"video/loops/hfpc-film2.mp4","thumbs/hfpc.jpg":"video/loops/hfpc.mp4","thumbs/ing-siostra.jpg":"video/loops/ing-siostra.mp4","thumbs/ing.jpg":"video/loops/ing.mp4","thumbs/kalina.jpg":"video/loops/kalina.mp4","thumbs/miod.jpg":"video/loops/miod.mp4","thumbs/niebo.jpg":"video/loops/niebo.mp4","thumbs/notus.jpg":"video/loops/notus.mp4","thumbs/ogien-trawa.jpg":"video/loops/ogien-trawa.mp4","thumbs/ogien.jpg":"video/loops/ogien.mp4","thumbs/papaya.jpg":"video/loops/papaya.mp4","thumbs/pzu-30s.jpg":"video/loops/pzu-30s.mp4","thumbs/pzu.jpg":"video/loops/pzu.mp4","thumbs/sinsay-seria.jpg":"video/loops/sinsay-seria.mp4","thumbs/sinsay.jpg":"video/loops/sinsay.mp4","thumbs/swiatlo.jpg":"video/loops/swiatlo.mp4","thumbs/swps-kibic.jpg":"video/loops/swps-kibic.mp4","thumbs/swps.jpg":"video/loops/swps.mp4","thumbs/tictac-smak.jpg":"video/loops/tictac-smak.mp4","thumbs/yope-aqua.jpg":"video/loops/yope-aqua.mp4"};
if (matchMedia("(hover: hover) and (pointer: fine)").matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(en => { const v = en.target.querySelector("video.lp"); if (!v) return;
    if (en.isIntersecting && !editing) { const p = v.play(); if (p) p.then(() => v.classList.add("on")).catch(() => {}); } else v.pause(); }), {threshold: 0.15});
  const attach = () => { mas.querySelectorAll(".t").forEach(t => { const it = items[+t.dataset.i]; const src = it && LOOPS[it.thumb]; if (!src || t.querySelector("video.lp")) return;
    const v = document.createElement("video"); v.className = "lp"; v.muted = true; v.loop = true; v.playsInline = true; v.preload = "metadata"; v.src = src; t.insertBefore(v, t.querySelector(".ov")); io.observe(t); }); };
  new MutationObserver(attach).observe(mas, {childList: true}); attach();
}

/* ==== płynne pojawianie się kafelków (zakładka photo i pozostałe) ==== */
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const rio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const t = en.target; const d = Math.min(240, (t.getBoundingClientRect().left / innerWidth) * 260); t.style.transitionDelay = d.toFixed(0) + "ms"; t.classList.add("in"); rio.unobserve(t); setTimeout(() => { t.style.transitionDelay = ""; }, 1200); } }), {rootMargin: "0px 0px -6% 0px", threshold: 0.05});
  const prepT = () => { mas.querySelectorAll(".t:not(.rv)").forEach(t => { t.classList.add("rv"); rio.observe(t);
    const im = t.querySelector("img"); if (im && !im.classList.contains("fi")) { if (im.complete && im.naturalWidth) im.classList.add("fi", "ld"); else { im.classList.add("fi"); const ok = () => im.classList.add("ld"); im.addEventListener("load", ok, {once: true}); im.addEventListener("error", ok, {once: true}); } } }); };
  new MutationObserver(prepT).observe(mas, {childList: true, subtree: true}); prepT();
}

/* ==== SLIDESHOW na stronie głównej: true = włączony, false = wyłączony ==== */
const SLIDESHOW = true;
if (SLIDESHOW) (()=>{const H=document.getElementById("hero");if(!H)return;
const ALL=(window.PROJEKTY||(typeof items!=="undefined"?items:[]));const L=[...new Set(ALL.filter(p=>p.cat==="foto"&&p.full).map(p=>p.full).concat(ALL.filter(p=>p.cat==="teledyski"&&p.thumb).map(p=>p.thumb)))];const F=[...H.querySelectorAll(".hf")];let k=0,last=-1,ready=[];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
/* preload + decode, a few at a time, keep only fully ready ones */
let q=L.slice().sort(()=>Math.random()-.5);
const load=()=>{const u=q.shift();if(!u)return;const im=new Image();im.decoding="async";im.src=u;
 (im.decode?im.decode():new Promise(r=>im.onload=r)).then(()=>{D[u]=[im.naturalWidth,im.naturalHeight];ready.push(u)}).catch(()=>{}).finally(load);};
for(let t=0;t<4;t++)load();
const D={};const capOf=u=>{const d=D[u];if(!d)return 1;const W=H.clientWidth,Hh=H.clientHeight;const cv=Math.max(W/d[0],Hh/d[1]);return Math.max(1,2/cv)};
const G={"photos/baleeyn-eyewear.jpg":[{"t":"m","p":[44.9,23.1],"s":2.26},{"t":"g","p":[55,88],"s":2.8}],"photos/buenos-aires.jpg":[{"t":"m","p":[53.1,57.2],"s":3.82},{"t":"g","p":[77,50],"s":2.8}],"photos/cien.jpg":[{"t":"m","p":[50.7,62.9],"s":2.2}],"photos/dziewczynka.jpg":[{"t":"m","p":[53.4,50.1],"s":2.2},{"t":"g","p":[50,80],"s":2.8}],"photos/foto-92830007.jpg":[{"t":"m","p":[98.2,25.8],"s":5.85},{"t":"m","p":[73.0,35.4],"s":6},{"t":"m","p":[19.5,28.4],"s":5.09},{"t":"m","p":[36.1,25.1],"s":6},{"t":"m","p":[67.0,31.1],"s":6}],"photos/foto-b1064004.jpg":[{"t":"m","p":[51.2,37.1],"s":2.2},{"t":"g","p":[40,22],"s":2.8}],"photos/foto-crystals.jpg":[{"t":"m","p":[59.5,56.5],"s":3.53},{"t":"g","p":[22,55],"s":2.8}],"photos/foto-handsome-furs.jpg":[{"t":"m","p":[51.7,36.7],"s":6}],"photos/foto-hassel-monia.jpg":[{"t":"m","p":[44.0,32.2],"s":5.29},{"t":"g","p":[40,75],"s":2.8}],"photos/foto-kwiatkowski-1014.jpg":[{"t":"m","p":[63.1,76.5],"s":2.2}],"photos/foto-monika-7525.jpg":[{"t":"m","p":[61.3,50.2],"s":2.2},{"t":"g","p":[40,72],"s":2.8}],"photos/foto-morawicki-3.jpg":[{"t":"m","p":[57.1,26.7],"s":3.99},{"t":"g","p":[37,60],"s":2.8}],"photos/foto-natalia-2015.jpg":[{"t":"m","p":[51.5,42.2],"s":2.2}],"photos/foto-p645-200001.jpg":[{"t":"m","p":[55.8,53.4],"s":2.2}],"photos/foto-pentax173.jpg":[{"t":"m","p":[47.8,57.9],"s":2.2}],"photos/foto-pik1.jpg":[{"t":"m","p":[76.5,29.9],"s":6},{"t":"m","p":[72.2,52.9],"s":6},{"t":"m","p":[19.8,22.5],"s":6},{"t":"m","p":[59.0,30.2],"s":6},{"t":"g","p":[72,20],"s":2.8}],"photos/japonia-tokio.jpg":[{"t":"m","p":[49.5,40.2],"s":4.66},{"t":"m","p":[10.8,68.3],"s":6}],"photos/lena-hela-trawa.jpg":[{"t":"m","p":[73.9,47.9],"s":5.98}],"photos/lena-hela.jpg":[{"t":"m","p":[70.1,36.6],"s":4.01},{"t":"m","p":[49.4,23.7],"s":3.69},{"t":"g","p":[37,90],"s":2.8}],"photos/maciek-pies.jpg":[{"t":"m","p":[52.0,23.9],"s":4.62},{"t":"g","p":[48,30],"s":2.8}],"photos/maciek.jpg":[{"t":"m","p":[46.6,31.6],"s":2.64},{"t":"g","p":[82,80],"s":2.8}],"photos/ojciec-corka.jpg":[{"t":"m","p":[59.1,64.5],"s":2.56},{"t":"g","p":[45,28],"s":2.8}],"photos/okno-swiatlo.jpg":[{"t":"m","p":[69.6,52.5],"s":2.2},{"t":"g","p":[60,75],"s":2.8}],"photos/portret-kaptur.jpg":[{"t":"m","p":[58.1,40.2],"s":2.2},{"t":"g","p":[28,25],"s":2.8},{"t":"g","p":[60,45],"s":2.8}],"photos/portret.jpg":[{"t":"m","p":[50.3,45.7],"s":2.2},{"t":"g","p":[55,85],"s":2.8}],"photos/tosia-14.jpg":[{"t":"m","p":[41.5,49.9],"s":2.2}],"photos/tosia-kwiat.jpg":[{"t":"m","p":[46.6,45.4],"s":2.79},{"t":"g","p":[45,88],"s":2.8},{"t":"m","p":[45,55],"s":4}],"photos/twarz.jpg":[{"t":"m","p":[44.1,43.8],"s":2.2},{"t":"m","p":[50,80],"s":2.2}],"photos/wpt.jpg":[{"t":"m","p":[37.3,31.5],"s":2.2}],"photos/wlosy.jpg":[{"t":"g","p":[40,55],"s":2.8}],"photos/kark.jpg":[{"t":"g","p":[55,72],"s":2.8}],"thumbs/miod.jpg":[{"t":"m","p":[16.0,69.1],"s":2.2}],"thumbs/niebo.jpg":[{"t":"m","p":[90.4,9.7],"s":6}]};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const frame=(im,x,y,sc)=>{const tx=cl(50-x,(100-x)*(1-sc),x*(sc-1)),ty=cl(50-y,(100-y)*(1-sc),y*(sc-1));
 im.style.objectPosition=x+"% "+y+"%";im.style.transformOrigin=x+"% "+y+"%";
 im.style.transition="none";im.style.transform="translate3d("+tx.toFixed(1)+"%,"+ty.toFixed(1)+"%,0) scale("+sc+")";im._end="translate3d("+tx.toFixed(1)+"%,"+ty.toFixed(1)+"%,0) scale("+(sc*1.035).toFixed(3)+")";};
const prep=()=>{if(!ready.length||F[k^1].classList.contains("prev"))return false;const tv=ready.filter(x=>x.indexOf("thumbs/")===0);const pool=(tv.length&&Math.random()<0.25)?tv:ready;let j;do{j=Math.floor(Math.random()*pool.length)}while(pool.length>1&&pool[j]===last);
 const u=pool[j];last=u;const im=F[k^1].firstChild;im.src=u;const g=G[u],r=Math.random();
 const cap=capOf(u);
 if(g&&r<0.5){const p=g[Math.floor(Math.random()*g.length)];frame(im,p.p[0],p.p[1],+Math.min(4,cap,p.s*(0.9+Math.random()*0.3)).toFixed(2));}
 else{const sc=Math.min(cap,rnd([1,1,1,1.2,1.5,1.8,2.2]));frame(im,15+Math.random()*70,15+Math.random()*70,+sc.toFixed(2));}
 im._p=im.decode?im.decode().catch(()=>{}):Promise.resolve();return true;};
const swap=()=>{const o=F[k],n=F[k^1],im=n.firstChild;o.classList.remove("on");o.classList.add("prev");n.classList.add("on");k^=1;
 requestAnimationFrame(()=>{im.style.transition="transform 900ms linear";if(im._end)im.style.transform=im._end;});
 setTimeout(()=>o.classList.remove("prev"),190);};
const STEP=220;let next=0,prepped=false,busy=false;
const tick=t=>{requestAnimationFrame(tick);if(H.hidden||document.hidden)return;
 if(!prepped&&!busy){prepped=prep();}
 if(prepped&&t>=next&&!busy){busy=true;F[k^1].firstChild._p.then(()=>{swap();prepped=false;busy=false;next=performance.now()+STEP;});}};
const vis=()=>{const h=location.hash.replace("#","");const f=document.querySelector("nav .f.on");H.hidden=!!h||!!(f&&f.dataset.f!=="all");document.body.classList.toggle("home-solo",!H.hidden);
 document.documentElement.style.setProperty("--hh",document.querySelector("header").offsetHeight+"px")};
addEventListener("hashchange",vis);addEventListener("resize",vis);document.addEventListener("click",()=>setTimeout(vis,0));vis();

if(matchMedia("(prefers-reduced-motion: reduce)").matches){const w=setInterval(()=>{if(prep()){F[k^1].firstChild._p.then(swap);clearInterval(w)}},200)}else requestAnimationFrame(tick);})();
}
