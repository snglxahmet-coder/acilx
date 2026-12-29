/* Yamaç görünümü: başlık resmi, telefon uygulaması gibi sayfa kayması, küçülen üst çubuk, beklemeden açılan Vaka.
   Yalnız data-palette=yamac iken çalışır. Kural: hareket yalnız dokunuşa cevap verir, yarıda kesilebilir, süs yoktur. İçeriğe dokunmaz. */
{
const kok = document.documentElement, $1 = s => document.querySelector(s), sor = q => window.matchMedia ? matchMedia(q) : { matches: false };
const koyuMu = sor("(prefers-color-scheme: dark)"), azMi = sor("(prefers-reduced-motion: reduce)");
const yamacMi = () => kok.dataset.palette === "yamac", koyu = () => kok.dataset.theme ? kok.dataset.theme === "dark" : koyuMu.matches, dar = () => innerWidth < 900;
const IOS = "cubic-bezier(.32,.72,0,1)";
const an = (el, kare, o) => { if (!el || !el.animate || azMi.matches || !yamacMi()) return null; try { return el.animate(kare, { duration: 380, easing: IOS, ...o }); } catch (e) { return null; } };
const bitince = (a, sure, f) => { let oldu = false; const g = () => { if (!oldu) { oldu = true; f(); } }; if (a) a.onfinish = a.oncancel = g; setTimeout(g, a ? sure + 150 : 0); };
const kimliksiz = k => { k.removeAttribute("id"); k.querySelectorAll("[id],[name]").forEach(x => { x.removeAttribute("id"); x.removeAttribute("name"); }); k.setAttribute("aria-hidden", "true"); k.inert = true; return k; };
const kapsul = f => { try { return f(); } catch (e) { return null; } };
document.addEventListener("touchstart", () => {}, { passive: true }); // iOS'ta :active ancak bununla anında görünür

/* Vaka sayfası ana uygulamanın içinde mi açıldı? */
const ana = kapsul(() => window.parent !== window && window.parent.yamacKabuk) || null;
if (ana) kok.classList.add("gomulu");

/* ---------- yaprak: üst çubuk + içerik + başlık resmi ---------- */
const gor = $1("#view"), uyg = $1("#app"), ust = $1("body > header"), govde = gor || uyg || $1("body > main");
const yaprak = document.createElement("div"), zemin = document.createElement("div"); yaprak.className = "sayfa"; zemin.className = "zemin"; zemin.setAttribute("aria-hidden", "true"); zemin.innerHTML = "<i></i>";
document.body.insertBefore(yaprak, document.body.firstChild); yaprak.appendChild(zemin); if (ust) yaprak.appendChild(ust); if (govde) yaprak.appendChild(govde); if (gor) gor.classList.add("gv");
const resim = zemin.firstChild, GERI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4.500 7.500 12l7.500 7.500"/></svg>';
const kisa = document.createElement("div"); kisa.className = "kisa"; kisa.innerHTML = `<button class="geri" type="button" aria-label="Geri" tabindex="-1">${GERI}</button><b aria-hidden="true"></b><span></span>`; yaprak.after(kisa);

let baslik = null, esik = 1e9, zh = 0;
const kaydir = () => {
  const y = scrollY; if (y < 0) { zemin.style.transform = `translateY(${y}px) scale(${1 - y / Math.max(200, zh)})`; resim.style.transform = ""; } // başta fazla çekince resim uzar, boşluk görünmez
  else { if (zemin.style.transform) zemin.style.transform = ""; if (y < zh) resim.style.transform = dar() && !azMi.matches ? `translate3d(0,${(y * .32).toFixed(1)}px,0)` : ""; }
  kisa.classList.toggle("on", yamacMi() && y > esik);
};
const yuzey = () => {
  const f = baslik = govde && (govde.matches(".film") ? govde : govde.querySelector(".film,.hero")), pc = !dar();
  yaprak.classList.toggle("ustlu", !!f && yamacMi());
  if (!f) { zemin.style.cssText = "display:none"; esik = 1e9; zh = 0; kaydir(); return; }
  let x = 0, y = 0; for (let e = f; e && e !== yaprak; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
  const alt = y + f.offsetHeight, u = pc ? 16 : 0; zh = alt - u + (pc ? 24 : 0); zemin.classList.toggle("ana", f.matches(".ana,.hero"));
  zemin.style.cssText = `top:${u}px;left:${pc ? Math.max(0, x - 32) : 0}px;width:${pc ? f.offsetWidth + 64 + "px" : "100%"};height:${zh}px`;
  const h = f.querySelector("h1"); kisa.querySelector("b").textContent = h ? h.textContent : ""; esik = f.matches(".ana,.hero") ? 250 : Math.max(60, alt - 78); kaydir();
};
addEventListener("scroll", kaydir, { passive: true }); addEventListener("resize", yuzey); addEventListener("load", yuzey); if (document.fonts && document.fonts.ready) document.fonts.ready.then(yuzey);
if (window.ResizeObserver && govde) new ResizeObserver(() => { if (baslik && !yaprak.classList.contains("kayan")) yuzey(); }).observe(govde);

/* ---------- açık/koyu düğmesi: seçim Ben > Ayarlar'daki Tema ile aynı yerde saklanır ---------- */
let vakaPen = null;
{
  const d = document.createElement("button"), cubuk = ust && ust.querySelector(".bar"); d.type = "button"; d.className = "isik";
  d.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><g class="gu"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"/></g><path class="ay" d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>';
  const yaz = () => {
    const k = koyu(), g = yamacMi(), mt = $1('meta[name="theme-color"]'); d.hidden = !g; d.classList.toggle("gece", k); d.setAttribute("aria-label", k ? "Açık temaya geç" : "Koyu temaya geç");
    if (g && mt) mt.setAttribute("content", "#060B06"); yuzey();
    if (vakaPen) kapsul(() => { const v = vakaPen.document.documentElement; for (const a of ["theme", "palette"]) if (kok.dataset[a]) v.dataset[a] = kok.dataset[a]; else delete v.dataset[a]; });
  };
  d.addEventListener("click", () => {
    const t = koyu() ? "light" : "dark"; try { localStorage.setItem("acilx:theme", JSON.stringify(t)); } catch (e) {}
    kok.dataset.theme = t; const s = $1("#theme"); if (s) s.textContent = "Tema: " + (t === "dark" ? "Koyu" : "Açık");
  });
  if (cubuk) { if (gor) cubuk.insertAdjacentHTML("afterbegin", `<button class="geri" type="button" aria-label="Geri">${GERI}</button>`); cubuk.appendChild(d); }
  new MutationObserver(yaz).observe(kok, { attributes: true, attributeFilter: ["data-theme", "data-palette"] });
  if (koyuMu.addEventListener) koyuMu.addEventListener("change", yaz);
  yaz();
}

/* ---------- alt menü: seçili sekmenin zemini yeni yerine kayar ---------- */
const nav = $1("nav.tabs");
if (nav) {
  const im = document.createElement("i"); im.className = "im"; im.setAttribute("aria-hidden", "true"); nav.insertBefore(im, nav.firstChild);
  const L = [...nav.querySelectorAll("a")]; let eski = null; try { eski = JSON.parse(sessionStorage.getItem("acilx:sekme")); } catch (e) {}
  const yer = a => ({ x: a.offsetLeft, y: a.offsetTop, w: a.offsetWidth, h: a.offsetHeight }), git = y => `translate(${y.x}px,${y.y}px)`;
  const koy = () => {
    const a = nav.querySelector("a[aria-current=page]"); if (!a) { im.style.opacity = 0; return; }
    const y = yer(a); if (!y.w) return; im.style.cssText = `opacity:1;width:${y.w}px;height:${y.h}px;transform:${git(y)}`;
    const n = L.indexOf(a), e = eski != null && eski !== n && L[eski] ? yer(L[eski]) : null; eski = n; try { sessionStorage.setItem("acilx:sekme", n); } catch (x) {}
    if (e) an(im, [{ transform: git(e) }, { transform: git(y) }], { duration: 320 });
  };
  new MutationObserver(koy).observe(nav, { subtree: true, attributes: true, attributeFilter: ["aria-current"] });
  addEventListener("resize", koy); addEventListener("load", koy); if (document.fonts && document.fonts.ready) document.fonts.ready.then(koy); koy();
}

/* ---------- sayfalar ---------- */
if (gor) {
  const derin = h => !h || /^(konular|sistem|ara|tumu|sinav|ben)$/.test(h) ? 0 : /^(sistem-|semptom-|algoritmalar|hesapla|kayitli|kaynaklar|bildirimler|pro)/.test(h) ? 1 : 2;
  const adres = () => (location.hash || "#konular").slice(1), sekme = h => /^(sinav)/.test(h) ? "sinav" : /^(ben|kayit|kaynak|bildirim|pro)/.test(h) ? "ben" : "ara";
  let simdi = adres(), gecis = null, sonY = 0, sessiz = false, sistem = 0, surum = 0; const yol = [simdi], KY = new Map(), arka = new Map(), SON = {};
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  addEventListener("scroll", () => { if (!vakada()) sonY = scrollY; }, { passive: true });
  // tarayıcı geçmişindeki yer: geri mi ileri mi, buradan anlaşılır
  let no = kapsul(() => history.state && history.state.yn) || 0; const GEC = { [no]: simdi }; const numara = () => kapsul(() => history.replaceState({ ...(history.state || {}), yn: no }, "")); numara();
  addEventListener("popstate", e => { if (e.hasUAVisualTransition) sistem = Date.now(); }); // geri kaydırmayı sistem zaten gösterdiyse ikinci kez oynatma

  const kopya = () => { // eski sayfanın o andaki görüntüsü
    if (azMi.matches || !yamacMi() || !gor.animate || yaprak.getElementsByTagName("*").length > 2600) return null;
    const r = yaprak.getBoundingClientRect(), k = document.createElement("div"), y = kimliksiz(yaprak.cloneNode(true)); y.classList.remove("kayan"); y.style.cssText = `left:${dar() ? 0 : r.left}px;top:${r.top}px;width:${r.width}px`;
    k.className = "eski"; k.setAttribute("aria-hidden", "true"); k.inert = true; k.appendChild(y); return k;
  };
  let suren = []; const topla = () => { const L = suren; suren = []; L.forEach(f => f()); };
  const oynat = (k, tur) => {
    topla(); if (!k) return; const no = ++surum;
    if (tur === "gec" || !dar()) { k.classList.add("ust"); document.body.appendChild(k); const a = an(k, [{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: "linear", fill: "forwards" }), son = () => k.remove(); suren.push(() => { if (a) { a.onfinish = a.oncancel = null; a.cancel(); } son(); }); bitince(a, 140, son); return; }
    const it = tur === "it", y = k.firstChild; k.classList.toggle("ust", !it); document.body.appendChild(k); yaprak.classList.toggle("kayan", it);
    const a = an(yaprak, it ? [{ transform: "translateX(100%)" }, { transform: "none" }] : [{ transform: "translateX(-28%)" }, { transform: "none" }]);
    const b = an(y, it ? [{ transform: "none", opacity: 1 }, { transform: "translateX(-28%)", opacity: .6 }] : [{ transform: "none" }, { transform: "translateX(104%)" }], { fill: "forwards" });
    if (!it) k.style.background = "none";
    const son = () => { k.remove(); if (surum === no) yaprak.classList.remove("kayan"); }; suren.push(() => { for (const x of [a, b]) if (x) { x.onfinish = x.oncancel = null; x.cancel(); } son(); }); bitince(b, 380, son);
  };

  const cik = h => { if (GEC[no - 1] === h) history.back(); else location.hash = "#" + h; };
  const ustSayfa = () => yol.length > 1 ? yol[yol.length - 2] : derin(simdi) ? sekme(simdi) === "ben" ? "ben" : "konular" : null;
  document.querySelectorAll("header .geri,.kisa .geri").forEach(b => b.addEventListener("click", () => { const u = ustSayfa(); if (u) cik(u); }));
  kisa.querySelector("b").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  // app.js'in dinleyicisinden önce çalışır: eski sayfanın görüntüsünü ve yönü alır
  addEventListener("hashchange", e => {
    const h = adres(), st = kapsul(() => history.state && history.state.yn); let geriMi = false;
    if (st != null && st !== no) { geriMi = st < no; no = st; } else if (st == null) { no++; numara(); } GEC[no] = h;
    if (h === "vaka" && !vakaPen && yamacMi()) { e.stopImmediatePropagation(); location.replace("vaka.html"); return; }
    if (h === "vaka" && vakaPen) { e.stopImmediatePropagation(); vakaAc(); return; }
    if (vakada()) { const ayni = h === simdi; vakaKapat(ayni); if (ayni) { e.stopImmediatePropagation(); return; } }
    if (h === simdi) return; KY.set(simdi, sonY); SON[sekme(simdi)] = simdi; kisa.classList.remove("on");
    const fark = derin(h) - derin(simdi), once = yol.length > 1 && yol[yol.length - 2] === h, tab = sekme(h) !== sekme(simdi) || (!fark && !derin(h)), geri = !tab && (once || geriMi || fark < 0);
    if (tab) { yol.length = 0; if (derin(h)) yol.push(sekme(h) === "ben" ? "ben" : "konular"); yol.push(h); } else if (geri) { while (yol.length && yol[yol.length - 1] !== h) yol.pop(); if (!yol.length) yol.push(h); } else yol.push(h);
    const k = sessiz ? null : kopya(); if (k && !geri && !tab) { arka.set(simdi, k.cloneNode(true)); if (arka.size > 6) arka.delete(arka.keys().next().value); }
    gecis = { h, k, tur: tab ? "gec" : geri ? "cek" : "it", don: geri || tab && KY.has(h) && sekmeden, sessiz: sessiz || Date.now() - sistem < 400 }; sessiz = false; sekmeden = false; simdi = h;
  });
  let sekmeden = false;
  new MutationObserver(() => {
    const g = gecis; gecis = null; yaprak.classList.toggle("ic", derin(simdi) > 0); yuzey(); if (!yamacMi()) return;
    if (g) { if (g.don && KY.get(g.h) > 0) { scrollTo(0, KY.get(g.h)); kaydir(); } sonY = scrollY; if (!g.sessiz) oynat(g.k, g.tur); else yaprak.style.transform = ""; }
    else if (gor.querySelector(".quizbar")) an(gor.querySelector(".qcard"), [{ opacity: 0, transform: "translateX(28px)" }, { opacity: 1, transform: "none" }], { duration: 300 });
    else if (gor.querySelector(".score")) an(gor, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
  }).observe(gor, { childList: true });

  /* parmakla geri: sayfa parmağı izler, bırakınca hızına göre gider ya da döner. Ekranın en solu telefonun kendi hareketine bırakılır */
  let P = null;
  const yatayMi = e => { for (; e && e !== yaprak; e = e.parentElement) if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) || e.scrollWidth > e.clientWidth + 4 && /(auto|scroll)/.test(getComputedStyle(e).overflowX)) return true; return false; };
  yaprak.addEventListener("touchstart", e => {
    P = null; if (e.touches.length !== 1 || !yamacMi() || azMi.matches || !dar() || yol.length < 2 || !yaprak.animate) return; const t = e.touches[0], u = yol[yol.length - 2];
    if (t.clientX < 28 || !arka.has(u) || yatayMi(e.target)) return; P = { x: t.clientX, y: t.clientY, u, dx: 0, v: 0, z: performance.now(), k: null };
  }, { passive: true });
  yaprak.addEventListener("touchmove", e => {
    if (!P) return; const t = e.touches[0], dx = t.clientX - P.x, dy = t.clientY - P.y;
    if (!P.k) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * .7 || dx < -10 || e.touches.length > 1) { P = null; return; } if (dx < 12) return; topla(); P.x = t.clientX; P.k = arka.get(P.u); P.ic = P.k.firstChild; P.k.classList.remove("ust"); document.body.appendChild(P.k); yaprak.classList.add("kayan"); kisa.classList.remove("on"); return; }
    const n = performance.now(), d = Math.max(0, dx); const w = Math.exp(-(n - P.z) / 60); P.v = P.v * w + (1 - w) * (d - P.dx) / Math.max(1, n - P.z); P.z = n; P.dx = d; const o = d / innerWidth;
    yaprak.style.transform = `translate3d(${d}px,0,0)`; P.ic.style.transform = `translate3d(${-28 * (1 - o)}%,0,0)`; P.ic.style.opacity = .6 + .4 * o;
  }, { passive: true });
  const birak = iptal => {
    const p = P; P = null; if (!p || !p.k) return; if (performance.now() - p.z > 90) p.v = 0; const g = innerWidth, git = !iptal && (p.v > .35 || p.dx > g * .42 && p.v > -.2), kalan = git ? g - p.dx : p.dx, sure = Math.max(120, Math.min(340, kalan / Math.max(1.1, Math.abs(p.v))));
    const a = an(yaprak, [{ transform: `translateX(${p.dx}px)` }, { transform: git ? `translateX(${g}px)` : "none" }], { duration: sure, fill: "forwards", easing: "cubic-bezier(.2,.8,.3,1)" });
    an(p.ic, [{ transform: p.ic.style.transform, opacity: p.ic.style.opacity }, { transform: git ? "none" : "translateX(-28%)", opacity: git ? 1 : .6 }], { duration: sure, fill: "forwards", easing: "cubic-bezier(.2,.8,.3,1)" });
    let bitti = false; const son = () => {
      if (bitti) return; bitti = true; const sil = () => { p.k.remove(); p.ic.getAnimations && p.ic.getAnimations().forEach(x => x.cancel()); p.ic.style.transform = p.ic.style.opacity = ""; };
      if (!git) { yaprak.style.transform = ""; if (a) a.cancel(); yaprak.classList.remove("kayan"); sil(); kaydir(); return; }
      sessiz = true; yaprak.style.transform = `translateX(${g}px)`; if (a) a.cancel(); yaprak.classList.remove("kayan"); cik(p.u);
      const bak = n => { if (simdi === p.u && !gecis || n > 40) { yaprak.style.transform = ""; requestAnimationFrame(() => requestAnimationFrame(sil)); } else setTimeout(() => bak(n + 1), 16); }; bak(0);
    };
    bitince(a, sure, son);
  };
  yaprak.addEventListener("touchend", () => birak(false), { passive: true }); yaprak.addEventListener("touchcancel", () => birak(true), { passive: true });

  /* ---------- Vaka: ayrı belge önden yüklenir, sekmeye basınca yeniden yükleme olmaz ---------- */
  let cerceve = null, oncekiSekme = null; function vakada() { return document.body.classList.contains("vakada"); }
  const secili = ad => { nav.querySelectorAll("a").forEach(a => a.dataset.tab === ad ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")); };
  function vakaAc() { if (vakada()) return; oncekiSekme = (nav.querySelector("a[aria-current=page]") || { dataset: {} }).dataset.tab || "ara"; cerceve.inert = false; cerceve.classList.add("on"); an(cerceve, [{ opacity: 0 }, { opacity: 1 }], { duration: 140, easing: "linear" }); document.body.classList.add("vakada"); secili("vaka"); }
  function vakaKapat(geriAl) { document.body.classList.remove("vakada", "run"); cerceve.classList.remove("on"); cerceve.inert = true; if (geriAl) secili(oncekiSekme); }
  window.yamacKabuk = {
    hazir(p) { vakaPen = p; const v = p.document.documentElement; v.style.setProperty("--sa", Math.max(0, parseFloat(getComputedStyle(ust).paddingTop) - 10) + "px"); v.style.setProperty("--sb", Math.max(0, innerHeight - nav.getBoundingClientRect().bottom - 10) + "px"); if (kok.dataset.theme) v.dataset.theme = kok.dataset.theme; },
    git(h) { location.hash = h; }, kosu(b) { document.body.classList.toggle("run", b && vakada()); }
  };
  const hazirla = () => { if (cerceve || !yamacMi()) return; cerceve = document.createElement("iframe"); cerceve.className = "vakakat"; cerceve.title = "Vaka simülasyonu"; cerceve.inert = true; cerceve.src = "vaka.html"; document.body.insertBefore(cerceve, nav); };
  addEventListener("load", () => setTimeout(() => window.requestIdleCallback ? requestIdleCallback(hazirla, { timeout: 3000 }) : hazirla(), 900));
  if (simdi === "vaka") location.replace("vaka.html");
  nav.addEventListener("click", e => {
    const a = e.target.closest("a"); if (!a || !yamacMi() || e.metaKey || e.ctrlKey) return; const ad = a.dataset.tab;
    if (ad === "vaka") { if (vakaPen) { e.preventDefault(); if (!vakada()) location.hash = "#vaka"; } return; }
    const ic = vakada(), bu = sekme(simdi);
    if (ic && ad === bu) { e.preventDefault(); location.hash = "#" + simdi; return; } // Vaka'dan dönünce bıraktığı sayfa aynen durur
    if (!ic && ad === bu) { if (!derin(simdi)) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); } return; }
    if (ad === "ara" && SON.ara) { e.preventDefault(); sekmeden = true; location.hash = "#" + SON.ara; } // sekmesine dönünce kaldığı konu
  });
}
if (uyg) {
  let q = "";
  new MutationObserver(() => {
    yuzey(); if (!yamacMi()) return; const s = uyg.querySelector(".q");
    if (!s) an(uyg, [{ opacity: 0 }, { opacity: 1 }], { duration: 180 }); else if (q !== s.textContent) for (const x of [s, uyg.querySelector(".opts")]) an(x, [{ opacity: 0, transform: "translateX(28px)" }, { opacity: 1, transform: "none" }], { duration: 300 });
    q = s ? s.textContent : "";
  }).observe(uyg, { childList: true });
  if (ana) {
    document.addEventListener("click", e => { const a = e.target.closest("a[href^='index.html']"); if (a) { e.preventDefault(); ana.git(a.getAttribute("href").replace(/^index\.html/, "") || "#konular"); } });
    new MutationObserver(() => ana.kosu(document.body.classList.contains("run"))).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    addEventListener("load", () => ana.hazir(window));
  }
}
yuzey();

