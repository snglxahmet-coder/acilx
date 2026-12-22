/* AcilX Başucu düzeni: iki giriş.
   1) Semptoma göre yaklaşım: hastanın başvuru yakınması.
   2) Sistemlere göre: AcilX'in kendi konu düzeni (organ sistemi ve konu alanı).
   Bir kart birden çok grupta olabilir. Var olmayan kart, algoritma ya da hesaplayıcı gösterilmez.
   "yakinda": plan sırasında olan ama henüz kartı olmayan konular (günlük plandan). */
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
    { id: "prehospital", ad: "Hastane öncesi acil bakım", algos: [], cards: [], calcs: [] },
    { id: "afet", ad: "Afet ve kitlesel olaylar", algos: [], cards: [], calcs: [] },
    { id: "resus", ad: "Resüsitasyon, şok ve sıvı-elektrolit", algos: [], cards: ["tasiaritmi", "sepsis", "bradikardi", "travma", "anafilaksi", "elektrolit", "txa", "antikoag", "travmatik-sok"], calcs: [] },
    { id: "arrest", ad: "Arrest, havayolu ve girişimler", algos: [], cards: ["arrest", "rsi", "gebe-resus", "oksijen", "cocuk-resus", "ani-kardiyak-olum"], calcs: [], yakinda: ["Kardiyoversiyon ve pacing"] },
    { id: "analjezi", ad: "Ağrı, anestezi ve sedasyon", algos: [], cards: ["psa", "akut-agri"], calcs: [] },
    { id: "yara", ad: "Yara bakımı", algos: [], cards: [], calcs: [] },
    { id: "kardiyo", ad: "Kardiyoloji", algos: ["gogus", "stemi", "pe"], cards: ["gogus-agrisi", "aks", "perikardit", "tamponad", "pe", "tasiaritmi", "bradikardi", "dalblok", "aky", "senkop", "ani-kardiyak-olum"], calcs: ["stemi-litik", "spesi", "pe-kategori", "perikardit-tani", "perikardit-doz"], yakinda: ["Kardiyojenik şok"] },
    { id: "kvc", ad: "KVC", algos: ["aort"], cards: ["aort"], calcs: ["addrs"], yakinda: ["Aort anevrizması", "Akut arter tıkanıklığı"] },
    { id: "pulmoner", ad: "Solunum acilleri", algos: [], cards: ["koah", "astim", "hemoptizi", "pnomotoraks", "pnomoni", "oksijen", "trakeo-peg", "dispne-yaklasim"], calcs: [] },
    { id: "gis", ad: "Sindirim sistemi acilleri", algos: [], cards: ["gis-kanama", "akut-karin", "kostik", "hepatik-ens", "trakeo-peg"], calcs: [] },
    { id: "renal", ad: "Böbrek ve ürogenital aciller", algos: [], cards: ["transplant"], calcs: [] },
    { id: "kd", ad: "Kadın hastalıkları ve gebelik", algos: [], cards: ["gebe-resus", "gebe-travma"], calcs: [] },
    { id: "pediatri", ad: "Çocuk acilleri", algos: [], cards: ["cocuk-resus"], calcs: [] },
    { id: "enfeksiyon", ad: "Enfeksiyon acilleri", algos: [], cards: ["sepsis", "pnomoni", "yde", "transplant"], calcs: [] },
    { id: "noro", ad: "Nörolojik aciller", algos: [], cards: ["sss-enf", "inme", "status", "deliryum"], calcs: [], yakinda: ["SAK ve intraserebral kanama"] },
    { id: "toks", ad: "Zehirlenmeler", algos: [], cards: ["toks", "kostik"], calcs: [] },
    { id: "cevre", ad: "Çevresel aciller", algos: [], cards: ["cevre", "hbot"], calcs: [] },
    { id: "endokrin", ad: "Endokrin ve metabolik aciller", algos: [], cards: ["dka", "adrenal", "hhs"], calcs: [] },
    { id: "hemonko", ad: "Hematoloji ve onkoloji acilleri", algos: [], cards: ["antikoag"], calcs: [] },
    { id: "kbb", ad: "Göz, KBB ve ağız acilleri", algos: [], cards: [], calcs: [] },
    { id: "derm", ad: "Deri acilleri", algos: [], cards: ["yde"], calcs: [] },
    { id: "travma", ad: "Travma", algos: [], cards: ["travma", "fast", "txa", "kompartman", "travmatik-sok", "yasli-travma", "gebe-travma", "pelvis", "ekstremite", "omuz", "kalca", "diz-bacak"], calcs: [], yakinda: ["Kafa travması"] },
    { id: "ortopedi", ad: "Ortopedik yaralanmalar", algos: [], cards: ["kompartman", "pelvis", "ekstremite", "omuz", "kalca", "diz-bacak"], calcs: [] },
    { id: "kas", ad: "Kas-iskelet ağrıları", algos: [], cards: [], calcs: [] },
    { id: "psiko", ad: "Psikiyatrik aciller", algos: [], cards: ["deliryum"], calcs: [] },
    { id: "istismar", ad: "İstismar ve şiddet", algos: [], cards: [], calcs: [] },
    { id: "ozel", ad: "Özel hasta grupları", algos: [], cards: ["yasli-travma", "transplant"], calcs: [] }
  ]
};
