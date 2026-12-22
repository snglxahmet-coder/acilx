/* AcilX etkileşimli algoritmaları.
   Kural: her adım ve sonuç, data.js'teki kartlarda zaten yer alan kılavuz önerilerinden alınır
   (kaynak PDF'ler Ahmet'in Drive kılavuz klasöründe). Yeni tıbbi bilgi buraya eklenmez; önce karta girer.
   Düğüm türleri:
     soru:  { q, hint, ref, opts: [{ l, sub, go, set, add, card, algo }] }
     yön:   { route: v => "düğümId" }   (görünmez, cevaplara göre dallanır)
     sonuç: { end: true, tone: "ok"|"warn"|"bad"|"info", title, text, steps, calc, cards, ref }  ya da { end: true, fn: v => {...} } */
window.ACILX_ALGOS = [
  {
    id: "gogus",
    cat: "kardiyo",
    title: "Göğüs ağrısı: ilk ayrım ve düşük risk",
    src: "G01",
    card: "gogus-agrisi",
    tags: "göğüs ağrısı düşük risk heart edacs adapt hs-troponin taburcu ayırıcı tanı",
    desc: "Hayatı tehdit eden nedeni seç; yoksa hs-troponin yolaklarıyla düşük riski tanımla.",
    start: "g1",
    nodes: {
      g1: { q: "Öykü, muayene ve EKG neyi düşündürüyor?", ref: "Tablo 4",
        opts: [
          { l: "EKG'de STEMI", algo: "stemi" },
          { l: "Aort diseksiyonu", sub: "Ani, şiddetli ya da yırtılır ağrı; nabız farkı; geniş mediasten", algo: "aort" },
          { l: "Pulmoner emboli", sub: "Taşikardi ve dispne; inspirasyonla artan ağrı", card: "pe" },
          { l: "Perikardit", sub: "Ateş; plöritik ve sırtüstü artan ağrı; frotman", card: "perikardit" },
          { l: "Belirgin bir ipucu yok, AKS'yi dışlayacağım", go: "g2" }
        ] },
      g2: { q: "Başvuru hs-cTn değeri saptama sınırının (ya da assay'in “çok düşük” eşiğinin) altında ve semptom en az 3 saattir var mı?", ref: "Tablo 8",
        opts: [ { l: "Evet", go: "rLow", set: { yol: "Tek hs-cTn" } }, { l: "Hayır", go: "g3" } ] },
      g3: { q: "0. saat hs-cTn ve 1–2 saatlik değişim, ikisi de assay'in “düşük” eşiğinin altında mı?", ref: "Tablo 8",
        opts: [ { l: "Evet", go: "rLow", set: { yol: "hs-cTn + delta" } }, { l: "Hayır", go: "g4" }, { l: "İkinci değer henüz yok", go: "rWait" } ] },
      g4: { q: "Yapılandırılmış skor düşük ve seri troponin 99. persentilin altında mı?", hint: "HEART ≤3, EDACS ≤16 ya da ADAPT TIMI 0 (mADAPT TIMI 0/1)", ref: "Tablo 8",
        opts: [ { l: "Evet", go: "rLow", set: { yol: "Skor + seri troponin" } }, { l: "Hayır", go: "rNot" } ] },
      rLow: { end: true, fn: v => ({ tone: "ok", title: "Düşük risk", text: "30 günlük ölüm veya MACE riski %1'in altında (" + v.yol + "). Düşük riskli hastada acil koroner test gerekmez.", ref: "Tablo 8" }) },
      rWait: { end: true, tone: "info", title: "Troponini tekrarla", text: "hs-cTn'yi 1–2 saat sonra tekrarla, sonra bu akışa geri dön. 2021 göğüs ağrısı kılavuzu 1–3 saat diyordu; 2025 AKS kılavuzu 1–2 saate güncelledi.", ref: "2025 AKS, Bölüm 3.1.2", cards: ["aks"] },
      rNot: { end: true, tone: "warn", title: "Düşük risk tanımına girmiyor", text: "Hasta yapılandırılmış yolakların düşük risk ölçütlerini karşılamıyor. Seri EKG ve troponinle izle; AKS kartındaki NSTE-AKS adımlarına geç.", cards: ["aks"], ref: "Tablo 8; 2025 AKS Bölüm 3.1.2" }
    }
  },

  {
    id: "stemi",
    cat: "kardiyo",
    title: "STEMI: reperfüzyon kararı",
    src: "G03",
    card: "aks",
    tags: "stemi reperfüzyon primer pci transfer fibrinolitik tromboliz tenekteplaz kapı balon kardiyojenik şok",
    desc: "Şok, semptom süresi, PCI erişimi ve kontrendikasyona göre primer PCI, transfer ya da fibrinolitik.",
    note: "Yalnızca ST çökmesinde, gerçek posterior STEMI düşünülmüyorsa fibrinolitik verilmez (3: Zarar).",
    start: "s1",
    nodes: {
      s1: { q: "Kardiyojenik şok var mı?", ref: "Bölüm 5.2",
        opts: [ { l: "Evet", go: "rShock" }, { l: "Hayır", go: "s2" } ] },
      s2: { q: "Semptom ne zaman başladı?", ref: "Bölüm 5.2",
        opts: [ { l: "12 saatten kısa", go: "s3" }, { l: "12–24 saat", go: "r1224" }, { l: "24 saatten uzun", go: "s24" } ] },
      s3: { q: "Bulunduğun merkezde primer PCI yapılabiliyor mu?", ref: "Bölüm 5.2",
        opts: [ { l: "Evet", go: "rPCI" }, { l: "Hayır", go: "s4" } ] },
      s4: { q: "Hasta ilk tıbbi temastan cihaza 120 dakika içinde PCI merkezine ulaşabilir mi?", ref: "Bölüm 5.2, 5.3",
        opts: [ { l: "Evet", go: "rTransfer" }, { l: "Hayır, gecikme 120 dakikayı aşacak", go: "s5" } ] },
      s5: { q: "Fibrinolitik için mutlak kontrendikasyon var mı?", ref: "Tablo 14",
        hint: "İKK öyküsü; yapısal serebrovasküler lezyon; intrakraniyal malignite; 3 ayda iskemik inme (4,5 saat içindeki akut inme hariç); aort diseksiyonu şüphesi; aktif kanama veya kanama diyatezi (menstrüasyon hariç); 3 ayda ciddi kapalı kafa veya yüz travması; 2 ayda intrakraniyal veya intraspinal cerrahi; tedaviye yanıtsız ağır hipertansiyon (SKB >180 veya DKB >110)",
        opts: [ { l: "Evet", go: "rTransferCI" }, { l: "Hayır", go: "rLytic" } ] },
      s24: { q: "Süren iskemi ya da hayatı tehdit eden aritmi var mı?", ref: "Bölüm 5.2",
        opts: [ { l: "Evet", go: "r24" }, { l: "Hayır", go: "r24no" } ] },
      rShock: { end: true, tone: "bad", title: "Acil revaskülarizasyon", text: "Kardiyojenik şokta semptom süresinden bağımsız acil revaskülarizasyon (1).", ref: "Bölüm 5.2" },
      rPCI: { end: true, tone: "ok", title: "Primer PCI", text: "İlk tıbbi temastan cihaza en geç 90 dakika (1).",
        steps: ["Aspirin 162–325 mg çiğnetilerek.", "P2Y12: PCI yapılacak hastada tikagrelor veya prasugrel klopidogrele tercih edilir.", "Parenteral antikoagülan (UFH dozu AKS kartında)."], cards: ["aks"], ref: "Bölüm 5.2; Tablo 7, 10" },
      rTransfer: { end: true, tone: "ok", title: "Primer PCI için transfer", text: "İlk temastan cihaza 120 dakika içinde ulaşılabildiği için transfer (1).", cards: ["aks"], ref: "Bölüm 5.2" },
      rTransferCI: { end: true, tone: "warn", title: "PCI için transfer", text: "Fibrinolitik kontrendike: gecikme olsa da primer PCI için transfer (1).", cards: ["aks"], ref: "Bölüm 5.2" },
      rLytic: { end: true, tone: "warn", title: "Fibrinolitik ver", text: "Semptom 12 saatten kısa, PCI gecikmesi 120 dakikayı aşıyor ve kontrendikasyon yok: fibrinolitik (1). Ardından rutin anjiyografi için PCI merkezine transfer.",
        steps: ["Fibrine özgü ajan tercih edilir; tenekteplaz kiloya göre tek bolus.", "Klopidogrel: ≤75 yaş 300 mg yükleme; >75 yaş yüklemesiz 75 mg.", "Enoksaparin yaşa göre: <75 yaş 30 mg IV bolus + 1 mg/kg SC; ≥75 yaş bolussuz 0,75 mg/kg SC."],
        calc: ["stemi-litik"], cards: ["aks"], ref: "Bölüm 5.3; Tablo 7, 10, 13" },
      r1224: { end: true, tone: "warn", title: "Primer PCI ya da PCI için transfer makul", text: "12–24 saat arası STEMI'de primer PCI veya PCI için transfer makul (2a).", cards: ["aks"], ref: "Bölüm 5.2" },
      r24: { end: true, tone: "warn", title: "PCI makul", text: "24 saati aşan STEMI'de süren iskemi ya da hayatı tehdit eden aritmi varsa PCI makul (2a).", cards: ["aks"], ref: "Bölüm 5.2" },
      r24no: { end: true, tone: "info", title: "Acil reperfüzyon önerisi yok", text: "Kart, 24 saati aşmış ve süren iskemisi ya da aritmisi olmayan STEMI için acil reperfüzyon önerisi içermiyor. Kılavuzun ilgili bölümüne ve kardiyoloji görüşüne başvur.", cards: ["aks"], ref: "Bölüm 5.2" }
    }
  },

  {
    id: "aort",
    cat: "kvc",
    title: "Aort diseksiyonu şüphesi",
    src: "G06",
    card: "aort",
    tags: "aort diseksiyonu add-rs d-dimer pocus bt anjiyo dışlama",
    desc: "ADD-RS maddeleri tek tek; düşük riskte POCUS ve D-dimer ile dışlama.",
    start: "a1",
    nodes: {
      a1: { q: "Yüksek riskli durum var mı?", hint: "Marfan sendromu, ailede aort hastalığı, bilinen aort kapak hastalığı, yakın zamanda aort girişimi, bilinen torasik aort anevrizması",
        opts: [ { l: "Evet", go: "a2", add: { addrs: 1 } }, { l: "Hayır", go: "a2" } ] },
      a2: { q: "Yüksek riskli ağrı var mı?", hint: "Göğüs, sırt veya karın ağrısı; ani başlangıçlı, şiddetli ya da yırtılır tarzda",
        opts: [ { l: "Evet", go: "a3", add: { addrs: 1 } }, { l: "Hayır", go: "a3" } ] },
      a3: { q: "Yüksek riskli muayene bulgusu var mı?", hint: "Perfüzyon defisiti (nabız farkı, sistolik basınç farkı, ağrıyla birlikte fokal nörolojik defisit), ağrıyla birlikte yeni aort yetmezliği üfürümü, hipotansiyon veya şok",
        opts: [ { l: "Evet", go: "a4", add: { addrs: 1 } }, { l: "Hayır", go: "a4" } ] },
      a4: { route: v => (v.addrs || 0) >= 2 ? "rHigh" : "a5" },
      a5: { q: "Odaklı kardiyak POCUS'ta doğrudan bulgu var mı?", hint: "İntimal flep, intramural hematom (>5 mm hilal şeklinde duvar kalınlaşması), penetran aort ülseri",
        opts: [ { l: "Doğrudan bulgu var", go: "rPocus" }, { l: "Yok ya da yapılmadı", go: "a6" } ] },
      a6: { q: "Yüksek duyarlıklı D-dimer sonucu?",
        opts: [ { l: "500 ng/mL FEU'nun altında", go: "rOut" }, { l: "500 ng/mL FEU ya da üstü", go: "rDD" } ] },
      rHigh: { end: true, fn: v => ({ tone: "bad", title: "ADD-RS " + v.addrs + ": yüksek risk", text: "Doğrudan BT anjiyografi." }) },
      rPocus: { end: true, fn: v => ({ tone: "bad", title: "ADD-RS " + (v.addrs || 0) + ", POCUS'ta doğrudan bulgu", text: "D-dimer'i atla, doğrudan ileri görüntüleme (BTA, MR veya TEE). [Level C]" }) },
      rOut: { end: true, fn: v => ({ tone: "ok", title: "ADD-RS " + (v.addrs || 0) + ": dışlanabilir", text: "ADD-RS ≤1 ve yüksek duyarlıklı D-dimer <500 ng/mL FEU: akut aort diseksiyonu BTA, MR veya TEE olmadan dışlanabilir. [Level B]",
        steps: ["Tablo inme, AKS ve PE ile örtüşür; diğer nedenleri düşünmeye devam et."] }) },
      rDD: { end: true, fn: v => ({ tone: "warn", title: "ADD-RS " + (v.addrs || 0) + ", D-dimer yüksek", text: "Aort diseksiyonu dışlanamadı; BT anjiyografi düşün." }) }
    }
  },

  {
    id: "pe",
    cat: "pulmoner",
    title: "PE: kategori ve ileri tedavi",
    src: "G05",
    card: "pe",
    tags: "pulmoner emboli pe kategori aha acc 2026 tromboliz pert laktat hemodinami rv troponin bnp",
    desc: "Tanısı konmuş PE'de AHA/ACC 2026 kategorisi (A–E), ileri tedavi sınıfları ve acil adımlar.",
    start: "p1",
    nodes: {
      p1: { q: "Hemodinami: en ağır olanı seç", ref: "Şekil 2",
        opts: [
          { l: "Refrakter kardiyojenik şok ya da 30 dk resüsitasyonda ROSC yok", sub: "SCAI D–E", go: "pR", set: { k: "E2" } },
          { l: "Kalıcı veya tekrarlayan hipotansiyon, kardiyojenik şok", sub: "SCAI C", go: "pR", set: { k: "E1" } },
          { l: "Geçici hipotansiyon", sub: "SKB <90 ya da >40 mmHg düşüş; 15 dakikadan kısa süren ya da sıvıya yanıtlı", go: "p2", set: { hd: "d" } },
          { l: "Normotansif", go: "p2", set: { hd: "n" } }
        ] },
      p2: { q: "Hipoperfüzyon bulgusu var mı?", hint: "Laktat >2 mmol/L, AKI, idrar <0,5 mL/kg/sa, mental değişiklik, kardiyak indeks <2,2, OAB <60 ya da şok skorunda artış", ref: "Şekil 2",
        opts: [ { l: "Evet", go: "pR", set: { k: "D2" } }, { l: "Hayır", go: "p2b" } ] },
      p2b: { route: v => v.hd === "d" ? "pD1" : "p3" },
      pD1: { route: () => "pR", set: { k: "D1" } },
      p3: { q: "Klinik tablo?", ref: "Şekil 2",
        opts: [
          { l: "Asemptomatik, rastlantısal PE", go: "p4", set: { sy: "a" } },
          { l: "Semptomatik, düşük şiddet skoru", sub: "PESI ≤85, sPESI 0 ya da Bova ≤4", go: "p4", set: { sy: "low" } },
          { l: "Semptomatik, yüksek şiddet skoru", sub: "PESI >85, sPESI ≥1 ya da Bova >4", go: "p4", set: { sy: "high" } }
        ] },
      p4: { q: "RV anormal mi (EKO veya BT)?", opts: [ { l: "Evet", go: "p5", set: { rv: true } }, { l: "Hayır", go: "p5" } ] },
      p5: { q: "Troponin veya BNP yüksek mi?", opts: [ { l: "Evet", go: "p6", set: { bm: true } }, { l: "Hayır", go: "p6" } ] },
      p6: { route: v => "pR", set: v => ({ k: v.rv && v.bm ? "C3" : (v.rv || v.bm) ? "C2" : v.sy === "high" ? "C1" : v.sy === "low" ? "B" : "A" }) },
      pR: { route: v => /^[CDE]/.test(v.k) ? "pResp" : "pEnd" },
      pResp: { q: "Solunum desteği gerekiyor mu (R eki)?", ref: "Şekil 2",
        hint: "C: hipoksemi, takipne veya O2 ihtiyacı · D: >6 L/dk nazal kanül ya da rezervuarlı maske · E: NIV veya invaziv ventilasyon",
        opts: [ { l: "Evet", go: "pEnd", set: { r: true } }, { l: "Hayır", go: "pEnd" } ] },
      pEnd: { end: true, fn: v => {
        const k = v.k;
        const T = { A: ["3: Zarar", "3: Yarar yok", "3: Yarar yok", "3: Yarar yok"], B: ["3: Zarar", "3: Yarar yok", "3: Yarar yok", "3: Yarar yok"],
          C1: ["3: Zarar", "3: Yarar yok", "3: Yarar yok", "3: Yarar yok"], C2: ["3: Zarar", "2b", "2b", "3: Yarar yok"], C3: ["2b", "2b", "2b", "3: Yarar yok"],
          D1: ["2b", "2b", "2b", "2b"], D2: ["2b", "2b", "2b", "2b"], E1: ["2a", "2a", "2a", "2a"], E2: ["2a", "Uygulanmaz", "Uygulanmaz", "3: Yarar yok (mekanik destek yoksa)"] }[k];
        const text = { A: "Asemptomatik hasta acilden güvenle taburcu edilebilir.", B: "Erken taburculuk genelde önerilir; Hestia, PESI veya sPESI ile uygunluğu değerlendir.",
          C1: "Yatış. Laktat ölç.", C2: "Yatış, laktat, PERT. Troponin yüksekliği tek başına tromboliz endikasyonu değil; C2'de sistemik litik zararlı.",
          C3: "Yatış, laktat, PERT. OAB >80 mmHg klinik kötüleşme riskinin düşük olduğunu gösterebilir.",
          D1: "PERT, laktat. Preload düşük görünüyorsa küçük sıvı bolusu (≤500 mL) düşünülebilir (2b).",
          D2: "Vazopresör ve/veya inotrop (1). Norepinefrin ilk seçenek; normotansif şokta ilk ajan dobutamin olabilir.",
          E1: "İleri tedavilerin hepsi makul (2a). Stabilize edilmeden başka merkeze transfer etme.", E2: "Sistemik litik makul (2a); VA-ECMO makul (2a)." }[k];
        const steps = ["Mutlak kontrendikasyon yoksa antikoagülanı hemen başlat."];
        if (/^(C|D|E1)/.test(k)) steps.push("Parenteral seçim LMWH (UFH'ye tercih), oral seçim DOAK (1).");
        if (/^[CDE]/.test(k)) steps.push("Laktat ölç; PERT'i çağır (1).", "Derin sedasyon ve mekanik ventilasyondan kaçın; entübasyon şartsa vazopresör, inotrop ve/veya VA-ECMO hazır olsun (1).");
        if (/^(C2|C3|D|E)/.test(k)) steps.push("İnhale pulmoner vazodilatör düşünülebilir (2b).");
        if (v.r) steps.push("Orta-ağır hipoksemide ısıtılmış HFNC yararlı olabilir (2a).");
        if (/^(C3|D|E)/.test(k)) steps.push("Sağ kalpte serbest yüzen trombüs varsa tek başına antikoagülan yerine ileri tedavi makul (2a).");
        if (/^(A|B)$/.test(k)) steps.push("Acilden taburcu edilen hastaya 1 hafta içinde kontrol.");
        const note = v.hd === "n" && k === "D2" ? "<div class='warnbox small'>Kılavuz D2'yi geçici hipotansiyonla birlikte tanımlar, ama metindeki örnekte SKB normal, OAB düşük ve kreatinin yükseliyor; hipoperfüzyonu olan normotansif hasta D2 kabul edildi.</div>"
          : ((v.rv || v.bm) && v.sy !== "high" && /^C/.test(k)) ? "<div class='warnbox small'>Şiddet skoru düşük ama RV veya biyobelirteç anormal: kategori en ağır bulguya göre seçildi.</div>" : "";
        return { tone: /^(A|B)$/.test(k) ? "ok" : /^C/.test(k) ? "warn" : "bad", title: "Kategori " + k + (v.r ? "R" : ""), text, steps,
          html: `<table><thead><tr><th>Sistemik litik</th><th>Kateter litik</th><th>Trombektomi</th><th>Cerrahi</th></tr></thead><tbody><tr>${T.map(x => `<td>${x}</td>`).join("")}</tr></tbody></table>` + note,
          ref: "Şekil 2, Tablo 7, Bölüm 4", calc: ["spesi"], cards: ["pe"] };
      } }
    }
  }
];

/* Vaka ↔ Başucu bağlantıları: vaka.html debrifinginde ilgili kart, algoritma ve hesaplayıcı;
   kart ve algoritma ekranında ilgili vaka. Var olmayan kart ya da algoritma gösterilmez. */
window.ACILX_VAKA = {
  stemi: { title: "İlçede gece", set: "STEMI, PKG'siz hastane", cards: ["aks"], algos: ["stemi"], calcs: ["stemi-litik"] },
  pe: { title: "Sağ kalp", set: "Akut PE", cards: ["pe"], algos: ["pe"], calcs: ["pe-kategori", "spesi"] },
  koah: { title: "Nefesi tükenen", set: "KOAH alevlenmesi", cards: ["koah"], algos: [], calcs: [] },
  inme: { title: "Saat işliyor", set: "Akut iskemik inme", cards: ["inme"], algos: [], calcs: [] },
  travma: { title: "Kırmızı alan", set: "Çoklu travma, hemorajik şok", cards: ["travma"], algos: [], calcs: [] }
};