/* ---------- açılır başlıklar: yükseklik açılır ---------- */
document.addEventListener("click", e => {
  const s = e.target.closest && e.target.closest("summary"), D = s && s.parentElement; if (!D || D.tagName !== "DETAILS" || !D.animate || azMi.matches || !yamacMi() || e.defaultPrevented) return;
  e.preventDefault(); const bas = D.offsetHeight, kapa = D.open && !D.dataset.kapa; if (D._a) { const a = D._a; D._a = null; a.onfinish = a.oncancel = null; a.cancel(); }
  if (kapa) D.dataset.kapa = "1"; else { delete D.dataset.kapa; D.open = true; }
  D.style.overflow = "hidden"; const k = getComputedStyle(D), cer = parseFloat(k.borderTopWidth) + parseFloat(k.borderBottomWidth) || 0, son = kapa ? s.offsetHeight + cer : D.offsetHeight;
  const bit = () => { if (kapa) D.open = false; delete D.dataset.kapa; D.style.overflow = ""; D._a = null; };
  const a = an(D, [{ height: bas + "px" }, { height: son + "px" }], { duration: Math.min(360, 220 + Math.abs(son - bas) * .15) }); if (!a) return bit(); D._a = a; a.onfinish = a.oncancel = bit;
});
/* pencereler aşağı kayarak kapanır; kapatılabilen pencere parmakla da indirilir */
new MutationObserver(L => { for (const l of L) for (const x of l.removedNodes) if (x.nodeType === 1 && /^(overlay|toast)$/.test(x.className) && yamacMi() && !azMi.matches && x.animate) {
  const y = x._y || 0; kimliksiz(x); x.classList.add("hayalet"); document.body.appendChild(x); const s = x.querySelector(".sheet"); if (s) an(s, [{ transform: `translateY(${y}px)` }, { transform: "translateY(110%)" }], { duration: 260, fill: "forwards" });
  bitince(an(x, s ? [{ opacity: 1 }, { opacity: 1, offset: .4 }, { opacity: 0 }] : [{ opacity: 1 }, { opacity: 0 }], { duration: s ? 260 : 140, easing: "linear", fill: "forwards" }), s ? 260 : 140, () => x.remove());
} }).observe(document.body, { childList: true });
{
  let T = null; const pen = e => { const s = e.target.closest && e.target.closest(".overlay .sheet"); return s && s.querySelector("[data-act=close]") ? s : null; };
  document.addEventListener("touchstart", e => { const s = pen(e); T = s && s.scrollTop <= 0 && !/^(TEXTAREA|SELECT)$/.test(e.target.tagName) && yamacMi() ? { s, y: e.touches[0].clientY, d: 0 } : null; }, { passive: true });
  document.addEventListener("touchmove", e => { if (!T) return; const d = e.touches[0].clientY - T.y; if (d < 0 && !T.d) { T = null; return; } T.d = Math.max(0, d); if (T.d > 6) { T.s.style.animation = "none"; T.s.style.transform = `translateY(${T.d}px)`; } }, { passive: true });
  document.addEventListener("touchend", () => { const t = T; T = null; if (!t || t.d <= 6) return; const o = t.s.closest(".overlay"); if (t.d > 90) { o._y = t.d; o.remove(); } else { t.s.style.transform = ""; an(t.s, [{ transform: `translateY(${t.d}px)` }, { transform: "none" }], { duration: 260 }); } }, { passive: true });
}
}
