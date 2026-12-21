/* AcilX içerik verisi.
   Kural: tıbbi içerik yalnızca Ahmet'in Google Drive kılavuz klasöründeki PDF'lerden alınır.
   Her kartın "src" alanı kaynak dosyayı, köşeli parantezler kılavuzdaki tablo/şekil/bölümü gösterir.
   Son kontrol: 19 Aralık 2026. */
window.ACILX = {
  version: "0.1.0",
  checked: "19 Aralık 2026",

  sources: {
    E03: { name: "2025 ESC Miyokardit ve Perikardit Kılavuzu", file: "E03_ESC_MyoPericarditis_2025.pdf", ref: "Eur Heart J 2025;46(40):3952" },
    G05: { name: "2026 AHA/ACC Akut Pulmoner Emboli Kılavuzu", file: "G05_AHA-ACC_PE_2026.pdf", ref: "Circulation 2026;153:e977–e1051" },
    G05b: { name: "2026 PE kılavuzu: acil hekimi için 8 mesaj", file: "G05b_PE_2026_EDsummary.pdf", ref: "AHA, Şubat 2026" },
    G06: { name: "ACEP 2025 Klinik Politika: Akut Aort Diseksiyonu", file: "G06_ACEP_AorticDissection_2025.pdf", ref: "Ann Emerg Med 2025;86(1)" }
  },

  cats: [
    { id: "kardiyo", name: "Kardiyoloji", hint: "Göğüs ağrısı, perikardit, aort" },
    { id: "pulmoner", name: "Pulmoner", hint: "Pulmoner emboli" },
    { id: "resus", name: "Resüsitasyon", hint: "Şok, tamponad" },
    { id: "skor", name: "Skor ve hesaplayıcı", hint: "sPESI, ADD-RS, PE kategorisi" }
  ],

  cards: [
    {
      id: "perikardit",
      title: "Perikardit ve miyokardit",
      cat: "kardiyo",
      src: "E03",
      tags: "perikardit miyokardit miyoperikardit perimiyokardit imps göğüs ağrısı st elevasyonu pr çökmesi troponin crp kolşisin kolsisin ibuprofen aspirin",
      lead: "Göğüs ağrısı ile troponin veya CRP yüksekliği gördüğünde: önce AKS'yi dışla, sonra tanı sınıfını ve riski belirle.",
      calc: ["perikardit-tani", "perikardit-doz"],
      sections: [
        { h: "30 saniyede", items: [
          "Yeni şemsiye terim <b>IMPS</b> (inflamatuvar miyoperikardiyal sendrom); kesin tanıya kadar bu terimle düşün. [Bölüm 4]",
          "<b>Kesin perikardit:</b> klinik tablo + <b>1'den fazla</b> ek kriter. Klinik tablo + 1 ek kriter = olası. [Tablo 4]",
          "<b>EKG değişikliği varsa miyokardı da düşün:</b> perikard elektriksel olarak sessizdir. [Bölüm 3.3.2]",
          "Önce <b>AKS'yi dışla:</b> klinik olasılığa göre invaziv koroner anjiyografi veya koroner BT (I/C). [Öneri Tablosu 1]",
          "<b>Yüksek riskli perikardit yatırılır (I/B).</b> Yüksek risk yoksa ayaktan tedavi, 1–2 hafta içinde kontrol. [Şekil 7]",
          "İlk basamak: <b>yüksek doz aspirin/NSAİİ + PPI (I/B) + kolşisin (I/A)</b>. Steroid ilk seçenek değil (III/C). [Öneri Tablosu 10]"
        ]},
        { h: "Tanı kriterleri [Tablo 4]", html:
          "<p><b>Klinik tablo:</b> göğüs ağrısı veya infarkt benzeri semptom, aritmi, kalp yetmezliği, önlenmiş ani kardiyak ölüm.</p>" +
          "<table class='stack'><thead><tr><th>Ek kriter</th><th>Perikardit</th><th>Miyokardit</th></tr></thead><tbody>" +
          "<tr><td>Klinik</td><td>Perikardiyal frotman</td><td>Non-spesifik bulgular</td></tr>" +
          "<tr><td>EKG</td><td>PR çökmesi, yaygın ST elevasyonu</td><td>ST-T değişiklikleri</td></tr>" +
          "<tr><td>Biyobelirteç</td><td>CRP yüksekliği</td><td>Troponin yüksekliği</td></tr>" +
          "<tr><td>Görüntüleme</td><td>Yeni/artan efüzyon; KMR'de perikardiyal ödem veya LGE</td><td>Strain bozukluğu, duvar hareket bozukluğu, düşük EF; KMR'de miyokardiyal ödem veya LGE</td></tr>" +
          "</tbody></table>" +
          "<ul><li><b>Miyoperikardit:</b> kesin perikardit + troponin yüksek, yeni sol ventrikül disfonksiyonu yok. Perikardit gibi tedavi et. [Tablo 3]</li>" +
          "<li><b>Perimiyokardit:</b> kesin perikardit + troponin yüksek + yeni sol ventrikül disfonksiyonu. Miyokardit gibi yönet. [Tablo 3]</li>" +
          "<li><b>Tipik ağrı:</b> keskin, plöritik; oturup öne eğilince azalır, yatınca ve inspirasyonla artar; trapez sırtına yayılır. [Bölüm 3.3.2]</li></ul>"
        },
        { h: "EKG, troponin, CRP [Bölüm 5.1–5.2]", items: [
          "En tipik EKG: <b>yaygın ST elevasyonu</b> (%20–60) ve <b>yaygın PR çökmesi</b>.",
          "<b>Düşük QRS voltajı ± elektriksel alternans:</b> büyük efüzyon, tamponad şüphesi.",
          "Başvuru EKG'sinin normal olması IMPS'i dışlamaz; değişiklikler saatler-günler içinde evrilir.",
          "Akut perikarditte troponin %20–30 hastada yüksektir (miyoperikardit). Korunmuş biventriküler fonksiyonla tek başına kötü prognoz göstergesi değil.",
          "CRP perikarditte yaklaşık %80 yüksek ve tedavi süresini yönlendirir; <b>normal CRP tanıyı dışlamaz</b>.",
          "Herkese ilk değerlendirme (I/C): öykü, muayene, akciğer grafisi, hs-troponin, CRP, NT-proBNP, EKG, ekokardiyografi. Rutin viral seroloji önerilmez (III/C). [Öneri Tablosu 1]"
        ]},
        { h: "Görüntüleme [Bölüm 5.5]", items: [
          "TTE ilk yöntem; ilk atak perikarditte %40–50 normal görünebilir. Yeni veya artan efüzyon bir tanı kriteridir.",
          "Efüzyon (diyastol sonu eko-boş mesafe): <b>hafif &lt;10 mm, orta 10–20 mm, büyük &gt;20 mm</b>.",
          "KMR: miyokardit şüphesinde tanı için önerilir (I/B), en iyi ilk 2 haftada; perikarditte klinik kriterlerle tanı konamıyorsa (I/B)."
        ]},
        { h: "Risk ve yatış [Tablo 7, Tablo 16, Şekil 7]", html:
          "<table class='stack'><thead><tr><th>Perikardit yüksek risk (yatır)</th><th>Orta risk</th><th>Düşük risk</th></tr></thead><tbody>" +
          "<tr><td>Tamponad bulguları</td><td>Sağ kalp yetmezliği bulguları</td><td>1–2 haftada tedaviye yanıt</td></tr>" +
          "<tr><td>Ateş &gt;38°C</td><td>Orta efüzyon (10–20 mm)</td><td>Efüzyon yok veya hafif</td></tr>" +
          "<tr><td>Büyük efüzyon (&gt;20 mm)</td><td>Konstriktif fizyoloji</td><td>KMR'de perikardiyal LGE yok</td></tr>" +
          "<tr><td>NSAİİ başarısızlığı, inatçı perikardit, efüzif-konstriktif perikardit, KMR'de yaygın LGE</td><td></td><td></td></tr>" +
          "</tbody></table>" +
          "<ul><li><b>Majör kötü prognoz belirteçleri:</b> ateş &gt;38°C, subakut başlangıç, büyük efüzyon, tamponad, en az 1 hafta aspirin/NSAİİ'ye yanıtsızlık. <b>Minör:</b> miyokardit birlikteliği, immünsüpresyon, travma, oral antikoagülan. [Tablo 16]</li>" +
          "<li><b>Miyokardit yüksek risk:</b> akut KY veya kardiyojenik şok, kardiyak arrest veya senkop, VF/sürekli VT, yüksek dereceli AV blok, yeni EF &lt;%40, KMR'de yaygın LGE. Orta-yüksek riskte yatış önerilir (I/C); düşük riskte yatış düşünülmeli (IIa/C). [Tablo 7]</li></ul>"
        },
        { h: "İlk tedavi: akut perikardit [Tablo 13]", html:
          "<table class='stack'><thead><tr><th>İlaç</th><th>Doz</th><th>Süre</th><th>Azaltma</th></tr></thead><tbody>" +
          "<tr><td>Aspirin</td><td>750–1000 mg, günde 3 kez</td><td>1–2 hafta</td><td>1–2 haftada bir 250 mg azalt</td></tr>" +
          "<tr><td>İbuprofen</td><td>600–800 mg, günde 3 kez</td><td>1–2 hafta</td><td>1–2 haftada bir 200 mg azalt</td></tr>" +
          "<tr><td>Kolşisin</td><td>0,5 mg günde 2 kez; &lt;70 kg veya ağır böbrek yetmezliğinde 0,5 mg günde 1 kez</td><td>İlk atakta en az 3 ay (3–6 ay)</td><td>Gerekmez</td></tr>" +
          "<tr><td>Prednizon (seçilmiş hasta)</td><td>0,2–0,5 mg/kg/gün</td><td>2–4 hafta</td><td>Aylar içinde, yavaş</td></tr>" +
          "</tbody></table>" +
          "<ul><li>Aspirin/NSAİİ ile <b>her zaman gastroproteksiyon</b>. Zaten aspirin alan veya iskemik kalp hastası: aspirin; diğerlerinde ilk NSAİİ genelde ibuprofen.</li>" +
          "<li>Atak dozu semptomlar geçip CRP normalleşene kadar, sonra azalt.</li>" +
          "<li>Steroid ancak aspirin/NSAİİ kontrendike veya başarısızsa ya da özel endikasyonda (IIa/C); hızlı azaltılan yüksek doz steroid ve kolşisini atlamak nüks riskidir.</li>" +
          "<li>Egzersiz kısıtlaması remisyona kadar, en az 1 ay (I/C). [Öneri Tablosu 26]</li>" +
          "<li>Miyokarditte korunmuş sol ventrikül fonksiyonunda rutin immünsüpresyon önerilmez (III/C); hemodinamik bozulmada erken şok ekibi (I/C). [Öneri Tablosu 9, 11]</li></ul>"
        },
        { h: "Kaçırma", items: [
          "AKS'yi dışlamadan IMPS deme.",
          "ST elevasyonlu \"perikardit\": troponin ve EKO'ya bak; duvar hareket bozukluğu varsa perimiyokardit gibi yönet.",
          "Ateş &gt;38°C, subakut başlangıç, büyük efüzyon: viral/idiyopatik dışı neden düşün, yatır.",
          "Aritmi, senkop veya AV blok olan miyokardit, EF normal olsa bile yüksek risktir.",
          "Kolşisinsiz ilk atakta nüks %20–30. [Bölüm 7.2]"
        ]}
      ]
    },

    {
      id: "tamponad",
      title: "Kardiyak tamponad",
      cat: "resus",
      src: "E03",
      tags: "tamponad perikardiyal efüzyon perikardiyosentez beck pulsus paradoksus elektriksel alternans şok hipotansiyon",
      lead: "Tamponad yüksek risktir: yatış ve perikardiyosentez. İnstabil hastada gecikme olmaz.",
      sections: [
        { h: "Uyarı işaretleri [Bölüm 4.5.4, 11.8]", items: [
          "<b>Klinik:</b> hipotansiyon, taşikardi, juguler venöz dolgunluk, <b>pulsus paradoksus</b> (inspiryumda sistolik basınçta ≥10 mmHg düşüş), derinden gelen kalp sesleri.",
          "<b>Beck triadı</b> akut (cerrahi) tamponadda belirgin; yavaş biriken tamponadda olmayabilir.",
          "<b>EKG:</b> taşikardi, düşük voltaj, elektriksel alternans. <b>Akciğer grafisi:</b> büyümüş kalp gölgesi.",
          "Hızlı biriken 200–300 mL sıvı bile tamponad yapabilir; yavaş birikimde 1–2 L'ye ulaşabilir."
        ]},
        { h: "Eko bulguları [Tablo 17]", items: [
          "Swinging heart ile büyük efüzyon.",
          "Sağ atriyum diyastolik kollapsı (kardiyak siklusun &gt;0,34'ü sürerse özgüllük %100), sağ ventrikül diyastolik kollapsı.",
          "Mitral E'de &gt;%25–30, triküspit E'de &gt;%40–60 solunumsal değişim.",
          "VCI pletorası: &gt;20 mm ve solunumla &lt;%50 küçülme (duyarlılık %97, özgüllük %40)."
        ]},
        { h: "Acilde yapılacaklar [Bölüm 11.8.3, Öneri Tablosu 12]", items: [
          "Kesin tedavi perikardiyosentez; <b>instabil hastada gecikmeden</b>, eko veya floroskopi kılavuzluğunda (I/C).",
          "<b>Pozitif basınçlı ventilasyondan ve diüretikten kaçın.</b> Perikardiyosentezi beklerken geçici sıvı verilebilir.",
          "Pürülan efüzyon veya perkütan girişim mümkün değilse cerrahi drenaj (I/C).",
          "Stabil hastada triaj skoru (Şekil 12): şekil yazısına göre &gt;6 puan acil perikardiyosentezi düşündürür. Kılavuzun şekil kutusunda ≥6 yazıyor; bu tutarsızlık kılavuzun kendisinde.",
          "Sık nedenler sırasıyla: malignite, iyatrojenik/travma, perikardit, tüberküloz. [Tablo 8]",
          "Perikardiyosentez planlanıyorsa CRP'yi işlemden önce al. [Bölüm 11.7.3]"
        ]}
      ]
    },

    {
      id: "pe",
      title: "Pulmoner emboli: kategoriler ve acil yönetim",
      cat: "pulmoner",
      src: "G05",
      src2: "G05b",
      tags: "pulmoner emboli pte pe tromboliz alteplaz antikoagülan lmwh doak d-dimer kategori spesi pesi hestia bova pert ecmo şok laktat",
      lead: "AHA/ACC 2026 A–E kategorileri en ağır klinik, laboratuvar ve görüntüleme bulgusuna göre seçilir; hasta izlemde kategori değiştirebilir.",
      calc: ["pe-kategori", "spesi"],
      sections: [
        { h: "Acil hekimi için 8 mesaj [G05b]", items: [
          "Düşük veya orta klinik olasılıkta <b>yaşa göre ayarlı D-dimer</b> eşiğin altındaysa (yaş × 10 µg/L, FEU) PE ve görüntüleme gereği dışlanır. [Bölüm 3.1.1]",
          "Gebede gebeliğe uyarlanmış YEARS kriterleri görüntüleme gerekmeyen hastayı seçmekte makul olabilir. [Bölüm 3.1.1]",
          "<b>Kategori C–E'de laktat ölçülür.</b> [Bölüm 3.2.3]",
          "Kategori A ve B'de ayaktan tedaviye uygunluk için Hestia, PESI veya sPESI makul. [Bölüm 4.1.1]",
          "Mutlak kontrendikasyon yoksa <b>antikoagülan hemen başlanır</b>. [Bölüm 4.2.1]",
          "Görüntüleme gecikiyorsa, C2 ve üstü şüphede ve kanama riski düşükse antikoagülan başlanabilir. [Bölüm 4.2.1]",
          "<b>C–E'de derin sedasyon ve mekanik ventilasyondan kaçın</b> (hemodinamik çöküş). [Bölüm 4.2.3]",
          "Acilden taburcu edilen hastaya 1 hafta içinde kontrol. [Bölüm 5.1.1]"
        ]},
        { h: "Kategoriler [Şekil 2]", html:
          "<table class='stack'><thead><tr><th>Kategori</th><th>Tanım</th></tr></thead><tbody>" +
          "<tr><td>A</td><td>Asemptomatik, rastlantısal PE</td></tr>" +
          "<tr><td>B</td><td>Semptomatik, düşük şiddet skoru (PESI ≤85, sPESI 0 veya Bova ≤4). B1 subsegmental, B2 segmental ve proksimali</td></tr>" +
          "<tr><td>C1</td><td>Yüksek şiddet skoru (PESI &gt;85, sPESI ≥1 veya Bova &gt;4); RV ve biyobelirteç normal</td></tr>" +
          "<tr><td>C2</td><td>RV anormal <b>veya</b> ≥1 biyobelirteç yüksek (troponin veya BNP)</td></tr>" +
          "<tr><td>C3</td><td>RV anormal <b>ve</b> ≥1 biyobelirteç yüksek</td></tr>" +
          "<tr><td>D1</td><td>SKB &lt;90 veya &gt;40 mmHg düşüş; &lt;15 dk süren ya da sıvıya yanıt veren; hipoperfüzyon yok</td></tr>" +
          "<tr><td>D2</td><td>Geçici hipotansiyon + hipoperfüzyon: laktat &gt;2 mmol/L, AKI, idrar &lt;0,5 mL/kg/sa, mental değişiklik, kardiyak indeks &lt;2,2, OAB &lt;60 veya şok skorunda artış</td></tr>" +
          "<tr><td>E1</td><td>Kalıcı veya tekrarlayan hipotansiyon, kardiyojenik şok (SCAI C)</td></tr>" +
          "<tr><td>E2</td><td>Refrakter kardiyojenik şok (SCAI D–E) veya 30 dk resüsitasyonda ROSC olmayan arrest</td></tr>" +
          "</tbody></table>" +
          "<p><b>R eki:</b> C'de hipoksemi, takipne veya O2 ihtiyacı; D'de &gt;6 L/dk nazal kanül veya rezervuarlı maske; E'de NIV veya invaziv ventilasyon (ör. C3R, D2R).</p>"
        },
        { h: "İleri tedavi [Tablo 7]", html:
          "<table class='stack'><thead><tr><th>Kategori</th><th>Sistemik litik</th><th>Kateter litik</th><th>Mekanik trombektomi</th><th>Cerrahi</th></tr></thead><tbody>" +
          "<tr><td>A–C1</td><td>3: Zarar</td><td>3: Yarar yok</td><td>3: Yarar yok</td><td>3: Yarar yok</td></tr>" +
          "<tr><td>C2</td><td>3: Zarar</td><td>2b</td><td>2b</td><td>3: Yarar yok</td></tr>" +
          "<tr><td>C3</td><td>2b</td><td>2b</td><td>2b</td><td>3: Yarar yok</td></tr>" +
          "<tr><td>D1–D2</td><td>2b</td><td>2b</td><td>2b</td><td>2b</td></tr>" +
          "<tr><td>E1</td><td>2a</td><td>2a</td><td>2a</td><td>2a</td></tr>" +
          "<tr><td>E2</td><td>2a</td><td>Uygulanmaz</td><td>Uygulanmaz</td><td>3: Yarar yok (mekanik destek yoksa)</td></tr>" +
          "</tbody></table>"
        },
        { h: "Acil serviste [öneri tabloları]", items: [
          "C1–E1'de parenteral seçim LMWH (UFH'ye tercih); oral seçim DOAK (VKA'ya tercih). Sınıf 1.",
          "D2–E2'de vazopresör ve/veya inotrop (1). Norepinefrin ilk seçenek; normotansif şokta (D2) ilk ajan dobutamin olabilir.",
          "D1–D2'de preload düşük görünüyorsa küçük sıvı bolusu (≤500 mL) düşünülebilir (2b); büyük hacim RV'yi bozar.",
          "Entübasyon şartsa vazopresör ve ECMO hazırlığıyla yapılır.",
          "C–E'de PERT önerilir (1). E2'de VA-ECMO makul (2a).",
          "Antikoagüle hastaya rutin IVC filtresi zararlı (3: Zarar).",
          "E hastası stabilize edilmeden başka merkeze transfer edilmez (3: Zarar).",
          "Alteplaz 100 mg, 2 saatte en sık kullanılan rejim; düşük doz sistemik litik kanamayı azaltmak için düşünülebilir (2b)."
        ]},
        { h: "Tuzaklar", items: [
          "Troponin yüksekliği tek başına tromboliz endikasyonu değil; C2'de sistemik litik zararlı.",
          "C2 = RV anormal <b>veya</b> biyobelirteç; \"RV disfonksiyonu var\" diye kısaltmak yanlış.",
          "SKB normal ama laktat yüksek ve böbrek bozuluyorsa hasta D2'dir.",
          "Antifosfolipid sendromunda VKA; gebelikte LMWH/UFH (DOAK ve varfarin zararlı)."
        ]}
      ]
    },

    {
      id: "aort",
      title: "Aort diseksiyonu: ADD-RS ile dışlama",
      cat: "kardiyo",
      src: "G06",
      tags: "aort diseksiyonu aad akut aort sendromu add-rs d-dimer focus pocus bt anjiyo göğüs ağrısı sırt ağrısı nabız farkı",
      lead: "Düşük riskli hastada (ADD-RS ≤1) yüksek duyarlıklı D-dimer &lt;500 ng/mL FEU ise ileri görüntüleme olmadan dışlanabilir.",
      calc: ["addrs"],
      sections: [
        { h: "Öneriler", items: [
          "<b>Level B:</b> ADD-RS ≤1 ve yüksek duyarlıklı D-dimer &lt;500 ng/mL FEU olan erişkinde akut aort diseksiyonu BTA, MR veya TEE olmadan dışlanabilir.",
          "<b>Level C:</b> ADD-RS ≤1 olan hastada odaklı kardiyak POCUS ikincil risk aracı olarak kullanılabilir. Eğitimli hekim doğrudan bulgu görürse D-dimer atlanıp doğrudan ileri görüntüleme yapılmalı.",
          "<b>ADD-RS ≥2 (yüksek risk):</b> doğrudan BT anjiyografi."
        ]},
        { h: "ADD-RS maddeleri (her biri 1 puan)", items: [
          "<b>Yüksek riskli durum:</b> Marfan sendromu, ailede aort hastalığı, bilinen aort kapak hastalığı, yakın zamanda aort girişimi, bilinen torasik aort anevrizması.",
          "<b>Yüksek riskli ağrı:</b> göğüs, sırt veya karın ağrısı; ani başlangıçlı, şiddetli ya da yırtılır tarzda.",
          "<b>Yüksek riskli muayene:</b> perfüzyon defisiti (nabız farkı, sistolik basınç farkı, ağrıyla birlikte fokal nörolojik defisit), ağrıyla birlikte yeni aort yetmezliği üfürümü, hipotansiyon veya şok."
        ]},
        { h: "POCUS bulguları", items: [
          "<b>Doğrudan:</b> iki lümeni ayıran intimal flep, intramural hematom (&gt;5 mm hilal şeklinde duvar kalınlaşması), penetran aort ülseri.",
          "<b>Dolaylı:</b> torasik aort genişlemesi (≥4 cm), perikardiyal efüzyon veya tamponad, renkli Doppler'de aort yetmezliği."
        ]},
        { h: "Akılda tut", items: [
          "\"Yırtılır\" ağrı az görülür; hastaların yaklaşık üçte biri göğüs ağrısız gelir, nabız defisiti azınlıkta.",
          "Tablo inme, AKS ve PE ile örtüşür; kaçırma oranı yüksek.",
          "D-dimer'i aort diseksiyonu düşünülmeyen hastalarda gelişigüzel istemek gereksiz tetkik getirir."
        ]}
      ]
    }
  ],

  calcs: [
    { id: "spesi", title: "sPESI", cat: "skor", src: "G05", tags: "spesi pesi pulmoner emboli şiddet skoru", desc: "Basitleştirilmiş PE şiddet indeksi. 0 = düşük şiddet (Kategori B için)." },
    { id: "pe-kategori", title: "PE kategorisi (AHA/ACC 2026)", cat: "skor", src: "G05", tags: "pe kategori aha acc 2026 c1 c2 c3 d1 d2 e1 e2 tromboliz", desc: "Bulguları seç, kategori ve ileri tedavi önerisi çıksın." },
    { id: "addrs", title: "ADD-RS", cat: "skor", src: "G06", tags: "add-rs aort diseksiyonu d-dimer", desc: "Aort diseksiyonu risk skoru ve sonraki adım." },
    { id: "perikardit-tani", title: "Perikardit tanı sınıfı", cat: "skor", src: "E03", tags: "perikardit tanı kesin olası", desc: "Klinik tablo + ek kriter sayısı." },
    { id: "perikardit-doz", title: "Perikardit ilk tedavi dozları", cat: "skor", src: "E03", tags: "kolşisin kolsisin prednizon doz kilo", desc: "Kilo ve böbrek durumuna göre kolşisin ve prednizon." }
  ],

  /* Klasörde olup henüz karta dönüşmemiş kaynaklar (sıradaki işler) */
  queue: [
    "G01_AHA-ACC_ChestPain_2021.pdf", "G02_ACC_ECDP_2022.pdf", "G03_ACC-AHA_ACS_2025.pdf", "E01_ESC_ACS_2023.pdf",
    "G04_UDMI5_2026.pdf", "E02_ESC_Aortic_2024.pdf", "G07_ACC-AHA_Aortic_2022.pdf", "G08_ATLS11.pdf",
    "G09_BTS_Pleural_2023.pdf", "G10_WSES_Esophageal_2019.pdf", "G11_FoCUS_2014.pdf"
  ]
};
