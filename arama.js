/* AcilX arama: konu, ilaç, doz ve skor bulur; en ilgili sonucu üste koyar.
   Yeni tıbbi bilgi içermez. Sonuçta görünen satır kartın kendi satırıdır, kısaltılmaz (doz yarım okunmasın). */
window.ACILX_ARAMA = (function () {
  // "<3,5" gibi eşikler etiket sanılıp silinmesin diye yalnız gerçek HTML etiketleri kaldırılır.
  const text = s => String(s == null ? "" : s).replace(/<\/?(b|i|em|strong|span|small|sup|sub|u)\b[^>]*>/gi, "").replace(/<\/?[a-z][^>]*>/gi, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const norm = s => text(s).toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const toks = s => norm(s).match(/[a-z0-9]+/g) || [];
  // Yazım farkı: warfarin/varfarin, clopidogrel/klopidogrel, oxytocin/oksitosin
  const fold = w => w.replace(/ph/g, "f").replace(/x/g, "ks").replace(/w/g, "v").replace(/[cq]/g, "k").replace(/y/g, "i");
  // Aynı şeyin farklı adları. Kısa olanlar (≤4 harf) yalnız tam kelime olarak eşleşir.
  const ES = [
    ["adrenalin", "epinefrin", "epinephrine"], ["noradrenalin", "norepinefrin", "norepinephrine", "norad"],
    ["varfarin", "warfarin", "coumadin"], ["tenekteplaz", "tnk", "tnkaz", "tenecteplase", "metalyse"], ["alteplaz", "tpa", "rtpa", "alteplase", "actilyse"],
    ["fibrinolitik", "trombolitik"], ["enoksaparin", "enoxaparin", "clexane"], ["dmah", "lmwh"], ["heparin", "ufh"], ["aspirin", "asa"],
    ["salbutamol", "albuterol", "ventolin"], ["parasetamol", "asetaminofen", "paracetamol"], ["midazolam", "dormicum"], ["traneksamik", "txa", "transamin"],
    ["suksinilkolin", "suksametonyum"], ["asetilsistein", "nac"], ["yoak", "doak", "noac"], ["bikarbonat", "nahco3"], ["mgso4", "magnezyum"],
    ["kpr", "cpr"], ["koah", "kopd"], ["inme", "svo", "stroke"], ["intraserebral", "intraparankimal", "ich"], ["af", "afib"], ["pe", "pte"], ["pnomotoraks", "ptx", "pnx"], ["katamenyal", "adet", "mens"], ["entubasyon", "rsi"], ["sepsis", "septik"]
  ];
  // Kısaltmanın ana kartı
  const ANA = { ptx: "spontan-ptx", pnx: "spontan-ptx", pnomotoraks: "spontan-ptx", katamenyal: "spontan-ptx", sak: "sak", sah: "sak", urgency: "hipertansif-acil", emergency: "hipertansif-acil", mi: "aks", stemi: "aks", nstemi: "aks", dka: "dka", hhs: "hhs", hhd: "hhs", svt: "tasiaritmi", wpw: "af", vt: "vt", cpr: "arrest", kpr: "arrest", rsi: "rsi", txa: "txa", ich: "isk", isk: "isk", ohca: "oh-arrest", mist: "saha-triyaj", triyaj: "saha-triyaj", transfer: "sevk", ems: "hastane-oncesi", nrp: "yenidogan-resus", yenidogan: "yenidogan-resus", pacing: "kardiyoversiyon", kardiyoversiyon: "kardiyoversiyon" };
  const BOS = new Set(["doz", "dozu", "dozlari", "dozaj", "kac", "nedir", "ne", "nasil", "kadar", "icin", "ve", "ile", "mg", "tedavisi", "tedavi"]);
  const DOZ = /\d\s*(mg|mcg|µg|μg|g|gr|gram|ml|mEq|mmol|Ü|ünite|U|IU|J|puf)(?![a-zçğıöşü])/i;

  function variants(w) {
    const out = [{ v: w, tam: w.length <= 2 || (w.length === 3 && ES.some(g => g.includes(w))) }];
    ES.forEach(g => { if (g.includes(w) || (w.length >= 5 && g.some(x => x.startsWith(w)))) g.forEach(x => { if (x !== w) out.push({ v: x, tam: x.length <= 4 }); }); });
    return out;
  }
  const uyar = (tok, vs) => vs.some(o => o.tam ? tok === o.v : tok.startsWith(o.v));
  // Bir harf farkı (ekleme, silme, değişme ya da yer değiştirme)
  function birHarf(a, b) {
    if (a === b) return true; const la = a.length, lb = b.length; if (Math.abs(la - lb) > 1) return false;
    let i = 0; while (i < la && i < lb && a[i] === b[i]) i++;
    if (la === lb) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
    return la > lb ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  }

  function tablo(html) {
    const cells = r => (r.match(/<t[hd][^>]*>[\s\S]*?<\/t[hd]>/gi) || []).map(text), out = [];
    (html.match(/<table[\s\S]*?<\/table>/gi) || []).forEach(t => {
      const rows = t.match(/<tr[\s\S]*?<\/tr>/gi) || []; if (rows.length < 2) return; const h = cells(rows[0]);
      rows.slice(1).forEach(r => { const c = cells(r); out.push(c.length === h.length ? c[0] + ": " + c.slice(1).map((x, i) => h[i + 1] + " " + x).join("; ") : c.join("; ")); });
    });
    text(html.replace(/<table[\s\S]*?<\/table>/gi, " ").replace(/<\/(p|li|div)>/gi, "¶")).split("¶").map(x => x.trim()).filter(Boolean).forEach(x => out.push(x));
    return out;
  }

  function kur(D, ALG) {
    const E = [];
    D.cards.forEach(c => {
      const rows = [];
      (c.sections || []).forEach((s, i) => (s.items || []).map(text).concat(s.html ? tablo(s.html) : []).forEach(t => rows.push({ s: i, h: text(s.h), t, k: toks(t) })));
      const heads = (c.sections || []).map((s, i) => ({ s: i, k: toks(s.h) }));
      const own = new Set([...toks(c.title), ...toks(c.lead), ...heads.flatMap(h => h.k), ...rows.flatMap(r => r.k)]);
      // Bölünen kartlar aynı etiketleri taşır: etiket ancak kartın kendi metninde geçiyorsa sayılır.
      const tags = toks(c.tags).filter(t => !c.parent || own.has(t) || [...own].some(o => t.length > 4 && o.startsWith(t)));
      E.push({ type: "kart", id: c.id, c, title: toks(c.title), tags, heads, lead: toks(c.lead), rows });
    });
    (ALG || []).forEach(c => E.push({ type: "algo", id: c.id, c, title: toks(c.title), tags: toks(c.tags), heads: [], lead: toks(c.desc), rows: [] }));
    D.calcs.forEach(c => E.push({ type: "hesap", id: c.id, c, title: toks(c.title), tags: toks(c.tags), heads: [], lead: toks(c.desc), rows: [] }));
    const all = new Set(); E.forEach(e => { e.bas = e.type === "kart" ? e.title.filter(t => t !== "ve").map(t => t[0]).join("") : ""; [e.title, e.tags, e.lead].forEach(a => a.forEach(t => all.add(t))); e.heads.forEach(h => h.k.forEach(t => all.add(t))); e.rows.forEach(r => r.k.forEach(t => all.add(t))); });
    return { E, all: [...all] };
  }

  // Kelimeyi içerikteki yazımlara çevirir: önce kendisi ve eş adları, sonra yazım farkı, en son tek harf hatası.
  function coz(ix, w) {
    let vs = variants(w); if (w.length === 3 && ix.all.includes(w)) vs[0].tam = true;
    if (ix.all.some(t => uyar(t, vs))) return { w, vs };
    const f = fold(w), a = w.length >= 4 ? ix.all.filter(t => fold(t).startsWith(f)) : [];
    if (a.length) return { w, vs: a.map(v => ({ v, tam: true })) };
    const near = w.length >= 5 ? ix.all.filter(t => t.length >= 4 && (birHarf(fold(t), f) || (t.length > w.length && birHarf(fold(t).slice(0, f.length), f)))) : [];
    if (near.length) return { w, duzelt: near.slice().sort((x, y) => x.length - y.length)[0], vs: near.flatMap(v => variants(v)).map(o => ({ v: o.v, tam: true })) };
    const es = w.length >= 5 ? ES.find(g => g.some(x => birHarf(x, w))) : null;
    if (es) { vs = es.map(v => ({ v, tam: v.length <= 4 })); if (ix.all.some(t => uyar(t, vs))) return { w, duzelt: es[0], vs }; }
    return { w, vs, yok: true };
  }

  // PE, AKS, HİT: başlığın baş harfleri ya da bilinen kısaltma
  const anaMi = (e, q) => e.type === "kart" && ((e.bas.length > 1 && q.vs.some(o => o.v === e.bas)) || ANA[q.w] === e.id);
  function puan(e, q) {
    const n = q.vs; let p = 0;
    if (e.title.some(t => uyar(t, n))) p = Math.max(p, e.title.some(t => n.some(o => t === o.v)) ? 100 : 85);
    if (anaMi(e, q)) p = 110;
    if (e.tags.some(t => uyar(t, n))) p = Math.max(p, 50);
    const hs = e.heads.filter(h => h.k.some(t => uyar(t, n))); if (hs.length) p = Math.max(p, 45) + 8;
    if (e.lead.some(t => uyar(t, n))) p = Math.max(p, 28) + 4;
    const rs = e.rows.filter(r => r.k.some(t => uyar(t, n))); if (rs.length) p = Math.max(p, 12) + Math.min(rs.length, 5) * 2;
    if (rs.some(r => dozlu(r, n))) p += 14;
    return p;
  }
  // Aranan kelimeyle aynı cümlede doz var mı?
  const dozlu = (r, vs) => r.t.split(/(?<=[.;])\s+/).some(s => DOZ.test(s) && toks(s).some(t => uyar(t, vs)));

  function satir(e, qs) {
    const need = qs.filter(q => !e.title.some(t => uyar(t, q.vs)) && !anaMi(e, q)); if (!need.length || !e.rows.length) return null;
    let best = null, bp = 0;
    e.rows.forEach((r, i) => {
      let p = 0; const hk = (e.heads[r.s] || { k: [] }).k;
      // Bölüm başlığı aranan şeyse bütün bölüm onunla ilgilidir: ilk dozlu satır seçilir. En çok kelimeyi karşılayan satır öndedir.
      need.forEach(q => { const inRow = r.k.some(t => uyar(t, q.vs)); if (hk.some(t => uyar(t, q.vs))) p += 100 + (DOZ.test(r.t) ? 23 : 15); else if (inRow) p += 110 + (dozlu(r, q.vs) ? 6 : 0) + (r.k.slice(0, 2).some(t => uyar(t, q.vs)) ? 2 : 0); });
      if (p > bp) { bp = p; best = r; }
    });
    return best;
  }

  function ara(ix, soru, uygun) {
    let ws = toks(soru); const doz = ws.some(w => /^doz/.test(w)), dolu = ws.filter(w => !BOS.has(w)); if (dolu.length) ws = dolu;
    if (!ws.length) return { hits: [], qs: [] };
    const qs = ws.map(w => coz(ix, w)), var_ = qs.filter(q => !q.yok);
    const E = uygun ? ix.E.filter(uygun) : ix.E;
    const say = E.map((e, i) => { let n = 0, p = 0; var_.forEach(q => { const x = puan(e, q); if (x) { n++; p += x; } }); return { e, i, n, p: p + (doz && e.type === "hesap" && p ? 20 : 0) }; }).filter(x => x.n);
    const max = say.reduce((m, x) => Math.max(m, x.n), 0), tam = max === ws.length;
    const hits = say.filter(x => x.n === max).sort((a, b) => b.p - a.p || a.i - b.i).map(x => ({ type: x.e.type, id: x.e.id, c: x.e.c, p: x.p, row: satir(x.e, var_) }));
    return { hits, qs, tam, eksik: qs.filter(q => q.yok).map(q => q.w), duzelt: qs.filter(q => q.duzelt).map(q => [q.w, q.duzelt]) };
  }

  // Eşleşen kelimeyi işaretler; metin kaçışlı döner.
  function vurgula(t, qs, esc) {
    const vs = qs.flatMap(q => q.vs);
    return String(t).split(/([\p{L}\p{N}]+)/u).map((x, i) => i % 2 && uyar(norm(x), vs) ? "<mark>" + esc(x) + "</mark>" : esc(x)).join("");
  }
  const eslesir = (t, qs) => { const k = toks(t); return qs.every(q => k.some(x => uyar(x, q.vs))); };
  return { kur, ara, vurgula, eslesir, norm };
})();
