/* AcilX uygulama mantığı: arama, kartlar, hesaplayıcılar, kaydedilenler, çevrimdışı. */
{
  const D = window.ACILX;
  const $ = (s, r = document) => r.querySelector(s);
  const view = $("#view");
  const state = { route: "", calc: {}, algo: {}, q: "", cat: "" };
  const ALG = window.ACILX_ALGOS || [];
  const VAKA = window.ACILX_VAKA || {};
  const SQ = window.ACILX_SORULAR || [];
  const Y = window.ACILX_YAPI || { semptom: [], sistem: [] };
  const SEGNAV = cur => `<nav class="seg" aria-label="Başucu girişleri">${[["konular", "Konular"], ["ara", "Yakınmalar"]].map(([h, t]) => `<a href="#${h}"${h === cur ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;
  const SUBNAV = cur => `<nav class="subnav" aria-label="Tüm içerik">${[["tumu", "Kartlar"], ["algoritmalar", "Algoritmalar"], ["hesapla", "Hesaplayıcılar"]].map(([h, t]) => `<a href="#${h}"${h === cur ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;
  // Satış başlayana kadar Pro kutusu ve kilitler hiçbir yerde görünmez; satış açılınca true yapılır (vaka.html de bunu sorular.js'ten okur).
  const SATIS = !!(window.ACILX_PRO && window.ACILX_PRO.satis);
  const PRO = window.ACILX_PRO || { free: { sinavGunluk: 10, vakaAcik: 2, algoAcik: [] }, ozellikler: [], ucretsiz: [] };
  const locksOn = () => SATIS;
  const isPro = () => !!store.get("pro", false) || !locksOn();
  const vakaFor = (kind, id) => Object.entries(VAKA).filter(([, v]) => (v[kind] || []).includes(id));
  const vakaBtns = (kind, id) => vakaFor(kind, id).map(([k, v]) => `<a class="btn ghost" href="vaka.html#vaka-${k}">▶ Vaka: ${esc(v.title)}</a>`).join("");
  const SHELL = "0.25.0";

  // ---------- küçük depolama (olmayabilir) ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem("acilx:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("acilx:" + k, JSON.stringify(v)); } catch (e) {} }
  };

  // ---------- yardımcılar ----------
  // Eski sayfa yeni app.js ile açılırsa (önbellek geçişi) arama dosyası olmayabilir: ana ekran yine de açılsın.
  const ARA = window.ACILX_ARAMA || { norm: () => "" };
  const unesc = s => String(s).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const srcName = k => D.sources[k] ? D.sources[k].name : "";
  // Kaynak satırı: kitap ve kılavuz adları (kaynaklar.js). Teyidi bekleyen konuda bunu açıkça yazar.
  const BEKLIYOR = "Kaynak teyit ediliyor";
  const kayText = (keys, teyit) => { const n = (keys || []).map(srcName).filter(Boolean); return n.length ? n.join(" · ") + (teyit ? " · bazı bölümlerin kaynağı teyit ediliyor" : "") : BEKLIYOR; };
  const card = id => D.cards.find(c => c.id === id);
  const calc = id => D.calcs.find(c => c.id === id);
  const algo = id => ALG.find(a => a.id === id);
  const byKey = k => { const [t, id] = k.split(":"); return [t, t === "kart" ? card(id) : t === "algo" ? algo(id) : calc(id)]; };
  const catName = id => (D.cats.find(c => c.id === id) || {}).name || "";
  const konuOf = id => (Y.sistem || []).find(g => (g.cards || []).includes(id));
  const konuName = c => { const g = konuOf(c.id); return g ? g.ad : catName(c.cat); };

  // ---------- güncellik ----------
  const AYLAR = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"];
  function trDate(t) {
    const m = String(t || "").toLocaleLowerCase("tr").match(/(\d{1,2})\s+(\S+)\s+(\d{4})/);
    if (!m) return null; const ay = AYLAR.indexOf(m[2]); return ay < 0 ? null : new Date(+m[3], ay, +m[1]);
  }
  const shortDate = d => d ? d.getDate() + " " + AYLAR[d.getMonth()].slice(0, 3).replace(/^./, x => x.toLocaleUpperCase("tr")) + " " + d.getFullYear() : "bilinmiyor";
  const srcYear = k => { const s = D.sources[k]; if (!s) return null; if (s.year) return +s.year; const m = (s.name + " " + s.ref).match(/\b(19|20)\d{2}\b/); return m ? +m[0] : null; };
  // Seviye: ok (yeşil), warn (sarı), old (kırmızı). Kural: kılavuz yaşı ve son kontrolden geçen gün.
  function fresh(item) {
    const y = srcYear(item.src), d = trDate(item.checked || D.checked), now = new Date();
    const age = y ? now.getFullYear() - y : null;
    const days = d ? Math.floor((now - d) / 864e5) : null;
    let lvl = "ok", why = [];
    const ne = (D.sources[item.src] || {}).tur === "kitap" ? "Kitabın bu baskısı" : "Kılavuz";
    if (!D.sources[item.src]) { lvl = "warn"; why.push("Bu konunun kitap ya da kılavuz karşılığı teyit ediliyor."); }
    else if (age == null) { lvl = "warn"; why.push("Kaynağın yayın yılı belli değil."); }
    else if (age > 5) { lvl = "old"; why.push(`${ne} ${age} yaşında; yenisi yayımlanmış olabilir.`); }
    else if (age >= 4) { lvl = "warn"; why.push(`${ne} ${age} yaşında; yenisi çıkmış mı bakılmalı.`); }
    if (days == null) { if (lvl === "ok") lvl = "warn"; why.push("Son kontrol tarihi yok."); }
    else if (days > 365) { lvl = "old"; why.push(`Son kontrolün üzerinden ${days} gün geçti.`); }
    else if (days > 180) { if (lvl === "ok") lvl = "warn"; why.push(`Son kontrolün üzerinden ${days} gün geçti.`); }
    const label = { ok: "Güncel", warn: "Gözden geçir", old: "Eski olabilir" }[lvl];
    const kisa = y ? `${y} ${(D.sources[item.src] || {}).tur === "kitap" ? "baskısı" : "kılavuzu"}` : D.sources[item.src] ? "yılı belirsiz" : "kaynak teyit ediliyor";
    return { lvl, label, kisa, year: y, age, date: d, days, why };
  }
  const freshBadge = item => { const f = fresh(item); return `<button type="button" class="fresh ${f.lvl}" data-fresh="${esc(item.id)}"><i></i>${esc(f.label)} · ${esc(f.kisa)} · kontrol ${esc(shortDate(f.date))}</button>`; };
  function freshSheet(item, type) {
    const f = fresh(item), s = D.sources[item.src] || {};
    const o = sheet(`<h2>Bu bilgi ne kadar güncel?</h2>
      <p><span class="fresh ${f.lvl} big"><i></i>${esc(f.label)}</span></p>
      <ul class="facts"><li><b>Kaynak:</b> ${esc(s.name || BEKLIYOR)}${s.ref ? ` (${esc(s.ref)})` : ""}</li><li><b>Son kontrol:</b> ${esc(shortDate(f.date))}${f.days != null ? `, ${f.days} gün önce` : ""}</li></ul>
      ${f.why.length ? `<p>${esc(f.why.join(" "))}</p>` : `<p>Kaynak son 3 yıl içinde yayımlandı ve içerik son 6 ayda kontrol edildi.</p>`}
      <p class="mut small">Yeşil: kaynak en fazla 3 yaşında ve son 6 ayda kontrol edildi. Sarı: kaynak 4-5 yaşında ya da kontrol 6-12 ay önce. Kırmızı: kaynak 5 yaşından eski ya da kontrol 1 yıldan eski.</p>
      <div class="row"><button class="btn ghost" type="button" data-act="report">Yeni kılavuz çıktı, bildir</button><button class="btn" type="button" data-act="close">Tamam</button></div>`);
    o.querySelector('[data-act="report"]').addEventListener("click", () => { o.remove(); reportSheet(type, item, "Eski bilgi / yeni kılavuz"); });
  }
  function bindFresh(type, item) { view.querySelectorAll("[data-fresh]").forEach(b => b.addEventListener("click", () => freshSheet(item, type))); }

  // ---------- hasta modu ----------
  // Kimlik bilgisi tutulmaz: yalnız kilo, yaş ve böbrek durumu; bu cihazda, 12 saat sonra kendiliğinden silinir.
  const PT_TTL = 12 * 36e5;
  const PT_MAP = { lkg: "kg", kg: "kg", lyas: "yas", lkr: "krkl30" };
  const PT_DERIVED = { sp1: p => p.yas ? p.yas > 80 : null };
  function patient() {
    const p = store.get("hasta", null);
    if (!p) return null;
    if (Date.now() - (p.at || 0) > PT_TTL) { forgetPatient(); return null; }
    return p;
  }
  // Hasta silinince hesaplayıcılarda kalan kilo, yaş ve böbrek alanları da silinir.
  function forgetPatient() {
    store.set("hasta", null);
    Object.values(state.calc).forEach(v => { Object.keys(PT_MAP).concat(Object.keys(PT_DERIVED)).forEach(k => delete v[k]); });
    snap();
  }
  function setPatient(p) {
    const clean = { kg: +p.kg > 0 ? +p.kg : null, yas: +p.yas > 0 ? +p.yas : null, krkl30: !!p.krkl30 };
    store.set("hasta", clean.kg || clean.yas || clean.krkl30 ? Object.assign(clean, { at: Date.now() }) : null);
  }
  const ptSummary = p => [p.kg ? p.kg + " kg" : "", p.yas ? p.yas + " yaş" : "", p.krkl30 ? "KrKl <30" : ""].filter(Boolean).join(" · ");
  function patientBar() {
    const p = patient();
    if (!p) return `<div class="ptbar empty"><button type="button" data-pt="edit">+ Hasta gir <span>kilo ve yaş bir kez girilir, tüm doz hesaplarına geçer</span></button></div>`;
    const left = Math.max(0, Math.round((PT_TTL - (Date.now() - p.at)) / 36e5));
    return `<div class="ptbar"><button type="button" data-pt="edit"><span class="lbl">Hasta</span><b>${esc(ptSummary(p))}</b><span>${left} saat sonra silinir</span></button><button type="button" class="mini" data-pt="clear">Temizle</button></div>`;
  }
  function bindPatient(after) {
    view.querySelectorAll('[data-pt="edit"]').forEach(b => b.addEventListener("click", () => patientSheet(after)));
    view.querySelectorAll('[data-pt="clear"]').forEach(b => b.addEventListener("click", () => { forgetPatient(); toast("Hasta bilgisi silindi"); after(); }));
  }
  function patientSheet(after) {
    const p = patient() || {};
    const o = sheet(`<h2>Hasta</h2>
      <form id="ptf">
        <label class="fld">Kilo<div class="num"><input id="ptkg" type="number" inputmode="decimal" min="20" max="250" step="1" value="${p.kg || ""}" placeholder="kg"><span class="mut">kg</span></div></label>
        <label class="fld">Yaş<div class="num"><input id="ptyas" type="number" inputmode="numeric" min="18" max="110" step="1" value="${p.yas || ""}" placeholder="yaş"><span class="mut">yaş</span></div></label>
        <label class="opt"><input type="checkbox" id="ptkr" ${p.krkl30 ? "checked" : ""}><span>KrKl &lt; 30 mL/dk</span></label>
        <p class="mut small">İsim, protokol ya da kimlik bilgisi girilmez. Bilgiler yalnız bu cihazda durur ve 12 saat sonra kendiliğinden silinir.</p>
        <div class="row"><button class="btn ghost" type="button" data-act="close">Vazgeç</button><button class="btn" type="submit">Kaydet</button></div>
      </form>`);
    o.querySelector("#ptf").addEventListener("submit", e => {
      e.preventDefault();
      const kg = parseFloat(o.querySelector("#ptkg").value), yas = parseFloat(o.querySelector("#ptyas").value);
      if ((kg && (kg < 20 || kg > 250)) || (yas && (yas < 18 || yas > 110))) { toast("Kilo 20–250, yaş 18–110 arasında olmalı"); return; }
      setPatient({ kg, yas, krkl30: o.querySelector("#ptkr").checked });
      o.remove(); after();
    });
    const first = o.querySelector("#ptkg"); if (first && first.focus) first.focus();
  }
  // Hesaplayıcıdaki eşleşen alanları hastadan doldurur; doldurulan alanların listesini döner.
  function applyPatient(form) {
    const p = patient(); if (!p) return [];
    const done = [];
    form.querySelectorAll("input").forEach(i => {
      const k = PT_MAP[i.id];
      if (k && p[k] != null && p[k] !== "") { if (i.type === "checkbox") i.checked = !!p[k]; else i.value = p[k]; i.classList.add("fromPt"); done.push(k); }
      else if (PT_DERIVED[i.id]) { const d = PT_DERIVED[i.id](p); if (d != null) { i.checked = d; i.closest("label") && i.closest("label").classList.add("fromPt"); done.push("yas"); } }
    });
    return [...new Set(done)];
  }

  // ---------- alttan açılan pencere ----------
  function sheet(inner) {
    const o = document.createElement("div");
    o.className = "overlay";
    o.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${inner}</div>`;
    o.addEventListener("click", e => { if (e.target === o || (e.target.dataset && e.target.dataset.act === "close")) o.remove(); });
    document.body.appendChild(o);
    return o;
  }
  function toast(t) {
    const el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); el.textContent = t;
    document.body.appendChild(el); setTimeout(() => el.remove(), 2600);
  }

  // ---------- hata bildir ----------
  const TURLER = ["Yanlış bilgi", "Doz veya hesap hatası", "Eski bilgi / yeni kılavuz", "Eksik bilgi", "Yazım veya görünüm", "Öneri"];
  const REPO_ISSUE = "https://github.com/snglxahmet-coder/acilx/issues/new";
  function reportText(r) {
    return ["AcilX hata bildirimi", "Sayfa: " + r.title + " (#" + r.page + ")", r.section ? "Bölüm: " + r.section : "", "Tür: " + r.type,
      "Not: " + (r.note || "-"), "Kaynak: " + (r.file || "-"), "Sürüm: içerik " + D.version + ", uygulama " + SHELL + ", " + new Date(r.at).toLocaleString("tr-TR")].filter(Boolean).join("\n");
  }
  function reportSheet(type, item, presetType) {
    const sections = type === "kart" ? (item.sections || []).map(x => unesc(x.h).replace(/\s*\[.*\]$/, "")) : [];
    const o = sheet(`<h2>Hata bildir</h2>
      <p class="mut small">${esc(item.title)}</p>
      <form id="rf">
        <fieldset class="chips"><legend>Ne tür bir sorun?</legend>${TURLER.map((t, i) => `<label><input type="radio" name="tur" value="${esc(t)}" ${(presetType ? t === presetType : i === 0) ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}</fieldset>
        ${sections.length ? `<label class="fld">Hangi bölüm?<select id="rsec"><option value="">Tüm kart</option>${sections.map(x => `<option>${esc(x)}</option>`).join("")}</select></label>` : ""}
        <label class="fld">Ne yanlış, doğrusu ne olmalı?<textarea id="rnote" rows="4" maxlength="1000" placeholder="Örnek: Tabloda tenekteplaz dozu 75 yaş üstü için yarıya inmemiş görünüyor."></textarea></label>
        <p class="warnbox small">Hasta adı, protokol numarası ya da kimlik bilgisi yazma.</p>
        <div class="row"><button class="btn ghost" type="button" data-act="close">Vazgeç</button><button class="btn" type="submit">Kaydet</button></div>
      </form>`);
    o.querySelector("#rf").addEventListener("submit", e => {
      e.preventDefault();
      const src = D.sources[item.src] || {};
      const r = { id: Date.now().toString(36), at: Date.now(), page: type + "-" + item.id, title: item.title,
        type: (o.querySelector('input[name="tur"]:checked') || {}).value || TURLER[0], section: o.querySelector("#rsec") ? o.querySelector("#rsec").value : "",
        note: o.querySelector("#rnote").value.trim(), file: src.name || "", sent: false };
      const all = store.get("reports", []); all.unshift(r); store.set("reports", all.slice(0, 50));
      o.remove(); sendSheet(r);
    });
  }
  function sendSheet(r) {
    const txt = reportText(r);
    const gh = REPO_ISSUE + "?title=" + encodeURIComponent("[" + r.type + "] " + r.title) + "&body=" + encodeURIComponent(txt);
    const o = sheet(`<h2>Bildirim kaydedildi</h2>
      <p>Bu cihazda, Ben sekmesindeki Bildirimlerim listesinde duruyor. AcilX ekibine ulaşması için gönder:</p>
      <pre class="report">${esc(txt)}</pre>
      <div class="stack">
        ${navigator.share ? `<button class="btn" type="button" data-act="share">Paylaş (WhatsApp, mesaj…)</button>` : ""}
        <button class="btn ${navigator.share ? "ghost" : ""}" type="button" data-act="copy">Metni kopyala</button>
        <a class="btn ghost" href="${esc(gh)}" target="_blank" rel="noopener" data-act="gh">GitHub'da kayıt aç (herkese açık)</a>
        <button class="btn ghost" type="button" data-act="close">Sonra</button>
      </div>`);
    const mark = () => { const all = store.get("reports", []); const x = all.find(a => a.id === r.id); if (x) { x.sent = true; store.set("reports", all); } };
    const sh = o.querySelector('[data-act="share"]');
    if (sh) sh.addEventListener("click", () => navigator.share({ title: "AcilX hata bildirimi", text: txt }).then(() => { mark(); o.remove(); toast("Paylaşıldı"); }).catch(() => {}));
    o.querySelector('[data-act="copy"]').addEventListener("click", () => {
      const done = () => { mark(); toast("Kopyalandı"); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, () => toast("Kopyalanamadı; metni seçip kopyala"));
      else toast("Kopyalanamadı; metni seçip kopyala");
    });
    o.querySelector('[data-act="gh"]').addEventListener("click", mark);
    return o;
  }
  const flagBtn = () => `<button class="flag" type="button" id="flag">Hata bildir</button>`;
  const index = D.cards.map(c => ({ type: "kart", id: c.id, c }))
    .concat(ALG.map(c => ({ type: "algo", id: c.id, c })))
    .concat(D.calcs.map(c => ({ type: "hesap", id: c.id, c })));
  let ARAX = null; // arama dizini ilk aramada kurulur
  const YAKINDA = [...new Set([...Y.sistem, ...Y.semptom].flatMap(g => g.yakinda || []))];
  const SONUC = 8;
  function hitHTML(h, qs) {
    const c = h.c, tur = h.type === "algo" ? "Algoritma" : h.type === "hesap" ? "Hesaplayıcı" : konuName(c);
    const row = h.row ? `<span class="hitrow"><em>${ARA.vurgula(h.row.h, qs, esc)}</em>${ARA.vurgula(h.row.t, qs, esc)}</span>` : h.type !== "kart" && c.desc ? `<span class="hitrow">${esc(c.desc)}</span>` : "";
    return `<a class="item hit" href="#${h.type}-${c.id}"${h.row ? ` data-sec="${h.row.s}"` : ""} data-id="${esc(c.id)}"><span><b>${ARA.vurgula(c.title, qs, esc)}</b><span>${esc(tur)}</span>${row}</span><span class="go">›</span></a>`;
  }
  function searchHTML(raw, filt, all) {
    ARAX = ARAX || ARA.kur(D, ALG);
    const r = ARA.ara(ARAX, raw, filt), hits = r.hits;
    const yk = r.qs.length ? YAKINDA.filter(y => ARA.eslesir(y, r.qs)) : [];
    const not = yk.length ? `<p class="hitnote">${yk.map(y => `“${esc(y)}”`).join(", ")} konusu henüz eklenmedi, sırada.</p>` : "";
    if (!hits.length) return not || `<div class="empty">Bu aramayla eşleşen konu yok. Konu henüz eklenmemiş olabilir; başka bir adla da deneyebilirsin.</div>`;
    const duz = r.duzelt.map(d => `“${esc(d[1])}” için gösteriliyor.`).join(" ");
    const eks = !r.tam ? "Kelimelerin hepsini içeren konu yok, en yakın sonuçlar bunlar." : "";
    const show = all ? hits : hits.slice(0, SONUC);
    return `${not}<h2>${hits.length} sonuç</h2>${duz || eks ? `<p class="hitnote">${[duz, eks].filter(Boolean).join(" ")}</p>` : ""}<div class="list">${show.map(h => hitHTML(h, r.qs)).join("")}</div>${hits.length > show.length ? `<button class="btn ghost" type="button" id="hepsi">Kalan ${hits.length - show.length} sonucu göster</button>` : ""}`;
  }

  function itemHTML(type, c, subOver) {
    const href = "#" + type + "-" + c.id;
    const ic = type === "kart" ? c.title.slice(0, 2) : type === "algo" ? "⇢" : "∑";
    const sub = subOver != null ? subOver : type === "kart" ? konuName(c) + " · " + (srcName(c.src) || BEKLIYOR) : (c.desc || "");
    const f = fresh(c);
    const lock = type === "algo" && locksOn() && !store.get("pro", false) && !(PRO.free.algoAcik || []).includes(c.id);
    return `<a class="item${lock ? " locked" : ""}" href="${href}"><span class="ic">${esc(ic)}</span><span><b>${esc(c.title)}${lock ? ' <em class="probadge">Pro</em>' : ""}</b><span>${esc(sub)}</span></span><i class="dot ${f.lvl}" title="${esc(f.label)}" aria-label="${esc(f.label)}"></i><span class="go">›</span></a>`;
  }

  // ---------- görünümler ----------
  function home(mode = "semptom") {
    if (state.qMode !== mode) { state.q = ""; state.qMode = mode; }
    const favs = store.get("favs", []);
    const recent = store.get("recent", []);
    view.innerHTML = `
      <div class="film ana"><h1 class="ana-h">${{ semptom: "Yakınmalar", sistem: "Konular" }[mode] || "Tüm kartlar"}</h1><div class="search"><svg viewBox="0 0 24 24" fill="none" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="q" type="search" inputmode="search" autocomplete="off" placeholder="Konu, ilaç ya da skor (ör. kolşisin, sPESI)" aria-label="Ara"></div></div>
      ${SEGNAV(mode === "semptom" ? "ara" : mode === "sistem" ? "konular" : mode)}
      ${mode === "tumu" ? SUBNAV("tumu") + `<div class="cats" role="group" aria-label="Kategoriler">
        <button type="button" data-cat="" aria-pressed="${!state.cat}">Tümü</button>
        ${D.cats.map(c => `<button type="button" data-cat="${c.id}" aria-pressed="${state.cat === c.id}">${esc(c.name)}</button>`).join("")}
      </div>` : ""}
      <div id="res"></div>
      ${recent.length ? `<h2>Son açılanlar</h2><div class="list">${recent.slice(0, 3).map(r => { const [t, c] = byKey(r); return c ? itemHTML(t, c) : ""; }).join("")}</div>` : ""}
      <p class="more"><a href="#tumu">Tüm kartlar</a> · <a href="#algoritmalar">Algoritmalar</a> · <a href="#hesapla">Hesaplayıcılar</a></p>
      <footer>AcilX eğitim amaçlıdır; klinik kararın yerine geçmez. Son içerik kontrolü ${esc(D.checked)}.</footer>`;
    const q = $("#q");
    q.value = state.q;
    const draw = () => {
      state.q = q.value; snap();
      const t = ARA.norm(q.value);
      if (!t && mode !== "tumu") { $("#res").innerHTML = groupsHTML(mode); return; }
      const filt = mode !== "tumu" || !state.cat ? null : state.cat === "skor" ? h => h.type === "hesap" : h => h.c.cat === state.cat;
      if (t) {
        const ciz = all => {
          $("#res").innerHTML = searchHTML(q.value, filt, all);
          const b = $("#hepsi"); if (b) b.addEventListener("click", () => ciz(true));
          $("#res").querySelectorAll("a.hit[data-sec]").forEach(a => a.addEventListener("click", () => { state.jump = { id: a.dataset.id, s: +a.dataset.sec }; }));
        };
        ciz(false); return;
      }
      let hits = index;
      if (mode === "tumu" && state.cat === "skor") hits = hits.filter(h => h.type === "hesap");
      else if (mode === "tumu" && state.cat) hits = hits.filter(h => h.c.cat === state.cat);
      $("#res").innerHTML = hits.length
        ? `<h2>Kartlar, algoritmalar ve hesaplayıcılar</h2><div class="list">${hits.map(h => itemHTML(h.type, h.c)).join("")}</div>`
        : `<div class="empty">Bu kategoride henüz kart yok.</div>`;
    };
    q.addEventListener("input", draw);
    view.querySelectorAll("[data-cat]").forEach(b => b.addEventListener("click", () => {
      state.cat = b.dataset.cat;
      view.querySelectorAll("[data-cat]").forEach(x => x.setAttribute("aria-pressed", x === b));
      draw();
    }));
    draw();
  }

  // ---------- iki giriş: semptom ve sistem grupları ----------
  function groupItems(g) {
    return { algos: (g.algos || []).map(algo).filter(Boolean), cards: (g.cards || []).map(card).filter(Boolean), calcs: (g.calcs || []).map(calc).filter(Boolean) };
  }
  function groupsHTML(kind) {
    const list = kind === "sistem" ? Y.sistem : Y.semptom;
    const shown = list.filter(g => { const it = groupItems(g); return it.algos.length + it.cards.length + it.calcs.length; });
    return `<nav class="rowsix" aria-label="${kind === "sistem" ? "Konular" : "Yakınmalar"}">${shown.map(g => { const n = groupItems(g).cards.length;
      return `<a href="#${kind}-${g.id}"><span>${esc(g.ad)}</span><small>${n} konu</small></a>`; }).join("")}</nav>`;
  }
  function showGroup(kind, id) {
    const list = kind === "sistem" ? Y.sistem : Y.semptom;
    if (kind === "sistem" && Y.eski && Y.eski[id]) id = Y.eski[id];
    const g = list.find(x => x.id === id);
    if (!g) return notFound();
    const it = groupItems(g), qs = SQ.filter(q => (g.cards || []).includes(q.card));
    const vk = Object.entries(window.ACILX_VAKA || {}).filter(([, v]) => (v.cards || []).some(c => (g.cards || []).includes(c)));
    const tools = c => [ALG.some(a => a.card === c.id) ? "Algoritma" : "", (c.calc || []).filter(k => calc(k)).length ? "Hesaplayıcı" : "", vakaFor("cards", c.id).length ? "Vaka" : ""].filter(Boolean).join(" · ");
    const meta = [it.cards.length + " konu", it.algos.length ? it.algos.length + " algoritma" : "", it.calcs.length ? it.calcs.length + " hesaplayıcı" : "", qs.length ? qs.length + " soru" : ""].filter(Boolean).join(" · ");
    view.innerHTML = `<div class="film"><p class="mut small" style="margin:6px 0 0"><a href="#${kind === "sistem" ? "konular" : "ara"}">‹ ${kind === "sistem" ? "Konular" : "Yakınmalar"}</a></p><h1>${esc(g.ad)}</h1><p class="gmeta">${esc(meta)}</p></div>
      ${it.cards.length ? `<div class="list">${it.cards.map(c => itemHTML("kart", c, tools(c))).join("")}</div>` : `<div class="empty">Bu bölüm için henüz içerik yok.</div>`}
      ${qs.length ? `<button class="primary" type="button" id="gq">Bu bölümden soru çöz</button>` : ""}
      ${(g.yakinda || []).length ? `<p class="mut small soonline">Yakında: ${g.yakinda.map(esc).join(", ")}</p>` : ""}`;
    const gq = $("#gq"); if (gq) gq.addEventListener("click", () => { if (kind === "sistem") { const c = Object.assign({ ch: [], n: 10, pool: "yeni", mode: "calisma" }, store.get("qcfg", {})); c.ch = [g.id]; c.pool = "hepsi"; store.set("qcfg", c); location.hash = "#sinav"; } else startQuiz(pickQ(qs), "calisma"); });
    bindPatient(() => showGroup(kind, id));
  }
  // Bir kartın bulunduğu gruplar (kart sayfasında gösterilir)
  const groupsOf = id => [...Y.semptom.filter(g => (g.cards || []).includes(id)).map(g => ["semptom", g]), ...Y.sistem.filter(g => (g.cards || []).includes(id)).map(g => ["sistem", g])];
  // önce hiç çözülmemiş, sonra yanlış, sonra en eski çözülen
  function pickQ(pool, n = 10) {
    const db = sDB();
    const score = q => { const r = db.q[q.id]; return r ? (r.last === 0 ? 1 : 2) + (r.at || 0) / 1e14 : 0; };
    return pool.slice().sort((a, b) => score(a) - score(b) || Math.random() - .5).slice(0, n).map(q => q.id);
  }

  function pushRecent(key) {
    const r = store.get("recent", []).filter(x => x !== key);
    r.unshift(key); store.set("recent", r.slice(0, 5));
  }

  function starBtn(key) {
    const on = store.get("favs", []).includes(key);
    return `<button class="star" type="button" data-fav="${key}" aria-pressed="${on}" aria-label="Kaydet">${on ? "★" : "☆"}</button>`;
  }
  function bindStar() {
    const b = $("[data-fav]", view); if (!b) return;
    b.addEventListener("click", () => {
      const k = b.dataset.fav; let f = store.get("favs", []);
      f = f.includes(k) ? f.filter(x => x !== k) : [k, ...f];
      store.set("favs", f);
      const on = f.includes(k); b.setAttribute("aria-pressed", on); b.textContent = on ? "★" : "☆";
    });
  }

  // Kartın baş cümlesini tek bakışlık maddelere böler; uyarı cümlesi kırmızı bloğa gider.
  const CRIT = /(yapılmaz|verilmez|kontrendike|asla|ölümcül|zorlanmaz|zorlama|kaçın|dışlanmadan|beklenmez|geciktir)/i;
  function glance(lead) {
    const parts = String(lead || "").split(/(?<=[.!?])\s+(?=[A-ZÇĞİÖŞÜ0-9])|;\s+/).map(x => x.trim().replace(/[.;]$/, "")).map(x => x.charAt(0).toLocaleUpperCase("tr") + x.slice(1)).filter(Boolean);
    let crit = "", items = [];
    parts.forEach(p => { if (!crit && CRIT.test(p)) crit = p; else items.push(p); });
    return { items: items.slice(0, 4), crit };
  }
  // Acil kartların elle yazılmış üstü (ust.js): yapılacaklar, dozlar, uyarı.
  const birlik = t => t.replace(/(\d) (?=(?:mg|mL|mcg|g|mEq|kg|FE|Ü)(?![a-zçğıöşü]))/g, "$1\u00a0").replace(/mg FE/g, "mg\u00a0FE").replace(/([a-zA-Z])\/(?=[a-zA-Z])/g, "$1\u2060/\u2060");
  const ustHTML = u => `
      <div class="sol"><h2 class="ust-h">Şimdi yap</h2>
      <ol class="ust-adim${u.zaman ? " zaman" : ""}">${u.adimlar.map((t, i) => `<li><i>${u.zaman ? u.zaman[i] : i + 1}</i><span>${t}</span></li>`).join("")}</ol></div>
      ${u.dozlar.length ? `<div class="yan"><h2 class="ust-h">Dozlar</h2>` : ""}
      ${u.dozlar.map(([h, r]) => `<section class="ust-doz"><h3>${h}</h3>${r.map(([n, d, s]) => `<div><p><span>${n}</span><b${d.length > 11 ? ` class="uz"` : ""}>${birlik(d)}</b></p>${s ? `<small>${s}</small>` : ""}</div>`).join("")}</section>`).join("")}${u.dozlar.length ? "</div>" : ""}
      <div class="alt"><div class="critbox" role="note">${u.uyari}</div>`;
  function showCard(id) {
    const c = card(id);
    if (!c) return notFound();
    pushRecent("kart:" + id);
    const g = glance(c.lead), ust = (window.ACILX_UST || {})[id];
    const algs = ALG.filter(a => a.card === id), calcsK = (c.calc || []).filter(k => calc(k)), vk = vakaFor("cards", id);
    const primary = algs.length ? `<a class="primary" href="#algo-${algs[0].id}">Adım adım ilerle</a>` : calcsK.length ? `<a class="primary" href="#hesap-${calcsK[0]}">${esc(calc(calcsK[0]).title)}</a>` : "";
    const links = [...algs.slice(1).map(a => `<a href="#algo-${a.id}">${esc(a.title)}</a>`), ...calcsK.slice(algs.length ? 0 : 1).map(k => `<a href="#hesap-${k}">${esc(calc(k).title)}</a>`), ...vk.map(([k, v]) => `<a href="vaka.html#vaka-${k}">Vaka: ${esc(v.title)}</a>`)];
    view.innerHTML = `
      <section class="band film"><div class="card-h"><div><p class="eyebrow">${esc(konuName(c))}</p><h1>${esc(c.title)}</h1></div>${starBtn("kart:" + id)}</div></section>
      <div class="ikili${ust ? "" : " gl"}">${ust ? ustHTML(ust) : `<div class="sol"><ol class="glance">${g.items.map(t => `<li>${t}</li>`).join("")}</ol></div><div class="alt">
      ${g.crit ? `<div class="critbox" role="note">${g.crit}</div>` : ""}`}
      ${primary}
      ${links.length ? `<div class="links">${links.join("")}</div>` : ""}</div></div>
      <h2 class="detail-h">Ayrıntı</h2>
      ${c.sections.map((x, i) => `<details id="s${i}"><summary>${esc(unesc(x.h))}</summary><div class="body">${x.items ? "<ul>" + x.items.map(li => "<li>" + li + "</li>").join("") + "</ul>" : ""}${x.html || ""}</div></details>`).join("")}
      <div class="meta">
        ${freshBadge(c)}
        <span>${c.kay && c.kay.length ? "Kaynak: " : ""}${esc(kayText(c.kay, c.teyit))}</span>
        ${groupsOf(id).length ? `<span>Ayrıca: ${groupsOf(id).map(([k, gg]) => `<a href="#${k}-${gg.id}">${esc(gg.ad)}</a>`).join(", ")}</span>` : ""}
        ${flagBtn()}
      </div>`;
    bindStar(); labelTables(); bindFresh("kart", c);
    $("#flag").addEventListener("click", () => reportSheet("kart", c));
    // Aramadan gelindiyse eşleşen bölüm açık gelir.
    const j = state.jump; state.jump = null;
    const d = j && j.id === id ? document.getElementById("s" + j.s) : null;
    if (d) { d.open = true; return () => d.scrollIntoView({ block: "start" }); }
  }

  // ---------- hesaplayıcılar ----------
  const CALC = {};
  const box = (id, label, sub) => `<label class="opt"><input type="checkbox" id="${id}"><span>${label}${sub ? `<small>${sub}</small>` : ""}</span></label>`;
  const radio = (name, val, label, sub) => `<label class="opt"><input type="radio" name="${name}" id="${name}-${val}" value="${val}"><span>${label}${sub ? `<small>${sub}</small>` : ""}</span></label>`;

  CALC.spesi = {
    form: `<fieldset><legend>Her biri 1 puan</legend>
      ${box("sp1", "Yaş &gt; 80")}${box("sp2", "Kanser")}${box("sp3", "Kronik kalp veya akciğer hastalığı")}
      ${box("sp4", "Nabız ≥ 110/dk")}${box("sp5", "Sistolik basınç &lt; 100 mmHg")}${box("sp6", "SaO2 &lt; %90")}</fieldset>`,
    run(v) {
      const n = ["sp1", "sp2", "sp3", "sp4", "sp5", "sp6"].filter(k => v[k]).length;
      return { big: "sPESI " + n, text: n === 0
        ? "Düşük şiddet skoru. Semptomatik hastada Kategori B; RV ve biyobelirteç de normalse ayaktan tedaviye uygunluk değerlendirilebilir."
        : "Yüksek şiddet skoru (≥1): Kategori C. Alt kategori için RV ve biyobelirteçlere bak.",
        link: ["pe-kategori", "PE kategorisine geç"] };
    }
  };

  CALC["pe-kategori"] = {
    form: `<fieldset><legend>1. Hemodinami (en ağırını seç)</legend>
      ${radio("hd", "e2", "Refrakter kardiyojenik şok ya da 30 dk resüsitasyonda ROSC yok", "SCAI D–E")}
      ${radio("hd", "e1", "Kalıcı veya tekrarlayan hipotansiyon, kardiyojenik şok", "SCAI C")}
      ${radio("hd", "d", "Geçici hipotansiyon", "SKB &lt;90 ya da &gt;40 mmHg düşüş; &lt;15 dk süren veya sıvıya yanıtlı")}
      ${radio("hd", "n", "Normotansif")}</fieldset>
      <fieldset><legend>2. Hipoperfüzyon bulgusu</legend>
      ${box("hp", "Var", "Laktat &gt;2 mmol/L, AKI, idrar &lt;0,5 mL/kg/sa, mental değişiklik, KI &lt;2,2, OAB &lt;60, şok skorunda artış")}</fieldset>
      <fieldset><legend>3. Normotansif hastada</legend>
      ${radio("sy", "a", "Asemptomatik, rastlantısal PE")}
      ${radio("sy", "low", "Semptomatik, düşük şiddet skoru", "PESI ≤85, sPESI 0 veya Bova ≤4")}
      ${radio("sy", "high", "Semptomatik, yüksek şiddet skoru", "PESI &gt;85, sPESI ≥1 veya Bova &gt;4")}
      ${box("rv", "RV anormal (EKO veya BT)")}${box("bm", "Troponin veya BNP yüksek")}</fieldset>
      <fieldset><legend>4. Solunum (R eki)</legend>
      ${box("r", "Var", "C: hipoksemi, takipne veya O2 ihtiyacı · D: &gt;6 L/dk nazal kanül ya da rezervuarlı maske · E: NIV veya invaziv ventilasyon")}</fieldset>`,
    run(v) {
      const T = {
        "A": ["3: Zarar", "3: Yarar yok", "3: Yarar yok", "3: Yarar yok"], "B": ["3: Zarar", "3: Yarar yok", "3: Yarar yok", "3: Yarar yok"],
        "C1": ["3: Zarar", "3: Yarar yok", "3: Yarar yok", "3: Yarar yok"], "C2": ["3: Zarar", "2b", "2b", "3: Yarar yok"],
        "C3": ["2b", "2b", "2b", "3: Yarar yok"], "D1": ["2b", "2b", "2b", "2b"], "D2": ["2b", "2b", "2b", "2b"],
        "E1": ["2a", "2a", "2a", "2a"], "E2": ["2a", "Uygulanmaz", "Uygulanmaz", "3: Yarar yok (mekanik destek yoksa)"]
      };
      let k = "", note = "";
      if (v.hd === "e2") k = "E2";
      else if (v.hd === "e1") k = "E1";
      else if (v.hd === "d") k = v.hp ? "D2" : "D1";
      else if (!v.hd && v.hp) return { big: "—", text: "Önce hemodinamiyi seç: hipoperfüzyon bulgusu tek başına kategori vermez." };
      else if (v.hp) { k = "D2"; note = "Kılavuz D2'yi geçici hipotansiyonla birlikte tanımlar, ama metindeki örnek hastada SKB normal, OAB düşük ve kreatinin yükseliyor. Hipoperfüzyon bulgusu olan normotansif hastayı D2 kabul et."; }
      else if (v.hd === "n") {
        if (v.rv && v.bm) k = "C3";
        else if (v.rv || v.bm) k = "C2";
        else if (v.sy === "high") k = "C1";
        else if (v.sy === "low") k = "B";
        else if (v.sy === "a") k = "A";
        if ((v.rv || v.bm) && v.sy !== "high") note = "Şiddet skoru düşük ama RV veya biyobelirteç anormal: kategori en ağır bulguya göre seçildi.";
      }
      if (!k) return { big: "—", text: "Hemodinamiyi ve normotansif hastada klinik tabloyu seç." };
      const R = v.r && /^[CDE]/.test(k) ? "R" : "";
      const t = T[k];
      const extra = { A: "Asemptomatik hasta acilden güvenle taburcu edilebilir.", B: "Erken taburculuk genelde önerilir; Hestia, PESI veya sPESI ile uygunluğu değerlendir.",
        C1: "Yatış. Laktat ölç.", C2: "Yatış, laktat, PERT. Sistemik litik zararlı.", C3: "Yatış, laktat, PERT. OAB &gt;80 mmHg kötüleşme riskinin düşük olduğunu gösterir; ilk 24–72 saat en riskli dönem.",
        D1: "PERT, laktat. Küçük sıvı bolusu (≤500 mL) düşünülebilir.", D2: "Vazopresör ve/veya inotrop (1); normotansif şokta dobutamin ilk ajan olabilir.",
        E1: "İleri tedavilerin hepsi makul (2a). Stabilize edilmeden transfer etme.", E2: "Sistemik litik ve VA-ECMO makul (2a)." }[k];
      return { big: "Kategori " + k + R, text: extra, html:
        `<table><thead><tr><th>Sistemik litik</th><th>Kateter litik</th><th>Trombektomi</th><th>Cerrahi</th></tr></thead><tbody><tr>${t.map(x => `<td>${x}</td>`).join("")}</tr></tbody></table>` +
        (/^[CDE]/.test(k) ? "<p class='small mut'>C–E: derin sedasyon ve mekanik ventilasyondan kaçın; entübasyon şartsa vazopresör ve ECMO hazırlığıyla.</p>" : "") +
        (note ? `<div class="warnbox small">${note}</div>` : ""), link: ["pe", "PE kartını aç"] };
    }
  };

  CALC.addrs = {
    form: `<fieldset><legend>Her biri 1 puan</legend>
      ${box("a1", "Yüksek riskli durum", "Marfan, ailede aort hastalığı, bilinen aort kapak hastalığı, yakın zamanda aort girişimi, bilinen torasik anevrizma")}
      ${box("a2", "Yüksek riskli ağrı", "Göğüs, sırt veya karın ağrısı: ani başlangıçlı, şiddetli ya da yırtılır tarzda")}
      ${box("a3", "Yüksek riskli muayene", "Perfüzyon defisiti (nabız veya basınç farkı, ağrıyla fokal nörolojik defisit), ağrıyla yeni aort yetmezliği üfürümü, hipotansiyon veya şok")}</fieldset>
      <fieldset><legend>Düşük riskte</legend>${box("fc", "POCUS'ta doğrudan bulgu var", "İntimal flep, intramural hematom (&gt;5 mm), penetran ülser")}</fieldset>`,
    run(v) {
      const n = ["a1", "a2", "a3"].filter(k => v[k]).length;
      if (n >= 2) return { big: "ADD-RS " + n + " · yüksek risk", text: "Doğrudan BT anjiyografi.", link: ["aort", "Aort kartını aç"] };
      if (v.fc) return { big: "ADD-RS " + n + " · düşük risk", text: "POCUS'ta doğrudan bulgu var: D-dimer'i atla, doğrudan ileri görüntüleme (BTA, MR veya TEE). [Level C]", link: ["aort", "Aort kartını aç"] };
      return { big: "ADD-RS " + n + " · düşük risk", text: "Yüksek duyarlıklı D-dimer iste. &lt;500 ng/mL FEU ise aort diseksiyonu ileri görüntüleme olmadan dışlanabilir [Level B]; ≥500 ise BTA düşün.", link: ["aort", "Aort kartını aç"] };
    }
  };

  CALC["perikardit-tani"] = {
    form: `<fieldset><legend>Klinik tablo</legend>${box("kt", "Var", "Göğüs ağrısı, aritmi, kalp yetmezliği veya önlenmiş ani kardiyak ölüm")}</fieldset>
      <fieldset><legend>Perikardit ek kriterleri</legend>
      ${box("k1", "Perikardiyal frotman")}${box("k2", "EKG: PR çökmesi veya yaygın ST elevasyonu")}${box("k3", "CRP yüksek")}
      ${box("k4", "Yeni/artan efüzyon ya da KMR'de perikardiyal ödem veya LGE")}</fieldset>
      <fieldset><legend>Miyokard tutulumu</legend>${box("tr", "Troponin yüksek")}${box("lv", "Yeni sol ventrikül disfonksiyonu")}</fieldset>`,
    run(v) {
      const n = ["k1", "k2", "k3", "k4"].filter(k => v[k]).length;
      if (!v.kt) return { big: "Olası değil", text: "Klinik tablo yoksa perikardit tanı sınıfı kullanılmaz." };
      let big = n > 1 ? "Kesin perikardit" : n === 1 ? "Olası perikardit" : "Olası değil";
      let text = n > 1 ? "Klinik tablo + " + n + " ek kriter. Önce AKS'yi dışla, sonra riski belirle." : n === 1 ? "Klinik tablo + 1 ek kriter. KMR klinik kriterlerle tanı konamayan perikarditte önerilir (I/B)." : "Yalnızca klinik tablo var.";
      if (n > 1 && v.tr) { big = v.lv ? "Perimiyokardit" : "Miyoperikardit"; text = v.lv ? "Kesin perikardit + troponin + yeni sol ventrikül disfonksiyonu: miyokardit gibi yönet." : "Kesin perikardit + troponin, yeni sol ventrikül disfonksiyonu yok: perikardit gibi tedavi et."; }
      if (v.k2) text += " EKG değişikliği miyokard tutulumunu düşündürür; troponin ve EKO'ya bak.";
      return { big, text, link: ["perikardit", "Perikardit kartını aç"] };
    }
  };

  CALC["stemi-litik"] = {
    form: `<fieldset><legend>Hasta</legend>
      <div class="num"><input id="lkg" type="number" inputmode="decimal" min="20" max="250" step="1" placeholder="kg" aria-label="Kilo (kg)"><span class="mut">kg</span></div>
      <div class="num"><input id="lyas" type="number" inputmode="numeric" min="18" max="110" step="1" placeholder="yaş" aria-label="Yaş"><span class="mut">yaş</span></div>
      ${box("lkr", "KrKl &lt; 30 mL/dk")}</fieldset>
      <div class="warnbox small">Önce mutlak kontrendikasyonları kontrol et (AKS kartı, Tablo 14). Fibrinolitik, PCI gecikmesi &gt;120 dakika ve semptom &lt;12 saat olduğunda verilir.</div>`,
    run(v) {
      const kg = parseFloat(v.lkg), age = parseFloat(v.lyas);
      if (!kg) return { big: "Kilo gir", text: "Tenekteplaz ve alteplaz dozu kiloya göre hesaplanır." };
      const tnk = kg < 60 ? 30 : kg < 70 ? 35 : kg < 80 ? 40 : kg < 90 ? 45 : 50;
      const r1 = x => Math.round(x * 10) / 10;
      const alt = kg >= 67 ? "15 mg bolus → 50 mg 30 dakikada → 35 mg 60 dakikada (toplam 100 mg)"
        : `15 mg bolus → ${r1(Math.min(0.75 * kg, 50))} mg 30 dakikada → ${r1(Math.min(0.5 * kg, 35))} mg 60 dakikada`;
      let enox, clop;
      if (v.lkr) enox = `${r1(kg)} mg SC 24 saatte bir (KrKl &lt;30, yaştan bağımsız)`;
      else if (!age) enox = "Yaşı gir";
      else if (age < 75) enox = `30 mg IV bolus, 15 dk sonra ${r1(Math.min(kg, 100))} mg SC 12 saatte bir (ilk 2 doz en çok 100 mg)`;
      else enox = `Bolus yok, ${r1(Math.min(0.75 * kg, 75))} mg SC 12 saatte bir (ilk 2 doz en çok 75 mg)`;
      clop = !age ? "Yaşı gir" : age <= 75 ? "300 mg yükleme, sonra 75 mg/gün" : "Yüklemesiz 75 mg/gün";
      const yas75 = age > 75 ? `<div class="warnbox small"><b>75 yaş üstü:</b> ESC 2023 yarım doz tenekteplazın düşünülmesini önerir (IIa, B); bu hastada ${String(tnk / 2).replace(".", ",")} mg (yukarıdaki dozun yarısı, hesaplandı). ACC/AHA 2025 yarım doz için öneri vermez.</div>` : "";
      return { big: `Tenekteplaz ${tnk} mg`, text: "Tek IV bolus.",
        html: `${yas75}<table class="stack"><thead><tr><th>İlaç</th><th>Doz</th></tr></thead><tbody>
          <tr><td>Alteplaz (alternatif)</td><td>${alt}</td></tr>
          <tr><td>Enoksaparin</td><td>${enox}</td></tr>
          <tr><td>Klopidogrel</td><td>${clop}</td></tr>
          <tr><td>Aspirin</td><td>162–325 mg çiğnetilerek</td></tr></tbody></table>
          <p class="small mut">Kaynak: 2025 ACC/AHA AKS, Tablo 7, 10 ve 13${age > 75 ? "; yarım doz: ESC 2023 AKS" : ""}.</p>`,
        link: ["aks", "AKS kartını aç"] };
    }
  };

  CALC["perikardit-doz"] = {
    form: `<fieldset><legend>Hasta</legend><div class="num"><input id="kg" type="number" inputmode="decimal" min="20" max="250" step="1" placeholder="kg" aria-label="Kilo (kg)"><span class="mut">kg</span></div>
      ${box("rfo", "Orta böbrek yetmezliği")}${box("rf", "Ağır böbrek yetmezliği")}${box("asp", "Zaten aspirin alıyor ya da iskemik kalp hastası")}</fieldset>`,
    run(v) {
      const kg = parseFloat(v.kg);
      const low = (kg && kg < 70) || v.rf;
      const col = low ? "Kolşisin 0,5 mg günde 1 kez" : "Kolşisin 0,5 mg günde 2 kez";
      const bob = v.rf || v.rfo;
      const ns = bob ? `${v.asp ? "Aspirin" : "İbuprofen"}: tam doz verme. Doz ayarlanır (+ PPI) ya da steroid kullanılır; kılavuz ayarlanmış dozu yazmaz (ESC 2025)`
        : (v.asp ? "Aspirin 750–1000 mg günde 3 kez, 1–2 hafta" : "İbuprofen 600–800 mg günde 3 kez, 1–2 hafta") + " + PPI";
      const pr = kg ? `Prednizon (yalnız seçilmiş hastada): ${Math.round(kg * 0.2)}–${Math.round(kg * 0.5)} mg/gün (0,2–0,5 mg/kg)` : "Prednizon (yalnız seçilmiş hastada): 0,2–0,5 mg/kg/gün";
      return { big: col, text: (kg || v.rf ? "" : "Kilo girilmedi; ≥70 kg ve böbrek normal varsayıldı. ") + "İlk atakta en az 3 ay (3–6 ay).",
        html: `<ul class="small"><li>${ns}</li><li>${pr}, 2–4 hafta, aylar içinde yavaş azalt</li>${bob ? "" : "<li>Orta-ağır böbrek yetmezliğinde aspirin/NSAİİ dozu ayarlanır veya steroid kullanılır.</li>"}</ul>`,
        link: ["perikardit", "Perikardit kartını aç"] };
    }
  };

  function showCalc(id) {
    const c = calc(id), C = CALC[id];
    if (!c || !C) return notFound();
    pushRecent("hesap:" + id);
    const s = D.sources[c.src];
    const usesPt = /id="(lkg|kg|lyas|lkr|sp1)"/.test(C.form);
    view.innerHTML = `<div class="film"><div class="card-h"><div><p class="mut small" style="margin:6px 0 0">Hesaplayıcı</p><h1>${esc(c.title)}</h1></div>${starBtn("hesap:" + id)}</div></div>
      ${usesPt ? patientBar() : ""}
      <span class="src">Kaynak: ${esc(s.name)}</span>
      ${freshBadge(c)}
      <p class="mut">${esc(c.desc)}</p>
      <form class="calc" id="cf">${C.form}</form>
      <div class="result" id="out" aria-live="polite"></div>
      <div class="row"><button class="btn ghost" type="button" id="reset">Temizle</button>${flagBtn()}</div>`;
    const f = $("#cf"), out = $("#out");
    const saved = state.calc[id] || {};
    f.querySelectorAll("input").forEach(i => {
      const key = i.type === "radio" ? i.name : i.id;
      if (!(key in saved)) return;
      if (i.type === "radio") i.checked = saved[key] === i.value;
      else if (i.type === "checkbox") i.checked = !!saved[key];
      else i.value = saved[key];
    });
    const filled = usesPt ? applyPatient(f) : [];
    if (filled.length) f.insertAdjacentHTML("afterbegin", `<p class="ptnote small">${filled.map(k => ({ kg: "Kilo", yas: "Yaş", krkl30: "Böbrek durumu" })[k]).join(", ")} hastadan alındı. Burada değiştirirsen hasta kaydı da güncellenir.</p>`);
    const run = () => {
      const v = {};
      f.querySelectorAll("input").forEach(i => {
        if (i.type === "radio") { if (i.checked) v[i.name] = i.value; }
        else if (i.type === "checkbox") v[i.id] = i.checked;
        else v[i.id] = i.value;
      });
      state.calc[id] = v; snap();
      const r = C.run(v);
      out.innerHTML = `<div class="big">${esc(r.big)}</div><p>${r.text}</p>${r.html || ""}${r.link ? `<p><a href="#kart-${r.link[0]}">${esc(r.link[1])} ›</a></p>` : ""}`;
      labelTables();
    };
    f.addEventListener("input", run); f.addEventListener("change", run);
    const syncPt = e => {
      const k = PT_MAP[e.target.id]; if (!k) return;
      const p = patient() || {};
      p[k] = e.target.type === "checkbox" ? e.target.checked : parseFloat(e.target.value) || null;
      setPatient(p); const bar = view.querySelector(".ptbar"); if (bar) { bar.outerHTML = patientBar(); bindPatient(() => showCalc(id)); }
    };
    f.addEventListener("change", syncPt);
    f.addEventListener("submit", e => e.preventDefault());
    $("#reset").addEventListener("click", () => { f.reset(); run(); });
    run(); bindStar(); bindFresh("hesap", c); bindPatient(() => showCalc(id));
    $("#flag").addEventListener("click", () => reportSheet("hesap", c));
  }

  // ---------- etkileşimli algoritmalar ----------
  function algos() {
    view.innerHTML = `<div class="film"><h1>Algoritmalar</h1></div>${SEGNAV("tumu")}${SUBNAV("algoritmalar")}<p class="mut">Soru soru ilerle; her adım kartlardaki kılavuz önerilerine dayanır.</p><div class="list">${ALG.map(a => itemHTML("algo", a)).join("")}</div>`;
  }
  function walk(a, path) {
    const v = {}, trail = [];
    const apply = (set, add) => {
      if (set) Object.assign(v, typeof set === "function" ? set(v) : set);
      if (add) for (const k in add) v[k] = (v[k] || 0) + add[k];
    };
    let id = a.start, guard = 0;
    const resolve = () => { while (a.nodes[id] && a.nodes[id].route && guard++ < 50) { apply(a.nodes[id].set); id = a.nodes[id].route(v); } };
    let ok = 0;
    for (const st of path) {
      resolve(); const n = a.nodes[id];
      if (!n || n.end || st.n !== id || !n.opts[st.o] || !n.opts[st.o].go) break;
      const o = n.opts[st.o]; apply(o.set, o.add); trail.push({ q: n.q, a: o.l }); id = o.go; ok++;
    }
    resolve();
    return { v, id, node: a.nodes[id], trail, ok };
  }
  function showAlgo(aid, keepScroll) {
    const a = algo(aid);
    if (!a) return notFound();
    pushRecent("algo:" + aid);
    if (!isPro() && !(PRO.free.algoAcik || []).includes(aid)) {
      view.innerHTML = `<div class="film"><div class="card-h"><div><p class="mut small" style="margin:6px 0 0">Algoritma · Pro</p><h1>${esc(a.title)}</h1></div></div></div><p class="mut">${esc(a.desc)}</p>${proBox("Bu algoritma AcilX Pro'da.")}`;
      bindPro(); return;
    }
    let path = state.algo[aid] || [];
    const w = walk(a, path);
    if (w.ok < path.length) { path = path.slice(0, w.ok); state.algo[aid] = path; }
    const n = w.node || {};
    const s = D.sources[a.src] || {};
    let body;
    if (n.end) {
      const r = n.fn ? n.fn(w.v) : n;
      body = `<div class="result algo-res ${r.tone || "info"}" aria-live="polite"><p class="step">Sonuç</p><div class="big">${esc(r.title)}</div><p>${r.text}</p>
        ${r.steps && r.steps.length ? `<ul>${r.steps.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}${r.html || ""}
        ${(r.calc || []).some(k => CALC[k] && /id="(lkg|kg|lyas|lkr|sp1)"/.test(CALC[k].form)) && patient() ? `<p class="ptnote small">Hesaplayıcı bu hastanın bilgileriyle açılır: ${esc(ptSummary(patient()))}.</p>` : ""}
        ${(r.calc || []).length || (r.cards || []).length ? `<div class="calls">${(r.calc || []).map(k => calc(k) ? `<a class="btn" href="#hesap-${k}">∑ ${esc(calc(k).title)}</a>` : "").join("")}${(r.cards || []).map(k => card(k) ? `<a class="btn ghost" href="#kart-${k}">${esc(card(k).title)} ›</a>` : "").join("")}</div>` : ""}</div>`;
    } else {
      body = `<div class="qcard" id="qc"><p class="step">Adım ${w.trail.length + 1}</p><h2>${esc(n.q || "")}</h2>${n.hint ? `<p class="mut">${esc(n.hint)}</p>` : ""}
        <div class="opts">${(n.opts || []).map((o, i) => `<button type="button" class="opt" data-opt="${i}"><b>${esc(o.l)}</b>${o.sub ? `<span>${esc(o.sub)}</span>` : ""}${o.card ? `<span class="to">Karta git ›</span>` : o.algo ? `<span class="to">Algoritmaya geç ›</span>` : ""}</button>`).join("")}</div></div>`;
    }
    view.innerHTML = `<div class="film"><div class="card-h"><div><p class="mut small" style="margin:6px 0 0">Algoritma</p><h1>${esc(a.title)}</h1></div>${starBtn("algo:" + aid)}</div></div>
      <span class="src">Kaynak: ${esc(s.name || BEKLIYOR)}</span>
      ${freshBadge(a)}
      ${patientBar()}
      ${a.note ? `<div class="warnbox small">${esc(a.note)}</div>` : ""}
      ${w.trail.length ? `<ol class="trail">${w.trail.map((t, i) => `<li><button type="button" data-back="${i}"><span>${esc(t.q)}</span><b>${esc(t.a)}</b></button></li>`).join("")}</ol>` : ""}
      ${body}
      <div class="row">${path.length ? `<button class="btn ghost" type="button" id="aback">‹ Geri</button><button class="btn ghost" type="button" id="areset">Baştan</button>` : ""}${flagBtn()}</div>
      ${card(a.card) ? `<p class="small"><a href="#kart-${a.card}">${esc(card(a.card).title)} kartını aç ›</a></p>` : ""}
      ${vakaFor("algos", aid).length ? `<div class="calls">${vakaBtns("algos", aid)}</div>` : ""}`;
    const go = p => { state.algo[aid] = p; snap(); showAlgo(aid, true); const q = $("#qc") || view.querySelector(".algo-res"); if (q && q.scrollIntoView) q.scrollIntoView({ block: "nearest" }); };
    view.querySelectorAll("[data-opt]").forEach(b => b.addEventListener("click", () => {
      const o = n.opts[+b.dataset.opt];
      if (o.card) location.hash = "#kart-" + o.card;
      else if (o.algo) { state.algo[o.algo] = []; location.hash = "#algo-" + o.algo; }
      else go(path.concat([{ n: w.id, o: +b.dataset.opt }]));
    }));
    view.querySelectorAll("[data-back]").forEach(b => b.addEventListener("click", () => go(path.slice(0, +b.dataset.back))));
    if ($("#aback")) $("#aback").addEventListener("click", () => go(path.slice(0, -1)));
    if ($("#areset")) $("#areset").addEventListener("click", () => go([]));
    $("#flag").addEventListener("click", () => reportSheet("algo", a));
    bindStar(); bindFresh("algo", a); labelTables(); bindPatient(() => showAlgo(aid));
  }

  // ---------- AcilX Pro ----------
  function proBox(lead) {
    const ilgi = store.get("proIlgi", false);
    return `<div class="probox"><p class="step">AcilX Pro</p><h2>${esc(lead)}</h2>
      <ul>${PRO.ozellikler.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <p class="mut small">Ücretsiz kalanlar: ${esc(PRO.ucretsiz.join(", "))}.</p>
      <p class="mut small">Pro henüz satışta değil; fiyat belirlenmedi.</p>
      <button class="btn${ilgi ? " ghost" : ""}" type="button" data-pro="ilgi">${ilgi ? "İlgin kaydedildi" : "Satışa çıkınca haber ver"}</button></div>`;
  }
  function bindPro() {
    view.querySelectorAll('[data-pro="ilgi"]').forEach(b => b.addEventListener("click", () => { store.set("proIlgi", true); b.textContent = "İlgin kaydedildi"; b.classList.add("ghost"); toast("Bu cihazda kaydedildi; satış başlayınca uygulamada duyurulur"); }));
  }

  // ---------- Sınav: soru bankası ----------
  const sq = id => SQ.find(q => q.id === id);
  const today = () => new Date().toISOString().slice(0, 10);
  const sDB = () => store.get("sinav", { q: {}, day: "", n: 0 });
  function sSave(db) { store.set("sinav", db); }
  function dailyLeft() { const db = sDB(); return isPro() ? Infinity : Math.max(0, PRO.free.sinavGunluk - (db.day === today() ? db.n : 0)); }
  function sinav() {
    const db = sDB(); db.mark = db.mark || {};
    const cfg = Object.assign({ ch: [], n: 10, pool: "yeni", mode: "calisma" }, store.get("qcfg", {}));
    const chOf = id => (Y.sistem.find(g => (g.cards || []).includes(id)) || {}).id;
    const inCh = q => !cfg.ch.length || cfg.ch.includes(chOf(q.card));
    const seen = id => !!db.q[id], wrongF = q => db.q[q.id] && db.q[q.id].last === 0;
    const pools = { yeni: q => !seen(q.id), yanlis: wrongF, isaretli: q => !!db.mark[q.id], hepsi: () => true };
    const pool = SQ.filter(q => card(q.card) && inCh(q) && pools[cfg.pool](q));
    const allW = SQ.filter(wrongF), allM = SQ.filter(q => db.mark[q.id]), allN = SQ.filter(q => !seen(q.id));
    const res = store.get("qresume", null);
    const acc = {}; SQ.forEach(q => { const r = db.q[q.id]; if (!r) return; const a = acc[q.card] = acc[q.card] || { n: 0, ok: 0 }; a.n++; if (r.last === 1) a.ok++; });
    const weak = Object.entries(acc).filter(([id, a]) => a.n >= 3 && card(id)).map(([id, a]) => [id, Math.round(100 * a.ok / a.n)]).sort((x, y) => x[1] - y[1]).slice(0, 3);
    const chip = (key, val, label) => `<button type="button" class="chip" data-k="${key}" data-v="${val}" aria-pressed="${cfg[key] === val}">${label}</button>`;
    const left = dailyLeft(), N = Math.min(cfg.n, pool.length);
    view.innerHTML = `<div class="film"><h1>Soru bankası</h1></div>
      ${res && res.ids && res.i < res.ids.length ? `<a class="resume" href="#sinav" id="qres"><span><small>Kaldığın yer</small>${esc((card(sq(res.ids[res.i]) && sq(res.ids[res.i]).card) || {}).title || "Test")} · ${res.i}/${res.ids.length}</span><b>Devam et ›</b></a>` : ""}
      <div class="tiles"><button type="button" data-q="yanlis"><b>${allW.length}</b><span>yanlışlarım</span></button><button type="button" data-q="isaretli"><b>${allM.length}</b><span>işaretli</span></button><button type="button" data-q="yeni"><b>${allN.length}</b><span>çözülmemiş</span></button></div>
      <h2>Test kur</h2>
      <div class="qset"><span>Bölümler</span><div class="chips"><button type="button" class="chip" data-ch="" aria-pressed="${!cfg.ch.length}">Tümü</button>${Y.sistem.filter(g => SQ.some(q => (g.cards || []).includes(q.card))).map(g => `<button type="button" class="chip" data-ch="${g.id}" aria-pressed="${cfg.ch.includes(g.id)}">${esc(g.ad)}</button>`).join("")}</div></div>
      <div class="qset"><span>Soru sayısı</span><div class="chips">${[5, 10, 20, 40].map(n => chip("n", n, n)).join("")}</div></div>
      <div class="qset"><span>Sorular</span><div class="chips">${chip("pool", "yeni", "Çözmediklerim")}${chip("pool", "yanlis", "Yanlışlarım")}${chip("pool", "isaretli", "İşaretli")}${chip("pool", "hepsi", "Hepsi")}</div></div>
      <div class="qset"><span>Mod</span><div class="chips">${chip("mode", "calisma", "Çalışma: açıklama hemen")}${chip("mode", "sinav", "Sınav: süreli, açıklama sonda")}</div></div>
      <button class="primary" type="button" id="sgo" ${N ? "" : "disabled"}>${N ? `Başla · ${N} soru` : "Bu seçimde soru yok"}</button>
      <p class="mut small">Seçimde ${pool.length} soru var.${left !== Infinity ? ` Bugün kalan ücretsiz soru: ${left}.` : ""}</p>
      ${weak.length ? `<h2>Zayıf konular</h2><div class="list">${weak.map(([id, p]) => `<button type="button" class="item wk" data-w="${id}"><span><b>${esc(card(id).title)}</b></span><span class="pct ${p < 50 ? "bad" : "warn"}">%${p}</span></button>`).join("")}</div>` : ""}
      <h2>Bölümlere göre</h2>
      <div class="list">${Y.sistem.map(g => { const qs = SQ.filter(q => (g.cards || []).includes(q.card)); if (!qs.length) return ""; const s2 = qs.filter(q => db.q[q.id]), r2 = s2.filter(q => db.q[q.id].last === 1).length;
        return `<button type="button" class="item" data-chgo="${g.id}"><span><b>${esc(g.ad)}</b><span>${s2.length}/${qs.length} çözüldü${s2.length ? ` · %${Math.round(100 * r2 / s2.length)} doğru` : ""}</span></span><span class="bar"><i style="width:${Math.round(100 * s2.length / qs.length)}%"></i></span></button>`; }).join("")}</div>`;
    const save = () => { store.set("qcfg", cfg); sinav(); };
    view.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => { const k = b.dataset.k; cfg[k] = k === "n" ? +b.dataset.v : b.dataset.v; save(); }));
    view.querySelectorAll("[data-ch]").forEach(b => b.addEventListener("click", () => { const v = b.dataset.ch; cfg.ch = !v ? [] : cfg.ch.includes(v) ? cfg.ch.filter(x => x !== v) : [...cfg.ch, v]; save(); }));
    view.querySelectorAll("[data-q]").forEach(b => b.addEventListener("click", () => { cfg.pool = b.dataset.q; cfg.ch = []; save(); }));
    view.querySelectorAll("[data-chgo]").forEach(b => b.addEventListener("click", () => { cfg.ch = [b.dataset.chgo]; save(); window.scrollTo(0, 0); }));
    view.querySelectorAll("[data-w]").forEach(b => b.addEventListener("click", () => startQuiz(pickQ(SQ.filter(q => q.card === b.dataset.w), cfg.n), cfg.mode)));
    const sg = $("#sgo"); if (sg) sg.addEventListener("click", () => startQuiz(pickQ(pool, cfg.n), cfg.mode));
    const qr = $("#qres"); if (qr) qr.addEventListener("click", e => { e.preventDefault(); state.quiz = res; quizStep(); });
  }
  function startQuiz(ids, mode) {
    if (!ids.length) return;
    if (dailyLeft() <= 0) { view.innerHTML = `<div class="film"><h1>Soru bankası</h1></div>${proBox("Bugünkü 10 ücretsiz soruyu çözdün.")}<p><a href="#sinav">Geri dön</a></p>`; bindPro(); return; }
    state.quiz = { ids, i: 0, ans: [], mode: mode || "calisma" };
    store.set("qresume", state.quiz);
    quizStep();
  }
  // Açıklama: öğrenim hedefi, neden, diğer şıklar, akılda kalsın. Eski biçimdeki sorularda yalnız açıklama.
  function explainHTML(q, perm, shownAns, picked) {
    const L = k => "ABCDE"[perm.indexOf(k)];
    const others = (q.why || []).map((t, k) => t && k !== q.ans ? `<li><b>${L(k)})</b> ${esc(t)}</li>` : "").filter(Boolean).sort().join("");
    return `<div class="xp ${picked === shownAns ? "ok" : "bad"}"><p class="xr">${picked < 0 ? "Süre doldu" : picked === shownAns ? "Doğru" : "Yanlış"} · doğru cevap ${"ABCDE"[shownAns]}</p>
      ${q.hedef ? `<p class="xl">Öğrenim hedefi</p><p>${esc(q.hedef)}</p>` : ""}
      <p class="xl">${q.hedef ? "Neden?" : "Açıklama"}</p><p>${esc(q.exp)}</p>
      ${others ? `<p class="xl">Diğer şıklar</p><ul class="xo">${others}</ul>` : ""}
      ${q.mesaj ? `<p class="xl">Akılda kalsın</p><p class="xm">${esc(q.mesaj)}</p>` : ""}
      ${(() => { const c = card(q.card) || {}, k = q.kay || c.kay || []; return `<p class="small mut">${k.length ? "Kaynak: " : ""}${esc(kayText(k, !q.kay && c.teyit))}</p>`; })()}</div>`;
  }
  let qTimer = null;
  function quizStep() {
    clearInterval(qTimer);
    const Z = state.quiz; if (!Z) return sinav();
    if (Z.i >= Z.ids.length) return quizEnd();
    if (dailyLeft() <= 0) { view.innerHTML = `<div class="film"><h1>Soru bankası</h1></div>${proBox("Bugünkü 10 ücretsiz soruyu çözdün.")}<p><button class="btn ghost" type="button" id="qend">Şimdiye kadarki sonucu gör</button></p>`; bindPro(); $("#qend").addEventListener("click", quizEnd); return; }
    const q = sq(Z.ids[Z.i]); if (!q) { Z.i++; return quizStep(); }
    const exam = Z.mode === "sinav";
    // Şıklar her gösterimde karışır; doğru cevabın yeri ezberlenmesin.
    const perm = [0, 1, 2, 3, 4].slice(0, q.opts.length).sort(() => Math.random() - .5);
    const shownAns = perm.indexOf(q.ans);
    const db0 = sDB(); db0.mark = db0.mark || {};
    view.innerHTML = `<div class="quizbar"><span class="step">${esc(card(q.card) ? card(q.card).title : "")} · ${Z.i + 1}/${Z.ids.length}</span>${exam ? `<span class="timer" id="qt">75</span>` : ""}<button type="button" class="mini" id="qm" aria-pressed="${!!db0.mark[q.id]}">${db0.mark[q.id] ? "★ İşaretli" : "☆ İşaretle"}</button><button type="button" class="mini" id="qx">Bitir</button></div>
      <div class="qcard"><h2 class="stem">${esc(q.stem)}</h2>
      <div class="opts" id="qo">${perm.map((k, i) => `<button type="button" class="opt" data-a="${i}"><b><span class="lt">${"ABCDE"[i]}</span> ${esc(q.opts[k])}</b></button>`).join("")}</div></div>
      <div id="qexp"></div>`;
    $("#qm").addEventListener("click", () => { const d = sDB(); d.mark = d.mark || {}; if (d.mark[q.id]) delete d.mark[q.id]; else d.mark[q.id] = 1; sSave(d); const on = !!d.mark[q.id]; $("#qm").textContent = on ? "★ İşaretli" : "☆ İşaretle"; $("#qm").setAttribute("aria-pressed", on); });
    const answer = i => {
      clearInterval(qTimer);
      const ok = i === shownAns;
      Z.ans.push({ id: q.id, a: i, ok, perm, shownAns });
      const db = sDB(); const r = db.q[q.id] || { n: 0, ok: 0 };
      r.n++; if (ok) r.ok++; r.last = ok ? 1 : 0; r.at = Date.now(); db.q[q.id] = r;
      if (db.day !== today()) { db.day = today(); db.n = 0; } db.n++; sSave(db);
      const next = () => { Z.i++; store.set("qresume", Z.i < Z.ids.length ? Z : null); quizStep(); window.scrollTo(0, 0); };
      if (exam) return next();
      view.querySelectorAll("[data-a]").forEach(b => { const k = +b.dataset.a; b.disabled = true; if (k === shownAns) b.classList.add("right"); else if (k === i) b.classList.add("wrong"); });
      $("#qexp").innerHTML = explainHTML(q, perm, shownAns, i) + `<div class="xa">${card(q.card) ? `<a href="#kart-${q.card}">Kartta oku ›</a>` : ""}<button class="flag" type="button" id="qflag">Soruyu bildir</button></div>
        <button class="primary" type="button" id="qn">${Z.i + 1 < Z.ids.length ? "Sonraki soru" : "Sonucu gör"}</button>`;
      $("#qn").addEventListener("click", next);
      $("#qflag").addEventListener("click", () => reportSheet("soru", { id: q.id, title: "Soru " + q.id + " (" + (card(q.card) ? card(q.card).title : "") + ")", src: card(q.card) ? card(q.card).src : "" }));
      const e = $("#qexp"); if (e.scrollIntoView) e.scrollIntoView({ block: "nearest" });
    };
    view.querySelectorAll("[data-a]").forEach(b => b.addEventListener("click", () => answer(+b.dataset.a)));
    $("#qx").addEventListener("click", quizEnd);
    if (exam) { let t = 75; qTimer = setInterval(() => { t--; const el = $("#qt"); if (!el) return clearInterval(qTimer); el.textContent = t; el.classList.toggle("low", t <= 15); if (t <= 0) answer(-1); }, 1000); }
  }
  function quizEnd() {
    clearInterval(qTimer);
    const Z = state.quiz; state.quiz = null; store.set("qresume", null);
    if (!Z || !Z.ans.length) return sinav();
    const n = Z.ans.length, k = Z.ans.filter(a => a.ok).length;
    const wrongA = Z.ans.filter(a => !a.ok);
    const byCard = {}; Z.ans.forEach(a => { const q = sq(a.id); const c = byCard[q.card] = byCard[q.card] || { n: 0, ok: 0 }; c.n++; if (a.ok) c.ok++; });
    view.innerHTML = `<div class="film"><h1>Sonuç</h1></div><div class="score"><b>${k}/${n}</b><span>%${Math.round(100 * k / n)} doğru</span></div>
      ${Object.keys(byCard).length > 1 ? `<div class="list">${Object.entries(byCard).map(([id, c]) => `<a class="item" href="#kart-${id}"><span><b>${esc(card(id) ? card(id).title : id)}</b><span>${c.ok}/${c.n} doğru</span></span></a>`).join("")}</div>` : ""}
      ${wrongA.length ? `<h2>Yanlışların</h2>${wrongA.map(a => { const q = sq(a.id); return `<details class="rv"><summary>${esc(q.stem.slice(0, 110))}${q.stem.length > 110 ? "…" : ""}</summary>${explainHTML(q, a.perm, a.shownAns, a.a)}<p><a href="#kart-${q.card}">Kartta oku ›</a></p></details>`; }).join("")}` : ""}
      ${wrongA.length ? `<button class="primary" type="button" id="rw">Yanlışları tekrar çöz</button>` : ""}<p><a href="#sinav">Soru bankasına dön</a></p>`;
    const rw = $("#rw"); if (rw) rw.addEventListener("click", () => startQuiz(wrongA.map(a => a.id), "calisma"));
  }

  function calcs() {
    view.innerHTML = `<div class="film"><h1>Hesaplayıcılar</h1></div>${patientBar()}${SEGNAV("tumu")}${SUBNAV("hesapla")}<p class="mut">Skorlar ve dozlar, kaynak kılavuzuyla birlikte.</p><div class="list">${D.calcs.map(c => itemHTML("hesap", c)).join("")}</div>`;
    bindPatient(calcs);
  }

  const PILLARS = [
    ["Hız anında hafıza desteği", "Saniyelerin önemli olduğu anlarda bilgi eksikliğinden ya da unutmaktan doğan açığı kapatmak."],
    ["Bilimsel çalışma grupları", "Hızlı teknolojik gelişmelere ayak uyduran, üreten araştırma ekipleri kurmak."],
    ["Yapay zeka ajanlarıyla çalışmak", "Literatürü takip etmek, bilgiyi güncel tutmak ve hekime hızla sunmak."],
    ["İnsana odaklanmak", "Hekimin zihnini bilgi yükünden hafifletip hasta bakımına ayırdığı gücü artırmak."],
    ["Her gün daha iyi", "Hatalardan ders çıkarmak ve sürekli gelişmek."]
  ];
  function ben(focus) {
    const f = store.get("favs", []);
    const rows = f.map(k => { const [t, c] = byKey(k); return c ? itemHTML(t, c) : ""; }).join("");
    const used = Object.entries(D.sources);
    const reps = store.get("reports", []);
    view.innerHTML = `<div class="film"><h1>Ben</h1></div>
      <h2 id="kayitli">Kaydettiklerim</h2>
      ${rows ? `<div class="list">${rows}</div>` : `<div class="empty">Bir kartta ya da hesaplayıcıda ☆ işaretine dokununca burada durur. Kayıtlar yalnız bu cihazda tutulur.</div>`}
      <h2 id="bildirimler">Bildirimlerim</h2>
      ${reps.length ? `<div class="list">${reps.map(r => `<div class="item rep"><span class="ic">⚑</span><span><b>${esc(r.title)}</b><span>${esc(r.type)} · ${esc(new Date(r.at).toLocaleDateString("tr-TR"))} · ${r.sent ? "gönderildi" : "gönderilmedi"}</span>${r.note ? `<span>${esc(r.note.slice(0, 120))}</span>` : ""}</span><span class="acts"><button type="button" class="mini" data-rsend="${esc(r.id)}">Gönder</button><button type="button" class="mini" data-rdel="${esc(r.id)}" aria-label="Sil">Sil</button></span></div>`).join("")}</div>` : `<div class="empty">Henüz bildirim yok. Bir kartta ya da hesaplayıcıda ⚑ Hata bildir'e dokununca burada durur.</div>`}
      <h2 id="akademi">Akademi</h2>
      <div class="list"><a class="item" href="akademi.html"><span><b>Makale ve tez çalışmaları</b><span>Ekiple araştırma yürütme panosu</span></span><span class="go">›</span></a></div>
      ${!SATIS ? "" : `<h2 id="pro">AcilX Pro</h2>${store.get("pro", false) ? `<p>Pro açık.</p>` : proBox("Sınava hazırlık ve tüm vakalar Pro'da.")}`}
      <h2 id="ayarlar">Ayarlar</h2>
            <p><button class="btn ghost" type="button" id="palette">Görünüm: ${{ yamac: "Yamaç", sade: "Sade (gri-beyaz)", zeytin: "Zeytin" }[palet()]}</button></p>
      <p><button class="btn ghost" type="button" id="theme">Tema: ${esc(themeLabel())}</button></p>
      <h2 id="hakkinda">AcilX</h2>
      <p class="mission">Doğru ve güncel bilgiyi, en çok gerektiği anda hekime ulaştırmak.</p>
      <ul class="pillars">${PILLARS.map(([b, t]) => `<li><span><b>${esc(b)}</b><span>${esc(t)}</span></span></li>`).join("")}</ul>
      <h2 id="kaynaklar">Kaynaklar</h2>
      <p class="mut">Konular aşağıdaki kitap ve kılavuzlara dayanır; cümleler bizimdir. ${D.cards.filter(c => c.teyit).length} konunun kaynağı kısmen ya da tümüyle teyit ediliyor, o konularda bu ayrıca yazar.</p>
      <div class="list">${used.map(([k, s]) => { const f = fresh({ src: k }); return `<div class="item"><span class="ic">✓</span><span><b>${esc(s.name)}</b><span>${esc(s.ref)}</span></span><i class="dot ${f.lvl}" title="${esc(f.label)}" aria-label="${esc(f.label)}"></i></div>`; }).join("")}</div>
      <div class="warnbox">AcilX eğitim ve hatırlatma amaçlıdır; klinik kararın, kurum protokolünün ve hekim değerlendirmesinin yerine geçmez. Dozları uygulamadan önce hastaya özgü kontrendikasyonları ve güncel ürün bilgisini kontrol et.</div>
      <footer>AcilX ${esc(D.version)} · kabuk ${SHELL} · Dr. Ahmet Şengül · son içerik kontrolü ${esc(D.checked)}</footer>`;
    bindPro();
    $("#palette").addEventListener("click", () => { const pl = ["yamac", "sade", "zeytin"]; store.set("palette", pl[(pl.indexOf(palet()) + 1) % 3]); applyTheme(); ben("ayarlar"); });
    if ($("#theme")) $("#theme").addEventListener("click", () => {
      const order = ["", "light", "dark"]; const cur = store.get("theme", "");
      store.set("theme", order[(order.indexOf(cur) + 1) % 3]); applyTheme(); ben("ayarlar");
    });
    view.querySelectorAll("[data-rsend]").forEach(b => b.addEventListener("click", () => { const r = store.get("reports", []).find(x => x.id === b.dataset.rsend); if (r) { const o = sendSheet(r); o.addEventListener("click", () => setTimeout(() => { if (!o.isConnected) ben("bildirimler"); }, 0)); } }));
    view.querySelectorAll("[data-rdel]").forEach(b => b.addEventListener("click", () => { store.set("reports", store.get("reports", []).filter(x => x.id !== b.dataset.rdel)); ben("bildirimler"); }));
    bindStar();
    if (focus) { const el = document.getElementById(focus); if (el) el.scrollIntoView({ block: "start" }); }
  }
  const themeLabel = () => ({ "": "Otomatik (telefona göre)", dark: "Koyu", light: "Açık" })[store.get("theme", "")];
// Açık ya da koyu seçilmemişse telefonun ayarına uyar.
  const palet = () => { const p = store.get("palette", ""); return p === "zeytin" || p === "sade" ? p : "yamac"; };
  function applyTheme() {
    const r = document.documentElement, p = palet(), t = store.get("theme", "");
    if (t) r.dataset.theme = t; else delete r.dataset.theme;
    if (p === "zeytin") delete r.dataset.palette; else r.dataset.palette = p;
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", p === "yamac" ? (t === "dark" || (!t && matchMedia("(prefers-color-scheme: dark)").matches) ? "#33471F" : "#33471F") : p === "sade" ? "#F4F4F2" : "#3D4630");
  }

  function notFound() { view.innerHTML = `<div class="empty">Bu sayfa bulunamadı. <a href="#konular">Konulara dön</a></div>`; }

  function labelTables() {
    view.querySelectorAll("table.stack, .result table").forEach(t => {
      const heads = [...t.querySelectorAll("thead th")].map(th => th.textContent);
      t.querySelectorAll("tbody tr").forEach(tr => [...tr.children].forEach((td, i) => { if (!td.dataset.l) td.dataset.l = heads[i] || ""; }));
    });
  }

  // ---------- yönlendirme ----------
  function route() {
    const h = (location.hash || "#konular").slice(1);
    state.route = h; snap();
    document.querySelectorAll("nav.tabs a").forEach(a => a.removeAttribute("aria-current"));
    const tab = (h === "ben" || h.startsWith("kayit") || h.startsWith("kaynak") || h === "bildirimler" || h === "pro") ? "ben" : h === "sinav" ? "sinav" : "ara";
    const cur = document.querySelector(`nav.tabs a[data-tab="${tab}"]`); if (cur) cur.setAttribute("aria-current", "page");
    let kaydir = null;
    if (h === "ara") home("semptom");
    else if (h === "sistem" || h === "konular") home("sistem");
    else if (h === "tumu") home("tumu");
    else if (h.startsWith("semptom-")) showGroup("semptom", h.slice(8));
    else if (h.startsWith("sistem-")) showGroup("sistem", h.slice(7));
    else if (h === "hesapla") calcs();
    else if (h === "algoritmalar") algos();
    else if (h === "sinav") { clearInterval(qTimer); state.quiz = null; sinav(); }
    else if (h === "pro") ben("pro");
    else if (h.startsWith("algo-")) showAlgo(h.slice(5));
    else if (h === "ben") ben();
    else if (h === "kayitli") ben("kayitli");
    else if (h === "kaynaklar") ben("kaynaklar");
    else if (h === "bildirimler") ben("bildirimler");
    else if (h.startsWith("kart-")) kaydir = showCard(h.slice(5));
    else if (h.startsWith("hesap-")) showCalc(h.slice(6));
    else notFound();
    if (h !== "kayitli" && h !== "kaynaklar" && h !== "bildirimler" && h !== "pro") { window.scrollTo(0, 0); if (typeof kaydir === "function") kaydir(); }
  }

  // ---------- çevrimdışı durumu ----------
  function net() {
    const c = $("#net"); const on = navigator.onLine !== false;
    c.hidden = on; c.classList.toggle("off", !on); // yalnız internet yokken görünür
  }

  // ---------- ilk açılış uyarısı ----------
  function disclaimer() {
    if (store.get("ok", false)) return;
    const o = document.createElement("div");
    o.className = "overlay";
    o.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="dh"><h2 id="dh">Başlamadan önce</h2>
      <p>AcilX nöbette hızlı hatırlatma ve eğitim içindir. Bilgiler güncel kılavuzlardan alınır ve her kartta kaynağı yazar, ama klinik kararın yerine geçmez.</p>
      <p class="mut small">Dozları uygulamadan önce hastaya özgü kontrendikasyonları ve kurum protokolünü kontrol et.</p>
      <button class="btn" type="button" id="ok" style="width:100%">Anladım</button></div>`;
    document.body.appendChild(o);
    $("#ok").addEventListener("click", () => { store.set("ok", true); o.remove(); });
  }

  // ---------- sayfa yenilense de durum kalsın (claude.ai önizlemesi) ----------
  function snap() { try { window.claude && window.claude.hot && window.claude.hot.snapshot(() => ({ calc: state.calc, algo: state.algo, q: state.q, cat: state.cat })); } catch (e) {} }

  function start(d) {
    if (d && d.calc) { state.calc = d.calc; state.algo = d.algo || {}; state.q = d.q || ""; state.cat = d.cat || ""; }
    applyTheme();
    addEventListener("hashchange", route);
    addEventListener("online", net); addEventListener("offline", net);
    net(); route(); disclaimer();
    // Service worker: yalnız kendi alan adında barındırıldığında çalışır (claude.ai önizlemesinde çalışmaz, sorun değil).
    try {
      if ("serviceWorker" in navigator && window.top === window && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
    } catch (e) {}
  }
  try {
    const hot = window.claude && window.claude.hot;
    if (hot && hot.ready) hot.ready(start); else start(hot && hot.data || {});
  } catch (e) { start({}); }
}
