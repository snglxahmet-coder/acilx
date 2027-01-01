/* AcilX Başucu düzeni: iki giriş.
   1) Konular (sistem): kitap bölüm sırasıyla 15 bölüm; her kart yalnız bir bölümde.
   2) Yakınmalar (semptom): hastanın başvuru yakınmasına göre kısa yol; kart birden çok yakınmada olabilir.
   Var olmayan kart, algoritma ya da hesaplayıcı gösterilmez. Boş bölüm gösterilmez.
   "yakinda": plan sırasında olan ama henüz kartı olmayan konular. */
window.ACILX_YAPI = {
  semptom: [
    { id: "gogus", ad: "Göğüs ağrısı", ikon: "♥",
      algos: ["gogus", "stemi", "aort", "pe"], cards: ["gogus-agrisi", "aks", "pe", "aort", "perikardit", "tamponad", "dalblok", "spontan-ptx", "pnomotoraks", "hipertansif-acil", "kokain"],
      calcs: ["stemi-litik", "addrs", "spesi", "pe-kategori", "perikardit-tani", "perikardit-doz"] },
    { id: "dispne", ad: "Nefes darlığı", ikon: "≋",
      algos: ["pe"], cards: ["pe", "tamponad", "koah", "astim", "rsi", "anafilaksi", "aky", "hemoptizi", "spontan-ptx", "pnomotoraks", "hipertansif-acil", "pnomoni", "kostik", "oksijen", "trakeo-peg", "dispne-yaklasim", "ampiyem", "vt", "af"], calcs: ["spesi", "pe-kategori"] },
    { id: "sok", ad: "Hipotansiyon ve şok", ikon: "↓",
      algos: ["pe", "stemi"], cards: ["tamponad", "pe", "aks", "aort", "sepsis", "travma", "anafilaksi", "gis-kanama", "fast", "adrenal", "yde", "txa", "antikoag", "travmatik-sok", "pelvis", "alt-gis", "kardiyotoks", "hit"], calcs: ["pe-kategori"] },
    { id: "ates", ad: "Ateş, baş ağrısı, ense sertliği", ikon: "°",
      algos: [], cards: ["sss-enf", "sak", "isk", "sepsis", "pnomoni", "yde", "transplant", "ensefalit-apse", "ampiyem", "hipertermi"], calcs: [] },
    { id: "bilinc", ad: "Bilinç değişikliği", ikon: "◐",
      algos: [], cards: ["sss-enf", "inme", "isk", "sak", "hipertansif-acil", "status", "dka", "toks", "cevre", "senkop", "elektrolit", "adrenal", "deliryum", "hbot", "hepatik-ens", "hhs", "ensefalit-apse", "kardiyotoks", "organofosfat", "kokain", "antidot", "hipertermi", "bogulma"], calcs: [] },
    { id: "arrest", ad: "Kardiyak arrest", ikon: "⚡", algos: [], cards: ["arrest", "oh-arrest", "cevre", "gebe-resus", "yenidogan-resus", "cocuk-resus", "ani-kardiyak-olum", "vt", "elektrik", "bogulma", "kardiyotoks"], calcs: [] },
    { id: "carpinti", ad: "Çarpıntı ve ritim bozukluğu", ikon: "∿", algos: [], cards: ["tasiaritmi", "bradikardi", "kardiyoversiyon", "dalblok", "senkop", "elektrolit", "ani-kardiyak-olum", "vt", "af", "ca-mg", "kokain"], calcs: [] },
    { id: "nobet", ad: "Nöbet", ikon: "※", algos: [], cards: ["status", "ensefalit-apse", "sak", "kardiyotoks"], calcs: [] },
    { id: "fokal", ad: "Fokal nörolojik defisit", ikon: "◧", algos: ["aort"], cards: ["inme", "isk", "sak", "aort", "hipertansif-acil"], calcs: ["addrs"] },
    { id: "karin", ad: "Karın ve sırt ağrısı", ikon: "◎", algos: ["aort"], cards: ["aort", "gis-kanama", "akut-karin", "kostik", "akut-agri", "alt-gis"], calcs: ["addrs"] },
    { id: "travma", ad: "Travma", ikon: "✚", algos: [], cards: ["travma", "fast", "psa", "txa", "kompartman", "travmatik-sok", "yasli-travma", "gebe-travma", "pelvis", "ekstremite", "omuz", "kalca", "diz-bacak", "el", "el-bilegi", "dirsek", "omuz-cikik", "humerus", "kalca-cikik", "femur", "tibia", "elektrik", "saha-triyaj", "sevk"], calcs: [] }
  ],
  sistem: [
    { id: "hastaneoncesi", ad: "Hastane öncesi bakım", algos: [], cards: ["hastane-oncesi", "saha-triyaj", "oh-arrest", "hedef-hastane", "sevk"], calcs: [], yakinda: ["Ambulans donanımı", "Hava yoluyla nakil", "Kitlesel etkinlikte sağlık planı"] },
    { id: "resus", ad: "Resüsitasyon ve havayolu", algos: [], cards: ["arrest", "kardiyoversiyon", "rsi", "oksijen", "anafilaksi", "elektrolit", "ca-mg"], calcs: [] },
    { id: "analjezi", ad: "Ağrı ve sedasyon", algos: [], cards: ["akut-agri", "psa"], calcs: [] },
    { id: "kardiyo", ad: "Kardiyoloji", algos: ["gogus", "stemi", "pe"], cards: ["gogus-agrisi", "aks", "aky", "perikardit", "tamponad", "pe", "tasiaritmi", "vt", "af", "bradikardi", "dalblok", "senkop", "ani-kardiyak-olum", "hipertansif-acil"], calcs: ["stemi-litik", "spesi", "pe-kategori", "perikardit-tani", "perikardit-doz"], yakinda: ["Kardiyojenik şok"] },
    { id: "kvc", ad: "KVC", algos: ["aort"], cards: ["aort"], calcs: ["addrs"], yakinda: ["Aort anevrizması", "Akut arter tıkanıklığı"] },
    { id: "pulmoner", ad: "Solunum", algos: [], cards: ["dispne-yaklasim", "koah", "astim", "pnomoni", "spontan-ptx", "pnomotoraks", "hemoptizi", "ampiyem", "trakeo-peg"], calcs: [] },
    { id: "gis", ad: "Sindirim", algos: [], cards: ["akut-karin", "gis-kanama", "alt-gis", "hepatik-ens", "peg"], calcs: [] },
    { id: "gebe", ad: "Gebelik ve çocuk", algos: [], cards: ["gebe-resus", "yenidogan-resus", "cocuk-resus"], calcs: [] },
    { id: "enfeksiyon", ad: "Enfeksiyon", algos: [], cards: ["sepsis", "sss-enf", "ensefalit-apse", "yde", "transplant"], calcs: [] },
    { id: "noro", ad: "Nöroloji", algos: [], cards: ["inme", "isk", "sak", "status", "deliryum"], calcs: [] },
    { id: "toks", ad: "Zehirlenme ve çevresel", algos: [], cards: ["toks", "kardiyotoks", "organofosfat", "kokain", "antidot", "kostik", "cevre", "hipertermi", "bogulma", "elektrik", "hbot"], calcs: [] },
    { id: "endokrin", ad: "Endokrin", algos: [], cards: ["dka", "hhs", "adrenal"], calcs: [] },
    { id: "hemonko", ad: "Hematoloji", algos: [], cards: ["antikoag", "hit"], calcs: [] },
    { id: "travma", ad: "Travma", algos: [], cards: ["travma", "travmatik-sok", "txa", "fast", "pelvis", "yasli-travma", "gebe-travma"], calcs: [], yakinda: ["Kafa travması"] },
    { id: "ortopedi", ad: "Ortopedi", algos: [], cards: ["ekstremite", "el", "el-bilegi", "dirsek", "omuz", "omuz-cikik", "humerus", "kalca", "kalca-cikik", "femur", "diz-bacak", "tibia", "kompartman"], calcs: [] }
  ],
  // Eski bölüm adresleri yeni bölümlere yönlenir.
  eski: { arrest: "resus", kd: "gebe", pediatri: "gebe", cevre: "toks", ozel: "travma", derm: "enfeksiyon", renal: "enfeksiyon", psiko: "noro" }
};
