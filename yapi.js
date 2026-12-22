/* AcilX Başucu düzeni: iki giriş.
   1) Konular (sistem): kitap bölüm sırasıyla 14 bölüm; her kart yalnız bir bölümde.
   2) Yakınmalar (semptom): hastanın başvuru yakınmasına göre kısa yol; kart birden çok yakınmada olabilir.
   Var olmayan kart, algoritma ya da hesaplayıcı gösterilmez. Boş bölüm gösterilmez.
   "yakinda": plan sırasında olan ama henüz kartı olmayan konular. */
window.ACILX_YAPI = {
  semptom: [
    { id: "gogus", ad: "Göğüs ağrısı", ikon: "♥",
      algos: ["gogus", "stemi", "aort", "pe"], cards: ["gogus-agrisi", "aks", "pe", "aort", "perikardit", "tamponad", "dalblok", "pnomotoraks"],
      calcs: ["stemi-litik", "addrs", "spesi", "pe-kategori", "perikardit-tani", "perikardit-doz"] },
    { id: "dispne", ad: "Nefes darlığı", ikon: "≋",
      algos: ["pe"], cards: ["pe", "tamponad", "koah", "astim", "rsi", "anafilaksi", "aky", "hemoptizi", "pnomotoraks", "pnomoni", "kostik", "oksijen", "trakeo-peg", "dispne-yaklasim"], calcs: ["spesi", "pe-kategori"] },
    { id: "sok", ad: "Hipotansiyon ve şok", ikon: "↓",
      algos: ["pe", "stemi"], cards: ["tamponad", "pe", "aks", "aort", "sepsis", "travma", "anafilaksi", "gis-kanama", "fast", "adrenal", "yde", "txa", "antikoag", "travmatik-sok", "pelvis"], calcs: ["pe-kategori"] },
    { id: "ates", ad: "Ateş, baş ağrısı, ense sertliği", ikon: "°",
      algos: [], cards: ["sss-enf", "sepsis", "pnomoni", "yde", "transplant"], calcs: [] },
    { id: "bilinc", ad: "Bilinç değişikliği", ikon: "◐",
      algos: [], cards: ["sss-enf", "inme", "status", "dka", "toks", "cevre", "senkop", "elektrolit", "adrenal", "deliryum", "hbot", "hepatik-ens", "hhs"], calcs: [] },
    { id: "arrest", ad: "Kardiyak arrest", ikon: "⚡", algos: [], cards: ["arrest", "cevre", "gebe-resus", "cocuk-resus", "ani-kardiyak-olum"], calcs: [] },
    { id: "carpinti", ad: "Çarpıntı ve ritim bozukluğu", ikon: "∿", algos: [], cards: ["tasiaritmi", "bradikardi", "dalblok", "senkop", "elektrolit", "ani-kardiyak-olum"], calcs: [] },
    { id: "nobet", ad: "Nöbet", ikon: "※", algos: [], cards: ["status"], calcs: [] },
    { id: "fokal", ad: "Fokal nörolojik defisit", ikon: "◧", algos: ["aort"], cards: ["aort", "inme"], calcs: ["addrs"] },
    { id: "karin", ad: "Karın ve sırt ağrısı", ikon: "◎", algos: ["aort"], cards: ["aort", "gis-kanama", "akut-karin", "kostik", "akut-agri"], calcs: ["addrs"] },
    { id: "travma", ad: "Travma", ikon: "✚", algos: [], cards: ["travma", "fast", "psa", "txa", "kompartman", "travmatik-sok", "yasli-travma", "gebe-travma", "pelvis", "ekstremite", "omuz", "kalca", "diz-bacak"], calcs: [] }
  ],
  sistem: [
    { id: "resus", ad: "Resüsitasyon ve havayolu", algos: [], cards: ["arrest", "ani-kardiyak-olum", "rsi", "oksijen", "anafilaksi", "elektrolit"], calcs: [], yakinda: ["Kardiyoversiyon ve pacing"] },
    { id: "analjezi", ad: "Ağrı ve sedasyon", algos: [], cards: ["akut-agri", "psa"], calcs: [] },
    { id: "kardiyo", ad: "Kardiyoloji", algos: ["gogus", "stemi", "pe"], cards: ["gogus-agrisi", "aks", "perikardit", "tamponad", "pe", "tasiaritmi", "bradikardi", "dalblok", "aky", "senkop"], calcs: ["stemi-litik", "spesi", "pe-kategori", "perikardit-tani", "perikardit-doz"], yakinda: ["Kardiyojenik şok"] },
    { id: "kvc", ad: "KVC", algos: ["aort"], cards: ["aort"], calcs: ["addrs"], yakinda: ["Aort anevrizması", "Akut arter tıkanıklığı"] },
    { id: "pulmoner", ad: "Solunum", algos: [], cards: ["koah", "astim", "hemoptizi", "pnomotoraks", "pnomoni", "dispne-yaklasim", "trakeo-peg"], calcs: [] },
    { id: "gis", ad: "Sindirim", algos: [], cards: ["gis-kanama", "akut-karin", "hepatik-ens"], calcs: [] },
    { id: "gebe", ad: "Gebelik ve çocuk", algos: [], cards: ["gebe-resus", "cocuk-resus"], calcs: [] },
    { id: "enfeksiyon", ad: "Enfeksiyon", algos: [], cards: ["sepsis", "sss-enf", "yde", "transplant"], calcs: [] },
    { id: "noro", ad: "Nöroloji", algos: [], cards: ["inme", "status", "deliryum"], calcs: [], yakinda: ["SAK ve intraserebral kanama"] },
    { id: "toks", ad: "Zehirlenme ve çevresel", algos: [], cards: ["toks", "kostik", "cevre", "hbot"], calcs: [] },
    { id: "endokrin", ad: "Endokrin", algos: [], cards: ["dka", "hhs", "adrenal"], calcs: [] },
    { id: "hemonko", ad: "Hematoloji", algos: [], cards: ["antikoag"], calcs: [] },
    { id: "travma", ad: "Travma", algos: [], cards: ["travma", "fast", "txa", "travmatik-sok", "yasli-travma", "pelvis", "gebe-travma"], calcs: [], yakinda: ["Kafa travması"] },
    { id: "ortopedi", ad: "Ortopedi", algos: [], cards: ["ekstremite", "omuz", "kalca", "diz-bacak", "kompartman"], calcs: [] }
  ],
  // Eski bölüm adresleri yeni bölümlere yönlenir.
  eski: { arrest: "resus", kd: "gebe", pediatri: "gebe", cevre: "toks", ozel: "travma", derm: "enfeksiyon", renal: "enfeksiyon", psiko: "noro" }
};
