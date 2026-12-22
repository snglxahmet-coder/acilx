/* AcilX içerik verisi.
   Kural: tıbbi içerik yalnızca Ahmet'in Google Drive kılavuz klasöründeki PDF'lerden alınır.
   Her kartın "src" alanı kaynak dosyayı, köşeli parantezler kılavuzdaki tablo/şekil/bölümü gösterir.
   Son kontrol: 19 Aralık 2026. */
window.ACILX = {
  version: "0.2.0",
  checked: "21 Aralık 2026",

  sources: {
    E03: { name: "2025 ESC Miyokardit ve Perikardit Kılavuzu", file: "E03_ESC_MyoPericarditis_2025.pdf", ref: "Eur Heart J 2025;46(40):3952" },
    G05: { name: "2026 AHA/ACC Akut Pulmoner Emboli Kılavuzu", file: "G05_AHA-ACC_PE_2026.pdf", ref: "Circulation 2026;153:e977–e1051" },
    G05b: { name: "2026 PE kılavuzu: acil hekimi için 8 mesaj", file: "G05b_PE_2026_EDsummary.pdf", ref: "AHA, Şubat 2026" },
    G06: { name: "ACEP 2025 Klinik Politika: Akut Aort Diseksiyonu", file: "G06_ACEP_AorticDissection_2025.pdf", ref: "Ann Emerg Med 2025;86(1)" },
    G03: { name: "2025 ACC/AHA Akut Koroner Sendrom Kılavuzu", file: "G03_ACC-AHA_ACS_2025.pdf", ref: "Circulation 2025;151:e771–e862" },
    G01: { name: "2021 AHA/ACC Göğüs Ağrısı Kılavuzu", file: "G01_AHA-ACC_ChestPain_2021.pdf", ref: "Circulation 2021;144:e368–e454" },
    W25m: { name: "WHO 2025 menenjit pratik el kitabı", file: "02b_WHO_2025_Menenjit_Pratik_El_Kitabi.pdf", ref: "WHO, 2025 (ISBN 978-92-4-012102-7)", year: 2025 },
    W25: { name: "WHO 2025 menenjit tanı, tedavi ve bakım kılavuzu", file: "02a_WHO_2025_Menenjit_Kilavuzu.pdf", ref: "WHO, 2025 (ISBN 978-92-4-010804-2)", year: 2025 },
    N24: { name: "NICE NG240: bakteriyel menenjit ve meningokok hastalığı", file: "01_NICE_NG240_2024_Bakteriyel_Menenjit_Meningokok.pdf", ref: "NICE, 19 Mart 2024", year: 2024 },
    ABN12: { name: "ABN/BIA yetişkin viral ensefalit kılavuzu (özet belge)", file: "06b_UK_2012_Viral_Ensefalit_Encephalitis_Society_Ozet.pdf", ref: "J Infect 2012;64:347 (Ulusal Ensefalit Grubu özeti)", year: 2012 },
    W22: { name: "WHO 2022 kriptokok hastalığı kılavuzu", file: "07a_WHO_2022_Kriptokok_Kilavuzu.pdf", ref: "WHO, 2022", year: 2022 },
    ESCM24: { name: "ESCMID 2024 beyin apsesi kılavuzu", file: "04_ESCMID_2024_Beyin_Apsesi_Bodilsen.pdf", ref: "Clin Microbiol Infect 2024;30:66–89 (düzeltme: 2024;30:698)", year: 2024 },
    IDSA17: { name: "IDSA 2017 sağlık hizmeti ilişkili ventrikülit ve menenjit kılavuzu", file: "05_IDSA_2017_Saglik_Hizmeti_Iliskili_Ventrikulit_Menenjit.pdf", ref: "Clin Infect Dis 2017;64:e34–e65", year: 2017 },
    ESC19: { name: "2019 ESC akut pulmoner emboli kılavuzu", file: "08_ESC_2019_Akut_Pulmoner_Emboli.pdf", ref: "Eur Heart J 2020;41:543–603", year: 2019 }
  },

  cats: [
    { id: "kardiyo", name: "Kardiyoloji", hint: "Göğüs ağrısı, AKS, perikardit" },
    { id: "kvc", name: "KVC", hint: "Aort diseksiyonu" },
    { id: "pulmoner", name: "Pulmoner", hint: "Pulmoner emboli" },
    { id: "resus", name: "Resüsitasyon", hint: "Şok, tamponad" },
    { id: "enf", name: "Enfeksiyon", hint: "Menenjit, ensefalit" },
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
      id: "sss-enf",
      title: "SSS enfeksiyonları: menenjit, ensefalit, beyin apsesi",
      cat: "enf",
      src: "W25m",
      src2: "N24",
      checked: "21 Aralık 2026",
      tags: "menenjit meningokok pnömokok listeria ensefalit hsv herpes asiklovir seftriakson ampisilin amoksisilin vankomisin deksametazon lomber ponksiyon lp bos beyin omurilik sıvısı bt profilaksi siprofloksasin rifampisin tüberküloz tb kriptokok amfoterisin flusitozin flukonazol sss enfeksiyonu beyin apsesi metronidazol ventrikülit şant eksternal ventriküler dren evd nöroşirürji sefepim meropenem",
      lead: "Bakteriyel menenjit şüphesinde kan kültürünü al ve antibiyotiği ilk saatte başlat. BT ya da LP için antibiyotik ve deksametazon bekletilmez.",
      sections: [
        { h: "30 saniyede", items: [
          "IV antibiyotik şüphe anında, hastaneye gelişten sonraki <b>1 saat içinde</b> (kan örneği ve güvenliyse LP sonrası). [N24 1.6.3]",
          "LP güvenliyse ve antibiyotiği belirgin geciktirmeyecekse antibiyotikten önce yapılır; yapılamıyorsa antibiyotik beklemez. [N24 1.4.9, 1.6.2]",
          "<b>LP öncesi rutin BT yok.</b> BT gerekenler: yer kaplayan lezyon riski, yeni fokal nörolojik bulgu (nöbet ve postür dahil), anormal pupil yanıtı, GKS ≤9 ya da ilerleyen bilinç kaybı. Önce kan, antibiyotik ve stabilizasyon, sonra görüntüleme. [N24 1.4.6–1.4.8]",
          "LP yapılmaz: yaygın ya da hızla yayılan purpura, girişim yerinde enfeksiyon, yukarıdaki kafa içi basınç bulguları. Havayolu, solunum, şok, kontrolsüz nöbet ve kanama riski önce düzeltilir. [N24 1.4.11–1.4.12]",
          "LP'den hemen önce kan şekeri ölçülür (BOS/kan glukoz oranı için). [N24 1.4.13]",
          "HSV ensefaliti kuvvetle düşünülmüyorsa rutin asiklovir verilmez. [N24 1.6.7]"
        ]},
        { h: "Ampirik tedavi: erişkin dozları [Şekil 12, Tablo 11]", html:
          "<table class='stack'><thead><tr><th>İlaç</th><th>Erişkin (çocuk)</th><th>Ne zaman</th></tr></thead><tbody>" +
          "<tr><td>Seftriakson IV</td><td>2 g, 12 saatte bir (50 mg/kg)</td><td>Tüm şüpheli bakteriyel menenjit</td></tr>" +
          "<tr><td>ya da Sefotaksim IV</td><td>2 g, 4–6 saatte bir (50 mg/kg)</td><td>Seftriakson yerine</td></tr>" +
          "<tr><td>+ Deksametazon IV</td><td>10 mg, 6 saatte bir (0,15 mg/kg, en çok 10 mg)</td><td>Bakteriyel menenjit kuvvetle düşünülüyorsa, ilk antibiyotik dozuyla</td></tr>" +
          "<tr><td>+ Ampisilin ya da amoksisilin IV</td><td>2 g, 4 saatte bir (50 mg/kg)</td><td>≥1 Listeria risk faktörü</td></tr>" +
          "<tr><td>+ Vankomisin IV</td><td>15–20 mg/kg, 8–12 saatte bir (çocukta 6–8 saatte bir)</td><td>Pnömokokta penisilin ya da 3. kuşak direncinin yüksek olduğu bölgeler</td></tr>" +
          "</tbody></table>" +
          "<p><b>Listeria risk faktörleri [W25]:</b> &gt;60 yaş, gebelik, immünsüpresif tedavi, organ nakli, malignite, ileri HIV, diyabet, son dönem böbrek hastalığı, siroz, alkol kullanım bozukluğu.</p>" +
          "<p>Dozlar normal böbrek ve karaciğer işlevi içindir. Seftriakson kalsiyum içeren solüsyonlarla geçimsizdir. [Tablo 11; N24 1.6]</p>"
        },
        { h: "Deksametazon [N24 1.8; Bölüm 7.5]", items: [
          "3 aydan büyük, kuvvetle şüpheli ya da kesin bakteriyel menenjitte IV deksametazon. [N24 1.8.1]",
          "İlk antibiyotik dozuyla ya da hemen öncesinde; antibiyotik deksametazon için bekletilmez. Antibiyotikten sonra <b>12 saatten az</b> geçtiyse hemen ver; 12 saati aştıysa enfeksiyon uzmanıyla karar ver. [N24 1.8.5]",
          "Pnömokok ya da Hib çıkarsa devam, <b>en çok 4 gün</b>. Diğer etkenlerde ve BOS bakteriyel menenjite uymuyorsa kes. [N24 1.8.3; Bölüm 7.5]",
          "Meningokok hastalığında rutin steroid yok; yüksek doz vazoaktife yanıtsız meningokoksik septik şokta düşük doz replasman düşünülebilir. [N24 1.8.6–1.8.7]",
          "Serebral sıtma dışlanmadıysa ya da kriptokok menenjiti olası ise (ileri HIV) steroid verilmez. [Şekil 12 dipnotu]"
        ]},
        { h: "Etkene göre tedavi süresi [Tablo 10; N24 1.6]", html:
          "<table class='stack'><thead><tr><th>Etken</th><th>WHO 2025</th><th>NICE 2024</th></tr></thead><tbody>" +
          "<tr><td>S. pneumoniae</td><td>10–14 gün</td><td>10 gün</td></tr>" +
          "<tr><td>N. meningitidis</td><td>5–7 gün</td><td>5 gün</td></tr>" +
          "<tr><td>H. influenzae</td><td>7–10 gün</td><td>7 gün; iyileşmediyse 10</td></tr>" +
          "<tr><td>S. agalactiae (GBS)</td><td>14–21 gün</td><td>14 gün</td></tr>" +
          "<tr><td>L. monocytogenes</td><td>21 gün (ampisilin, amoksisilin ya da penisilin G)</td><td>21 gün amoksisilin ya da ampisilin; ilk 7 gün ko-trimoksazol eklemek için uzmana danış</td></tr>" +
          "<tr><td>Gram negatif basil</td><td>14–21 gün</td><td>21 gün</td></tr>" +
          "<tr><td>Etken bulunamadı</td><td>7 gün (klinik iyileşme varsa)</td><td>10 gün (BOS bakteriyel, kültür ve PCR negatif) [N24 1.6.9]</td></tr>" +
          "</tbody></table>"
        },
        { h: "BOS yorumu [Şekil 5]", html:
          "<table class='stack'><thead><tr><th>Bulgu</th><th>Bakteriyel</th><th>Viral</th><th>Tüberküloz</th><th>Kriptokok (HIV)</th></tr></thead><tbody>" +
          "<tr><td>Açılış basıncı (normal 8–20 cmH2O)</td><td>↑/↑↑</td><td>N/↑</td><td>↑/↑↑</td><td>↑↑</td></tr>" +
          "<tr><td>Hücre (normal &lt;5/mm³)</td><td>↑↑, nötrofil</td><td>↑/↑↑, lenfosit</td><td>↑/↑↑, lenfosit</td><td>N/↑, lenfosit</td></tr>" +
          "<tr><td>BOS/kan glukozu (normal 0,4–0,7)</td><td>↓↓</td><td>Normal</td><td>↓/↓↓</td><td>N/↓</td></tr>" +
          "<tr><td>Protein (normal 0,15–0,45 g/L)</td><td>↑↑</td><td>N/↑</td><td>↑/↑↑</td><td>N/↑</td></tr>" +
          "</tbody></table>" +
          "<p>Önceden başlanan antibiyotik BOS testlerinin tanı değerini düşürür; yenidoğan, HIV ve yaşlıda bulgular silikleşir.</p>"
        },
        { h: "Meningokok temaslı profilaksisi [Bölüm 8.2, Tablo 14]", items: [
          "<b>Yakın temaslı:</b> hastanın belirtilerinden önceki 7 gün ile etkili tedavinin ilk 24 saati arasında &gt;8 saat, &lt;1 m yakın temas ya da ağız salgısına doğrudan maruziyet (öpüşme, ağızdan ağıza solunum, endotrakeal entübasyon).",
          "<b>Seftriakson</b> 250 mg IM tek doz (çocuk ve yenidoğan 125 mg) ya da <b>siprofloksasin</b> 500 mg PO tek doz (çocuk 20 mg/kg, en çok 500 mg; yenidoğanda verilmez).",
          "Gebede siprofloksasin yerine seftriakson.",
          "İkisi kullanılamıyorsa rifampisin 600 mg PO, 12 saatte bir, 2 gün (çocuk 10 mg/kg, yenidoğan 5 mg/kg).",
          "Olabildiğince erken; maruziyetten 14 günden sonra yararı yok denecek kadar azdır."
        ]},
        { h: "HSV ensefaliti [ABN/BIA 2012 özeti]", items: [
          "Şüphede mümkün olan en kısa sürede LP. Beyin kayması düşündüren kontrendikasyon varsa önce BT; BT gerekmiyorsa LP'den sonra BT ya da MR. Antikoagüle hastada LP öncesi tersine çevir.",
          "<b>Asiklovir IV 10 mg/kg, günde 3 kez:</b> BOS ya da görüntüleme viral ensefaliti düşündürüyorsa, sonuçlar gecikecekse <b>kabulden sonra 6 saat içinde</b>, hasta kötüleşiyorsa hemen. İlk BOS normal olsa da şüphe sürüyorsa başla. Böbrek yetmezliğinde doz azalt.",
          "Kanıtlanmış HSV ensefalitinde 14–21 gün IV; sonunda LP ile PCR negatifliğini göster. İmmünsüprese hastada en az 21 gün.",
          "Kesmek için: başka tanı konduysa ya da 24–48 saat arayla iki negatif PCR ve MR HSV'ye özgü değilse ya da belirtilerden 72 saatten sonra bir negatif PCR, bilinç normal, MR normal ve BOS lökositi &lt;5/mm³ ise.",
          "Rutin kortikosteroid yok. VZV ensefalitinde asiklovir 10–15 mg/kg günde 3 kez."
        ]},
        { h: "Tüberküloz ve kriptokok menenjiti [Bölüm 7.8, Şekil 13; W22]", items: [
          "<b>TB menenjiti (erişkin):</b> 2 ay izoniazid, rifampisin, pirazinamid, etambutol; ardından 7–10 ay izoniazid ve rifampisin (toplam 9–12 ay). Deksametazon 0,4 mg/kg/gün, 6–8 haftada her hafta azaltılarak. [Bölüm 7.8]",
          "<b>Kriptokok menenjiti (ileri HIV) indüksiyonu:</b> lipozomal amfoterisin B 10 mg/kg tek doz + 14 gün flusitozin 25 mg/kg 6 saatte bir + flukonazol 1200 mg/gün. Sonra flukonazol 400–800 mg/gün 8 hafta, ardından 200 mg/gün. [Şekil 13]",
          "Kriptokokta açılış basıncını ölç; ≥25 cmH2O artmış sayılır. Terapötik LP ile &lt;20 cmH2O'ya ya da çok yüksekse yarıya indir (genelde 20–30 mL). Rutin steroid önerilmez. [W22]"
        ]},
        { h: "Beyin apsesi [ESCM24]", items: [
          "Görüntüleme: DWI/ADC ve kontrastlı T1 içeren <b>beyin MR</b> (güçlü). MR yoksa kontrastlı BT. [Soru 1]",
          "Ağır hastalık yoksa (sepsis, rüptür riski, herniasyon tehdidi yok) ve cerrahi makul sürede, tercihen radyolojik tanıdan sonraki <b>24 saat içinde</b> yapılabilecekse antimikrobiyal aspirasyon ya da eksizyona kadar bekletilebilir (koşullu). Ağır hastada beklenmez. [Soru 2]",
          "Mümkün olan her hastada en kısa sürede nöroşirürjik aspirasyon ya da eksizyon (güçlü; toksoplazmoz hariç). [Soru 4]",
          "<b>Toplumdan edinilmiş:</b> 3. kuşak sefalosporin + metronidazol (güçlü). Alternatif meropenem. Kronik süpüratif otitte psödomonas riski için seftazidim düşün. [Tablo 4]",
          "<b>Ağır immünsüpresyon</b> (organ nakli, aktif kemoterapi ya da biyolojik tedavi, hematolojik malignite): yukarıdakine vorikonazol + TMP-SMX eklenir (koşullu). [Tablo 4]",
          "<b>Nöroşirürji sonrası:</b> meropenem + vankomisin ya da linezolid (koşullu). [Tablo 4]",
          "Süre: aspire edilen ya da konservatif izlenen apsede toplam 6–8 hafta IV; eksizyon yapıldıysa 4 hafta düşünülebilir. 6 hafta IV sonrası rutin oral konsolidasyon önerilmez. [Soru 6, 8]",
          "Perifokal ödeme bağlı ağır bulgu ya da herniasyon tehdidinde kortikosteroid (güçlü). Rutin antiepileptik profilaksisi önerilmez (koşullu). [Soru 9, 10]",
          "Dozlar kılavuzun ek tablosunda (Tablo S10); bu ek klasörde yok, karta doz yazılmadı."
        ]},
        { h: "Şant, dren ve nöroşirürji sonrası ventrikülit ve menenjit [IDSA17]", items: [
          "Kuşku: yakın zamanda travma ya da nöroşirürji sonrası yeni baş ağrısı, ateş, meningeal irritasyon, nöbet ya da bilinç bozulması (güçlü). Eksternal drende yeni ya da kötüleşen bilinç bozukluğu enfeksiyon düşündürür. [Öneri 8, 10]",
          "BOS hücre, glukoz ve protein enfeksiyonu güvenle gösteremez ya da dışlayamaz; negatif Gram boyası enfeksiyonu dışlamaz. BOS kültürü tanının temelidir; ilk kültür negatifse en az 10 gün bekletilir. [Öneri 13–17]",
          "Ventriküloatriyal şantta kan kültürü önerilir. Nörogörüntüleme önerilir; tercih gadolinyumlu ve difüzyonlu MR. VP şant ve karın bulgusunda batın USG ya da BT. [Öneri 20, 34–36]",
          "<b>Ampirik:</b> vankomisin + antipsödomonal beta-laktam (sefepim, seftazidim ya da meropenem), seçim yerel duyarlılığa göre (güçlü). Ağır erişkinde aralıklı dozda vankomisin çukur düzeyi 15–20 µg/mL. Beta-laktam anafilaksisi ve meropenem kullanılamıyorsa gram negatif için aztreonam ya da siprofloksasin. [Öneri 37–39]",
          "Erişkin günlük doz (aralık, saat), normal böbrek ve karaciğer: vankomisin 30–60 mg/kg (8–12); sefepim 6 g (8); seftazidim 6 g (8); meropenem 6 g (8). [Tablo 2]",
          "Enfekte şant tamamen çıkarılır, yerine eksternal ventriküler dren konur ve IV tedavi verilir (güçlü). Enfekte dren de çıkarılır. [Öneri 62–63]"
        ]}
      ]
    },

    {
      id: "pe",
      title: "Pulmoner emboli: kategoriler ve acil yönetim",
      cat: "pulmoner",
      src: "G05",
      src2: "G05b",
      tags: "pulmoner emboli pte pe tromboliz streptokinaz ürokinaz kontrendikasyon hızlı rejim arrest alteplaz tenekteplaz antikoagülan lmwh doak d-dimer kategori spesi pesi hestia bova pert ecmo şok laktat esc 2019 orta-yüksek orta-düşük masif submasif norepinefrin hfnc clot-in-transit kateter",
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
        { h: "ESC 2019 ile karşılaştırma [Tablo 5]", html:
          "<table class='stack'><thead><tr><th>ESC 2019</th><th>Tanım</th></tr></thead><tbody>" +
          "<tr><td>Düşük</td><td>Skor yüksek değil (PESI I–II veya sPESI 0) ve görüntülemede RV normal</td></tr>" +
          "<tr><td>Orta-düşük</td><td>Skor yüksek (PESI III–IV veya sPESI ≥1); troponin ve RV disfonksiyonundan <b>hiçbiri ya da yalnız biri</b> pozitif</td></tr>" +
          "<tr><td>Orta-yüksek</td><td>Skor yüksek; troponin <b>ve</b> görüntülemede RV disfonksiyonu birlikte pozitif</td></tr>" +
          "<tr><td>Yüksek</td><td>Hemodinamik instabilite</td></tr>" +
          "</tbody></table>" +
          "<p>İki sistem birebir örtüşmez. ESC orta-yüksek için troponin ve RV birlikte gerekir; AHA C3 için RV anormalliği + troponin <b>veya</b> BNP yeter. RV anormal, troponin normal, BNP yüksek hasta ESC'de orta-düşük, AHA'da C3'tür.</p>" +
          "<p>Normal SKB ile hipoperfüzyon (laktat yüksek, AKI) ESC'de yüksek risk tanımına girmez; AHA'da D2'dir.</p>"
        },
        { h: "ESC 2019: trombolitik rejim ve kontrendikasyonlar [ESC19 Tablo 10]", html:
          "<table class='stack'><thead><tr><th>İlaç</th><th>Rejim</th></tr></thead><tbody>" +
          "<tr><td>rtPA (alteplaz)</td><td>100 mg, 2 saatte</td></tr>" +
          "<tr><td>rtPA hızlı rejim</td><td>0,6 mg/kg, 15 dakikada (en çok 50 mg). Resmi onaylı değil; kardiyak arrest gibi aşırı hemodinamik instabilitede kullanılır.</td></tr>" +
          "<tr><td>Streptokinaz</td><td>250 000 IU yükleme 30 dk, sonra 100 000 IU/sa 12–24 saat. Hızlı: 1,5 milyon IU 2 saatte</td></tr>" +
          "<tr><td>Ürokinaz</td><td>4400 IU/kg yükleme 10 dk, sonra 4400 IU/kg/sa 12–24 saat. Hızlı: 3 milyon IU 2 saatte</td></tr>" +
          "</tbody></table>" +
          "<p><b>Mutlak kontrendikasyon:</b> hemorajik inme ya da kaynağı bilinmeyen inme öyküsü; son 6 ayda iskemik inme; SSS neoplazmı; son 3 haftada majör travma, cerrahi ya da kafa travması; kanama diyatezi; aktif kanama.</p>" +
          "<p><b>Göreceli kontrendikasyon:</b> son 6 ayda TİA; oral antikoagülan; gebelik ya da doğum sonrası ilk hafta; basılamayan ponksiyon yeri; travmatik resüsitasyon; refrakter hipertansiyon (SKB &gt;180 mmHg); ileri karaciğer hastalığı; enfektif endokardit; aktif peptik ülser.</p>" +
          "<p>Alteplaz infüzyonu sırasında UFH sürdürülebilir; streptokinaz ve ürokinaz infüzyonunda kesilir. Tenekteplaz, reteplaz ve desmoteplaz PE için onaylı değil. [Bölüm 6.3.1]</p>" +
          "<p>ESC 2019 önerileri: yüksek riskte sistemik tromboliz (I B); tromboliz kontrendike ya da başarısızsa cerrahi embolektomi (I C) ya da kateter tedavisi (IIa C). Antikoagülan altında hemodinamik bozulmada kurtarma trombolizi (I B). Orta ve düşük riskte rutin primer sistemik tromboliz önerilmez (III B). [Bölüm 6.6–6.7]</p>" +
          "<p>PE'ye bağlı olduğu düşünülen arrestte tromboliz düşünülmeli; litik verildikten sonra KPR sonlandırmadan önce en az 60–90 dk sürdürülür. [Bölüm 6.1.4]</p>"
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
          "Norepinefrin ≤15 µg/dk'da PVR'yi pek etkilemez; üstünde PVR'yi artırabilir. Dozu artırmak yerine ikinci vazopresör (vazopressin, fenilefrin) eklenir. [Bölüm 4.2.2]",
          "C2–E'de inhale pulmoner vazodilatör düşünülebilir (2b). [Bölüm 4.2.2]",
          "Orta-ağır hipoksemide standart nazal kanül yerine ısıtılmış HFNC yararlı olabilir (2a). [Bölüm 4.2.3]",
          "D1–D2'de preload düşük görünüyorsa küçük sıvı bolusu (≤500 mL) düşünülebilir (2b); büyük hacim RV'yi bozar.",
          "C–E'de sedasyonla entübasyon gerekiyorsa vazopresör, inotrop ve/veya VA-ECMO hazır olmalı (1). [Bölüm 4.2.3]",
          "C3–E2'de sağ atriyum veya RV'de serbest yüzen trombüs (clot-in-transit) varsa tek başına antikoagülan yerine ileri tedavi makul (2a). [Bölüm 4.4]",
          "C3–D hastası hemodinamik olarak stabilse ileri tedavi verebilen merkeze sevk düşünülebilir (2b). [Bölüm 4.1.3]",
          "C3'te OAB &gt;80 mmHg klinik kötüleşme riskinin düşük olduğunu gösterebilir. [Bölüm 3.2.2]",
          "C–E'de PERT önerilir (1). E2'de VA-ECMO makul (2a).",
          "Antikoagüle hastaya rutin IVC filtresi zararlı (3: Zarar).",
          "E hastası stabilize edilmeden başka merkeze transfer edilmez (3: Zarar).",
          "Alteplaz 100 mg, 2 saatte en sık kullanılan rejim; düşük doz sistemik litik kanamayı azaltmak için düşünülebilir (2b). Bir çalışmada 50 mg, 100 mg ile benzer etkinlik ve daha iyi güvenlik gösterdi. [Bölüm 4.4.1]",
          "Tenekteplaz PE için FDA onaylı değil; çalışmalarda denendi. [Bölüm 4.4.1]",
          "Kateter yönlendirmeli litikte pulmoner arter başına standart doz alteplaz 5–10 mg; &lt;5 mg önerilmez (3: Yarar yok). [Bölüm 4.4.2]"
        ]},
        { h: "Tuzaklar", items: [
          "Troponin yüksekliği tek başına tromboliz endikasyonu değil; C2'de sistemik litik zararlı.",
          "C2 = RV anormal <b>veya</b> biyobelirteç; \"RV disfonksiyonu var\" diye kısaltmak yanlış.",
          "E'de sistemik litik 2a'dır, Sınıf 1 değil.",
          "SKB normal ama laktat yüksek ve böbrek bozuluyorsa hasta D2'dir.",
          "Antifosfolipid sendromunda VKA; gebelikte LMWH/UFH (DOAK ve varfarin zararlı)."
        ]}
      ]
    },

    {
      id: "aort",
      title: "Aort diseksiyonu: ADD-RS ile dışlama",
      cat: "kvc",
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
    },
    {
      id: "aks",
      title: "Akut koroner sendrom: ilk saat",
      cat: "kardiyo",
      src: "G03",
      tags: "aks akut koroner sendrom stemi nstemi nste-aks miyokard infarktüsü mi aspirin tikagrelor prasugrel klopidogrel heparin enoksaparin fondaparinuks tenekteplaz alteplaz fibrinolitik tromboliz pci oksijen nitrogliserin morfin fentanil",
      lead: "EKG 10 dakikada; STEMI'de ilk temastan balona 90 dakika, transferde 120 dakika. Aşılamıyorsa ve 12 saatten kısa sürdüyse fibrinolitik.",
      calc: ["stemi-litik"],
      sections: [
        { h: "İlk değerlendirme [Bölüm 3.1.2]", items: [
          "Şüphede <b>EKG 10 dakika içinde</b> çekilir ve yorumlanır (1).",
          "İlk EKG tanısal değilse seri EKG; özellikle şüphe yüksekse, semptom sürüyorsa ya da hasta kötüleşiyorsa (1).",
          "Troponin olabildiğince erken, tercihen <b>hs-cTn</b>. İlk değer tanısal değilse tekrar: hs-cTn'de <b>1–2 saat</b>, konvansiyonel cTn'de 3–6 saat (1)."
        ]},
        { h: "STEMI'de reperfüzyon [Bölüm 5.2, 5.3]", items: [
          "<b>PCI merkezi:</b> semptom &lt;12 saatte primer PCI; ilk tıbbi temastan cihaza ≤90 dakika (1).",
          "<b>PCI olmayan merkez:</b> ilk temastan cihaza ≤120 dakikada ulaşılabiliyorsa ya da fibrinolitik kontrendikeyse transfer (1).",
          "Semptom &lt;12 saat ve PCI gecikmesi &gt;120 dakika bekleniyorsa, kontrendikasyon yoksa <b>fibrinolitik</b> (1). Sonra rutin anjiyografi için PCI merkezine transfer.",
          "12–24 saat arası STEMI'de primer PCI veya PCI için transfer makul (2a). &gt;24 saatte süren iskemi ya da hayatı tehdit eden aritmi varsa PCI makul (2a).",
          "Kardiyojenik şokta semptom süresinden bağımsız acil revaskülarizasyon (1).",
          "Yalnızca ST çökmesinde, gerçek posterior STEMI düşünülmüyorsa fibrinolitik verilmez (3: Zarar)."
        ]},
        { h: "NSTE-AKS'de zamanlama [Bölüm 6.1]", items: [
          "Dirençli angina, hemodinamik ya da elektriksel instabilite: <b>acil invaziv strateji</b> (hastane yatışından itibaren &lt;2 saat) (1).",
          "Yüksek iskemik riskte erken invaziv (24 saat içinde) makul (2a).",
          "Anjiyografi &gt;24 saat sonra planlanıyorsa erken klopidogrel ya da tikagrelor düşünülebilir (2b)."
        ]},
        { h: "Antiplatelet dozları [Tablo 7]", html:
          "<table class='stack'><thead><tr><th>İlaç</th><th>Yükleme</th><th>İdame</th></tr></thead><tbody>" +
          "<tr><td>Aspirin</td><td>162–325 mg oral, çiğnetilerek (zaten aspirin alana da)</td><td>75–100 mg/gün</td></tr>" +
          "<tr><td>Tikagrelor</td><td>180 mg</td><td>90 mg günde 2 kez</td></tr>" +
          "<tr><td>Prasugrel (PCI yapılacak)</td><td>60 mg</td><td>10 mg/gün; &lt;60 kg veya ≥75 yaşta 5 mg</td></tr>" +
          "<tr><td>Klopidogrel</td><td>300 veya 600 mg</td><td>75 mg/gün</td></tr>" +
          "<tr><td>Klopidogrel + fibrinolitik</td><td>≤75 yaş 300 mg; &gt;75 yaş yüklemesiz 75 mg</td><td>75 mg/gün</td></tr>" +
          "</tbody></table><p>PCI yapılacak hastada tikagrelor veya prasugrel klopidogrele tercih edilir. Tikagrelorla aspirin ≤100 mg/gün.</p>"
        },
        { h: "Parenteral antikoagülan [Tablo 10]", items: [
          "<b>UFH:</b> 60 IU/kg bolus (en çok 4000 IU), 12 IU/kg/sa infüzyon (en çok 1000 IU/sa); aPTT 60–80 sn (fibrinolitikle 50–70 sn).",
          "<b>Enoksaparin:</b> 1 mg/kg SC 12 saatte bir; KrKl &lt;30'da 1 mg/kg/gün.",
          "<b>Enoksaparin + fibrinolitik:</b> &lt;75 yaş 30 mg IV bolus, 15 dk sonra 1 mg/kg SC 12 saatte bir (ilk 2 doz en çok 100 mg); ≥75 yaş bolussuz 0,75 mg/kg SC 12 saatte bir (ilk 2 doz en çok 75 mg).",
          "<b>Fondaparinuks:</b> 2,5 mg SC/gün; KrKl &lt;30'da kontrendike; PCI desteği için kullanılmaz (kateter trombozu)."
        ]},
        { h: "Fibrinolitik [Tablo 13, Tablo 14]", items: [
          "Fibrine özgü ajanlar tercih edilir. <b>Tenekteplaz</b> tek bolus, kiloya göre: &lt;60 kg 30 mg; 60–69 kg 35 mg; 70–79 kg 40 mg; 80–89 kg 45 mg; ≥90 kg 50 mg.",
          "<b>Alteplaz</b> (90 dk): ≥67 kg 15 mg bolus + 30 dakikada 50 mg + 60 dakikada 35 mg. &lt;67 kg 15 mg bolus + 0,75 mg/kg (en çok 50 mg) 30 dakikada + 0,5 mg/kg (en çok 35 mg) 60 dakikada.",
          "<b>Reteplaz:</b> 30 dakika arayla iki 10 ünite IV bolus.",
          "<b>Mutlak kontrendikasyon:</b> herhangi bir İKK öyküsü; yapısal serebrovasküler lezyon; intrakraniyal malignite; 3 ayda iskemik inme (4,5 saat içindeki akut inme hariç); aort diseksiyonu şüphesi; aktif kanama veya kanama diyatezi (menstrüasyon hariç); 3 ayda ciddi kapalı kafa veya yüz travması; 2 ayda intrakraniyal veya intraspinal cerrahi; tedaviye yanıtsız ağır hipertansiyon (SKB &gt;180 veya DKB &gt;110).",
          "<b>Göreceli:</b> kronik kötü kontrollü hipertansiyon, başvuruda SKB &gt;180 veya DKB &gt;110, &gt;3 ay önce iskemik inme, demans, travmatik veya &gt;10 dk KPR, 3 haftada majör cerrahi, 2–4 haftada iç kanama, bası yapılamayan damar girişi, gebelik, aktif peptik ülser, oral antikoagülan."
        ]},
        { h: "Destek tedavisi [Bölüm 4.1, 4.2, Tablo 6]", items: [
          "SpO2 &lt;%90 ise oksijen ile ≥%90 hedeflenir (1). <b>SpO2 ≥%90'da rutin oksijen önerilmez</b> (3: Yarar yok).",
          "<b>Nitrogliserin SL</b> 0,3–0,4 mg, 5 dakikada bir, en çok 3 doz; SKB ≥90 olmalı. IV 10 µg/dk ile başla, titre et.",
          "Nitrat verme: sağ ventrikül infarktı şüphesi, SKB &lt;90 ya da bazalden &gt;30 mmHg düşüş; son 24 saatte sildenafil/vardenafil, 48 saatte tadalafil, 12 saatte avanafil.",
          "Dirençli ağrıda <b>morfin</b> 2–4 mg IV (5–15 dakikada tekrar, toplam 10 mg'a kadar) veya <b>fentanil</b> 25–50 µg IV (100 µg'a kadar). Oral P2Y12 etkisini geciktirebilir.",
          "Aspirin dışı NSAİİ'den kaçın (artmış MACE)."
        ]},
        { h: "Arrest sonrası [Bölüm 3.2]", items: [
          "ROSC sonrası STEMI'de uyanık ya da iyi prognozlu komadaki hastaya primer PCI (1).",
          "Komada, kötü prognozlu ve STEMI'li hastada bireysel karar (2b).",
          "Komada, stabil ve STEMI'siz hastada <b>acil anjiyografi önerilmez</b> (3: Yarar yok)."
        ]}
      ]
    },

    {
      id: "gogus-agrisi",
      title: "Göğüs ağrısına yaklaşım",
      cat: "kardiyo",
      src: "G01",
      src2: "G03",
      tags: "göğüs ağrısı angina heart skoru edacs adapt timi hs-troponin düşük risk taburcu ayırıcı tanı",
      lead: "Önce hayatı tehdit eden nedeni bul ya da dışla; sonra yapılandırılmış bir yolakla düşük riski tanımla.",
      sections: [
        { h: "On ana mesajdan acile dair olanlar", items: [
          "Göğüs ağrısı yalnız göğüste değil: göğüs, omuz, kol, boyun, sırt, üst karın veya çenede baskı, sıkışma, rahatsızlık; nefes darlığı ve halsizlik de angina eşdeğeri.",
          "Biyobelirteç tanısında <b>yüksek duyarlıklı troponin</b> tercih edilir.",
          "Kadınlarda bulantı ve nefes darlığı gibi eşlik eden semptomlar daha sık, ama baskın semptom yine göğüs ağrısı.",
          "“Atipik” yerine “kardiyak olmayan” de; atipik yanıltıcı bir tanımdır.",
          "Düşük riskli hastada acil koroner test gerekmez; risk yapılandırılmış yolakla belirlenir."
        ]},
        { h: "Düşük risk tanımı (&lt;%1 30 günlük ölüm/MACE) [Tablo 8]", items: [
          "<b>Tek hs-cTn:</b> başvuruda hs-cTn saptama sınırının ya da “çok düşük” eşiğin altında ve semptom en az 3 saattir var.",
          "<b>hs-cTn + delta:</b> 0. saat değeri ve 1 ya da 2 saatlik değişim, ikisi de assay'in “düşük” eşiğinin altında.",
          "<b>HEART yolağı:</b> HEART skoru ≤3 ve başlangıç ile seri troponin 99. persentilin altında.",
          "<b>EDACS</b> ≤16, <b>ADAPT</b> TIMI 0 (mADAPT TIMI 0/1), her biri seri troponin 99. persentilin altında."
        ]},
        { h: "Troponin tekrarı", items: [
          "2021 göğüs ağrısı kılavuzu: hs-cTn 1–3 saat, konvansiyonel cTn 3–6 saat sonra.",
          "2025 AKS kılavuzu bu aralığı hs-cTn için <b>1–2 saat</b> olarak güncelledi; yenisini esas al."
        ]},
        { h: "Muayenede ipuçları [Tablo 4]", items: [
          "<b>AKS:</b> terleme, takipne, taşikardi, hipotansiyon, raller, S3, MY üfürümü; komplike olmayan olguda muayene normal olabilir.",
          "<b>PE:</b> taşikardi + dispne hastaların %90'ından fazlasında; inspirasyonla ağrı.",
          "<b>Aort diseksiyonu:</b> şiddetli ani ağrı + nabız farkı + grafide geniş mediasten birlikteyse olasılık %80'in üstünde; nabız farkı hastaların %30'unda.",
          "<b>Özofagus rüptürü:</b> kusma, cilt altı amfizem, pnömotoraks.",
          "<b>Perikardit:</b> ateş, plöritik ve sırtüstü artan ağrı, frotman."
        ]}
      ]
    }
  ],

  calcs: [
    { id: "spesi", title: "sPESI", cat: "skor", src: "G05", tags: "spesi pesi pulmoner emboli şiddet skoru", desc: "Basitleştirilmiş PE şiddet indeksi. 0 = düşük şiddet (Kategori B için)." },
    { id: "pe-kategori", title: "PE kategorisi (AHA/ACC 2026)", cat: "skor", src: "G05", tags: "pe kategori aha acc 2026 c1 c2 c3 d1 d2 e1 e2 tromboliz", desc: "Bulguları seç, kategori ve ileri tedavi önerisi çıksın." },
    { id: "addrs", title: "ADD-RS", cat: "skor", src: "G06", tags: "add-rs aort diseksiyonu d-dimer", desc: "Aort diseksiyonu risk skoru ve sonraki adım." },
    { id: "perikardit-tani", title: "Perikardit tanı sınıfı", cat: "skor", src: "E03", tags: "perikardit tanı kesin olası", desc: "Klinik tablo + ek kriter sayısı." },
    { id: "stemi-litik", title: "STEMI fibrinolitik ve antikoagülan dozu", cat: "skor", src: "G03", tags: "tenekteplaz alteplaz enoksaparin klopidogrel fibrinolitik doz stemi", desc: "Kilo ve yaşa göre tenekteplaz, alteplaz, enoksaparin ve klopidogrel." },
    { id: "perikardit-doz", title: "Perikardit ilk tedavi dozları", cat: "skor", src: "E03", tags: "kolşisin kolsisin prednizon doz kilo", desc: "Kilo ve böbrek durumuna göre kolşisin ve prednizon." }
  ],

  /* Klasörde olup henüz karta dönüşmemiş kaynaklar (sıradaki işler) */
  queue: [
    "G02_ACC_ECDP_2022.pdf", "E01_ESC_ACS_2023.pdf",
    "G04_UDMI5_2026.pdf", "E02_ESC_Aortic_2024.pdf", "G07_ACC-AHA_Aortic_2022.pdf", "G08_ATLS11.pdf",
    "G09_BTS_Pleural_2023.pdf", "G10_WSES_Esophageal_2019.pdf", "G11_FoCUS_2014.pdf"
  ]
};
