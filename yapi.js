/* AcilX Başucu düzeni: iki giriş.
   1) Semptoma göre yaklaşım: hastanın başvuru yakınması.
   2) Tintinalli bölümlerine göre: kitabın ana bölüm düzeni (bölüm numaraları kitap dosyası açılınca doğrulanacak).
   Bir kart birden çok grupta olabilir. Var olmayan kart, algoritma ya da hesaplayıcı gösterilmez.
   "yakinda": plan sırasında olan ama henüz kartı olmayan konular (günlük plandan). */
window.ACILX_YAPI = {
  semptom: [
    { id: "gogus", ad: "Göğüs ağrısı", ikon: "♥",
      algos: ["gogus", "stemi", "aort", "pe"], cards: ["gogus-agrisi", "aks", "pe", "aort", "perikardit", "tamponad"],
      calcs: ["stemi-litik", "addrs", "spesi", "pe-kategori", "perikardit-tani", "perikardit-doz"] },
    { id: "dispne", ad: "Nefes darlığı", ikon: "≋",
      algos: ["pe"], cards: ["pe", "tamponad"], calcs: ["spesi", "pe-kategori"],
      yakinda: ["KOAH alevlenmesi", "Astım", "Akut kalp yetmezliği", "Hemoptizi"] },
    { id: "sok", ad: "Hipotansiyon ve şok", ikon: "↓",
      algos: ["pe", "stemi"], cards: ["tamponad", "pe", "aks", "aort"], calcs: ["pe-kategori"],
      yakinda: ["Şok ve sepsis"] },
    { id: "ates", ad: "Ateş, baş ağrısı, ense sertliği", ikon: "°",
      algos: [], cards: ["sss-enf"], calcs: [], yakinda: ["Sepsis"] },
    { id: "bilinc", ad: "Bilinç değişikliği", ikon: "◐",
      algos: [], cards: ["sss-enf"], calcs: [], yakinda: ["Akut iskemik inme", "Status epileptikus", "DKA", "Zehirlenmeler"] },
    { id: "arrest", ad: "Kardiyak arrest", ikon: "⚡", algos: [], cards: [], calcs: [], yakinda: ["Kardiyak arrest ve ACLS"] },
    { id: "carpinti", ad: "Çarpıntı ve ritim bozukluğu", ikon: "∿", algos: [], cards: [], calcs: [], yakinda: ["Taşiaritmiler", "Bradikardi", "Dal blokları"] },
    { id: "nobet", ad: "Nöbet", ikon: "※", algos: [], cards: [], calcs: [], yakinda: ["Status epileptikus"] },
    { id: "fokal", ad: "Fokal nörolojik defisit", ikon: "◧", algos: ["aort"], cards: ["aort"], calcs: ["addrs"], yakinda: ["Akut iskemik inme"] },
    { id: "karin", ad: "Karın ve sırt ağrısı", ikon: "◎", algos: ["aort"], cards: ["aort"], calcs: ["addrs"] },
    { id: "travma", ad: "Travma", ikon: "✚", algos: [], cards: [], calcs: [], yakinda: ["Çoklu travma (ATLS 11)", "FAST ve USG"] }
  ],
  tintinalli: [
    { id: "resus", ad: "Resüsitasyon", algos: [], cards: [], calcs: [], yakinda: ["Kardiyak arrest ve ACLS", "Şok ve sepsis", "Havayolu ve RSI"] },
    { id: "kardiyo", ad: "Kardiyovasküler hastalıklar", algos: ["gogus", "stemi", "aort", "pe"],
      cards: ["gogus-agrisi", "aks", "perikardit", "tamponad", "pe", "aort"],
      calcs: ["stemi-litik", "addrs", "spesi", "pe-kategori", "perikardit-tani", "perikardit-doz"],
      yakinda: ["Taşiaritmiler", "Bradikardi", "Akut kalp yetmezliği"] },
    { id: "pulmoner", ad: "Pulmoner aciller", algos: [], cards: [], calcs: [], yakinda: ["KOAH alevlenmesi", "Astım", "Hemoptizi"] },
    { id: "noro", ad: "Nöroloji", algos: [], cards: ["sss-enf"], calcs: [], yakinda: ["Akut iskemik inme", "Status epileptikus"] },
    { id: "endokrin", ad: "Endokrin aciller", algos: [], cards: [], calcs: [], yakinda: ["DKA"] },
    { id: "toks", ad: "Toksikoloji", algos: [], cards: [], calcs: [], yakinda: ["Zehirlenmeler"] },
    { id: "cevre", ad: "Çevresel aciller", algos: [], cards: [], calcs: [], yakinda: ["Çevresel aciller ve özel durumlar"] },
    { id: "travma", ad: "Travma", algos: [], cards: [], calcs: [], yakinda: ["Çoklu travma (ATLS 11)", "FAST ve USG"] },
    { id: "gis", ad: "Gastrointestinal aciller", algos: [], cards: [], calcs: [] },
    { id: "renal", ad: "Renal ve genitoüriner aciller", algos: [], cards: [], calcs: [] },
    { id: "kd", ad: "Kadın doğum", algos: [], cards: [], calcs: [] },
    { id: "pediatri", ad: "Pediatri", algos: [], cards: [], calcs: [] }
  ]
};
