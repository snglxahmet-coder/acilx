/* AcilX Başucu düzeni: iki giriş.
   1) Semptoma göre yaklaşım: hastanın başvuru yakınması.
   2) Tintinalli bölümlerine göre: Tintinalli 9. baskının 26 bölümü (içindekilerden; ch = chapter, sayfa = bölümün başladığı kitap sayfası).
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
  // Kartın Tintinalli chapter'ı (kart sayfasında "Tintinalli 7 · ch56" olarak görünür)
  kartCh: {
    "gogus-agrisi": { no: 7, ch: "48", ad: "Chest Pain" },
    "aks": { no: 7, ch: "49", ad: "Acute Coronary Syndromes" },
    "perikardit": { no: 7, ch: "55", ad: "Cardiomyopathies and Pericardial Disease" },
    "tamponad": { no: 7, ch: "55, 34", ad: "Pericardial Disease; Pericardiocentesis" },
    "pe": { no: 7, ch: "56", ad: "Venous Thromboembolism Including Pulmonary Embolism" },
    "aort": { no: 7, ch: "59", ad: "Aortic Dissection and Related Aortic Syndromes" },
    "sss-enf": { no: 14, ch: "174", ad: "Central Nervous System and Spinal Infections" }
  },
  tintinalli: [
    { id: "prehospital", no: 1, ad: "Hastane öncesi bakım", en: "Prehospital Care", ch: [1, 4], sayfa: 1, algos: [], cards: [], calcs: [] },
    { id: "afet", no: 2, ad: "Afet yönetimi", en: "Disaster Management", ch: [5, 10], sayfa: 19, algos: [], cards: [], calcs: [] },
    { id: "resus", no: 3, ad: "Resüsitasyon", en: "Resuscitation", ch: [11, 21], sayfa: 53, algos: [], cards: [], calcs: [], yakinda: ["Şok (ch12–13)", "Anafilaksi (ch14)", "Taşiaritmi ve bradikardi (ch18)"] },
    { id: "resus-islem", no: 4, ad: "Resüsitatif işlemler", en: "Resuscitative Procedures", ch: [22, 34], sayfa: 143, algos: [], cards: [], calcs: [], yakinda: ["Kardiyak arrest ve ACLS (ch22–24)", "Gebelikte resüsitasyon (ch25)", "Havayolu ve RSI (ch28–29A)", "Kardiyoversiyon ve pacing (ch23, ch33)"] },
    { id: "analjezi", no: 5, ad: "Analjezi, anestezi ve sedasyon", en: "Analgesia, Anesthesia, and Procedural Sedation", ch: [35, 38], sayfa: 229, algos: [], cards: [], calcs: [] },
    { id: "yara", no: 6, ad: "Yara bakımı", en: "Wound Management", ch: [39, 47], sayfa: 267, algos: [], cards: [], calcs: [] },
    { id: "kardiyo", no: 7, ad: "Kardiyovasküler hastalıklar", en: "Cardiovascular Disease", ch: [48, 61], sayfa: 329, algos: ["gogus", "stemi", "aort", "pe"], cards: ["gogus-agrisi", "aks", "perikardit", "tamponad", "pe", "aort"], calcs: ["stemi-litik", "addrs", "spesi", "pe-kategori", "perikardit-tani", "perikardit-doz"], yakinda: ["Senkop (ch52)", "Akut kalp yetmezliği (ch53)", "Kardiyojenik şok (ch50)"] },
    { id: "pulmoner", no: 8, ad: "Pulmoner hastalıklar", en: "Pulmonary Disorders", ch: [62, 70], sayfa: 425, algos: [], cards: [], calcs: [], yakinda: ["Hemoptizi (ch63)", "Pnömoni (ch65)", "Pnömotoraks (ch68)", "Astım (ch69)", "KOAH alevlenmesi (ch70)"] },
    { id: "gis", no: 9, ad: "Gastrointestinal hastalıklar", en: "Gastrointestinal Disorders", ch: [71, 87], sayfa: 473, algos: [], cards: [], calcs: [] },
    { id: "renal", no: 10, ad: "Renal ve genitoüriner hastalıklar", en: "Renal and Genitourinary Disorders", ch: [88, 95], sayfa: 563, algos: [], cards: [], calcs: [] },
    { id: "kd", no: 11, ad: "Kadın hastalıkları ve doğum", en: "Obstetrics and Gynecology", ch: [96, 105], sayfa: 607, algos: [], cards: [], calcs: [] },
    { id: "pediatri", no: 12, ad: "Pediatri", en: "Pediatrics", ch: [106, 150], sayfa: 669, algos: [], cards: [], calcs: [] },
    { id: "enfeksiyon", no: 13, ad: "Enfeksiyon hastalıkları", en: "Infectious Diseases", ch: [151, 163], sayfa: 997, algos: [], cards: [], calcs: [], yakinda: ["Sepsis (ch151)"] },
    { id: "noro", no: 14, ad: "Nöroloji", en: "Neurology", ch: [164, 175], sayfa: 1101, algos: [], cards: ["sss-enf"], calcs: [], yakinda: ["SAK ve İSK (ch166)", "Akut iskemik inme (ch167)", "Status epileptikus (ch171)"] },
    { id: "toks", no: 15, ad: "Toksikoloji", en: "Toxicology", ch: [176, 207], sayfa: 1187, algos: [], cards: [], calcs: [], yakinda: ["Zehirlenmelere genel yaklaşım (ch176)"] },
    { id: "cevre", no: 16, ad: "Çevresel yaralanmalar", en: "Environmental Injuries", ch: [208, 222], sayfa: 1333, algos: [], cards: [], calcs: [], yakinda: ["Hipotermi, sıcak çarpması, boğulma (ch209–215)"] },
    { id: "endokrin", no: 17, ad: "Endokrin hastalıklar", en: "Endocrine Disorders", ch: [223, 230], sayfa: 1419, algos: [], cards: [], calcs: [], yakinda: ["DKA (ch225)", "HHS (ch227)"] },
    { id: "hemonko", no: 18, ad: "Hematoloji ve onkoloji", en: "Hematologic and Oncologic Disorders", ch: [231, 240], sayfa: 1461, algos: [], cards: [], calcs: [] },
    { id: "kbb", no: 19, ad: "Göz, KBB ve ağız", en: "Eye, Ear, Nose, Throat, and Oral Disorders", ch: [241, 247], sayfa: 1523, algos: [], cards: [], calcs: [] },
    { id: "derm", no: 20, ad: "Dermatoloji", en: "Dermatology", ch: [248, 253], sayfa: 1607, algos: [], cards: [], calcs: [] },
    { id: "travma", no: 21, ad: "Travma", en: "Trauma", ch: [254, 266], sayfa: 1669, algos: [], cards: [], calcs: [], yakinda: ["Erişkin travma ve ATLS (ch254)", "FAST ve travmada USG", "Kafa travması (ch257)"] },
    { id: "ortopedi", no: 22, ad: "Ortopedi", en: "Orthopedics", ch: [267, 278], sayfa: 1767, algos: [], cards: [], calcs: [] },
    { id: "kas", no: 23, ad: "Kas-iskelet hastalıkları", en: "Musculoskeletal Disorders", ch: [279, 285], sayfa: 1881, algos: [], cards: [], calcs: [] },
    { id: "psiko", no: 24, ad: "Psikososyal bozukluklar", en: "Psychosocial Disorders", ch: [286, 292], sayfa: 1933, algos: [], cards: [], calcs: [] },
    { id: "istismar", no: 25, ad: "İstismar ve saldırı", en: "Abuse and Assault", ch: [293, 295], sayfa: 1967, algos: [], cards: [], calcs: [] },
    { id: "ozel", no: 26, ad: "Özel durumlar", en: "Special Situations", ch: [296, 303], sayfa: 1979, algos: [], cards: [], calcs: [] }
  ]
};
