/* AcilX soru bankası (Sınav sekmesi).
   Kural: her soru ve açıklama, data.js'teki kartlarda yer alan kılavuz bilgisinden yazılır
   (kaynak PDF'ler Ahmet'in Drive kılavuz klasöründe). Kartta olmayan bilgi soruya girmez.
   Düzey: asistan sınavı; tek doğru, beş şık. ans = doğru şıkkın sırası (0 = A). */
window.ACILX_SORULAR = [
  { id: "pe1", card: "pe", stem: "58 yaşında kadın, BT anjiyografide segmental pulmoner emboli. SKB 118 mmHg, nabız 115/dk, SpO2 oda havasında %93. Ekokardiyografide RV dilatasyonu var. hs-troponin normal, BNP yüksek, laktat 1,4 mmol/L. AHA/ACC 2026'ya göre kategori hangisidir?",
    opts: ["B2", "C1", "C2", "C3", "D1"], ans: 3,
    exp: "C3 için RV anormalliği ile birlikte en az bir biyobelirteç (troponin ya da BNP) yüksekliği yeter. Aynı hasta ESC 2019'da orta-düşük risktir, çünkü ESC orta-yüksek için troponin ve RV disfonksiyonunu birlikte ister.", ref: "AHA/ACC PE 2026, Şekil 2; Tablo 5" },
  { id: "pe2", card: "pe", stem: "Normotansif, RV'si normal ama troponini yüksek, sPESI 1 olan PE hastasında (Kategori C2) aşağıdaki ileri tedavilerden hangisi kılavuzda “3: Zarar” olarak sınıflanır?",
    opts: ["Sistemik tromboliz", "Kateter yönlendirmeli tromboliz", "Mekanik trombektomi", "Cerrahi embolektomi", "Hiçbiri; C2'de ileri tedavilerin hepsi 2b'dir"], ans: 0,
    exp: "C2'de sistemik litik 3: Zarar; kateter litik ve mekanik trombektomi 2b; cerrahi 3: Yarar yok. Troponin yüksekliği tek başına tromboliz endikasyonu değildir.", ref: "AHA/ACC PE 2026, Tablo 7" },
  { id: "pe3", card: "pe", stem: "PE tanılı hastada SKB 112 mmHg ve hipotansiyon öyküsü yok. Laktat 3,4 mmol/L, saatlik idrar 0,3 mL/kg, kreatinin yükseliyor. AHA/ACC 2026 kategorisi ve ESC 2019 karşılığı hangisidir?",
    opts: ["C3; ESC orta-yüksek", "D1; ESC yüksek", "D2; ESC'de yüksek risk tanımına girmez", "E1; ESC yüksek", "C2; ESC orta-düşük"], ans: 2,
    exp: "Normal SKB ile hipoperfüzyon (laktat >2, AKI, idrar <0,5 mL/kg/sa) AHA/ACC 2026'da D2'dir. ESC 2019 yüksek risk tanımı hemodinamik instabiliteye dayandığı için bu hasta orada yüksek riske girmez.", ref: "AHA/ACC PE 2026, Şekil 2; Tablo 5" },
  { id: "pe4", card: "pe", stem: "Kategori D2 PE hastası norepinefrin 18 µg/dk altında hâlâ hipotansif. Kılavuza göre en uygun sonraki adım hangisidir?",
    opts: ["Norepinefrini 30 µg/dk'ya çıkarmak", "Vazopressin ya da fenilefrin eklemek", "2 L kristaloid bolus vermek", "Entübe edip PEEP'i artırmak", "Furosemid ile RV ön yükünü azaltmak"], ans: 1,
    exp: "Norepinefrin ≤15 µg/dk'da PVR'yi pek etkilemez, üstünde artırabilir; dozu artırmak yerine ikinci vazopresör eklenir. Sıvı ancak preload düşük görünüyorsa ≤500 mL; büyük hacim RV'yi bozar. C–E'de derin sedasyon ve mekanik ventilasyondan kaçınılır.", ref: "AHA/ACC PE 2026, Bölüm 4.2.2–4.2.3" },

  { id: "aks1", card: "aks", stem: "72 yaşında, 68 kg erkek, inferior STEMI. Semptom 3 saat önce başlamış, en yakın PCI merkezine ilk temastan cihaza 150 dakika bekleniyor, kontrendikasyon yok. Tenekteplaz dozu kaç mg'dır?",
    opts: ["30", "35", "40", "45", "50"], ans: 1,
    exp: "Tenekteplaz kiloya göre tek bolus: <60 kg 30 mg; 60–69 kg 35 mg; 70–79 kg 40 mg; 80–89 kg 45 mg; ≥90 kg 50 mg. PCI gecikmesi >120 dk ve semptom <12 saat olduğundan fibrinolitik endikedir.", ref: "ACC/AHA AKS 2025, Tablo 13; Bölüm 5.3" },
  { id: "aks2", card: "aks", stem: "78 yaşında, 80 kg kadın STEMI nedeniyle fibrinolitik alacak. Enoksaparin rejimi hangisidir?",
    opts: ["30 mg IV bolus, 15 dk sonra 80 mg SC 12 saatte bir", "Bolus yok, 60 mg SC 12 saatte bir", "Bolus yok, 80 mg SC 12 saatte bir", "30 mg IV bolus, 15 dk sonra 60 mg SC 12 saatte bir", "80 mg SC günde bir"], ans: 1,
    exp: "≥75 yaşta bolussuz 0,75 mg/kg SC 12 saatte bir (ilk 2 doz en çok 75 mg): 0,75 × 80 = 60 mg. <75 yaşta 30 mg IV bolus + 1 mg/kg SC verilir. Aynı hastada klopidogrel yüklemesiz 75 mg'dır.", ref: "ACC/AHA AKS 2025, Tablo 10; Tablo 7" },
  { id: "aks3", card: "aks", stem: "PCI yapılamayan bir merkezde STEMI; semptom 5 saattir var. PCI merkezine ilk temastan cihaza 100 dakikada ulaşılabiliyor. En uygun yaklaşım hangisidir?",
    opts: ["Fibrinolitik verip 24 saat izlemek", "Fibrinolitik verip hemen transfer etmek", "Primer PCI için transfer", "Troponin sonucunu bekleyip karar vermek", "Antikoagülan başlayıp elektif anjiyografi planlamak"], ans: 2,
    exp: "PCI olmayan merkezde ilk temastan cihaza ≤120 dakikada ulaşılabiliyorsa (ya da fibrinolitik kontrendikeyse) primer PCI için transfer önerilir (1). Fibrinolitik yalnız gecikme >120 dakika beklendiğinde verilir.", ref: "ACC/AHA AKS 2025, Bölüm 5.2" },
  { id: "aks4", card: "aks", stem: "Göğüs ağrılı AKS hastasında aşağıdakilerden hangisinde dil altı nitrogliserin verilmemelidir?",
    opts: ["30 saat önce sildenafil almış", "30 saat önce tadalafil almış", "18 saat önce avanafil almış", "SKB 105 mmHg", "SpO2 %92"], ans: 1,
    exp: "Nitrat verme: son 24 saatte sildenafil/vardenafil, 48 saatte tadalafil, 12 saatte avanafil; ayrıca sağ ventrikül infarktı şüphesi ya da SKB <90 veya bazalden >30 mmHg düşüş. Tadalafil için 48 saat dolmamıştır.", ref: "ACC/AHA AKS 2025, Tablo 6" },

  { id: "ga1", card: "gogus-agrisi", stem: "Göğüs ağrısı 90 dakika önce başlamış hastada başvuru hs-cTn değeri saptama sınırının altında. EKG iskemik değil. Kılavuza göre doğru ifade hangisidir?",
    opts: ["Tek değerle düşük risk tanımlanır, taburcu edilebilir", "Tek hs-cTn yolu için semptomun en az 3 saattir sürmesi gerekir; değer 1–2 saat sonra tekrarlanmalı", "Acil koroner BT zorunludur", "HEART skoru hesaplanamaz", "Konvansiyonel troponin 6 saat sonra istenmeli"], ans: 1,
    exp: "Tek hs-cTn ile düşük risk: değer saptama sınırının ya da “çok düşük” eşiğin altında ve semptom en az 3 saattir var. 2025 AKS kılavuzu hs-cTn tekrarını 1–2 saat olarak güncelledi.", ref: "AHA/ACC Göğüs Ağrısı 2021, Tablo 8; ACC/AHA AKS 2025, Bölüm 3.1.2" },

  { id: "ao1", card: "aort", stem: "ADD-RS 1 olan hastada yüksek duyarlıklı D-dimer 420 ng/mL FEU. Odaklı kardiyak POCUS'ta aort kökünde intimal flep görülüyor. Sonraki adım hangisidir?",
    opts: ["D-dimer <500 olduğu için diseksiyon dışlanır", "D-dimer 6 saat sonra tekrarlanır", "Doğrudan ileri görüntüleme (BTA, MR ya da TEE)", "ADD-RS yeniden hesaplanır", "Kardiyoloji polikliniğine yönlendirilir"], ans: 2,
    exp: "Düşük riskte POCUS'ta doğrudan bulgu (intimal flep, intramural hematom >5 mm, penetran ülser) görülürse D-dimer atlanıp doğrudan ileri görüntüleme yapılır (Level C). D-dimer ile dışlama yalnız doğrudan bulgu yokken geçerlidir.", ref: "ACEP Aort Diseksiyonu 2025, Öneriler" },
  { id: "ao2", card: "aort", stem: "Marfan sendromlu hasta ani başlayan, yırtılır tarzda sırt ağrısıyla geliyor. Nabızlar eşit, kan basıncı normal. Doğru yaklaşım hangisidir?",
    opts: ["ADD-RS 1; D-dimer iste", "ADD-RS 2; doğrudan BT anjiyografi", "ADD-RS 2; önce D-dimer, yüksekse BTA", "ADD-RS 3; POCUS yeterli", "ADD-RS 1; POCUS normalse taburcu"], ans: 1,
    exp: "Yüksek riskli durum (Marfan) ve yüksek riskli ağrı birer puan: ADD-RS 2. ADD-RS ≥2 yüksek risktir; D-dimer beklenmeden doğrudan BT anjiyografi yapılır.", ref: "ACEP Aort Diseksiyonu 2025, ADD-RS maddeleri" },

  { id: "pk1", card: "perikardit", stem: "Plöritik göğüs ağrısı olan hastada EKG'de yaygın PR çökmesi var; frotman yok, CRP normal, ekoda efüzyon yok. 2025 ESC'ye göre tanı sınıfı hangisidir?",
    opts: ["Kesin perikardit", "Olası perikardit", "Miyoperikardit", "Perimiyokardit", "Perikardit dışlanır"], ans: 1,
    exp: "Kesin perikardit için klinik tablo + 1'den fazla ek kriter gerekir; klinik tablo + 1 ek kriter olası perikardittir. Normal CRP ve normal eko tanıyı dışlamaz.", ref: "ESC Miyokardit ve Perikardit 2025, Tablo 4; Bölüm 5.1–5.5" },
  { id: "pk2", card: "perikardit", stem: "64 kg, böbrek fonksiyonları normal, ilk atak akut perikardit tanılı hastada kolşisin rejimi hangisidir?",
    opts: ["0,5 mg günde 2 kez, 1–2 hafta", "0,5 mg günde 1 kez, en az 3 ay", "0,5 mg günde 2 kez, en az 3 ay", "1 mg günde 2 kez, 1 ay", "Kolşisin yalnız nükste verilir"], ans: 1,
    exp: "Kolşisin 0,5 mg günde 2 kez; <70 kg ya da ağır böbrek yetmezliğinde 0,5 mg günde 1 kez. İlk atakta süre en az 3 ay (3–6 ay); azaltma gerekmez.", ref: "ESC Miyokardit ve Perikardit 2025, Tablo 13" },
  { id: "pk3", card: "perikardit", stem: "Akut perikardit tanılı hastada aşağıdakilerden hangisi tek başına yatış gerektiren yüksek risk bulgusudur?",
    opts: ["Korunmuş EF ile troponin yüksekliği", "14 mm perikardiyal efüzyon", "38,6 °C ateş", "Normal CRP", "Başvuru EKG'sinin normal olması"], ans: 2,
    exp: "Yüksek risk (yatış): tamponad bulguları, ateş >38 °C, büyük efüzyon (>20 mm), NSAİİ başarısızlığı ve diğerleri. 10–20 mm efüzyon orta risktir. Korunmuş biventriküler fonksiyonla troponin yüksekliği tek başına kötü prognoz göstergesi değildir.", ref: "ESC Miyokardit ve Perikardit 2025, Tablo 16; Şekil 7; Bölüm 5.2" },

  { id: "tm1", card: "tamponad", stem: "Tamponad şüphesinde ekokardiyografi bulgularından hangisinin özgüllüğü en yüksektir?",
    opts: ["VCI >20 mm ve solunumla <%50 küçülme", "Kardiyak siklusun >0,34'ü boyunca süren sağ atriyum diyastolik kollapsı", "Büyük perikardiyal efüzyon", "Mitral E akımında %20 solunumsal değişim", "Sol ventrikül hipertrofisi"], ans: 1,
    exp: "Sağ atriyum kollapsı siklusun >0,34'ünü kapsarsa özgüllük %100'dür. VCI pletorasının duyarlılığı %97, özgüllüğü %40'tır. Mitral E'de anlamlı değişim >%25–30'dur.", ref: "ESC Miyokardit ve Perikardit 2025, Tablo 17" },
  { id: "tm2", card: "tamponad", stem: "Kardiyak tamponadlı hipotansif hasta perikardiyosentez için bekliyor. Aşağıdakilerden hangisinden kaçınılmalıdır?",
    opts: ["Geçici sıvı yüklemesi", "Eko kılavuzluğunda hazırlık", "Pozitif basınçlı ventilasyon", "İşlem öncesi CRP alınması", "Cerrahi ekibin haberdar edilmesi"], ans: 2,
    exp: "Tamponadda pozitif basınçlı ventilasyondan ve diüretikten kaçınılır; perikardiyosentezi beklerken geçici sıvı verilebilir. İnstabil hastada perikardiyosentez gecikmeden, eko ya da floroskopi kılavuzluğunda yapılır (I/C).", ref: "ESC Miyokardit ve Perikardit 2025, Bölüm 11.8.3; Öneri Tablosu 12" }
];

/* AcilX Pro: ücretsiz ve Pro ayrımı. Ödeme altyapısı yokken kilitler yalnız "Kilitleri önizle" açıksa görünür. */
window.ACILX_PRO = {
  free: { sinavGunluk: 10, vakaAcik: 2, algoAcik: ["gogus"] },
  ozellikler: [
    "Sınırsız soru bankası, yanlışlarım ve konu istatistiği",
    "Tüm vakalar ve debrifingler",
    "Tüm etkileşimli algoritmalar"
  ],
  ucretsiz: ["Tüm kartlar ve kaynakları", "Tüm hesaplayıcılar", "Günde 10 soru", "İlk iki vaka", "Göğüs ağrısı algoritması"]
};
