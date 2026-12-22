/* AcilX Başucu düzeni: iki giriş.
   1) Semptoma göre yaklaşım: hastanın başvuru yakınması.
   2) Sistemlere göre: AcilX'in kendi konu düzeni (organ sistemi ve konu alanı).
   Bir kart birden çok grupta olabilir. Var olmayan kart, algoritma ya da hesaplayıcı gösterilmez.
   "yakinda": plan sırasında olan ama henüz kartı olmayan konular (günlük plandan). */
window.ACILX_YAPI = {
  semptom: [
    { id: "gogus", ad: "Göğüs ağrısı", ikon: "♥",
      algos: ["gogus", "stemi", "aort", "pe"], cards: ["gogus-agrisi", "aks", "pe", "aort", "perikardit", "tamponad"],
      calcs: ["stemi-litik", "addrs", "spesi", "pe-kategori", "perikardit-tani", "perikardit-doz"] },
    { id: "dispne", ad: "Nefes darlığı", ikon: "≋",
      algos: ["pe"], cards: ["pe", "tamponad", "koah", "astim"], calcs: ["spesi", "pe-kategori"],
      yakinda: ["KOAH alevlenmesi", "Astım", "Akut kalp yetmezliği", "Hemoptizi"] },
    { id: "sok", ad: "Hipotansiyon ve şok", ikon: "↓",
      algos: ["pe", "stemi"], cards: ["tamponad", "pe", "aks", "aort", "sepsis"], calcs: ["pe-kategori"],
      yakinda: ["Şok ve sepsis"] },
    { id: "ates", ad: "Ateş, baş ağrısı, ense sertliği", ikon: "°",
      algos: [], cards: ["sss-enf", "sepsis"], calcs: [] },
    { id: "bilinc", ad: "Bilinç değişikliği", ikon: "◐",
      algos: [], cards: ["sss-enf"], calcs: [], yakinda: ["Akut iskemik inme", "Status epileptikus", "DKA", "Zehirlenmeler"] },
    { id: "arrest", ad: "Kardiyak arrest", ikon: "⚡", algos: [], cards: ["arrest"], calcs: [] },
    { id: "carpinti", ad: "Çarpıntı ve ritim bozukluğu", ikon: "∿", algos: [], cards: ["tasiaritmi", "bradikardi"], calcs: [], yakinda: ["Dal blokları"] },
    { id: "nobet", ad: "Nöbet", ikon: "※", algos: [], cards: [], calcs: [], yakinda: ["Status epileptikus"] },
    { id: "fokal", ad: "Fokal nörolojik defisit", ikon: "◧", algos: ["aort"], cards: ["aort"], calcs: ["addrs"], yakinda: ["Akut iskemik inme"] },
    { id: "karin", ad: "Karın ve sırt ağrısı", ikon: "◎", algos: ["aort"], cards: ["aort"], calcs: ["addrs"] },
    { id: "travma", ad: "Travma", ikon: "✚", algos: [], cards: [], calcs: [], yakinda: ["Çoklu travma (ATLS 11)", "FAST ve USG"] }
  ],
  sistem: [
    { id: "prehospital", ad: "Hastane öncesi acil bakım", algos: [], cards: [], calcs: [] },
    { id: "afet", ad: "Afet ve kitlesel olaylar", algos: [], cards: [], calcs: [] },
    { id: "resus", ad: "Resüsitasyon, şok ve sıvı-elektrolit", algos: [], cards: ["tasiaritmi", "sepsis", "bradikardi"], calcs: [], yakinda: ["Şok", "Anafilaksi"] },
    { id: "arrest", ad: "Arrest, havayolu ve girişimler", algos: [], cards: ["arrest"], calcs: [], yakinda: ["Gebelikte resüsitasyon", "Havayolu ve RSI", "Kardiyoversiyon ve pacing"] },
    { id: "analjezi", ad: "Ağrı, anestezi ve sedasyon", algos: [], cards: [], calcs: [] },
    { id: "yara", ad: "Yara bakımı", algos: [], cards: [], calcs: [] },
    { id: "kardiyo", ad: "Kardiyoloji", algos: ["gogus", "stemi", "pe"], cards: ["gogus-agrisi", "aks", "perikardit", "tamponad", "pe", "tasiaritmi", "bradikardi"], calcs: ["stemi-litik", "spesi", "pe-kategori", "perikardit-tani", "perikardit-doz"], yakinda: ["Senkop", "Akut kalp yetmezliği", "Kardiyojenik şok"] },
    { id: "kvc", ad: "KVC", algos: ["aort"], cards: ["aort"], calcs: ["addrs"], yakinda: ["Aort anevrizması", "Akut arter tıkanıklığı"] },
    { id: "pulmoner", ad: "Solunum acilleri", algos: [], cards: ["koah", "astim"], calcs: [], yakinda: ["Hemoptizi", "Pnömoni", "Pnömotoraks"] },
    { id: "gis", ad: "Sindirim sistemi acilleri", algos: [], cards: [], calcs: [] },
    { id: "renal", ad: "Böbrek ve ürogenital aciller", algos: [], cards: [], calcs: [] },
    { id: "kd", ad: "Kadın hastalıkları ve gebelik", algos: [], cards: [], calcs: [] },
    { id: "pediatri", ad: "Çocuk acilleri", algos: [], cards: [], calcs: [] },
    { id: "enfeksiyon", ad: "Enfeksiyon acilleri", algos: [], cards: ["sepsis"], calcs: [] },
    { id: "noro", ad: "Nörolojik aciller", algos: [], cards: ["sss-enf"], calcs: [], yakinda: ["SAK ve intraserebral kanama", "Akut iskemik inme", "Status epileptikus"] },
    { id: "toks", ad: "Zehirlenmeler", algos: [], cards: [], calcs: [], yakinda: ["Zehirlenmelere genel yaklaşım"] },
    { id: "cevre", ad: "Çevresel aciller", algos: [], cards: [], calcs: [], yakinda: ["Hipotermi, sıcak çarpması, boğulma"] },
    { id: "endokrin", ad: "Endokrin ve metabolik aciller", algos: [], cards: [], calcs: [], yakinda: ["DKA", "HHS"] },
    { id: "hemonko", ad: "Hematoloji ve onkoloji acilleri", algos: [], cards: [], calcs: [] },
    { id: "kbb", ad: "Göz, KBB ve ağız acilleri", algos: [], cards: [], calcs: [] },
    { id: "derm", ad: "Deri acilleri", algos: [], cards: [], calcs: [] },
    { id: "travma", ad: "Travma", algos: [], cards: [], calcs: [], yakinda: ["Erişkin travma ve ATLS", "FAST ve travmada USG", "Kafa travması"] },
    { id: "ortopedi", ad: "Ortopedik yaralanmalar", algos: [], cards: [], calcs: [] },
    { id: "kas", ad: "Kas-iskelet ağrıları", algos: [], cards: [], calcs: [] },
    { id: "psiko", ad: "Psikiyatrik aciller", algos: [], cards: [], calcs: [] },
    { id: "istismar", ad: "İstismar ve şiddet", algos: [], cards: [], calcs: [] },
    { id: "ozel", ad: "Özel hasta grupları", algos: [], cards: [], calcs: [] }
  ]
};
