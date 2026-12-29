/* AcilX kaynak künyeleri: tek yer burasıdır.
   K: künyeler. kart: her konunun dayandığı kaynaklar (ilk sıradaki, güncellik rozetinin yılını belirler).
   "?" = bu konunun bazı bölümlerinin kitap ya da kılavuz karşılığı henüz teyit edilmedi. Yalnız "?" ise tamamı teyit bekliyor.
   Kural: ders sunumu kaynak sayılmaz; karşılığı görülmeyen konuya künye yazılmaz. */
window.ACILX_KUNYE = {
  K: {
    TINT9: { name: "Tintinalli Acil Tıp, 9. baskı", ref: "McGraw-Hill, 2020", year: 2020, tur: "kitap" },
    ROSEN10: { name: "Rosen's Emergency Medicine, 10. baskı", ref: "Elsevier, 2023", year: 2023, tur: "kitap" },
    WALLS6: { name: "Walls Manual of Emergency Airway Management, 6. baskı", ref: "Wolters Kluwer, 2023", year: 2023, tur: "kitap" },
    TINTEL: { name: "Tintinalli Acil Tıp El Kitabı", ref: "Baskısı kaynakta belirtilmemiş", tur: "kitap" },
    ATLS11: { name: "ATLS, 11. baskı", ref: "American College of Surgeons, 2025", year: 2025, tur: "kitap" },
    G01: { name: "2021 AHA/ACC Göğüs Ağrısı Kılavuzu", ref: "Circulation 2021;144:e368–e454", year: 2021 },
    G03: { name: "2025 ACC/AHA Akut Koroner Sendrom Kılavuzu", ref: "Circulation 2025;151:e771–e862", year: 2025 },
    ESCACS23: { name: "2023 ESC Akut Koroner Sendrom Kılavuzu", ref: "European Society of Cardiology, 2023", year: 2023 },
    G05: { name: "2026 AHA/ACC Akut Pulmoner Emboli Kılavuzu", ref: "Circulation 2026;153:e977–e1051", year: 2026 },
    ESC19: { name: "2019 ESC Akut Pulmoner Emboli Kılavuzu", ref: "Eur Heart J 2020;41:543–603", year: 2019 },
    G06: { name: "ACEP 2025 Akut Aort Diseksiyonu Klinik Politikası", ref: "Ann Emerg Med 2025;86(1)", year: 2025 },
    E03: { name: "2025 ESC Miyokardit ve Perikardit Kılavuzu", ref: "Eur Heart J 2025;46(40):3952", year: 2025 },
    ESCHF23: { name: "ESC 2023 Kalp Yetmezliği Kılavuzu", ref: "European Society of Cardiology, 2023", year: 2023 },
    AHA25: { name: "2025 AHA KPR ve Acil Kardiyovasküler Bakım Kılavuzu", ref: "Circulation 2025;152(suppl 2)", year: 2025 },
    ERC25: { name: "2025 ERC Resüsitasyon Kılavuzu", ref: "European Resuscitation Council, 2025", year: 2025 },
    LONG25: { name: "Long B, Gottlieb M: kardiyak arrestte ilaçlar", ref: "Am J Emerg Med 2025;92:114–119", year: 2025 },
    ESCSVT: { name: "2019 ESC Supraventriküler Taşikardi Kılavuzu", ref: "European Society of Cardiology, 2019", year: 2019 },
    ESCVA: { name: "2022 ESC Ventriküler Aritmi ve Ani Kardiyak Ölüm Kılavuzu", ref: "Eur Heart J 2022;43(40):3997–4126", year: 2022 },
    ESCAF: { name: "2024 ESC Atriyal Fibrilasyon Kılavuzu", ref: "Eur Heart J 2024;45(36):3314–3414", year: 2024 },
    ESCPACE: { name: "2021 ESC Kardiyak Pacing Kılavuzu", ref: "European Society of Cardiology, 2021", year: 2021 },
    BRADI18: { name: "2018 ACC/AHA/HRS Bradikardi Kılavuzu", ref: "ACC/AHA/HRS, 2018", year: 2018 },
    SENK17: { name: "2017 ACC/AHA/HRS Senkop Kılavuzu", ref: "ACC/AHA/HRS, 2017", year: 2017 },
    SENK18: { name: "2018 ESC Senkop Kılavuzu", ref: "European Society of Cardiology, 2018", year: 2018 },
    SSC26: { name: "Surviving Sepsis Campaign 2026", ref: "Intensive Care Med / Crit Care Med 2026", year: 2026 },
    GOLD26: { name: "GOLD 2026 KOAH Raporu", ref: "Global Initiative for Chronic Obstructive Lung Disease, 2026", year: 2026 },
    GINA26: { name: "GINA 2026 Astım Raporu", ref: "Global Initiative for Asthma, 2026", year: 2026 },
    INME26: { name: "2026 AHA/ASA Akut İskemik İnme Kılavuzu", ref: "Stroke 2026", year: 2026 },
    ICH26: { name: "2026 AHA/ASA Spontan İntraserebral Kanama Kılavuzu", ref: "Stroke, 17 Aralık 2026", year: 2026 },
    SE16: { name: "2016 AES Status Epileptikus Kılavuzu", ref: "Epilepsy Currents 2016;16(1):48–61", year: 2016 },
    DKA24: { name: "2024 Erişkin Hiperglisemik Kriz Konsensüsü (ADA/EASD/JBDS/AACE/DTS)", ref: "Diabetes Care 2024", year: 2024 },
    JBDS23: { name: "JBDS-IP 2023 Erişkin DKA Kılavuzu", ref: "Joint British Diabetes Societies, Mart 2023", year: 2023 },
    ISPAD22: { name: "ISPAD 2022 DKA ve HHS Kılavuzu", ref: "Pediatr Diabetes 2022;23(7):835–856", year: 2022 },
    W25: { name: "WHO 2025 Menenjit Tanı, Tedavi ve Bakım Kılavuzu", ref: "WHO, 2025 (ISBN 978-92-4-010804-2)", year: 2025 },
    W25m: { name: "WHO 2025 Menenjit Pratik El Kitabı", ref: "WHO, 2025 (ISBN 978-92-4-012102-7)", year: 2025 },
    W22: { name: "WHO 2022 Kriptokok Hastalığı Kılavuzu", ref: "WHO, 2022", year: 2022 },
    N24: { name: "NICE NG240: Bakteriyel Menenjit ve Meningokok Hastalığı", ref: "NICE, 19 Mart 2024", year: 2024 },
    ESCM24: { name: "ESCMID 2024 Beyin Apsesi Kılavuzu", ref: "Clin Microbiol Infect 2024;30:66–89", year: 2024 },
    IDSA17: { name: "IDSA 2017 Ventrikülit ve Menenjit Kılavuzu", ref: "Clin Infect Dis 2017;64:e34–e65", year: 2017 },
    ABN12: { name: "ABN/BIA 2012 Viral Ensefalit Kılavuzu", ref: "J Infect 2012;64:347", year: 2012 },
    WAO20: { name: "WAO 2020 Anafilaksi Kılavuzu", ref: "World Allergy Organization, 2020", year: 2020 },
    RCUK21: { name: "RCUK 2021 Anafilaksi Kılavuzu", ref: "Resuscitation Council UK, Mayıs 2021", year: 2021 },
    ERC21: { name: "ERC 2021 Resüsitasyon Kılavuzu, anafilaksi", ref: "European Resuscitation Council, 2021", year: 2021 },
    NIAID06: { name: "NIAID/FAAN 2006 anafilaksi tanı ölçütleri", ref: "NIAID/FAAN, 2006", year: 2006 },
    SCCM23: { name: "SCCM 2023 Hızlı Ardışık Entübasyon Kılavuzu", ref: "Crit Care Med 2023;51(10):1411–1430", year: 2023 },
    NEJMKOS: { name: "NEJM 2020 Kostik Madde Alımı Derlemesi", ref: "N Engl J Med 2020;382:1739–1748", year: 2020 },
    ZARGAR: { name: "Zargar ve ark.: korozif alımda endoskopik sınıflama", ref: "Gastrointest Endosc 1991;37:165–169", year: 1991 },
    HEKIL: { name: "EASL ve AASLD Hepatik Ensefalopati Kılavuzları", ref: "European / American Association for the Study of the Liver" },
    TATD24: { name: "TATD-AKOM 2024 Traneksamik Asit Klinik Politika Rehberi", ref: "Türkiye Acil Tıp Derneği Araştırma Komitesi, 2024", year: 2024 },
    THD: { name: "Türk Hematoloji Derneği önerileri", ref: "Türk Hematoloji Derneği" },
    ADASOC: { name: "ADA Diyabet Bakım Standartları", ref: "American Diabetes Association" },
    ISPADG: { name: "ISPAD Klinik Uygulama Konsensüs Kılavuzları", ref: "International Society for Pediatric and Adolescent Diabetes" },
    UMP: { name: "Umpierrez ve ark.: hiperglisemik krizlerin yönetimi", ref: "Hiperglisemik kriz derlemesi" },
    UTD: { name: "UpToDate", ref: "Wolters Kluwer" },
    STATP: { name: "StatPearls: FAST Exam", ref: "NCBI Bookshelf NBK470479" },
    CJEM: { name: "Netherton ve ark.: eFAST meta-analizi", ref: "CJEM 2019/2020", year: 2020 }
  },
  kart: {
    perikardit: ["E03"], tamponad: ["E03"], "sss-enf": ["W25m", "W25", "N24", "W22"], "ensefalit-apse": ["ESCM24", "IDSA17", "ABN12"],
    pe: ["G05", "ESC19"], aort: ["G06"], aks: ["G03"], "gogus-agrisi": ["G01", "G03", "ESCACS23", "TINT9"],
    arrest: ["AHA25", "ERC25", "LONG25"], sepsis: ["SSC26"],
    tasiaritmi: ["AHA25", "ERC25", "ESCSVT"], vt: ["AHA25", "ERC25", "ESCVA"], af: ["ESCAF", "AHA25", "ERC25"],
    bradikardi: ["AHA25", "ERC25", "ESCPACE", "BRADI18", "TINT9"],
    koah: ["GOLD26"], astim: ["GINA26"], inme: ["INME26"], isk: ["ICH26"], status: ["SE16"], dka: ["DKA24", "JBDS23", "ISPAD22"],
    travma: ["ATLS11"], "yasli-travma": ["ATLS11"], "gebe-travma": ["ATLS11"],
    toks: ["AHA25"], kardiyotoks: ["AHA25"], organofosfat: ["AHA25"], kokain: ["AHA25"], antidot: ["AHA25"],
    cevre: ["AHA25"], hipertermi: ["AHA25"], bogulma: ["AHA25"], elektrik: ["AHA25"],
    rsi: ["SCCM23", "ROSEN10", "TINT9", "WALLS6"], anafilaksi: ["ERC25", "RCUK21", "ERC21", "WAO20", "NIAID06"], aky: ["ESCHF23", "TINT9"],
    hemoptizi: ["TINT9"], ampiyem: ["TINT9"], "gis-kanama": ["TINT9"], "akut-karin": ["TINT9"], el: ["TINT9"], "el-bilegi": ["TINT9"],
    kostik: ["TINT9", "NEJMKOS", "ZARGAR"], "dispne-yaklasim": ["TINT9"], pelvis: ["ATLS11", "TINT9", "UTD"],
    "hepatik-ens": ["HEKIL"], txa: ["TATD24"], antikoag: ["THD", "TINTEL", "ICH26"], hit: ["THD", "TINTEL"], hhs: ["ADASOC", "ISPADG", "UMP"],
    fast: ["ATLS11", "CJEM", "STATP"],
    // Bir bölümü kılavuzla karşılaştırıldı, kalanı teyit bekliyor
    senkop: ["SENK18", "SENK17", "?"], pnomotoraks: ["ATLS11", "?"], kompartman: ["ATLS11", "?"], "travmatik-sok": ["ATLS11", "?"],
    "gebe-resus": ["AHA25", "?"], elektrolit: ["AHA25", "?"], "cocuk-resus": ["AHA25", "?"],
    // Tamamı teyit bekliyor
    "alt-gis": ["?"], dalblok: ["?"], psa: ["?"], "ca-mg": ["?"], adrenal: ["?"], deliryum: ["?"], pnomoni: ["?"], yde: ["?"], hbot: ["?"],
    oksijen: ["?"], "akut-agri": ["?"], ekstremite: ["?"], dirsek: ["?"], omuz: ["?"], "omuz-cikik": ["?"], humerus: ["?"],
    kalca: ["?"], "kalca-cikik": ["?"], femur: ["?"], "diz-bacak": ["?"], tibia: ["?"], "trakeo-peg": ["?"], peg: ["?"],
    transplant: ["?"], "ani-kardiyak-olum": ["?"]
  }
};
(function () {
  const D = window.ACILX, Y = window.ACILX_KUNYE;
  D.sources = Y.K;
  D.cards.forEach(c => { const l = Y.kart[c.id] || ["?"]; c.kay = l.filter(k => Y.K[k]); c.teyit = l.includes("?"); c.src = c.kay[0] || ""; delete c.src2; });
})();
