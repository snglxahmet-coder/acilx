/* AcilX konu kartları ve soruları (günlük konu planı).
   data.js ile aynı yapı: kaynaklar, kategoriler, kartlar ve sorular eklenir.
   Tıbbi içerik yalnız Ahmet'in Drive klasörlerindeki kılavuz ve ders dosyalarından, kendi cümlelerimizle. */
(function () {
  const D = window.ACILX, Q = window.ACILX_SORULAR = window.ACILX_SORULAR || [];
  function T(o) {
    Object.assign(D.sources, o.sources || {});
    (o.cats || []).forEach(c => { if (!D.cats.some(x => x.id === c.id)) D.cats.push(c); });
    if (o.card) { const i = D.cards.findIndex(c => c.id === o.card.id); if (i >= 0) D.cards[i] = o.card; else D.cards.push(o.card); }
    (o.extra || []).forEach(e => { const c = D.cards.find(x => x.id === e.card); if (c) c.sections.push(...e.sections); });
    (o.sorular || []).forEach(q => { if (!Q.some(x => x.id === q.id)) Q.push(q); });
  }
  // 01-arrest.js
T({
  sources: {
    AHA25: { name: "AHA 2025 KPR ve Acil Kardiyovasküler Bakım Kılavuzu (Türkçe klinik özet, Part 1-12)", file: "AHA_2025_CPR_Kilavuzu_Ozet_Part1-12.docx", ref: "Circulation 2025;152(suppl 2)", year: 2025 },
    RES25: { name: "KPR'de kullanılan ilaçlar: kanıt özeti + AHA 2025 / ERC 2025 önerileri", file: "resustasyon_ilaclari.docx", ref: "Long B, Gottlieb M. Am J Emerg Med 2025;92:114; AHA 2025; ERC 2025", year: 2025 }
  },
  cats: [{ id: "resus", name: "Resüsitasyon", hint: "Arrest, şok, tamponad" }],
  card: {
    id: "arrest",
    title: "Kardiyak arrest: temel ve ileri yaşam desteği",
    cat: "resus",
    src: "AHA25",
    src2: "RES25",
    checked: "22 Aralık 2026",
    tags: "kardiyak arrest kpr cpr acls bls defibrilasyon şok vf vt nabızsız pea asistoli epinefrin adrenalin amiodaron lidokain etco2 rosc sonlandırma tor havayolu",
    lead: "Kaliteli kompresyon ve erken şok sağkalımı belirler; ilaçlar ROSC'u artırır ama iyi nörolojik sağkalımı kanıtlanmış biçimde değiştirmez.",
    sections: [
      { h: "Tanıma ve başlama [Part 7]", items: [
        "Yanıtsız ve solunumu yok ya da yalnız gasping varsa arrest kabul edilir. Gasping hastane dışı arrestlerin %40-60'ında görülür ve en sık kaçırma nedenidir.",
        "Sağlık çalışanı nabzı <b>en fazla 10 saniye</b> arar; kesin nabız yoksa kompresyona başlar.",
        "Sıra kompresyonla başlar (C-A-B). Yalnız kurtarıcı önce yardım çağırır, sonra hemen kompresyona geçer.",
        "Rutin krikoid bası önerilmez. Bazal kafatası kırığı ya da ağır koagülopatide nazofaringeal değil orofaringeal airway seçilir."
      ]},
      { h: "Kaliteli KPR ölçütleri [Part 7]", items: [
        "Derinlik <b>en az 5 cm, 6 cm'yi geçmeden</b>; hız <b>100-120/dk</b>; her basıdan sonra göğsün tam geri gelmesi.",
        "Hastanın gövdesi kurtarıcının diz hizasında olmalı; eller sternumun alt yarısında.",
        "Kompresyon fraksiyonu en az %60; iyi ekipler %80'in üstüne çıkar. Basan kişi yaklaşık 2 dakikada bir değişir.",
        "Şoktan sonra ritme bakmak için durulmaz, kompresyona hemen dönülür.",
        "İleri havayolu yoksa 30:2. Balon-maskede iki elle maske tutmak tek elle E-C tekniğinden üstündür.",
        "Nabzı olan ama solumayan erişkine 6 saniyede bir soluk (10/dk).",
        "Mekanik KPR cihazının rutin kullanımı önerilmez (3: Yarar yok); yalnız elle basının zor ya da tehlikeli olduğu durumlarda.",
        "Head-up KPR klinik çalışma dışında önerilmez."
      ]},
      { h: "Defibrilasyon [Part 7, Part 9; ERC 2025]", items: [
        "Defibrilatör hazırsa tanıklı ya da monitörlü VF/nabızsız VT'de <b>beklemeden şok</b>. İzlenmeyen arrestte defibrilatör hazırlanırken kısa KPR.",
        "Her 1 dakikalık şok gecikmesi sağkalımı yaklaşık %6 azaltır.",
        "Bifazik tercih edilir, tek şok stratejisi seri şoka üstündür. İlk enerji üretici önerisine göre; bilinmiyorsa maksimum.",
        "ERC 2025: bifazikte ilk şok en az 150 J; ritim değerlendirmesi 5 saniye içinde.",
        "Kateter laboratuvarı gibi monitörlü ortamda ilk VF'de 3 ardışık şok düşünülebilir; ilaç zamanlamasında bu üç şok tek şok sayılır (ERC).",
        "Üç şoka dirençli VF'de ped yerini değiştirme ya da çift ardışık defibrilasyonun yararı kanıtlanmamıştır (2b).",
        "Ped çapı 8 cm'den büyük, anterolateral ya da anteroposterior. Sutyen çıkarılmak yerine kaydırılabilir."
      ]},
      { h: "İlaçlar [Part 9; ilaç derlemesi]", items: [
        "Yol: önce <b>IV</b> (1, A), olmazsa <b>IO</b> (2a). 2025 çalışmalarında (PARAMEDIC-3, IVIO) iki yol arasında sağkalım farkı yok.",
        "<b>Epinefrin 1 mg, 3-5 dakikada bir.</b> Şoklanamaz ritimde mümkün olan en erken; şoklanabilir ritimde ilk şoklar başarısız olduktan sonra (ERC: 3. şoktan sonra).",
        "PARAMEDIC-2: epinefrin 30 günlük sağkalımı artırdı (%3,2'ye karşı %2,4), iyi nörolojik sağkalımı değiştirmedi; ağır nörolojik hasarla yaşayan oranı arttı.",
        "Yüksek doz epinefrin ve vazopressin önerilmez (3: Yarar yok).",
        "<b>Dirençli VF/nabızsız VT:</b> amiodaron 300 mg, gerekirse 150 mg; ya da lidokain 100 mg, gerekirse 50 mg (AHA 2b, ikisi eşdeğer). ERC: amiodaron 3. şoktan sonra 300 mg, 5. şoktan sonra 150 mg.",
        "Antiaritmiklerin yararı en çok erken verildiğinde görülür; ALPS'ta IV yol IO'dan daha olumlu.",
        "Rutin <b>kalsiyum, bikarbonat ve magnezyum önerilmez</b> (3: Yarar yok). Kalsiyum hiperkalemi ya da kalsiyum kanal blokeri zehirlenmesinde; bikarbonat hiperkalemi ya da TCA gibi sodyum kanal blokeri zehirlenmesinde; magnezyum torsades de pointes'te.",
        "COCA çalışması: rutin kalsiyum klorür zarar sinyaliyle erken durduruldu; 1 yıllık iyi nörolojik sağkalım daha düşüktü.",
        "Steroid ve beta blokerin yararı belirsiz (2b); beta bloker şoka dirençli VF'de düşünülebilir, kanıt düşük kaliteli."
      ]},
      { h: "Havayolu ve izlem [Part 9]", items: [
        "İleri havayolu kompresyonu kesecekse ilk KPR ve şok denemelerine yanıtsızlığa ya da ROSC'a kadar ertelenir.",
        "Tüp yerini doğrulamada en güvenilir yöntem <b>sürekli dalga formu kapnografi</b>.",
        "Düşük entübasyon başarısı olan ortamda supraglottik havayolu kabul edilir; ETT ile SGA arasında seçim serbest.",
        "ETCO2'de ani yükselme ROSC'u düşündürür. KPR sırasında ulaşılabiliyorsa maksimum FiO2.",
        "Geri döndürülebilir nedeni bulmada POCUS'un yerleşik değeri yoktur (2b). Yerleşmiş arrestte rutin pacing önerilmez."
      ]},
      { h: "Resüsitasyonu sonlandırma [Part 9]", items: [
        "Yalnız BLS varsa BLS kuralı, yalnız ALS varsa ALS kuralı, ikisi birlikte çalışıyorsa evrensel (UTOR) kural.",
        "Entübe hastada 20 dakikalık ALS sonrası ETCO2'nin 10 mmHg'ye ulaşmaması çok bileşenli kararın bir parçası olabilir (2b).",
        "Entübe olmayan hastada ETCO2 eşiğiyle sonlandırma kararı verilmez (3: Zarar)."
      ]},
      { h: "ROSC sonrası hedefler [Part 11]", items: [
        "Ölçüm güvenilir olana kadar %100 O2; sonra <b>SpO2 %90-98</b> (PaO2 60-105 mmHg). Koyu ciltte oksimetre hipoksemiyi gizleyebilir.",
        "PaCO2 normal aralıkta (35-45 mmHg); ETCO2 yanıltıcı biçimde düşük olabilir, kan gazı düşünülebilir.",
        "<b>OAB en az 65 mmHg</b>; daha yüksek hedefin yararı gösterilmedi, belirli bir vazopresör önerilmez.",
        "12 derivasyonlu EKG hemen çekilir; ilk 8 dakikadaki EKG'de yalancı STEMI paterni daha sık, yaklaşık 30 dakika sonra tekrarlanır.",
        "Kalıcı ST elevasyonunda bilinç durumundan bağımsız <b>acil koroner anjiyografi</b>. ST elevasyonu, şok, elektriksel instabilite ya da süren iskemi yoksa komadaki hastada acil anjiyografi önerilmez (3: Yarar yok).",
        "Yanıtsız tüm erişkinlerde protokollü sıcaklık kontrolü: <b>32-37,5 °C</b>, <b>en az 36 saat</b>. Hastane öncesi rutin soğuk sıvıyla soğutma önerilmez.",
        "Glukozda hem <70 hem >180 mg/dL'den kaçınılır. Rutin nöbet profilaksisi yok; EEG karşılığı olmayan miyoklonus baskılanmaz.",
        "Prognoz kararı çok bileşenli ve normotermi ile sedasyon kesilmesinden <b>en az 72 saat sonra</b>. 72 saat içinde EEG reaktivitesinin yokluğu kötü prognoz için kullanılmaz. NfL yeni eklenen biyobelirteç."
      ]}
    ]
  },
  sorular: [
    { id: "ar1", card: "arrest", stem: "Acil serviste monitörlü hastada VF gelişiyor, defibrilatör zaten bağlı. En uygun ilk adım hangisidir?",
      opts: ["2 dakika KPR, sonra ritim analizi", "Beklemeden şok vermek", "1 mg epinefrin, sonra şok", "300 mg amiodaron, sonra şok", "Önce entübasyon, sonra şok"], ans: 1,
      exp: "Tanıklı ya da monitörlü VF'de defibrilatör hazırsa şok bekletilmez. Kısa KPR, izlenmeyen arrestte defibrilatör hazırlanırken önerilir. Her dakikalık gecikme sağkalımı yaklaşık %6 azaltır.", ref: "AHA 2025 Part 7, defibrilasyon öncesi KPR" },
    { id: "ar2", card: "arrest", stem: "Bifazik defibrilatörle şok verildikten hemen sonra ekip ne yapmalıdır?",
      opts: ["Ritmi ve nabzı 10 saniye kontrol etmek", "Kompresyona hemen dönmek", "ETCO2 yükselene kadar beklemek", "İkinci şoku hemen vermek", "Pedleri anteroposterior konuma almak"], ans: 1,
      exp: "Şok sonrası ritim analizi için durulmaz; iki büyük RKÇ duraklamanın sağkalımı artırmadığını gösterdi. Ritim 2 dakikalık döngü sonunda değerlendirilir.", ref: "AHA 2025 Part 7, kompresyon fraksiyonu (2a, B-R)" },
    { id: "ar3", card: "arrest", stem: "Asistoli ile bulunan erişkinde damar yolu açıldı. Epinefrin zamanlaması için AHA 2025 önerisi hangisidir?",
      opts: ["İlk 2 dakikalık KPR döngüsü bittikten sonra", "Mümkün olan en erken zamanda", "Üçüncü döngüden sonra", "Yalnız ETCO2 10 mmHg'nin altındaysa", "İleri havayolu yerleştikten sonra"], ans: 1,
      exp: "Şoklanamaz ritimde epinefrin mümkün olan en erken verilir (2a). Şoklanabilir ritimde ise ilk defibrilasyon denemeleri başarısız olduktan sonra verilir.", ref: "AHA 2025 Part 9, vazopresörler" },
    { id: "ar4", card: "arrest", stem: "ERC 2025'e göre şoklanabilir ritimde epinefrin ve amiodaron ilk dozları hangi şoktan sonra verilir?",
      opts: ["Epinefrin 1. şoktan, amiodaron 2. şoktan sonra", "İkisi de 2. şoktan sonra", "İkisi de 3. şoktan sonra", "Epinefrin 3. şoktan, amiodaron 5. şoktan sonra", "Epinefrin 2. şoktan, amiodaron 3. şoktan sonra"], ans: 2,
      exp: "ERC 2025'te epinefrin 1 mg ve amiodaron 300 mg 3. şoktan sonra verilir; amiodaronun ikinci dozu (150 mg) 5. şoktan sonradır.", ref: "ERC 2025 ALS; ilaç derlemesi 8.2" },
    { id: "ar5", card: "arrest", stem: "Dirençli VF'de amiodaron yerine lidokain seçilecek. Doğru doz şeması hangisidir?",
      opts: ["1 mg/kg, gerekirse 0,5 mg/kg", "100 mg, gerekirse 50 mg", "50 mg, gerekirse 100 mg", "1,5 mg/kg infüzyon", "300 mg, gerekirse 150 mg"], ans: 1,
      exp: "Derlemedeki şema lidokain 100 mg ve gerekirse 50 mg ek doz. AHA 2025 dirençli VF'de amiodaron ya da lidokaini eşdeğer görür (2b).", ref: "İlaç derlemesi, antiaritmikler tablosu; AHA 2025 Part 9" },
    { id: "ar6", card: "arrest", stem: "Farklılaşmamış hastane dışı arrestte aşağıdakilerden hangisinin rutin kullanımı AHA 2025'te önerilmez sınıfında DEĞİLDİR?",
      opts: ["Kalsiyum", "Sodyum bikarbonat", "Magnezyum", "Vazopressin", "Epinefrin"], ans: 4,
      exp: "Epinefrin 1. sınıf öneridir. Kalsiyum, bikarbonat, magnezyum ve vazopressinin rutin kullanımı 3: Yarar yok sınıfındadır.", ref: "AHA 2025 Part 9, vazopresör olmayan ilaçlar" },
    { id: "ar7", card: "arrest", stem: "Diyaliz hastası evde arrest olmuş, monitörde geniş QRS'li PEA var; potasyum yüksekliğinden şüpheleniliyor. Rutin önerilmeyen ama bu durumda düşünülebilecek ilaç ikilisi hangisidir?",
      opts: ["Magnezyum ve lidokain", "Kalsiyum ve sodyum bikarbonat", "Vazopressin ve steroid", "Amiodaron ve prokainamid", "Atropin ve dopamin"], ans: 1,
      exp: "Kalsiyum ve bikarbonat rutin önerilmez, ama hiperkalemi gibi belirli durumlarda düşünülür. Bikarbonat ayrıca TCA gibi sodyum kanal blokeri zehirlenmesinde, kalsiyum kalsiyum kanal blokeri zehirlenmesinde yer alır.", ref: "AHA 2025 Part 9; ilaç derlemesi 8.3" },
    { id: "ar8", card: "arrest", stem: "PARAMEDIC-2 çalışmasında hastane dışı arrestte epinefrin için hangisi doğrudur?",
      opts: ["30 günlük sağkalım değişmedi, iyi nörolojik sağkalım arttı", "30 günlük sağkalım arttı, iyi nörolojik sağkalım değişmedi", "Hem sağkalım hem nörolojik sonuç kötüleşti", "Yalnız asistolide yarar gösterildi", "ROSC'u azalttı ama taburculuğu artırdı"], ans: 1,
      exp: "30 günlük sağkalım %3,2'ye karşı %2,4 ile epinefrin grubunda yüksekti; iyi nörolojik sonuçla taburculuk farklı değildi, ağır nörolojik hasarla yaşayanlar daha fazlaydı. Kılavuzlar epinefrini önermeye devam ediyor.", ref: "İlaç derlemesi, PARAMEDIC-2" },
    { id: "ar9", card: "arrest", stem: "Kalsiyumun arrestte rutin kullanımını sınayan COCA çalışmasının sonucu hangisidir?",
      opts: ["ROSC'u belirgin artırdı", "Yarar göstermedi ve zarar sinyaliyle erken durduruldu", "Yalnız VF'de sağkalımı artırdı", "Nörolojik sonucu iyileştirdi", "Hiperkalemi alt grubunda zarar gösterdi"], ans: 1,
      exp: "COCA ara analizde kalsiyum grubunda zarar sinyali nedeniyle durduruldu; 1 yıllık iyi nörolojik sağkalım daha düşüktü (%3,6'ya karşı %8,6).", ref: "İlaç derlemesi, kalsiyum" },
    { id: "ar10", card: "arrest", stem: "Hastane dışı arrestte damar yolu seçimi için AHA 2025 önerisi ve 2025 çalışmalarının sonucu hangisidir?",
      opts: ["Önce IO; IV ile sağkalım daha düşük", "Önce IV, olmazsa IO; iki yol arasında sağkalım farkı yok", "Önce santral ven", "IM epinefrin IV kadar etkili, ilk seçenek", "Önce endotrakeal yol"], ans: 1,
      exp: "IV önce denenir (1, A), başarısızsa IO (2a, A). PARAMEDIC-3 ve IVIO'da 30 günlük sağkalım ve nörolojik sonuçta fark yoktu. IM epinefrinin kanıtı yetersiz.", ref: "AHA 2025 Part 9, vasküler erişim; ilaç derlemesi 1" },
    { id: "ar11", card: "arrest", stem: "Erişkin KPR'de kompresyon için hangisi doğrudur?",
      opts: ["Derinlik 4-5 cm, hız 100/dk", "Derinlik en az 5 cm ama 6 cm'yi aşmadan, hız 100-120/dk", "Derinlik 6-7 cm, hız 120-140/dk", "Derinlik göğüs çapının yarısı", "Hız 80-100/dk, derinlik 5 cm"], ans: 1,
      exp: "En az 5 cm derinlik daha iyi taburculukla ilişkili; 6 cm'yi aşan derinlikte sağkalım düşüyor. 100-119/dk en iyi sonuçla ilişkili aralık.", ref: "AHA 2025 Part 7, derinlik ve hız" },
    { id: "ar12", card: "arrest", stem: "Entübe edilmiş arrest hastasında tüp yerini doğrulamak ve izlemek için en güvenilir yöntem hangisidir?",
      opts: ["Oskültasyon", "Göğüs grafisi", "Kolorimetrik CO2 dedektörü", "Sürekli dalga formu kapnografi", "Tüpte buğulanma"], ans: 3,
      exp: "AHA 2025 sürekli dalga formu kapnografiyi en güvenilir yöntem olarak önerir (1).", ref: "AHA 2025 Part 9, ileri havayolu" },
    { id: "ar13", card: "arrest", stem: "Entübe hastada 20 dakikalık ileri yaşam desteğinden sonra ETCO2 8 mmHg. Bu bulgunun yeri için hangisi doğrudur?",
      opts: ["Tek başına sonlandırma için yeterlidir", "Çok bileşenli sonlandırma kararının bir parçası olabilir", "Entübe hastada ETCO2 kullanılmaz", "Kompresyon derinliğini artırma gerekçesidir, kararla ilgisi yoktur", "ETCO2 20 mmHg'nin altındaysa her zaman sonlandırılır"], ans: 1,
      exp: "Entübe hastada 20 dakika sonra 10 mmHg'ye ulaşılamaması çok bileşenli kararın bir bileşeni olabilir (2b). Entübe olmayan hastada ETCO2 eşiğiyle karar verilmez (3: Zarar).", ref: "AHA 2025 Part 9, sonlandırma" },
    { id: "ar14", card: "arrest", stem: "Hem BLS hem ALS ekiplerinin birlikte çalıştığı kademeli bir sistemde hangi sonlandırma kuralı önerilir?",
      opts: ["BLS kuralı", "ALS kuralı", "Evrensel (UTOR) kural", "Yalnız ETCO2 kuralı", "Hiçbir kural kullanılmaz"], ans: 2,
      exp: "2025'te kural ekibin yetkisine göre seçilir: yalnız BLS'de BLS kuralı, yalnız ALS'de ALS kuralı, kademeli sistemde evrensel kural (2a).", ref: "AHA 2025 Part 9, sonlandırma" },
    { id: "ar15", card: "arrest", stem: "ROSC sonrası entübe ve komadaki hastada SpO2 %100, PaO2 280 mmHg. Oksijen için doğru hedef hangisidir?",
      opts: ["PaO2'yi 300 mmHg üstünde tutmak", "FiO2'yi düşürüp SpO2 %90-98 hedeflemek", "SpO2 %88-92", "FiO2 1,0'da 24 saat sürdürmek", "SpO2 %85 üstü yeterli"], ans: 1,
      exp: "Güvenilir ölçüm olunca FiO2 titre edilir; hedef SpO2 %90-98 (PaO2 60-105 mmHg). Hipoksemiden de kaçınılır.", ref: "AHA 2025 Part 11, oksijenasyon" },
    { id: "ar16", card: "arrest", stem: "ROSC sonrası 5. dakikada çekilen EKG'de anteriyor ST elevasyonu var; 30 dakika sonraki EKG normale dönmüş. Hasta komada, hemodinamisi stabil, aritmi yok. En uygun yaklaşım hangisidir?",
      opts: ["Acil koroner anjiyografi", "Fibrinolitik", "Acil anjiyografi önerilmez; seçici ya da gecikmeli strateji", "Mekanik dolaşım desteği", "Hemen tüm lezyonlara revaskülarizasyon"], ans: 2,
      exp: "İlk 8 dakikadaki EKG'de yalancı STEMI paterni sık. Kalıcı ST elevasyonu, şok, elektriksel instabilite ya da süren iskemi yoksa komadaki hastada acil anjiyografi önerilmez (3: Yarar yok).", ref: "AHA 2025 Part 11, tanısal çalışmalar ve PCI" },
    { id: "ar17", card: "arrest", stem: "ROSC sonrası komutlara yanıtsız hastada sıcaklık yönetimi için doğru hedef ve süre hangisidir?",
      opts: ["33 °C, 12 saat", "32-37,5 °C arası, en az 36 saat", "Yalnız ateş çıkarsa tedavi", "36 °C, 6 saat", "34 °C, 72 saat zorunlu"], ans: 1,
      exp: "Yanıtsız tüm erişkinlerde protokollü sıcaklık kontrolü önerilir (1). Hedef 32-37,5 °C; en az 36 saat sürdürmek makul (2a). TTM2'de hipotermi ile normotermi farklı değildi.", ref: "AHA 2025 Part 11, sıcaklık kontrolü" },
    { id: "ar18", card: "arrest", stem: "ROSC sonrası 24. saatte hastada EEG karşılığı olmayan miyoklonus var. Doğru yaklaşım hangisidir?",
      opts: ["Miyoklonusu baskılamak için propofol infüzyonu", "Kötü prognoz kabul edip desteği çekmek", "Baskılama amaçlı tedavi vermemek", "Rutin antiepileptik profilaksi başlamak", "Kas gevşetici ile sürekli paralizi"], ans: 2,
      exp: "2025'te eklenen bölüme göre EEG karşılığı olmayan miyoklonusu baskılamak önerilmez (3: Yarar yok). Miyoklonus tek başına kötü prognoz göstergesi de değildir; önce hızlı EEG çekilir.", ref: "AHA 2025 Part 11, miyoklonus" },
    { id: "ar19", card: "arrest", stem: "ROSC sonrası nöroprognoz için hangisi doğrudur?",
      opts: ["24. saatte tek bir kötü bulgu yeterlidir", "Normotermi ve sedasyon kesilmesinden en az 72 saat sonra çok bileşenli değerlendirilir", "72 saat içinde EEG reaktivitesinin yokluğu kesin kötü prognozdur", "Korunmuş pupil refleksi tek başına iyi prognozu gösterir", "Ekstansör motor yanıt tek başına yeterlidir"], ans: 1,
      exp: "Karar çok bileşenli ve en az 72 saat sonra verilir. 72 saat içinde EEG reaktivitesinin yokluğu kötü prognoz için kullanılmamalı; korunmuş pupil refleksi tek başına iyi prognozu desteklemez; ekstansör yanıtın yalancı pozitifliği %75'e çıkabilir.", ref: "AHA 2025 Part 11, nöroprognostikasyon" },
    { id: "ar20", card: "arrest", stem: "Dirençli VF'de üç şoktan sonra ped yerini değiştirmek ya da iki defibrilatörle çift ardışık şok vermek için AHA 2025 ne der?",
      opts: ["Her ikisi de 1. sınıf öneri", "Çift ardışık şok önerilir, ped değişimi önerilmez", "Her ikisinin de yararı kanıtlanmamıştır (2b)", "Her ikisi de zararlıdır (3)", "Yalnız monofazik cihazda önerilir"], ans: 2,
      exp: "Üç ardışık şoka dirençli VF'de vektör değişimi ve çift ardışık defibrilasyonun yararı kanıtlanmamıştır (2b, B-R); rutin kullanım için erken.", ref: "AHA 2025 Part 9, vektör değişimi ve DSD" }
  ]
});

  // 02-sepsis.js
T({
  sources: {
    SSC26: { name: "Surviving Sepsis Campaign 2026: sepsis ve septik şok kılavuzu (Türkçe klinik özet)", file: "SSC_2026_Turkce_Ozet.docx", ref: "Prescott H ve ark. Intensive Care Med / Crit Care Med 2026", year: 2026 }
  },
  cats: [{ id: "enf", name: "Enfeksiyon", hint: "Sepsis, menenjit, ensefalit" }],
  card: {
    id: "sepsis",
    title: "Sepsis ve septik şok",
    cat: "enf",
    src: "SSC26",
    checked: "22 Aralık 2026",
    tags: "sepsis septik şok ssc 2026 antibiyotik laktat sıvı 30 ml/kg norepinefrin vazopressin hidrokortizon steroid map qsofa news",
    lead: "Sepsis klinik tanıdır; şok varsa şüphe derecesi ne olursa olsun antibiyotik ilk saatte, sıvı ve norepinefrinle OAB 65 mmHg hedeflenir.",
    sections: [
      { h: "Tarama ve tanı [Madde 3-8]", items: [
        "Hastanede tarama için <b>qSOFA tek başına kullanılmaz</b>; NEWS, NEWS2, MEWS ya da SIRS önerilir (güçlü).",
        "Ambulansla gelen akut hastada standart tarama aracı kullanılır (yeni).",
        "Sepsis tek bir biyobelirteç ya da testle ne doğrulanır ne dışlanır.",
        "Kan kültürü mümkün olan en erken ve tercihen antibiyotikten önce alınır; ama kültür için antibiyotik geciktirilmez. Antibiyotik önce başlarsa kültür pozitifliği belirgin düşer.",
        "Laktat ölçülür. 2-4 mmol/L arası orta yükseklik de artmış ölümle ilişkili."
      ]},
      { h: "Antibiyotik zamanı [Madde 16-22]", items: [
        "<b>Şok varsa</b> (sepsis kesin, olası ya da yalnız mümkün olsa da): hemen, tercihen 1 saat içinde.",
        "<b>Şok yok, sepsis kesin ya da olası:</b> 1 saat içinde.",
        "<b>Şok yok, sepsis yalnız mümkün:</b> hızlı değerlendirme; şüphe sürerse ilk şüpheden itibaren 3 saat içinde.",
        "Şok yok ve enfeksiyon olasılığı düşükse antibiyotik yakın izlemle ertelenebilir.",
        "Hastane öncesi antibiyotik: septik şok ve hastaneye varış 60 dakikadan uzunsa düşünülür (yeni).",
        "Başlama kararında prokalsitonin yerine klinik değerlendirme kullanılır."
      ]},
      { h: "Kaynak kontrolü ve spektrum [Madde 23-39]", items: [
        "Kaynak kontrolü gereken tanıda tercihen <b>6 saat içinde</b> girişim.",
        "Çok ilaca dirençli etken için yüksek riskte (önceki kolonizasyon, uzun geniş spektrum kullanımı, uzun yatış) kapsama; düşük riskte kapsama yok.",
        "Rutin ampirik antifungal yok; immünsüpresyon, uzun antibiyotik ya da karın kaynağı gibi risklerde düşünülür.",
        "Anaerop kapsama yalnız risk varsa: karın içi, derin jinekolojik kaynak, nekrotizan yumuşak doku, baş-boyun enfeksiyonu, SSS apsesi, ampiyem.",
        "Beta laktamlarda yükleme dozundan sonra <b>uzatılmış infüzyon</b> (güçlü, orta kanıt; BLING III dahil meta-analizde ölüm azaldı).",
        "Duyarlılık belli olunca daraltma yapılır; uygun kaynak kontrolünde kısa süre tercih edilir."
      ]},
      { h: "Sıvı [Madde 10, 43-52]", items: [
        "Hipoperfüzyon ya da şokta ilk 3 saatte <b>en az 30 mL/kg kristaloid</b>. VKİ 30'un üstündeyse gerçek değil <b>ayarlanmış ya da ideal kilo</b> kullanılır (yeni).",
        "Ayarlanmış kilo = ideal kilo + 0,4 × (gerçek kilo − ideal kilo).",
        "İlk sıvı <b>dengeli kristaloid</b> (Ringer laktat). İstisna: sepsis + travmatik beyin hasarında %0,9 NaCl; albüminden de kaçınılır.",
        "Siroz ya da çok miktarda kristaloid almış hastada albümin eklenebilir. Nişasta ve jelatin önerilmez.",
        "Sıvıyı yönlendirmede statik ölçüler yerine dinamik ölçüler (pasif bacak kaldırma, atım hacmi değişimi). Laktatta normalleşme değil düşme eğilimi izlenir; kapiller dolum zamanı yardımcıdır."
      ]},
      { h: "Vazopresör ve OAB [Madde 11-14, 53-64]", items: [
        "Kristaloid bolusa rağmen hipotansiyon sürerse vazopresör; ağır instabil şokta sıvı ile eşzamanlı başlanabilir.",
        "Vazopresör <b>periferik damardan başlanır</b>, santral kateter beklenmez.",
        "Hedef OAB <b>65 mmHg</b>; <b>65 yaş ve üstünde 60-65 mmHg</b> aralığı düşünülür (yeni).",
        "İlk ajan <b>norepinefrin</b>. Doz artıyorsa <b>vazopressin</b> eklenir (yarar norepinefrin <15 µg/dk iken daha belirgin). Yine yetmezse <b>epinefrin</b>.",
        "Kalp disfonksiyonunda ilk ajan norepinefrin ya da epinefrin eşdeğer: taşikardide norepinefrin, bradikardide epinefrin tercih edilebilir.",
        "Sıvı ve OAB yeterliyken hipoperfüzyon sürüyorsa ve kalp disfonksiyonu varsa norepinefrine dobutamin ya da tek başına epinefrin.",
        "Önerilmeyenler: dopamin ilk ajan olarak, terlipressin, levosimendan, septik şokta <b>beta bloker</b> (yeni).",
        "Yüksek ya da artan doz vazopresör, sık kan gazı gereksinimi ya da tutarsız noninvaziv ölçümde arter kateteri tercih edilir."
      ]},
      { h: "Destek tedavileri [Madde 65-99]", items: [
        "Septik şokta <b>IV kortikosteroid</b> düşünülür (koşullu); panelin pratiği günde 200 mg hidrokortizon, aralıklı doz.",
        "Hipoksemik solunum yetmezliğinde <b>yüksek akımlı nazal kanül</b> hem standart oksijene hem NIV'e tercih edilir (yeni); entübe olmayan hastada uyanık pron denenebilir.",
        "ARDS'de 6 mL/kg tidal volüm ve plato basıncı ≤30 cmH2O; ARDS olmayan sepsiste 6-8 mL/kg.",
        "Önerilmeyenler: IV C vitamini, IVIG, kan saflaştırma, polimiksin B hemoperfüzyonu, probiyotik, sonucu iyileştirmek amaçlı ateş düşürme.",
        "Laktik asidozda hemodinamik amaçlı bikarbonat yok; pH ≤7,2 ve evre 2-3 AKI birlikteyse kullanılabilir.",
        "Glukoz ≥180 mg/dL'de insülin. Kısıtlayıcı transfüzyon. DMAH ile VTE profilaksisi. Riskli hastada PPI.",
        "YBÜ gerekiyorsa 6 saat içinde yatış; akut fazdan sonra aktif sıvı uzaklaştırma düşünülür."
      ]}
    ]
  },
  sorular: [
    { id: "sp1", card: "sepsis", stem: "Pnömoni şüpheli 70 yaşında hastada OAB 58 mmHg, laktat 3,8 mmol/L. Sepsis tanısı yalnız 'mümkün' düzeyinde, başka tanılar da düşünülüyor. SSC 2026'ya göre antibiyotik ne zaman başlanmalıdır?",
      opts: ["3 saatlik hızlı değerlendirmeden sonra", "Hemen, tercihen 1 saat içinde", "Kan kültürü sonucu çıkınca", "Prokalsitonin yüksekse", "Kaynak görüntülenince, 6 saat içinde"], ans: 1,
      exp: "Şok varsa sepsis kesin, olası ya da yalnız mümkün olsun, antibiyotik hemen ve tercihen 1 saat içinde başlar. 3 saatlik pencere yalnız şoku olmayan 'mümkün sepsis' içindir.", ref: "SSC 2026, Madde 16-18" },
    { id: "sp2", card: "sepsis", stem: "Ateşli, idrar yolu enfeksiyonu düşünülen hastada OAB 78 mmHg, laktat 1,6; sepsis olasılığı orta (mümkün). Antibiyotik zamanlaması için doğru ifade hangisidir?",
      opts: ["Hemen, 1 saat içinde zorunlu", "Hızlı değerlendirme; şüphe sürerse ilk şüpheden itibaren 3 saat içinde", "24 saat izlem", "Yalnız kültür pozitifse", "6 saat içinde"], ans: 1,
      exp: "Şok yokken yalnız mümkün sepsiste zaman sınırlı hızlı değerlendirme yapılır; enfeksiyon şüphesi sürerse antibiyotik 3 saat içinde başlar.", ref: "SSC 2026, Madde 18-19" },
    { id: "sp3", card: "sepsis", stem: "Serviste yatan hastalarda sepsis taraması için SSC 2026'nın güçlü önerisi hangisidir?",
      opts: ["qSOFA tek başına", "qSOFA yerine NEWS, NEWS2, MEWS ya da SIRS", "Yalnız prokalsitonin", "Yalnız laktat ≥4", "Konak yanıtı hızlı testleri"], ans: 1,
      exp: "qSOFA tek başına tarama aracı olarak kullanılmaz; NEWS, NEWS2, MEWS ya da SIRS önerilir (güçlü, orta kanıt). Hızlı konak yanıtı testleri için öneri verilemedi.", ref: "SSC 2026, Madde 4 ve 6" },
    { id: "sp4", card: "sepsis", stem: "Boyu 170 cm, kilosu 120 kg (VKİ yaklaşık 41) septik şok hastasında başlangıç sıvı miktarı nasıl hesaplanır?",
      opts: ["Gerçek kiloyla 30 mL/kg, yaklaşık 3,6 L", "Ayarlanmış ya da ideal kiloyla 30 mL/kg, yaklaşık 2,7 L", "Sabit 1 L", "Sıvı verilmez, doğrudan vazopresör", "20 mL/kg gerçek kiloyla"], ans: 1,
      exp: "VKİ 30'un üstünde 30 mL/kg ayarlanmış ya da ideal kiloya göre hesaplanır. Kılavuz tablosunda 1,7 m ve 120 kg için yaklaşık 2,7 L verilir.", ref: "SSC 2026, Madde 10 ve Tablo 4" },
    { id: "sp5", card: "sepsis", stem: "Ayarlanmış vücut ağırlığı formülü hangisidir?",
      opts: ["İdeal kilo + 0,4 × (gerçek kilo − ideal kilo)", "Gerçek kilo × 0,8", "İdeal kilo × 1,2", "(Gerçek + ideal) / 2", "İdeal kilo + 0,25 × gerçek kilo"], ans: 0,
      exp: "Ayarlanmış kilo = ideal kilo + 0,4 × (gerçek kilo − ideal kilo); ideal kilo Devine formülüyle hesaplanır.", ref: "SSC 2026, Madde 10 açıklaması" },
    { id: "sp6", card: "sepsis", stem: "Motorsiklet kazası sonrası travmatik beyin hasarı olan hastada aspirasyon pnömonisine bağlı septik şok gelişti. Başlangıç sıvısı için en uygun seçim hangisidir?",
      opts: ["Ringer laktat", "%0,9 NaCl", "%4 albümin", "Hidroksietil nişasta", "Jelatin"], ans: 1,
      exp: "Genel olarak dengeli kristaloid tercih edilir; ama sepsis + travmatik beyin hasarında dengeli kristaloidle zarar sinyali olduğu için %0,9 NaCl önerilir ve albüminden kaçınılır.", ref: "SSC 2026, Madde 44-45" },
    { id: "sp7", card: "sepsis", stem: "72 yaşında septik şok hastasında norepinefrin başlandı. Başlangıç OAB hedefi için SSC 2026'nın yeni önerisi hangisidir?",
      opts: ["75-80 mmHg", "≥70 mmHg", "60-65 mmHg aralığı", "≥85 mmHg", "55 mmHg"], ans: 2,
      exp: "Genel hedef 65 mmHg; 65 yaş ve üstünde 60-65 mmHg aralığı düşünülür (yeni, koşullu). Hasta düzeyinde meta-analizde bu yaş grubunda düşük hedef ölümü azalttı.", ref: "SSC 2026, Madde 13-14" },
    { id: "sp8", card: "sepsis", stem: "Septik şokta norepinefrin dozu giderek artıyor, OAB hâlâ 60 mmHg. Sıradaki ilaç hangisidir?",
      opts: ["Dopamin", "Vazopressin", "Terlipressin", "Levosimendan", "Esmolol"], ans: 1,
      exp: "Artan norepinefrin gereksiniminde vazopressin eklenir; yarar norepinefrin dozu düşükken (<15 µg/dk) daha belirgin. Vazopressine rağmen yetmezse epinefrin eklenir.", ref: "SSC 2026, Madde 56-57" },
    { id: "sp9", card: "sepsis", stem: "Septik şok ve sol ventrikül disfonksiyonu olan hastada nabız 42/dk sinüs bradikardisi var. İlk vazopresör seçiminde hangisi tercih edilebilir?",
      opts: ["Norepinefrin", "Epinefrin", "Fenilefrin", "Vazopressin", "Dopamin"], ans: 1,
      exp: "Kalp disfonksiyonu eşlik eden septik şokta norepinefrin ya da epinefrin ilk ajan olarak eşdeğerdir; bradikardide epinefrin, taşikardide norepinefrin tercih edilebilir.", ref: "SSC 2026, Madde 58" },
    { id: "sp10", card: "sepsis", stem: "Septik şokta santral venöz kateter henüz yok. Vazopresör için doğru yaklaşım hangisidir?",
      opts: ["Santral kateter takılana kadar beklenir", "Periferik damardan başlanır", "Yalnız IO yol kullanılır", "Önce 60 mL/kg sıvı tamamlanır", "IM epinefrin verilir"], ans: 1,
      exp: "OAB'yi düzeltmek için vazopresör periferik damardan başlanır, santral erişim beklenmez.", ref: "SSC 2026, Madde 12" },
    { id: "sp11", card: "sepsis", stem: "Septik şokta taşikardiyi azaltmak için kısa etkili beta bloker (esmolol, landiolol) için SSC 2026 ne önerir?",
      opts: ["Nabız >95/dk ise önerilir", "Önerilmez", "Yalnız AF'de önerilir", "Yalnız vazopressinle birlikte", "Öneri verilemedi"], ans: 1,
      exp: "Septik şok tedavisinde beta bloker önerilmez (yeni, koşullu karşıt öneri).", ref: "SSC 2026, Madde 64" },
    { id: "sp12", card: "sepsis", stem: "Sepsiste beta laktam idame uygulaması için güçlü öneri hangisidir?",
      opts: ["30 dakikalık klasik bolus", "Yükleme dozundan sonra uzatılmış ya da sürekli infüzyon", "Yalnız IM", "Günde tek doz", "TDM olmadan kullanılmaz"], ans: 1,
      exp: "Yükleme dozundan sonra uzatılmış infüzyon klasik bolusa tercih edilir (güçlü, orta kanıt). BLING III dahil meta-analizde kısa dönem ölüm azaldı; piperasilin-tazobaktam ve karbapenemlerde etki daha belirgin.", ref: "SSC 2026, Madde 33" },
    { id: "sp13", card: "sepsis", stem: "Toplum kökenli pnömoniye bağlı sepsiste anaerop risk faktörü yok. Ampirik rejim için hangisi doğrudur?",
      opts: ["Her sepsiste anaerop kapsanır", "Anaerop kapsamı olmayan rejim seçilir", "Metronidazol mutlaka eklenir", "Karbapenem zorunlu", "Antifungal eklenir"], ans: 1,
      exp: "Anaerop riski olmayan hastada anaerop kapsamayan rejim önerilir. Anaerop kapsama karın içi, derin jinekolojik, nekrotizan yumuşak doku, baş-boyun, SSS apsesi ve ampiyemde düşünülür.", ref: "SSC 2026, Madde 28-29" },
    { id: "sp14", card: "sepsis", stem: "Kolanjitli septik şok hastasında biliyer drenaj gerekiyor. Kaynak kontrolü için önerilen süre hangisidir?",
      opts: ["24 saat içinde", "Tercihen tanıdan itibaren 6 saat içinde", "Antibiyotik 48 saat verildikten sonra", "72 saat içinde", "Yalnız kültür pozitifse"], ans: 1,
      exp: "Kaynak kontrolü gereken anatomik tanıda erken girişim, tercihen 6 saat içinde önerilir.", ref: "SSC 2026, Madde 24" },
    { id: "sp15", card: "sepsis", stem: "30 mL/kg sıvıdan sonra laktat 6'dan 4,8 mmol/L'ye düştü. Sıvı yönetiminde ne izlenir?",
      opts: ["Laktat normale dönene kadar agresif sıvı", "Laktattaki düşüş eğilimine göre bireyselleştirme", "Santral venöz basınç 8-12 mmHg", "Yalnız idrar çıkışı", "Laktat ölçümü kesilir"], ans: 1,
      exp: "Seri laktat ölçümü kullanılır; normalleşmeyi zorlamak yerine düşüş eğilimine göre sıvı bireyselleştirilir. Statik ölçüler yerine dinamik ölçüler önerilir.", ref: "SSC 2026, Madde 49 ve 51" },
    { id: "sp16", card: "sepsis", stem: "Septik şokta kortikosteroid için SSC 2026 önerisi ve panelin yaygın pratiği hangisidir?",
      opts: ["Önerilmez", "IV kortikosteroid düşünülür; pratikte günde 200 mg hidrokortizon, aralıklı doz", "Yalnız ACTH testi düşükse", "Deksametazon 20 mg tek doz", "Fludrokortizon tek başına"], ans: 1,
      exp: "Septik şokta IV kortikosteroid düşünülür (koşullu). Meta-analizde şok düzelmesi belirgin arttı, ölüm hafif azaldı; hiperglisemi ve hipernatremi riski arttı. Panelin %90'ı günde 200 mg hidrokortizon kullanıyor.", ref: "SSC 2026, Madde 79" },
    { id: "sp17", card: "sepsis", stem: "Sepsis ve akut hipoksemik solunum yetmezliği (PaO2/FiO2 150) olan, entübasyon gerektirmeyen hastada ilk solunum desteği hangisidir?",
      opts: ["Rezervuarlı maske", "Yüksek akımlı nazal kanül", "NIV (BiPAP)", "Hemen entübasyon", "HFNC ve NIV dönüşümlü"], ans: 1,
      exp: "Yüksek akımlı nazal kanül hem standart oksijene hem NIV'e ilk tedavi olarak tercih edilir; HFNC ile NIV dönüşümlü kullanıma da tercih edilir (yeni).", ref: "SSC 2026, Madde 67-69" },
    { id: "sp18", card: "sepsis", stem: "Septik şokta laktik asidoz (pH 7,26) var, böbrek fonksiyonu normal. Sodyum bikarbonat için doğru ifade hangisidir?",
      opts: ["Vazopresör gereksinimini azaltmak için verilir", "Bu hastada önerilmez; pH ≤7,2 ve evre 2-3 AKI birlikteyse kullanılabilir", "Her laktik asidozda verilir", "pH <7,35'te verilir", "Yalnız laktat >10'da"], ans: 1,
      exp: "Hemodinamiği düzeltmek amacıyla bikarbonat önerilmez. Ağır asidemi (pH ≤7,2) ve AKIN evre 2-3 böbrek hasarı birlikteyse kullanılabilir.", ref: "SSC 2026, Madde 95-96" },
    { id: "sp19", card: "sepsis", stem: "Aşağıdakilerden hangisi SSC 2026'da sepsiste önerilmeyenler arasında DEĞİLDİR?",
      opts: ["IV C vitamini", "Probiyotik", "Polimiksin B hemoperfüzyonu", "Glukoz ≥180 mg/dL'de insülin", "IVIG"], ans: 3,
      exp: "Glukoz ≥180 mg/dL'de insülin başlanması güçlü öneridir. C vitamini, probiyotik, polimiksin B hemoperfüzyonu ve IVIG önerilmez.", ref: "SSC 2026, Madde 81-92" },
    { id: "sp20", card: "sepsis", stem: "Septik şok hastası hastaneye 75 dakikalık ambulans yolculuğuyla getirilecek. Hastane öncesi antibiyotik için SSC 2026 ne der?",
      opts: ["Hiçbir koşulda önerilmez", "Septik şok ve varış 60 dakikadan uzunsa düşünülür; önce hastane öncesi tarama sistemi kurulmuş olmalı", "Tüm ateşli hastalara verilir", "Yalnız kültür alınabiliyorsa", "Yalnız helikopterde"], ans: 1,
      exp: "Kesin ya da olası sepsis + hipotansiyon varsa ve hastane değerlendirmesine 60 dakikadan fazla süre olacaksa ambulansta antibiyotik düşünülür; bunun için hastane öncesi sepsis taraması kurulmuş olmalı (yeni).", ref: "SSC 2026, Madde 21" }
  ]
});

  // 03-tasiaritmi.js
T({
  sources: {
    TASI26: { name: "Acil serviste taşiaritmi yönetimi: SVT, VT, AF (ESC 2019/2022/2024, AHA 2025 derlemesi)", file: "Acil_Taşiaritmi_VT_SVT_AF_Kılavuzu.docx", ref: "ESC SVT 2019; ESC VA 2022; ESC AF 2024; AHA ACLS 2025", year: 2024 },
    KV25: { name: "Kardiyoversiyon enerji dozları: AHA 2025 ve ERC 2025", file: "kardiyoversiyon_dozlari.docx", ref: "AHA 2025 ACLS; ERC/RCUK 2025 peri-arrest taşikardi", year: 2025 }
  },
  card: {
    id: "tasiaritmi",
    title: "Nabızlı taşiaritmiler: SVT, VT, AF",
    cat: "kardiyo",
    src: "TASI26",
    src2: "KV25",
    checked: "22 Aralık 2026",
    tags: "taşikardi taşiaritmi svt avnrt avrt wpw vt ventriküler taşikardi af atriyal fibrilasyon flutter adenozin valsalva kardiyoversiyon prokainamid amiodaron torsades magnezyum diltiazem cha2ds2-va",
    lead: "Üç soru yönü belirler: stabil mi, QRS dar mı geniş mi, ritim düzenli mi? Emin değilsen geniş QRS'li taşikardi VT'dir.",
    sections: [
      { h: "Stabilite [Bölüm 1.3]", items: [
        "İnstabilite bulguları: hipotansiyon, akut bilinç değişikliği, şok bulguları, iskemik göğüs ağrısı, akut kalp yetmezliği. Bulgunun taşikardiye bağlı olduğu düşünülüyorsa <b>senkronize kardiyoversiyon</b>; ilaçla zaman kaybedilmez.",
        "Yüksek hız tek başına instabilite değildir. Hız 150'nin altındaysa ateş, ağrı, hipovolemi, sepsis gibi ikincil sinüs taşikardisi nedenleri araştırılır.",
        "Bilinç açıksa ve hemodinami izin veriyorsa kısa sedasyon; ağır instabilitede sedasyon için kardiyoversiyon geciktirilmez.",
        "Nabızsız VT/VF arrest algoritmasıyla yönetilir."
      ]},
      { h: "Kardiyoversiyon enerjisi [AHA 2025, ERC 2025]", items: [
        "<b>AHA 2025:</b> AF ve flutter en az <b>200 J</b> bifazik (2a); dar QRS düzenli taşikardi ve monomorfik VT 100 J.",
        "<b>ERC 2025:</b> AF'de cihazın maksimum enerjisiyle başlamak makul; flutter, SVT ve monomorfik VT'de düşük başla, kademeli artır. Sedasyon altında en fazla 3 deneme.",
        "<b>Polimorfik VT senkronize edilemez:</b> nabızlı olsa da yüksek enerjili senkronize olmayan şok (defibrilasyon).",
        "ERC: kardiyoversiyon başarısız ve hasta instabilse amiodaron 300 mg 10-20 dakikada (ya da prokainamid 10-15 mg/kg 20 dakikada), sonra yeniden kardiyoversiyon; ardından 24 saatte 900 mg amiodaron.",
        "Senkron modu her şoktan sonra kontrol edilir; şok T dalgasına denk gelirse VF tetiklenebilir."
      ]},
      { h: "Dar QRS düzenli taşikardi (SVT) [Bölüm 2]", items: [
        "AVNRT ve AVRT SVT'lerin yaklaşık %90'ı ve ikisi de reentri: AV düğümü geçici bloke eden her şey devreyi kırabilir.",
        "1. adım <b>modifiye Valsalva (REVERT):</b> yarı oturur pozisyonda 40 mmHg ile 15 saniye ıkınma, ardından hemen sırtüstü ve bacaklar 45° kaldırılıp 15 saniye. Klasik Valsalvanın başarısı yaklaşık %5-20. Karotis masajı üfürüm yoksa tek taraflı 5-10 saniye.",
        "2. adım <b>adenozin 6 mg hızlı IV bolus + hemen 20 mL SF</b>, gerekirse 12 mg, sonra yine 12 mg. Proksimal büyük ven tercih edilir; yarı ömrü saniyeler.",
        "Adenozinin geçici yan etkileri (göğüste basınç, kızarma, kısa asistoli hissi) önceden anlatılır. Kalp nakillisinde doz azaltılır; dipiridamol etkisini artırır, teofilin ve kafein azaltır; dekompanse astım ve KOAH'ta dikkat.",
        "3. adım verapamil 2,5-5 mg IV (toplam 20 mg'a kadar) ya da diltiazem 0,25 mg/kg, ya da IV beta bloker. Hipotansiyonda ve sistolik kalp yetmezliğinde kaçınılır.",
        "Ventrikül hızı tam 150 civarındaysa 2:1 iletimli flutter düşün. Adenozin flutter ve atriyal taşikardiyi sonlandırmaz, P ya da F dalgalarını açığa çıkarır."
      ]},
      { h: "WPW ve ön uyarımlı AF [Bölüm 2.5]", items: [
        "Düzensiz, çok hızlı (>200/dk), QRS genişliği vurudan vuruya değişen taşikardi: ön uyarımlı AF.",
        "<b>AV düğüm blokerleri kontrendike:</b> adenozin, verapamil, diltiazem, digoksin (bazı yazarlara göre beta bloker de). İletim aksesuar yola kayar, VF gelişebilir.",
        "İnstabilse senkronize kardiyoversiyon; stabilse <b>prokainamid</b> ya da ibutilid. Antidromik AVRT de geniş QRS'lidir, prokainamid seçilir."
      ]},
      { h: "Geniş QRS ve VT [Bölüm 3]", items: [
        "Geniş QRS'li düzenli taşikardilerin yaklaşık %80'i VT. Tanı kesin değilse VT gibi tedavi edilir; VT'ye verapamil vermek kollapsa yol açabilir.",
        "VT lehine: geçirilmiş MI ya da yapısal kalp hastalığı, AV disosiyasyon, füzyon ya da yakalama vuruları, QRS >160 ms, prekordiyal konkordans.",
        "Stabil monomorfik VT: <b>prokainamid</b> 20-50 mg/dk (aritmi durana, hipotansiyon gelişene, QRS %50'den fazla uzayana ya da 17 mg/kg'a kadar) ya da <b>amiodaron</b> 150 mg 10 dakikada, sonra 1 mg/dk 6 saat. Yanıt yoksa kardiyoversiyon.",
        "Prokainamid uzun QT ve kalp yetmezliğinde kullanılmaz; düşük EF'de amiodaron tercih edilir. Lidokain iskemik VT'de ikinci basamak. Sotalol AHA 2025 algoritmasından çıkarıldı.",
        "<b>Torsades de pointes:</b> magnezyum sülfat 2 g IV 1-2 dakikada (serum Mg normal olsa da), QT uzatan ilaçları kes, K ve Mg'yi düzelt; durak bağımlı torsadesta pacing ya da izoproterenolle hızı 90-110'a çıkar.",
        "Geri döndürülebilir neden olmadan hemodinamik olarak anlamlı sürekli VT/VF geçirene ICD (Sınıf I)."
      ]},
      { h: "Atriyal fibrilasyon [Bölüm 4]", items: [
        "Stabil hızlı AF'de başlangıç hedefi gevşek hız kontrolü: istirahat <b><110/dk</b>.",
        "İlaç seçimini <b>EF</b> belirler: korunmuş EF'de beta bloker (metoprolol 2,5-5 mg IV) ya da diltiazem (0,25 mg/kg); düşük EF'de KKB'den kaçınılır, dikkatli beta bloker, digoksin ya da amiodaron.",
        "<b>Süre <48 saat</b> (kesin) ve ek risk yoksa antikoagülasyon beklemeden kardiyoversiyon; sonra en az 4 hafta antikoagülan.",
        "<b>Süre ≥48 saat ya da bilinmiyor:</b> önce en az 3 hafta antikoagülan ya da TEE ile trombüs dışlama.",
        "İnstabil AF'de süre kurallarına bakılmadan acil kardiyoversiyon; mümkünse IV antikoagülan eşzamanlı başlanır.",
        "Flekainid ve propafenon yalnız yapısal kalp hastalığı yoksa; 1:1 iletimli flutter riski nedeniyle AV düğüm blokeriyle birlikte. Yapısal kalp hastalığında amiodaron.",
        "<b>CHA2DS2-VA</b> (ESC 2024'te cinsiyet çıkarıldı): KY 1, HT 1, yaş ≥75 2, DM 1, inme/GİA 2, vasküler hastalık 1, yaş 65-74 1. 0 puan antikoagülan gerekmez, 1 puan IIa, ≥2 puan Sınıf I; tercih DOAK.",
        "ESC 2024'te HAS-BLED artık önerilmiyor; değiştirilebilir kanama riskleri düzeltilir. Kanama riski tek başına antikoagülanı kesme gerekçesi değildir.",
        "Sepsis ya da cerrahi sonrası ortaya çıkan AF de uzun dönem nüks ve inme riski taşır; izlem planlanır."
      ]}
    ]
  },
  sorular: [
    { id: "ta1", card: "tasiaritmi", stem: "28 yaşında kadın, ani başlayan çarpıntı; nabız 190/dk, dar QRS düzenli taşikardi, KB 118/74. Klasik Valsalva başarısız. Sıradaki en uygun adım hangisidir?",
      opts: ["Adenozin 6 mg yavaş IV", "Modifiye Valsalva: 40 mmHg ıkınma, ardından sırtüstü ve bacakları 45° kaldırma", "Senkronize kardiyoversiyon 100 J", "Amiodaron 150 mg", "Digoksin 0,5 mg"], ans: 1,
      exp: "REVERT tekniği klasik Valsalvaya göre başarıyı belirgin artırır ve stabil hastada adenozinden önce denenir. Adenozin yavaş değil hızlı bolus ve hemen SF ile verilir.", ref: "Taşiaritmi derlemesi, 2.4.1" },
    { id: "ta2", card: "tasiaritmi", stem: "SVT'de adenozin uygulamasıyla ilgili hangisi doğrudur?",
      opts: ["6 mg yavaş infüzyon, 10 dakikada", "6 mg hızlı bolus + hemen 20 mL SF; gerekirse 12 mg, sonra yine 12 mg", "12 mg ile başlanır, sonra 6 mg", "Distal el sırtı veni tercih edilir", "Teofilin alanlarda doz azaltılır"], ans: 1,
      exp: "Yarı ömrü saniyeler olduğu için proksimal büyük venden hızlı bolus ve hemen SF itmesi gerekir. Teofilin ve kafein etkiyi azaltır; kalp nakillisinde ve dipiridamol kullananda doz azaltılır.", ref: "Taşiaritmi derlemesi, 2.4 ve 2.4.2" },
    { id: "ta3", card: "tasiaritmi", stem: "Dar QRS düzenli taşikardide ventrikül hızı sabit 150/dk. Adenozin sonrası testere dişi dalgalar belirginleşiyor, taşikardi sürüyor. Tanı hangisidir?",
      opts: ["AVNRT", "Ortodromik AVRT", "2:1 iletimli atriyal flutter", "Sinüs taşikardisi", "Multifokal atriyal taşikardi"], ans: 2,
      exp: "Hızın tam 150 olması 2:1 flutteri düşündürür. Adenozin AV düğümü geçici bloke ederek F dalgalarını açığa çıkarır ama flutteri sonlandırmaz.", ref: "Taşiaritmi derlemesi, 2.3 ve 2.4.2" },
    { id: "ta4", card: "tasiaritmi", stem: "22 yaşında erkek, çarpıntı; EKG'de 240/dk, düzensiz, QRS genişliği vurudan vuruya değişen taşikardi. KB 112/70. Hangi ilaç verilmemelidir?",
      opts: ["Prokainamid", "İbutilid", "Verapamil", "Senkronize kardiyoversiyon hazırlığı", "Elektrolit düzeltme"], ans: 2,
      exp: "Tablo ön uyarımlı (WPW) AF'dir. Verapamil, diltiazem, adenozin ve digoksin AV düğümü bloke ederek iletimi aksesuar yola kaydırır ve VF'yi tetikleyebilir. Stabilse prokainamid ya da ibutilid.", ref: "Taşiaritmi derlemesi, 2.5 ve 4.7.1" },
    { id: "ta5", card: "tasiaritmi", stem: "Geçirilmiş anteriyor MI öyküsü olan 66 yaşında hastada QRS 170 ms düzenli geniş QRS'li taşikardi, AV disosiyasyon var; KB 124/78, bilinci açık. EF'nin %30 olduğu biliniyor. En uygun ilaç hangisidir?",
      opts: ["Verapamil", "Prokainamid", "Amiodaron 150 mg 10 dakikada", "Adenozin", "Diltiazem"], ans: 2,
      exp: "Bulgular VT lehine. Stabil monomorfik VT'de prokainamid ya da amiodaron seçilir; kalp yetmezliği ve düşük EF'de prokainamidden kaçınılır, amiodaron tercih edilir.", ref: "Taşiaritmi derlemesi, 3.3 ve 3.5.1" },
    { id: "ta6", card: "tasiaritmi", stem: "Stabil monomorfik VT'de prokainamid infüzyonu sırasında hangisi ilacı durdurma ölçütü DEĞİLDİR?",
      opts: ["Aritminin baskılanması", "Hipotansiyon gelişmesi", "QRS'nin bazale göre %50'den fazla uzaması", "17 mg/kg toplam doza ulaşılması", "Nabzın 100'ün altına inmesi"], ans: 4,
      exp: "Prokainamid aritmi baskılanana, hipotansiyon gelişene, QRS %50'den fazla uzayana ya da 17 mg/kg'a ulaşana kadar 20-50 mg/dk verilir.", ref: "Taşiaritmi derlemesi, 3.5 ve 3.8" },
    { id: "ta7", card: "tasiaritmi", stem: "Haloperidol ve hidroksizin alan hastada QTc 560 ms; monitörde kısa süreli torsades de pointes atakları var, nabızlı ve bilinci açık. Serum Mg 2,1 mg/dL. İlk tedavi hangisidir?",
      opts: ["Amiodaron 300 mg", "Magnezyum sülfat 2 g IV 1-2 dakikada", "Prokainamid", "Sotalol", "Mg normal olduğu için yalnız izlem"], ans: 1,
      exp: "Torsadesta ilk tedavi serum Mg normal olsa da IV magnezyum sülfattır. QT uzatan ilaçlar kesilir, K ve Mg düzeltilir. Amiodaron, prokainamid ve sotalol QT'yi uzatır.", ref: "Taşiaritmi derlemesi, 3.6" },
    { id: "ta8", card: "tasiaritmi", stem: "Nabızlı polimorfik VT'de hasta hipotansif ve konfüze. Elektriksel tedavi nasıl uygulanır?",
      opts: ["Senkronize 100 J", "Senkronize 50 J", "Senkronize olmayan yüksek enerjili şok (defibrilasyon)", "Transkütan pacing", "Önce amiodaron, şok yok"], ans: 2,
      exp: "Polimorfik VT'de QRS morfolojisi değiştiği için cihaz senkronize olamaz; senkronizasyon denemesi gecikmeye yol açar. VF gibi yüksek enerjili senkronize olmayan şok verilir.", ref: "Kardiyoversiyon dozları; taşiaritmi derlemesi 3.6" },
    { id: "ta9", card: "tasiaritmi", stem: "AF'li hastada hipotansiyon ve akciğer ödemi var; senkronize kardiyoversiyon yapılacak. AHA 2025'e göre bifazik ilk enerji hangisidir?",
      opts: ["50 J", "100 J", "120 J", "En az 200 J", "360 J zorunlu"], ans: 3,
      exp: "AHA 2025 AF ve flutterde en az 200 J ile başlamayı önerir (2a); düşük başlangıç şokları daha düşük başarıyla ilişkili. ERC 2025 AF'de cihazın maksimum enerjisini makul görür.", ref: "Kardiyoversiyon dozları, 1 ve 3; AHA 2025 Part 9" },
    { id: "ta10", card: "tasiaritmi", stem: "AHA 2025 ile ERC 2025'in kardiyoversiyon enerji yaklaşımı için hangisi doğrudur?",
      opts: ["İkisi de AF'de 120 J önerir", "AHA AF'de 200 J; ERC AF'de cihaz maksimumu, diğer ritimlerde düşük başlayıp artırma", "ERC tüm ritimlerde 360 J önerir", "AHA monomorfik VT'de 200 J önerir", "İkisi de polimorfik VT'de senkronize şok önerir"], ans: 1,
      exp: "AHA sabit değer verir (AF/flutter 200 J, SVT ve monomorfik VT 100 J). ERC AF'de maksimum enerji, flutter, SVT ve VT'de düşük başlayıp kademeli artırma önerir. Polimorfik VT her ikisinde de senkronize edilmez.", ref: "Kardiyoversiyon dozları, 3" },
    { id: "ta11", card: "tasiaritmi", stem: "Taşiaritmide instabil hastada kardiyoversiyon iki kez başarısız oldu, hasta hâlâ hipotansif. ERC 2025'e göre sıradaki adım hangisidir?",
      opts: ["Adenozin 12 mg", "Amiodaron 300 mg 10-20 dakikada, sonra yeniden kardiyoversiyon", "Verapamil 5 mg", "Dördüncü ve beşinci şoku art arda vermek", "Digoksin yükleme"], ans: 1,
      exp: "Sedasyon altında en fazla 3 deneme önerilir. Başarısızlıkta amiodaron 300 mg 10-20 dakikada (ya da prokainamid 10-15 mg/kg) verilip kardiyoversiyon yinelenir; ardından 24 saatte 900 mg amiodaron.", ref: "Kardiyoversiyon dozları, 2" },
    { id: "ta12", card: "tasiaritmi", stem: "Bilinen sistolik kalp yetmezliği (EF %25) olan hastada hızlı ventrikül yanıtlı AF, KB 96/60, akciğer ödemi yok. Hız kontrolü için hangisinden kaçınılmalıdır?",
      opts: ["Digoksin", "Diltiazem", "Amiodaron", "Dikkatli titre edilen beta bloker", "Altta yatan nedeni araştırmak"], ans: 1,
      exp: "Düşük EF'li hastada nondihidropiridin KKB'nin negatif inotropik etkisi nedeniyle kaçınılır. Dikkatli beta bloker, digoksin ya da amiodaron seçilebilir.", ref: "Taşiaritmi derlemesi, 4.3.3.1" },
    { id: "ta13", card: "tasiaritmi", stem: "Stabil hızlı ventrikül yanıtlı AF'de ESC 2024'e göre başlangıç hız kontrol hedefi hangisidir?",
      opts: ["İstirahat <60/dk", "İstirahat <80/dk zorunlu", "İstirahat <110/dk", "İstirahat <130/dk", "Hız hedefi yok"], ans: 2,
      exp: "Çoğu hastada başlangıçta gevşek hız kontrolü (<110/dk) yeterlidir; semptom sürerse ya da taşikardiye bağlı kardiyomiyopati riski varsa daha sıkı (<80/dk) hedef düşünülür.", ref: "Taşiaritmi derlemesi, 4.3.3.1" },
    { id: "ta14", card: "tasiaritmi", stem: "Çarpıntısı sabah uyandığında başlamış (yaklaşık 30 saat önce) AF hastası stabil; mitral darlık ve mekanik kapak yok. Kardiyoversiyon için doğru yaklaşım hangisidir?",
      opts: ["3 hafta antikoagülan beklenmeli", "TEE zorunlu", "Kardiyoversiyon yapılabilir; sonra en az 4 hafta antikoagülan", "Kardiyoversiyon kontrendike", "Yalnız hız kontrolü yapılabilir"], ans: 2,
      exp: "Süre kesin olarak 48 saatten kısaysa ve ek risk yoksa kardiyoversiyon antikoagülan beklenmeden yapılabilir; sonrasında en az 4 hafta antikoagülan önerilir, uzun dönem karar CHA2DS2-VA'ya göre.", ref: "Taşiaritmi derlemesi, 4.3.3.2" },
    { id: "ta15", card: "tasiaritmi", stem: "Başlangıç zamanını bilmeyen stabil AF hastasında elektif kardiyoversiyon planlanıyor. Ön koşul hangisidir?",
      opts: ["Yalnız heparin bolusu yeterli", "En az 3 hafta terapötik antikoagülan ya da TEE ile sol atriyal apendikste trombüs dışlanması", "D-dimer negatifliği", "CHA2DS2-VA 0 olması", "Ekokardiyografide EF >%50 olması"], ans: 1,
      exp: "Süre 48 saati aşıyor ya da bilinmiyorsa kardiyoversiyon trombüs fırlatma riski taşır; önce en az 3 hafta antikoagülan ya da TEE ile trombüs dışlanır. İnstabil hastada bu kural kardiyoversiyonu geciktirmez.", ref: "Taşiaritmi derlemesi, 4.3.3.2" },
    { id: "ta16", card: "tasiaritmi", stem: "68 yaşında kadın, hipertansif, başka hastalığı yok, yeni AF. ESC 2024'e göre CHA2DS2-VA puanı ve antikoagülan önerisi hangisidir?",
      opts: ["3 puan, Sınıf I", "2 puan, Sınıf I", "2 puan, IIa", "1 puan, gerekmez", "3 puan, IIa"], ans: 1,
      exp: "CHA2DS2-VA'da cinsiyet puanı yok. Hipertansiyon 1 + yaş 65-74 1 = 2 puan; ≥2 puanda oral antikoagülan Sınıf I, tercih DOAK.", ref: "Taşiaritmi derlemesi, 4.3.2" },
    { id: "ta17", card: "tasiaritmi", stem: "ESC 2024 AF kılavuzunun kanama riski yaklaşımı için hangisi doğrudur?",
      opts: ["HAS-BLED ≥3 ise antikoagülan verilmez", "HAS-BLED yerine değiştirilebilir kanama riskleri düzeltilir; kanama riski tek başına antikoagülanı kesme gerekçesi değildir", "Kanama riski hiç değerlendirilmez", "Tüm hastalara aspirin eklenir", "Warfarin DOAK'a tercih edilir"], ans: 1,
      exp: "ESC 2024 yapılandırılmış HAS-BLED skorunu artık önermez; kontrolsüz HT, birlikte antiplatelet/NSAİİ, alkol ve labil INR gibi değiştirilebilir riskler düzeltilir. 2023 ACC/AHA ise HAS-BLED'i korur.", ref: "Taşiaritmi derlemesi, 4.3.2 ve 4.6" },
    { id: "ta18", card: "tasiaritmi", stem: "Yapısal kalp hastalığı olmayan hastada AF'nin farmakolojik kardiyoversiyonu için flekainid verilecek. Birlikte ne önerilir ve neden?",
      opts: ["Digoksin; hız artışını önlemek için", "Beta bloker ya da KKB; 1:1 iletimli flutter ve paradoksal hızlanma riski nedeniyle", "Magnezyum; torsadesi önlemek için", "Adenozin; ritmi doğrulamak için", "Hiçbir şey; flekainid tek başına güvenli"], ans: 1,
      exp: "Flekainid ve propafenon AF'yi flutter'a çevirip 1:1 AV iletimle çok hızlı ventrikül yanıtına yol açabilir; bu yüzden AV düğüm blokeriyle birlikte kullanılır. Yapısal kalp hastalığında amiodaron seçilir.", ref: "Taşiaritmi derlemesi, 4.3.3.2" },
    { id: "ta19", card: "tasiaritmi", stem: "Hızı 135/dk dar QRS'li taşikardisi olan, ateşli ve hipotansif pnömoni hastasında taşikardi düzenli, P dalgaları her QRS'den önce görülüyor. En doğru yaklaşım hangisidir?",
      opts: ["Senkronize kardiyoversiyon", "Adenozin", "Sepsis ve hipovolemiyi tedavi etmek", "Amiodaron", "Diltiazem"], ans: 2,
      exp: "150'nin altındaki hızlarda ve P dalgaları normal göründüğünde önce ikincil sinüs taşikardisi düşünülür. İnstabilite taşikardiye bağlı değilse kardiyoversiyon çözüm değildir; altta yatan neden tedavi edilir.", ref: "Taşiaritmi derlemesi, 1.1 ve 1.3; AHA 2025 Part 9" },
    { id: "ta20", card: "tasiaritmi", stem: "Geniş QRS'li düzenli taşikardide tanı belirsiz ve hasta stabil. Neden VT gibi tedavi edilir?",
      opts: ["Çünkü geniş QRS'lilerin çoğu aberan SVT'dir", "Çünkü VT'yi SVT gibi tedavi etmek (ör. verapamil) kollapsa yol açabilir, tersi ciddi zarar vermez", "Çünkü adenozin VT'de kesin tedavidir", "Çünkü VT'de kardiyoversiyon kontrendikedir", "Çünkü amiodaron SVT'yi kötüleştirir"], ans: 1,
      exp: "Geniş QRS'li düzenli taşikardilerin yaklaşık %80'i VT. VT'ye verapamil vermek hemodinamik kollapsa yol açabilir; SVT'ye amiodaron ya da kardiyoversiyon uygulamanın ciddi zararı yoktur.", ref: "Taşiaritmi derlemesi, 3.3" }
  ]
});

  // 04-bradikardi.js
T({
  sources: {
    BRD: { name: "Bradikardi: acil serviste tanı ve tedavi (asistan ders sunumu; AHA 2025, ERC 2025, ESC 2021, ACC/AHA/HRS 2018)", file: "Bradikardi — Acil Serviste Tanı ve Tedavi.pptx.pdf", ref: "Asistan eğitim dersi, 2024-2026", year: 2025 }
  },
  card: {
    id: "bradikardi",
    title: "Bradikardi ve AV bloklar",
    cat: "kardiyo",
    src: "BRD",
    src2: "AHA25",
    checked: "22 Aralık 2026",
    tags: "bradikardi av blok mobitz wenckebach tam blok atropin pacing transkütan dopamin epinefrin beta bloker kalsiyum kanal blokeri zehirlenme hiperkalemi hasta sinüs",
    lead: "Kalp hızını değil hastayı tedavi et: instabilite varsa atropin, yanıt yoksa adrenerjik infüzyon ya da pacing; geniş QRS'li blokta atropine güvenme.",
    sections: [
      { h: "Tanım ve instabilite", items: [
        "Bradikardi <60/dk; klinik anlam genellikle <50/dk. Sporcuda ve uykuda fizyolojik olabilir.",
        "Tedavi gerektiren bulgular: hipotansiyon, bilinç değişikliği, şok bulguları, iskemik göğüs ağrısı, akut kalp yetmezliği.",
        "Nedenler: yaşla iletim sistemi dejenerasyonu (en sık), inferior MI, ilaçlar (beta bloker, KKB, digoksin, amiodaron, opioid), hipotiroidi, hiperkalemi, hipotermi, artmış KİBAS (Cushing: hipertansiyon + bradikardi + düzensiz solunum).",
        "AHA 2025: geri döndürülebilir nedenleri değerlendir ve tedavi et (1)."
      ]},
      { h: "EKG ayrımı", items: [
        "<b>1. derece:</b> PR >200 ms sabit, her P'yi QRS izler; genellikle tedavi gerekmez. PR >300 ms ve semptomatikse pacing düşünülebilir (2a).",
        "<b>Mobitz I (Wenckebach):</b> PR giderek uzar, sonra QRS düşer; QRS dar, blok AV düğümde, genellikle iyi huylu.",
        "<b>Mobitz II:</b> PR sabit, aniden QRS düşer; QRS çoğu kez geniş, blok His-Purkinje düzeyinde; tam bloğa ilerleme riski yüksek, kalıcı pil gerekir.",
        "<b>3. derece:</b> P ve QRS birbirinden bağımsız, atriyum hızı ventrikülden yüksek. Kavşak kaçışı dar QRS 40-60/dk; ventriküler kaçış geniş QRS 20-40/dk ve instabil.",
        "<b>2:1 blok:</b> PR uzaması görülemez. Dar QRS büyük olasılıkla tip I, geniş QRS tip II. Atropin ya da egzersizle düzeliyorsa tip I, kötüleşiyorsa tip II.",
        "Bifasiküler blok (RBBB + sol fasiküler blok) ve alternan dal bloğu yaygın iletim hastalığını gösterir; senkopta pil endikasyonu."
      ]},
      { h: "Tedavi basamakları [AHA 2025 Part 9]", items: [
        "<b>Atropin 1 mg IV</b>, 3-5 dakikada bir, toplam 3 mg (AHA 2025; ERC 0,5 mg). Hemodinamik bozukluklu bradikardide makul (2a).",
        "Atropin sinüs bradikardisi ve AV düğüm bloklarında etkili; <b>Mobitz II ve geniş QRS'li tam blokta etkisiz</b>. MI ve hipoksemide miyokard O2 tüketimini artırabilir.",
        "Atropine yanıt yoksa: <b>dopamin 5-20 µg/kg/dk</b> ya da <b>epinefrin 2-10 µg/dk</b> infüzyon, ya da transkütan pacing (2b); transvenöz pil hazırlanırken köprü.",
        "Dirençli instabil bradikardide geçici transvenöz pacing (2a). Damar yolu yoksa instabil yüksek dereceli blokta acil pacing düşünülebilir.",
        "<b>Transkütan pacing:</b> pedler anteroposterior ya da anteriyor-apikal; hız 70/dk ile başla; akımı elektriksel ve mekanik yakalama sağlanana kadar artır; çoğu hastada sedasyon gerekir."
      ]},
      { h: "Özel nedenler", items: [
        "<b>Beta bloker zehirlenmesi:</b> bradikardi + hipotansiyon + hipoglisemi. <b>KKB zehirlenmesi:</b> bradikardi + hipotansiyon + hiperglisemi.",
        "İkisinde de: ilk 1 saatte aktif kömür, yüksek doz insülin (1 Ü/kg bolus, 1 Ü/kg/saat), kalsiyum tuzları, glukagon (beta blokerde 3-10 mg IV, sonra 3-5 mg/saat), norepinefrin ya da epinefrin; dirençli şokta %20 lipid 1,5 mL/kg, ECMO.",
        "<b>Hiperkalemi:</b> sivri T, PR uzaması, QRS genişlemesi, P kaybı. Atropin ve pacing çoğu kez işe yaramaz; kalsiyum, insülin-glukoz, diyaliz.",
        "<b>Hipotermi:</b> Osborn (J) dalgası, uzamış aralıklar. Atropin ve pacing çoğu kez etkisiz; kontrollü ısıtma.",
        "Kalıcı pil (Sınıf I): semptomatik sinüs düğümü disfonksiyonu, semptomatik tam blok, Mobitz II (semptomdan bağımsız), yüksek dereceli blok, alternan dal bloğu."
      ]}
    ]
  },
  sorular: [
    { id: "br1", card: "bradikardi", stem: "74 yaşında hasta, baş dönmesi; nabız 38/dk, KB 78/44, konfüze. EKG'de dar QRS'li sinüs bradikardisi. İlk ilaç ve dozu hangisidir?",
      opts: ["Atropin 0,5 mg, toplam 1 mg", "Atropin 1 mg IV, 3-5 dakikada bir, toplam 3 mg", "Adenozin 6 mg", "Epinefrin 1 mg bolus", "İzoproterenol bolus"], ans: 1,
      exp: "AHA 2025 atropin dozunu 1 mg, 3-5 dakikada bir, en fazla 3 mg olarak verir; ERC 0,5 mg ile başlar. Dar QRS'li sinüs bradikardisinde atropin etkilidir.", ref: "Bradikardi sunumu, ACLS algoritması; AHA 2025 Part 9" },
    { id: "br2", card: "bradikardi", stem: "EKG'de PR aralığı sabit, ara ara QRS düşüyor, QRS 140 ms. Hasta hipotansif. Hangisi doğrudur?",
      opts: ["Wenckebach; atropin büyük olasılıkla yeterli", "Mobitz II; atropin büyük olasılıkla etkisiz, erken pacing hazırlığı", "1. derece blok; tedavi gerekmez", "Kavşak ritmi; izlem", "Sinüs aritmisi; tedavi gerekmez"], ans: 1,
      exp: "Sabit PR ile birden düşen QRS ve geniş QRS His-Purkinje düzeyinde Mobitz II'yi gösterir. Atropin AV düğüme etkilidir; infranodal blokta etkisizdir, erken transkütan pacing gerekir.", ref: "Bradikardi sunumu, Mobitz II ve atropin" },
    { id: "br3", card: "bradikardi", stem: "Mobitz I (Wenckebach) blok için hangisi doğrudur?",
      opts: ["PR sabit, ani QRS düşmesi", "PR giderek uzar, sonra QRS düşer; blok AV düğümde ve genellikle iyi huylu", "Her zaman kalıcı pil gerekir", "QRS her zaman geniştir", "Atropin kontrendikedir"], ans: 1,
      exp: "Wenckebach'ta PR giderek uzar ve bir QRS düşer; P-P sabit, R-R düzensiz; QRS dar. Asemptomatik ise tedavi gerektirmez.", ref: "Bradikardi sunumu, Mobitz I" },
    { id: "br4", card: "bradikardi", stem: "Tam AV bloklu hastada geniş QRS'li kaçış ritmi 28/dk. Bu ritim için hangisi doğrudur?",
      opts: ["Kavşak kaçışıdır, stabildir", "Ventriküler kaçıştır, instabildir; atropine yanıt beklenmez", "Atropin ilk ve kesin tedavidir", "Pacing kontrendikedir", "Tedavi gerekmez"], ans: 1,
      exp: "Ventriküler kaçış geniş QRS'li ve 20-40/dk'dır, instabildir. Kavşak kaçışı dar QRS 40-60/dk'dır. Geniş QRS'li bradikardide atropin etkisizdir, erken pacing gerekir.", ref: "Bradikardi sunumu, 3. derece AV blok" },
    { id: "br5", card: "bradikardi", stem: "2:1 AV blokta tipini ayırmaya yardımcı bulgu hangisidir?",
      opts: ["PR'nin giderek uzaması", "QRS genişliği ve atropine yanıt: dar QRS ve atropinle düzelme tip I'i düşündürür", "P dalgası morfolojisi", "Hastanın yaşı", "Troponin düzeyi"], ans: 1,
      exp: "2:1 blokta ardışık iletim olmadığı için PR uzaması görülemez. Dar QRS ve atropin ya da egzersizle düzelme tip I, geniş QRS ve kötüleşme tip II lehinedir; kesin ayrım için elektrofizyolojik çalışma gerekebilir.", ref: "Bradikardi sunumu, 2:1 AV blok" },
    { id: "br6", card: "bradikardi", stem: "Atropine yanıt vermeyen instabil bradikardide transvenöz pil hazırlanırken köprü tedavi seçenekleri hangisidir?",
      opts: ["Adenozin veya verapamil", "Dopamin 5-20 µg/kg/dk ya da epinefrin 2-10 µg/dk infüzyonu ya da transkütan pacing", "Amiodaron yükleme", "Magnezyum 2 g", "Digoksin"], ans: 1,
      exp: "Atropine yanıtsız bradikardide IV adrenerjik agonistler (dopamin, epinefrin) ya da transkütan pacing düşünülebilir (2b); medikal tedaviye dirençli persistan instabil bradikardide geçici transvenöz pacing makul (2a).", ref: "AHA 2025 Part 9, bradikardi; bradikardi sunumu" },
    { id: "br7", card: "bradikardi", stem: "Transkütan pacing uygulamasında hangisi doğrudur?",
      opts: ["Hız 40/dk ile başlanır", "Elektriksel yakalama monitörde görülünce yeterlidir", "Hız 70/dk ile başlanır, akım yakalama sağlanana kadar artırılır; elektriksel ve mekanik yakalama doğrulanır", "Sedasyon kontrendikedir", "Asistolide ilk tedavidir"], ans: 2,
      exp: "Başlangıç hızı 70/dk; akım yakalama sağlanana kadar artırılır. Monitördeki elektriksel yakalama tek başına yetmez, nabızla mekanik yakalama doğrulanır. Çoğu hastada sedasyon gerekir; yerleşmiş arrestte rutin pacing önerilmez.", ref: "Bradikardi sunumu, transkütan pacing; AHA 2025 Part 9" },
    { id: "br8", card: "bradikardi", stem: "Bilinmeyen miktarda ilaç almış hastada nabız 40/dk, KB 70/40, kan şekeri 48 mg/dL. Hangi zehirlenme en olasıdır?",
      opts: ["Kalsiyum kanal blokeri", "Beta bloker", "Digoksin", "Organofosfat", "TCA"], ans: 1,
      exp: "Bradikardi + hipotansiyon + hipoglisemi beta bloker zehirlenmesini düşündürür. KKB zehirlenmesinde ise tipik olarak hiperglisemi görülür.", ref: "Bradikardi sunumu, beta bloker ve KKB zehirlenmesi" },
    { id: "br9", card: "bradikardi", stem: "Verapamil zehirlenmesinde bradikardi, hipotansiyon ve kan şekeri 310 mg/dL var. Antidot tedavisinin temel taşlarından hangisi yanlış verilmiştir?",
      opts: ["Kalsiyum tuzları", "Yüksek doz insülin 1 Ü/kg bolus, 1 Ü/kg/saat", "Norepinefrin", "Hiperglisemi olduğu için insülin kontrendike", "Dirençli şokta %20 lipid emülsiyonu"], ans: 3,
      exp: "KKB zehirlenmesinde hiperglisemi tipiktir ve yüksek doz insülin tedavinin temelidir; hiperglisemi insülini engellemez (glukoz izlenerek verilir).", ref: "Bradikardi sunumu, KKB zehirlenmesi" },
    { id: "br10", card: "bradikardi", stem: "Diyaliz hastasında nabız 36/dk, sivri T dalgaları ve geniş QRS var. En uygun ilk yaklaşım hangisidir?",
      opts: ["Atropin 1 mg ve transkütan pacing yeterlidir", "Kalsiyum, insülin-glukoz ve diyaliz planı; atropin ve pacing çoğu kez etkisizdir", "Amiodaron", "Adenozin", "Yalnız izlem"], ans: 1,
      exp: "Hiperkalemiye bağlı bradikardide atropin ve pacing genellikle işe yaramaz; kalsiyumla membran stabilizasyonu, insülin-glukozla potasyumu hücre içine alma ve diyaliz gerekir.", ref: "Bradikardi sunumu, hiperkalemi" },
    { id: "br11", card: "bradikardi", stem: "Kafa travmalı hastada bilinç bozuluyor; KB 190/100, nabız 46/dk, solunumu düzensiz. Bu bradikardinin nedeni hangisidir?",
      opts: ["İnferior MI", "Artmış kafa içi basınç (Cushing refleksi)", "Beta bloker kullanımı", "Hipotiroidi", "Vazovagal senkop"], ans: 1,
      exp: "Hipertansiyon, bradikardi ve düzensiz solunum üçlüsü artmış kafa içi basıncı gösteren Cushing refleksidir; tedavi nedene yönelir.", ref: "Bradikardi sunumu, ekstrinsik nedenler" },
    { id: "br12", card: "bradikardi", stem: "Aşağıdakilerden hangisi kalıcı pil için Sınıf I endikasyon DEĞİLDİR?",
      opts: ["Semptomatik sinüs düğümü disfonksiyonu", "Mobitz II (semptomdan bağımsız)", "Alternan dal bloğu", "Asemptomatik 1. derece AV blok (PR 230 ms)", "Semptomatik 3. derece AV blok"], ans: 3,
      exp: "Asemptomatik 1. derece blok tedavi gerektirmez. Semptomatik sinüs düğümü hastalığı, semptomatik tam blok, Mobitz II, yüksek dereceli blok ve alternan dal bloğu Sınıf I endikasyondur.", ref: "Bradikardi sunumu, kalıcı pil endikasyonları" },
    { id: "br13", card: "bradikardi", stem: "Akut inferior MI'lı hastada nabız 42/dk, dar QRS'li 2. derece Wenckebach blok, KB 84/50. Atropin verilirken nelere dikkat edilir?",
      opts: ["Atropin inferior MI'da kontrendikedir", "Atropin etkili olabilir ama miyokard O2 tüketimini artırabilir; gerekli en düşük doz ve yakın izlem", "Atropin yerine adenozin verilir", "Doz 3 mg tek seferde verilir", "Önce digoksin verilir"], ans: 1,
      exp: "Dar QRS'li AV düğüm bloğunda atropin etkilidir; ancak MI ve hipoksemide miyokardın oksijen talebini artırabileceği için dikkatli kullanılır.", ref: "Bradikardi sunumu, atropin" },
    { id: "br14", card: "bradikardi", stem: "Hasta sinüs sendromu için hangisi doğrudur?",
      opts: ["En sık nedeni miyokardit", "Sinüs duraklaması >3 saniye, bradikardi-taşikardi sendromu görülebilir; semptomatikse kalıcı pil", "Atropinle kalıcı tedavi edilir", "Yalnız gençlerde görülür", "Ablasyon ilk tedavidir"], ans: 1,
      exp: "Hasta sinüs sendromunda sinüs bradikardisi, >3 saniyelik duraklama, yavaş AF ve bradikardi-taşikardi sendromu görülebilir; en sık neden yaşa bağlı fibrozis, semptomatikse kalıcı pil.", ref: "Bradikardi sunumu, hasta sinüs sendromu" },
    { id: "br15", card: "bradikardi", stem: "Beta bloker zehirlenmesinde glukagon dozu hangisidir?",
      opts: ["0,5 mg IM", "3-10 mg IV, sonra 3-5 mg/saat infüzyon", "50 mg IV bolus", "1 mg/kg", "Glukagon kullanılmaz"], ans: 1,
      exp: "Sunumdaki şema glukagon 3-10 mg IV, ardından 3-5 mg/saat infüzyondur; yüksek doz insülin, kalsiyum ve vazopresörlerle birlikte kullanılır.", ref: "Bradikardi sunumu, beta bloker zehirlenmesi" },
    { id: "br16", card: "bradikardi", stem: "Akut semptomatik bradikardide AHA 2025'in 1. sınıf önerisi hangisidir?",
      opts: ["Tüm hastalara transvenöz pil", "Geri döndürülebilir nedenlerin değerlendirilmesi ve tedavisi", "Rutin izoproterenol", "Rutin magnezyum", "Atropin 0,5 mg sınırı"], ans: 1,
      exp: "Akut semptomatik bradikardide reversibl nedenlerin değerlendirilmesi ve tedavisi 1. sınıf öneridir; atropin 2a, adrenerjik ajanlar ve transkütan pacing 2b'dir.", ref: "AHA 2025 Part 9, bradikardi" },
    { id: "br17", card: "bradikardi", stem: "Bifasiküler blok (RBBB + sol anteriyor fasiküler blok) olan hastada açıklanamayan senkop öyküsü var. En doğru yorum hangisidir?",
      opts: ["Bulgular masumdur, taburcu", "Kalan tek fasikül de tutulursa tam blok gelişebilir; pil endikasyonu açısından değerlendirme", "Dal blokları bradikardi yapmaz, ilgisiz", "Atropin profilaksisi", "Yalnız ekokardiyografi yeterli"], ans: 1,
      exp: "Bifasiküler blokta üç iletim yolundan ikisi tutulmuştur; kalan yol tutulursa tam AV blok gelişir. Senkop varsa pil endikasyonu gündeme gelir.", ref: "Bradikardi sunumu, bradikardiye ilerleyebilen iletim bozuklukları" },
    { id: "br18", card: "bradikardi", stem: "Kor hipotermide (28 °C) bradikardisi olan hastada hangisi doğrudur?",
      opts: ["Atropin ilk tedavidir", "Transkütan pacing ilk tedavidir", "Atropin ve pacing çoğu kez etkisizdir; kontrollü ısıtma esastır", "İzoproterenol verilir", "Bradikardi hipotermide görülmez"], ans: 2,
      exp: "Hipotermide bradikardi sıktır ve atropin ile pacing çoğu kez işe yaramaz; tedavinin temeli kontrollü ısıtmadır. EKG'de Osborn (J) dalgası görülebilir.", ref: "Bradikardi sunumu, hipotermi" },
    { id: "br19", card: "bradikardi", stem: "Damar yolu açılamayan, instabil yüksek dereceli AV bloklu hastada ilk yaklaşım hangisidir?",
      opts: ["IO yol açılana kadar beklemek", "Acil pacing düşünmek", "IM atropin", "Endotrakeal atropin", "Yalnız oksijen"], ans: 1,
      exp: "AHA 2025: instabil yüksek dereceli AV blokta IV/IO erişim yoksa acil pacing düşünülebilir (2b).", ref: "AHA 2025 Part 9, bradikardi" },
    { id: "br20", card: "bradikardi", stem: "1. derece AV blok için hangisi doğrudur?",
      opts: ["PR >200 ms, değişken; QRS düşer", "PR >200 ms sabit, her P'yi QRS izler; genellikle asemptomatik ve tedavi gerektirmez", "Her zaman atropin gerekir", "Mobitz II'nin erken evresidir", "Kalıcı pil Sınıf I endikasyonudur"], ans: 1,
      exp: "1. derece blokta PR uzun ama sabittir ve iletim 1:1'dir; genellikle tedavi gerekmez. PR >300 ms ve semptom varsa pacing düşünülebilir (2a).", ref: "Bradikardi sunumu, 1. derece AV blok" }
  ]
});

  // 05-koah.js
T({
  sources: {
    GOLD26: { name: "GOLD 2026 raporu: KOAH alevlenme yönetimi ağırlıklı Türkçe klinik özet", file: "GOLD_2026_Turkce_Ozet_Acil.docx", ref: "GOLD 2026 Report, Global Strategy for COPD", year: 2026 }
  },
  cats: [{ id: "pulmoner", name: "Pulmoner", hint: "PE, KOAH, astım" }],
  card: {
    id: "koah",
    title: "KOAH alevlenmesi",
    cat: "pulmoner",
    src: "GOLD26",
    checked: "22 Aralık 2026",
    tags: "koah copd alevlenme gold 2026 niv hfnt steroid prednizon antibiyotik nebül salbutamol ipratropium rome şiddet hiperkapni",
    lead: "Şiddeti Rome ölçütleriyle belirle, taklitçileri dışla; kontrollü oksijen, kısa etkili bronkodilatör, 5 gün 40 mg prednizon; asidozda ilk ventilasyon NIV.",
    sections: [
      { h: "Tanım ve taklitçiler [Bölüm 4]", items: [
        "Semptomların birkaç gün içinde (en çok 14 gün) kötüleşmesi: artmış dispne, öksürük ve balgam; taşipne ve taşikardi eşlik edebilir.",
        "Pnömoni, PE, akut kalp yetmezliği, MI ve aritmi, pnömotoraks alevlenmeyi taklit eder ya da kötüleştirir.",
        "Alevlenme sonrası kalp-damar olay riski <b>1 yıla kadar</b> yüksek kalır.",
        "Yatan KOAH hastalarında PE oranı %5,9'a kadar; tromboemboli profilaksisi uygulanır."
      ]},
      { h: "Rome şiddet sınıflaması", items: [
        "<b>Hafif:</b> dispne VAS <5, SS <24, nabız <95, istirahat SaO2 ≥%92 ve değişim ≤%3, CRP <10.",
        "<b>Orta:</b> beş ölçütten en az üçü: VAS ≥5, SS ≥24, nabız ≥95, SaO2 <%92 ve/veya değişim >%3, CRP ≥10.",
        "<b>Ağır:</b> orta ölçütler + kan gazında PaO2 ≤60 mmHg ve/veya hiperkapni ile asidoz (PaCO2 >45, pH <7,35).",
        "Alevlenmelerin %80'inden fazlası ayaktan tedavi edilir; yer kararını kırılganlık, komorbidite, bilinç ve ev desteği de belirler.",
        "Ağır olguda altın standart arter kan gazı; hafiflerde venöz gaz yardımcı. Koyu ciltte oksimetre yanıltabilir."
      ]},
      { h: "İlaç tedavisi", items: [
        "<b>SABA ± kısa etkili antikolinerjik:</b> nebülize saatte bir 2-3 doz, sonra yanıta göre 2-4 saatte bir; pMDI ile saatte 1-2 puf.",
        "Nebülizatör <b>hava ile</b> çalıştırılır, oksijenle değil: oksijenle nebül PaCO2'yi yükseltebilir.",
        "<b>Prednizon 40 mg/gün, 5 gün</b>; oral IV kadar etkili. Uzun kürler pnömoni ve ölüm riskini artırır. Nebülize budesonid bazı hastalarda alternatif.",
        "<b>Antibiyotik ölçütleri:</b> dört semptomdan (dispne artışı, ateş, balgam miktarı artışı, pürülans artışı) en az ikisi ve biri pürülans artışı; ya da önceki alevlenmede pozitif balgam kültürü; ya da invaziv veya noninvaziv ventilasyon gereksinimi.",
        "Seçenekler: amoksisilin-klavulanat, makrolid, tetrasiklin, seçilmiş hastada kinolon. Ayaktan ≤5 gün; genel süre 5-7 gün. YBÜ hastasında antibiyotiğin yararı güçlü.",
        "Nokta bakım CRP'si antibiyotik kullanımını güvenle azaltır; prokalsitonin temelli protokoller önerilmez (YBÜ'de daha yüksek ölümle ilişkili).",
        "<b>IV teofilin ve aminofilin önerilmez.</b> Balgamı atamayan hastada N-asetilsistein yardımcı olabilir."
      ]},
      { h: "Solunum desteği", items: [
        "Hipoksemide kontrollü oksijen ilk basamak. Standart oksijene rağmen hipoksemik, hiperkapnik ya da NIV'i tolere edemeyen hastada yüksek akımlı nazal kanül (10-60 L/dk).",
        "Hiperkapnik solunum yetmezliğinde ERS hâlâ <b>NIV'i yüksek akıma tercih eder</b>; yüksek akım NIV'in yerini almaz.",
        "<b>NIV endikasyonu (biri yeter):</b> PaCO2 ≥45 mmHg ve pH <7,35; ağır dispne ve solunum kası yorgunluğu bulguları; oksijene rağmen süren hipoksemi.",
        "NIV ilk ventilasyon modudur: başarı %80-85, ölüm ve entübasyonu azaltır. Hasta en az 4 saat desteksiz rahatsa NIV ayırma süreci olmadan kesilebilir.",
        "<b>Entübasyon:</b> NIV ya da yüksek akıma rağmen hayatı tehdit eden hipoksemi, NIV'i tolere edememe, arrest sonrası, sedasyonla kontrol edilemeyen ajitasyon ya da bilinç bulanıklığı, masif aspirasyon ya da kusma, sekresyonları atamama, vazoaktife yanıtsız instabilite, ağır aritmi.",
        "KOAH'lı hastanın ventilasyondaki akut ölümü KOAH dışı nedenlerle ventile edilenlerden düşüktür; yaş ve KOAH tanısı tek başına YBÜ'den kaçınma gerekçesi değildir."
      ]},
      { h: "Taburculuk ve önleme", items: [
        "Taburculuktan sonraki 30 günde hastaların %30-50'si yeniden yatar. İnhaler tekniği, idame tedavisi, komorbidite ve rehabilitasyon planı verilir.",
        "İlk ay içinde erken kontrol yeniden yatışı azaltır; 3. ayda spirometri ve uzun süreli oksijen değerlendirmesi.",
        "<b>GOLD 2026 E grubu:</b> önceki yıl tek bir orta ya da ağır alevlenme yeter (eskiden ≥2 orta). Başlangıç LABA+LAMA; eozinofil ≥300 ise LABA+LAMA+ICS.",
        "LABA+LAMA alırken alevlenen hastada eozinofil ≥100 ise ICS eklenir; <100 ise sigara içmeyende azitromisin, FEV1 <%50 ve kronik bronşitte roflumilast düşünülür.",
        "LABA+ICS ikilisi artık önerilmez; ICS gerekiyorsa üçlü tedavi. Kalp-damar endikasyonu varsa beta blokerden kaçınılmaz."
      ]}
    ]
  },
  sorular: [
    { id: "ko1", card: "koah", stem: "KOAH alevlenmesiyle gelen hastada dispne VAS 7, SS 26/dk, nabız 102/dk, SaO2 %90, CRP 18 mg/L. Kan gazında PaO2 66 mmHg, PaCO2 43 mmHg, pH 7,39. Rome sınıflamasına göre şiddet hangisidir?",
      opts: ["Hafif", "Orta", "Ağır", "Ventilatuar yetmezlik", "Sınıflanamaz"], ans: 1,
      exp: "Beş ölçütün hepsi orta düzeyde; ağır için PaO2 ≤60 mmHg ve/veya hiperkapni ile asidoz gerekir. Bu hastada ikisi de yok.", ref: "GOLD 2026, Rome sınıflaması" },
    { id: "ko2", card: "koah", stem: "KOAH alevlenmesinde SABA nebülizasyonu için hangisi doğrudur?",
      opts: ["Nebülizatör oksijenle çalıştırılmalı", "Nebülizatör hava ile çalıştırılmalı; oksijenle nebül PaCO2'yi yükseltebilir", "Yüksek doz sürekli SABA tercih edilir", "pMDI nebülizatörden belirgin üstündür", "IV salbutamol ilk seçenektir"], ans: 1,
      exp: "Oksijenle çalıştırılan nebülizasyon PaCO2 artışı riski taşır; hava kaynaklı nebül tercih edilir. pMDI ile nebülizatör arasında FEV1 farkı yoktur, yüksek doz SABA'dan kaçınılır.", ref: "GOLD 2026, bronkodilatörler" },
    { id: "ko3", card: "koah", stem: "KOAH alevlenmesinde sistemik steroid için GOLD 2026 önerisi hangisidir?",
      opts: ["Metilprednizolon 125 mg IV, 14 gün", "Prednizon 40 mg/gün, 5 gün; oral IV kadar etkili", "Prednizon 60 mg, azaltarak 3 hafta", "Steroid yalnız eozinofil >300'de", "Yalnız inhale steroid"], ans: 1,
      exp: "Önerilen 40 mg prednizon eşdeğeri 5 gündür; uzun kürler pnömoni ve ölüm riskini artırır, oral uygulama IV kadar etkilidir. Eozinofil temelli karar henüz rutin pratik değil.", ref: "GOLD 2026, glukokortikoidler" },
    { id: "ko4", card: "koah", stem: "Hangi KOAH alevlenmesinde antibiyotik endikasyonu YOKTUR?",
      opts: ["Dispne artışı ve balgam pürülansında artış", "NIV gereken hasta", "Önceki alevlenmede balgam kültürü pozitif", "Dispne ve balgam miktarında artış, pürülans değişmemiş, ateş yok", "Ateş, dispne ve pürülan balgam"], ans: 3,
      exp: "Dört semptomdan en az ikisi olmalı ve biri pürülans artışı olmalı; ya da ventilasyon gereksinimi ya da önceki pozitif kültür. Pürülans yoksa ve yalnız dispne ile miktar artmışsa ölçüt karşılanmaz.", ref: "GOLD 2026, antibiyotik ölçütleri" },
    { id: "ko5", card: "koah", stem: "Ayaktan tedavi edilecek KOAH alevlenmesinde antibiyotik süresi ne olmalıdır?",
      opts: ["≤5 gün", "10 gün", "14 gün", "21 gün", "Kültür sonucuna kadar"], ans: 0,
      exp: "Ayaktan tedavide ≤5 gün önerilir; kısa süre uzun tedaviyle aynı klinik ve bakteriyolojik etkinliğe sahip. Genel önerilen süre 5-7 gün.", ref: "GOLD 2026, antibiyotikler" },
    { id: "ko6", card: "koah", stem: "KOAH alevlenmesinde kan gazında pH 7,30, PaCO2 62 mmHg; hasta uyanık ve koopere. En uygun solunum desteği hangisidir?",
      opts: ["Yalnız rezervuarlı maske", "NIV", "Hemen entübasyon", "Yüksek akım NIV'den üstün, ilk seçenek", "Aminofilin infüzyonu"], ans: 1,
      exp: "PaCO2 ≥45 ve pH <7,35 tek başına NIV endikasyonudur; NIV ilk ventilasyon modudur, ölüm ve entübasyonu azaltır. Hiperkapnik yetmezlikte ERS NIV'i yüksek akıma tercih eder.", ref: "GOLD 2026, NIV endikasyonları" },
    { id: "ko7", card: "koah", stem: "Aşağıdakilerden hangisi tek başına NIV başlatmak için yeterli DEĞİLDİR?",
      opts: ["PaCO2 50 mmHg ve pH 7,31", "Aksesuar kas kullanımı ve paradoks solunumla ağır dispne", "Ek oksijene rağmen süren hipoksemi", "PaCO2 52 mmHg ve pH 7,38", "Solunum kası yorgunluğu bulguları"], ans: 3,
      exp: "Hiperkapni asidozla birlikte (pH <7,35) olmalıdır; pH normal kompanse hiperkapni tek başına NIV endikasyonu değildir. Ağır dispne ve kas yorgunluğu bulguları gaz sonucu beklenmeden NIV kararı verdirebilir.", ref: "GOLD 2026, Şekil 4.8" },
    { id: "ko8", card: "koah", stem: "NIV başlanan KOAH hastasında aşağıdakilerden hangisi entübasyon endikasyonudur?",
      opts: ["PaCO2'nin 58'den 52'ye düşmesi", "Sedasyonla kontrol edilemeyen ajitasyon ve sekresyonlarını atamama", "SS'nin 28'den 22'ye inmesi", "Hafif burun köprüsü kızarıklığı", "CRP yüksekliği"], ans: 1,
      exp: "NIV toleranssızlığı, sedasyonla kontrol edilemeyen ajitasyon, sekresyonları atamama, masif aspirasyon, dirençli instabilite ve hayatı tehdit eden hipoksemi invaziv ventilasyon endikasyonlarıdır.", ref: "GOLD 2026, Şekil 4.9" },
    { id: "ko9", card: "koah", stem: "KOAH alevlenmesinde IV aminofilin için GOLD 2026 ne der?",
      opts: ["İlk basamak bronkodilatör", "SABA'ya yanıtsızlıkta önerilir", "Önerilmez; yan etki riski yarardan ağır basar", "Yalnız NIV'de önerilir", "Yalnız gece verilir"], ans: 2,
      exp: "IV metilksantinler (teofilin, aminofilin) yan etki profili nedeniyle önerilmez.", ref: "GOLD 2026, bronkodilatörler" },
    { id: "ko10", card: "koah", stem: "KOAH alevlenmesinde antibiyotik kararında biyobelirteç kullanımı için hangisi doğrudur?",
      opts: ["Prokalsitonin algoritması YBÜ'de önerilir", "Nokta bakım CRP'si antibiyotik kullanımını güvenle azaltır; prokalsitonin protokolleri önerilmez", "CRP kullanılmaz", "Prokalsitonin <0,25'te antibiyotik zorunlu", "Biyobelirteç yalnız ayaktan hastada kontrendike"], ans: 1,
      exp: "CRP rehberli reçete sonuçları kötüleştirmeden antibiyotik kullanımını azalttı. Prokalsitonin hastanede kullanımı azaltmadı ve YBÜ'de daha yüksek ölümle ilişkilendirildi; GOLD önermiyor.", ref: "GOLD 2026, CRP ve prokalsitonin" },
    { id: "ko11", card: "koah", stem: "Geçen yıl yatış gerektirmeyen tek bir orta alevlenme geçirmiş, CAT skoru 8 olan KOAH hastası GOLD 2026'ya göre hangi gruptadır?",
      opts: ["A", "B", "E", "C", "D"], ans: 2,
      exp: "GOLD 2026'da tek bir orta ya da ağır alevlenme, semptomdan bağımsız olarak E grubu için yeterlidir (eskiden ≥2 orta ya da ≥1 ağır gerekiyordu).", ref: "GOLD 2026, ABE şeması" },
    { id: "ko12", card: "koah", stem: "LABA+LAMA kullanırken alevlenmeyle gelen hastada kan eozinofili 180/µL. Taburculukta idame tedavi için önerilen değişiklik hangisidir?",
      opts: ["ICS eklenmez", "ICS eklenip LABA+LAMA+ICS'ye geçilir", "LAMA kesilip LABA+ICS'ye geçilir", "Roflumilast zorunlu", "Teofilin eklenir"], ans: 1,
      exp: "LABA+LAMA altında alevlenen hastada eozinofil ≥100 ise üçlü tedaviye geçilir; eozinofil arttıkça yarar büyür. LABA+ICS ikilisi artık önerilmez.", ref: "GOLD 2026, ICS ve eozinofil" },
    { id: "ko13", card: "koah", stem: "KOAH alevlenmesi sonrası taburcu edilen hastalarla ilgili hangisi doğrudur?",
      opts: ["Kalp-damar riski 1 hafta içinde normale döner", "30 günde %30-50'si yeniden yatar; ilk ay içinde kontrol önerilir", "Uzun süreli oksijen ihtiyacı taburculukta belirlenir", "Rehabilitasyon 6 ay sonra başlar", "İnhaler tekniği kontrolü gerekmez"], ans: 1,
      exp: "Yeniden yatış sıktır ve ölümle ilişkilidir; ilk ay içinde erken kontrol yeniden yatışı azaltır. Kalp-damar risk 1 yıla kadar yüksek kalır; uzun süreli oksijen ihtiyacı izlemde belirlenir.", ref: "GOLD 2026, taburculuk ve takip" },
    { id: "ko14", card: "koah", stem: "KOAH alevlenmesiyle yatan hastada NIV 2. gün başarılı; hasta 4 saattir desteksiz rahat soluyor. NIV için doğru adım hangisidir?",
      opts: ["Kademeli ayırma protokolü zorunlu", "Ayırma süreci olmadan doğrudan kesilebilir", "En az 72 saat daha sürdürülür", "Yüksek akıma geçilmeden kesilemez", "Gece NIV 2 hafta sürdürülür"], ans: 1,
      exp: "Hasta düzeldiyse ve en az 4 saat desteksiz soluyabiliyorsa NIV ayırma dönemine gerek olmadan kesilebilir.", ref: "GOLD 2026, NIV" },
    { id: "ko15", card: "koah", stem: "KOAH alevlenmesi düşünülen hastada aşağıdakilerden hangisi alevlenmeyi taklit edebilecek durumlardan biri olarak SAYILMAZ?",
      opts: ["Pulmoner emboli", "Pnömotoraks", "Akut kalp yetmezliği", "Pnömoni", "Hipertiroidi"], ans: 4,
      exp: "GOLD pnömoni, PE, akut kalp yetmezliği, MI ve aritmiler ile pnömotoraksı alevlenmeyi taklit eden ya da kötüleştiren durumlar olarak sayar.", ref: "GOLD 2026, ayırıcı tanı" },
    { id: "ko16", card: "koah", stem: "Hiperkapnik KOAH alevlenmesinde yüksek akımlı nazal kanülün yeri için hangisi doğrudur?",
      opts: ["NIV'in yerini tamamen almıştır", "NIV kontrendike ya da tolere edilemiyorsa ya da NIV'e ek olarak seçenektir; ERS NIV'i tercih eder", "Hiç kullanılmaz", "Yalnız evde kullanılır", "Entübasyondan sonra kontrendikedir"], ans: 1,
      exp: "Yüksek akım hipoksemik, hiperkapnik ya da NIV'i tolere edemeyen hastada seçenektir; ancak hiperkapnik yetmezlikte ERS NIV'i tercih eder. Çalışmalarda yüksek akım kolundaki hastaların yaklaşık %30'u 6. saatte NIV'e geçti.", ref: "GOLD 2026, HFNT" },
    { id: "ko17", card: "koah", stem: "KOAH ve koroner arter hastalığı olan, beta bloker kullanan hasta alevlenmeyle geliyor. Taburculukta beta bloker için doğru yaklaşım hangisidir?",
      opts: ["KOAH nedeniyle kesilir", "Kalp-damar endikasyonu varsa sürdürülür; KOAH tanısı tek başına engel değildir", "Yalnız selektif olmayan beta bloker", "Yarı doza indirilir", "Kalsiyum kanal blokerine geçilir"], ans: 1,
      exp: "Komorbiditeler kendi kılavuzlarına göre tedavi edilir; kalp-damar endikasyonu olan KOAH hastasında beta blokerden kaçınılmamalıdır.", ref: "GOLD 2026, multimorbidite" },
    { id: "ko18", card: "koah", stem: "Yatan KOAH alevlenmesi hastasında aşağıdaki adjuvan uygulamalardan hangisi önerilir?",
      opts: ["Rutin IV aminofilin", "Farmakolojik tromboemboli profilaksisi", "Rutin prokalsitonin rehberli antibiyotik", "14 günlük steroid", "Oksijenle nebül"], ans: 1,
      exp: "Yatan KOAH hastalarında DVT/PE riski artmıştır (PE %5,9'a kadar); tromboemboli profilaksisi uygulanmalıdır.", ref: "GOLD 2026, diğer farmakoterapi" },
    { id: "ko19", card: "koah", stem: "Yatan KOAH hastasında solunum sayısı 30, nabız 115, aksesuar kas kullanımı var, yeni gelişen konfüzyon mevcut; FiO2 %40 ile hipoksemi düzelmiyor, PaCO2 68 mmHg, pH 7,22. Bu tablo hangi sınıftadır?",
      opts: ["Solunum yetmezliği yok", "Solunum yetmezliği var, hayatı tehdit etmiyor", "Ventilatuar yetmezlik (hayatı tehdit eden)", "Hafif alevlenme", "Orta alevlenme"], ans: 2,
      exp: "Akut bilinç değişikliği, FiO2 >%40 ile düzelmeyen hipoksemi ve PaCO2 >60 ile pH ≤7,25 birlikteliği hayatı tehdit eden ventilatuar yetmezlik sınıfıdır.", ref: "GOLD 2026, yatan hastada sınıflama" },
    { id: "ko20", card: "koah", stem: "Sık alevlenen, FEV1'i %40, kronik bronşiti olan ve üçlü tedaviye rağmen alevlenen sigara içen hastada eozinofil 60/µL. Hangisi uygun seçenektir?",
      opts: ["Dupilumab", "Roflumilast eklenmesi", "ICS dozunu iki katına çıkarmak", "Azitromisin (sigara içtiği için en uygun)", "LABA+ICS'ye geçiş"], ans: 1,
      exp: "Eozinofil <100 olan hastada ICS'nin ek yararı sınırlıdır. FEV1 <%50, kronik bronşit ve önceki yatış varsa roflumilast; azitromisin özellikle sigara içmeyenlerde düşünülür. Biyolojikler eozinofil ≥300'de gündeme gelir.", ref: "GOLD 2026, izlemde tedavi" }
  ]
});

  // 06-astim.js
T({
  sources: {
    GINA26: { name: "GINA 2026: astım tanı, tedavi ve alevlenme yönetimi (Türkçe özet)", file: "GINA_2026_Turkce_Ozet.docx", ref: "Global Strategy for Asthma Management and Prevention, 2026 Update", year: 2026 }
  },
  cats: [{ id: "pulmoner", name: "Pulmoner", hint: "PE, KOAH, astım" }],
  card: {
    id: "astim",
    title: "Astım alevlenmesi",
    cat: "pulmoner",
    src: "GINA26",
    checked: "22 Aralık 2026",
    tags: "astım alevlenme gina 2026 salbutamol ipratropium magnezyum steroid sessiz göğüs status astmatikus entübasyon ketamin permissif hiperkapni ics formoterol mart",
    lead: "Önce anafilaksiyi dışla; oksijen yalnız SpO2 <%92'de ve hedef %92-95, inhaler SABA, ilk saatte steroid. Sessiz göğüs iyileşme değil, tehlike işaretidir.",
    sections: [
      { h: "İlk değerlendirme", items: [
        "Kısa öykü ve muayeneyle birlikte <b>tedaviye hemen başla</b>.",
        "Anafilaksi bulguları varsa (ürtiker, anjiyoödem, hipotansiyon, besin, ilaç, böcek) <b>önce epinefrin, sonra bronkodilatör</b> (2026).",
        "Ayırıcı tanı: pnömotoraks, uyarılabilir larenks tıkanması (vokal kord disfonksiyonu), pnömoni, akut kalp yetmezliği, PE, yabancı cisim.",
        "Ölümcül astım için kırmızı bayraklar: daha önce entübasyon, son 1 yılda yatış ya da birden çok acil başvurusu, şu an oral steroid kullanmak ya da yakında kesmiş olmak, ayda 1 kutudan fazla SABA, ICS kullanmamak, psikiyatrik hastalık, besin alerjisi."
      ]},
      { h: "Şiddet", items: [
        "<b>Hafif-orta:</b> cümle kurar, SS normal ya da hafif artmış, SpO2 ≥%94-95, PEF >%50.",
        "<b>Ağır:</b> yalnız kelimelerle konuşur, öne eğilerek oturur, SS >30, nabız >120, belirgin aksesuar kas, SpO2 <%90-94, PEF ≤%50.",
        "<b>Hayatı tehdit eden:</b> konuşamaz, bilinç bulanık ya da ajite, torakoabdominal paradoks, <b>sessiz göğüs</b>, bradikardi, siyanoz, PEF <%33.",
        "Hışıltının azalması bilinç değişikliği ve artan solunum işiyle birlikteyse sessiz göğse ilerleme olabilir.",
        "18 yaş altında PRAM gibi geçerli skor kullanımı güçlü öneri."
      ]},
      { h: "Acil serviste tedavi", items: [
        "<b>Oksijen:</b> SpO2 <%92 olmadıkça verilmez; erişkin ve 6-11 yaşta üst hedef <b>%95</b>. 5 yaş ve altı ağır alevlenmede hedef ≥%92.",
        "<b>Salbutamol</b> pMDI + spacer 4-10 puf, ilk saatte 20 dakikada bir. Orta-ağır olguda nebülizatöre eşdeğer; nebül yalnız hayatı tehdit edende tercih edilir.",
        "Hafif alevlenmede budesonid-formoterol 160/4,5 µg 2 puf SABA'ya alternatif (2026). pMDI her puftan önce çalkalanır.",
        "<b>Sistemik steroid ilk saat içinde:</b> prednizolon 40-50 mg/gün, 5-7 gün; IV ancak oral alamayanda, etkinliği oral ile eşdeğer.",
        "Ağır ve hayatı tehdit eden olguda SABA'ya <b>ipratropium</b> eklenir (yatışı azaltabilir).",
        "Yoğun ilk tedaviye yanıt vermeyen ağır olguda <b>IV magnezyum sülfat</b> düşünülür.",
        "Rutin grafi, kan gazı ve antibiyotik gerekmez. IV beta agonist, rutin aminofilin, heliox, göğüs fizyoterapisi ve mukolitik önerilmez. <b>Sedatif kontrendike:</b> ajite hasta hipoksik olabilir."
      ]},
      { h: "Entübasyon ve ventilatör", items: [
        "Endikasyonlar: solunum arresti ya da yaklaşan arrest, maksimal tedaviye rağmen ağır hipoksemi, ilerleyici hiperkapniyle pH <7,25, bilinç kötüleşmesi ve tükenme, instabilite, NIV'e yanıtsızlık. Yüksek PaCO2 tek başına endikasyon değildir.",
        "Hazırlık: preoksijenasyon ve <b>sıvı yüklemesi</b> (entübasyon sonrası hipotansiyonun en sık nedeni göreli hipovolemi). Hasta oturur pozisyonda; apne süresince nazal kanülle 15 L/dk; agresif balon-maske ventilasyonundan kaçın.",
        "İndüksiyonda <b>ketamin</b> tercih edilir (bronkodilatör, hemodinamik olarak stabil); NIV toleransı için düşük dozu da kullanılabilir. Roküronyum ventilatör uyumsuzluğunu azaltır. Morfin ve atrakuryum gibi histamin salan ajanlardan kaçınılır.",
        "<b>Permissif hiperkapni:</b> tidal volüm 5-6 mL/kg, SS 10-12/dk, I:E en az 1:4-1:5, yüksek akım 60-80 L/dk, dış PEEP sıfır ya da çok düşük, plato <30 cmH2O, pH 7,15-7,20'ye kadar tolere edilir. Tepe basıncı yüksek olabilir, sorun değildir.",
        "Ventilatördeki hastada ani hipotansiyon ya da desatürasyonda <b>ilk adım hastayı ventilatörden ayırıp göğsün 30-60 saniye pasif boşalmasına izin vermek</b>. Düzelirse neden gaz hapsi (auto-PEEP). Diğerleri: tüp yer değiştirmesi, tıkanma, pnömotoraks, cihaz arızası."
      ]},
      { h: "Taburculuk", items: [
        "Semptomlar düzelmiş, PEF ya da FEV1 en iyinin %60-80'inden fazla ve stabil, SpO2 hedefte. Taburculuk öncesi akciğer fonksiyonu yeniden ölçülür.",
        "Oral steroid kürü tamamlanır (5-7 gün, azaltma gerekmez). <b>ICS içeren idame tedavi başlanır ya da artırılır</b>; yazılı eylem planı ve inhaler tekniği.",
        "Kontrol ilk hafta içinde. Acil başvuru ya da oral steroid gerektiren tek bir alevlenme bile idame tedavisinin gözden geçirilmesini gerektirir.",
        "Tercih edilen yol (Track 1): kurtarıcı olarak ICS-formoterol; SABA tek başına hiçbir basamakta önerilmez. MART kullanana ayrıca SABA yazılmaz.",
        "Gebelikte kontrolsüz astım kontrollüden daha risklidir; ICS kesilmez, akut tedavi yaklaşımı değişmez."
      ]}
    ]
  },
  sorular: [
    { id: "as1", card: "astim", stem: "Fıstık yedikten sonra hışıltı, yaygın ürtiker ve KB 82/50 ile gelen astımlı hastada ilk ilaç hangisidir?",
      opts: ["Salbutamol nebül", "IM epinefrin", "IV metilprednizolon", "İpratropium", "IV magnezyum"], ans: 1,
      exp: "GINA 2026: anafilaksi ile astım birlikteliğinde önce epinefrin, sonra bronkodilatör verilir; sıra tersine çevrilmez.", ref: "GINA 2026, ilk değerlendirme" },
    { id: "as2", card: "astim", stem: "Astım alevlenmesiyle gelen erişkinde SpO2 oda havasında %93. Oksijen için GINA 2026 önerisi hangisidir?",
      opts: ["Rezervuarlı maskeyle %100", "SpO2 %92'nin altında olmadığı için oksijen verilmez", "Hedef %98-100", "Nazal 4 L/dk rutin", "Yalnız nebül oksijenle yapılır"], ans: 1,
      exp: "2026'da hedefler aşağı çekildi: SpO2 <%92 olmadıkça oksijen verilmez, erişkin ve 6-11 yaşta üst hedef %95; aşırı oksijen zararlı olabilir.", ref: "GINA 2026, acil serviste oksijen" },
    { id: "as3", card: "astim", stem: "Orta-ağır astım alevlenmesinde salbutamol uygulaması için hangisi doğrudur?",
      opts: ["Nebülizatör pMDI+spacer'dan her zaman üstündür", "pMDI + spacer 4-10 puf, ilk saatte 20 dakikada bir; orta-ağır olguda nebüle eşdeğer", "IV salbutamol ilk seçenektir", "Saatte bir 2 puf yeterli", "pMDI çalkalanmadan kullanılır"], ans: 1,
      exp: "pMDI + spacer orta-ağır olguda nebülizatöre eşdeğerdir ve enfeksiyon yayılımını azaltır; nebül yalnız hayatı tehdit edende tercih edilir. IV beta agonistin kanıtı yoktur; pMDI her puftan önce çalkalanır.", ref: "GINA 2026, acil serviste SABA" },
    { id: "as4", card: "astim", stem: "Ağır astım alevlenmesinde hasta yorgun, uykulu; oskültasyonda hışıltı duyulmuyor. Bu bulgu için doğru yorum hangisidir?",
      opts: ["Bronkospazm çözülmüş, iyileşme", "Hava akımı çok azalmış; hayatı tehdit eden sessiz göğüs", "Pnömotoraks kesin", "Sedasyon için uygun an", "Yalnız gözlem yeterli"], ans: 1,
      exp: "Sessiz göğüs, hava akımının hışıltı bile oluşturamayacak kadar azaldığını gösterir; hayatı tehdit eden bulgudur ve acil müdahale gerektirir.", ref: "GINA 2026, şiddet sınıflaması" },
    { id: "as5", card: "astim", stem: "Ağır astım alevlenmesinde sistemik steroid için hangisi doğrudur?",
      opts: ["İlk saat içinde oral prednizolon 40-50 mg; IV yalnız oral alamayanda, etkinliği eşdeğer", "IV metilprednizolon oraldan üstündür", "Steroid yalnız yatırılan hastaya", "Steroid 3 haftada azaltılarak kesilir", "İnhale steroid sistemik steroidin yerini tutar"], ans: 0,
      exp: "Sistemik steroid mümkünse ilk saat içinde başlanır; oral IV'ye non-inferiordür. Kür 5-7 gündür ve azaltma gerekmez.", ref: "GINA 2026, acil serviste steroid" },
    { id: "as6", card: "astim", stem: "Yoğun SABA, ipratropium ve sistemik steroide 1 saatte yanıt vermeyen ağır astımda sıradaki ilaç hangisidir?",
      opts: ["Aminofilin yükleme", "IV magnezyum sülfat", "IV salbutamol", "Heliox", "Antibiyotik"], ans: 1,
      exp: "Yoğun ilk tedaviye yetersiz yanıt veren ağır olguda IV magnezyum düşünülür. Aminofilin, IV beta agonist ve heliox rutin önerilmez.", ref: "GINA 2026, acil serviste tedavi" },
    { id: "as7", card: "astim", stem: "Ajite, ağır astım alevlenmesi olan hastayı sakinleştirmek için midazolam istendi. Doğru yaklaşım hangisidir?",
      opts: ["Düşük doz midazolam güvenlidir", "Sedatif kontrendike; ajitasyon hipoksiye bağlı olabilir, hipoksi düzeltilir", "Haloperidol tercih edilir", "Morfin verilir", "Fiziksel kısıtlama"], ans: 1,
      exp: "Akut astımda sedatifler solunum depresyonu riski nedeniyle kontrendikedir; ajite hasta hipoksik olabilir.", ref: "GINA 2026, sık sorulan noktalar" },
    { id: "as8", card: "astim", stem: "Astım alevlenmesiyle gelen hastada aşağıdakilerden hangisi rutin olarak İSTENMEZ?",
      opts: ["Başvuruda PEF ölçümü", "Taburculuk öncesi PEF ölçümü", "Akciğer grafisi ve arter kan gazı", "SpO2 izlemi", "Anafilaksi bulgularını aramak"], ans: 2,
      exp: "Grafi ve kan gazı rutin istenmez; yalnız alternatif tanı şüphesi ya da hayatı tehdit eden ve yanıtsız olguda. Akciğer fonksiyonu başvuruda ve taburculuk öncesi ölçülmelidir.", ref: "GINA 2026, acil serviste tedavi" },
    { id: "as9", card: "astim", stem: "Aşağıdakilerden hangisi ölümcül ya da ölüme yakın astım için kırmızı bayrak DEĞİLDİR?",
      opts: ["Daha önce astım nedeniyle entübasyon", "Son bir yılda astım nedeniyle yatış", "Oral steroidi geçen hafta kesmiş olmak", "Ayda 3 kutu SABA kullanımı", "Çocuklukta başlamış alerjik astım ve düzenli ICS kullanımı"], ans: 4,
      exp: "Kırmızı bayraklar: önceki entübasyon, son 1 yılda yatış ya da birden çok acil başvurusu, oral steroid kullanımı ya da yakın kesilmesi, aşırı SABA, ICS kullanmamak, psikiyatrik hastalık ve besin alerjisi.", ref: "GINA 2026, kırmızı bayraklar" },
    { id: "as10", card: "astim", stem: "Status astmatikusta entübasyon için tercih edilen indüksiyon ajanı ve gerekçesi hangisidir?",
      opts: ["Propofol; hızlı etki", "Ketamin; bronkodilatör ve hemodinamik olarak görece stabil", "Etomidat; bronkodilatör etkisi en güçlü", "Morfin; analjezi", "Tiyopental; histamin salımı"], ans: 1,
      exp: "Ketamin bronkodilatör etkisi ve katekolamin salımıyla görece hemodinamik stabilitesi nedeniyle tercih edilir. Morfin ve atrakuryum gibi histamin salan ajanlardan kaçınılır.", ref: "GINA 2026, RSI ilaç seçimi" },
    { id: "as11", card: "astim", stem: "Entübe astım hastasında başlangıç ventilatör ayarı için en uygun kombinasyon hangisidir?",
      opts: ["TV 8-10 mL/kg, SS 20, PEEP 10", "TV 5-6 mL/kg, SS 10-12, I:E 1:4-1:5, dış PEEP sıfır ya da çok düşük", "TV 6 mL/kg, SS 30, I:E 1:1", "Hedef normal PaCO2 ve pH", "Düşük inspiratuvar akım 30 L/dk"], ans: 1,
      exp: "Amaç normal PaCO2 değil, gaz hapsini önleyecek uzun ekspiryumdur: düşük TV ve SS, kısa inspiryum, yüksek akım, sıfır ya da düşük PEEP; pH 7,15-7,20'ye kadar tolere edilir.", ref: "GINA 2026, permissif hiperkapni" },
    { id: "as12", card: "astim", stem: "Entübasyondan 10 dakika sonra astımlı hastada KB 70/40'a düştü, SpO2 %84. İlk yapılması gereken hangisidir?",
      opts: ["Bilateral iğne dekompresyonu", "Hastayı ventilatörden ayırıp göğsün 30-60 saniye pasif boşalmasına izin vermek", "PEEP'i artırmak", "Adrenalin 1 mg bolus", "Tüpü çıkarıp yeniden entübe etmek"], ans: 1,
      exp: "En sık neden gaz hapsi (auto-PEEP). Ventilatörden ayırıp pasif deflasyona izin vermek hem tanı hem tedavidir; hızlı düzelirse neden budur. Düzelmezse pnömotoraks, tüp sorunu ve hipovolemi araştırılır.", ref: "GINA 2026, peri-entübasyon hipotansiyonu" },
    { id: "as13", card: "astim", stem: "Ventilatördeki astım hastasında tepe basıncı 48 cmH2O, plato basıncı 24 cmH2O. Doğru yorum hangisidir?",
      opts: ["Barotravma riski çok yüksek, hemen TV düşürülür", "Tepe basıncı rezistif basınçtır; plato <30 olduğu sürece kabul edilebilir", "Tüp tıkalı, değiştirilmeli", "PEEP artırılmalı", "Pnömotoraks kesin"], ans: 1,
      exp: "Astımda yüksek tepe basıncı hava yolu direncini yansıtır, alveol basıncını değil. Hedef plato basıncını 30 cmH2O'nun altında tutmaktır.", ref: "GINA 2026, ventilasyon stratejisi" },
    { id: "as14", card: "astim", stem: "Astımlı hastada entübasyon sonrası hipotansiyonun en sık nedenlerinden biri olan ve öncesinde önlem alınması gereken durum hangisidir?",
      opts: ["Anafilaksi", "Göreli hipovolemi; preoksijenasyon ve sıvı yüklemesi yapılır", "Hipertermi", "Hipoglisemi", "Hiperkalemi"], ans: 1,
      exp: "Bu hastalar çoğu kez dehidrattır ve pozitif basınçlı ventilasyon venöz dönüşü azaltır; entübasyon öncesi intravasküler hacim ve preoksijenasyon en üst düzeye çıkarılır.", ref: "GINA 2026, entübasyon öncesi hazırlık" },
    { id: "as15", card: "astim", stem: "Astımda yüksek PaCO2 ile ilgili hangisi doğrudur?",
      opts: ["PaCO2 >45 her zaman entübasyon gerektirir", "Tek başına yüksek PaCO2 entübasyon endikasyonu değildir; ilerleyici hiperkapni ve pH <7,25 klinikle birlikte değerlendirilir", "Hiperkapni astımda görülmez", "Bikarbonat infüzyonu rutin verilir", "PaCO2 düşükse hasta güvendedir"], ans: 1,
      exp: "İlerleyici hiperkapni ile asidoz (pH <7,25) klinik tabloyla birlikte değerlendirilir; yüksek PaCO2 tek başına endikasyon değildir.", ref: "GINA 2026, entübasyon endikasyonları" },
    { id: "as16", card: "astim", stem: "Astım alevlenmesi sonrası taburcu edilen hastada hangisi doğrudur?",
      opts: ["Oral steroid 3 haftada azaltılarak kesilir", "ICS içeren idame tedavi başlanır ya da artırılır, kontrol ilk hafta içinde", "Yalnız SABA reçetesi yeterlidir", "Kontrol 3 ay sonra", "PEF ölçümü gerekmez"], ans: 1,
      exp: "İdame ICS başlanmadan taburcu edilen hasta yüksek tekrar riski taşır. Oral steroid 5-7 gün, azaltma gerekmez; ilk hafta içinde kontrol; taburculuk öncesi akciğer fonksiyonu tekrarlanır.", ref: "GINA 2026, taburculuk sonrası plan" },
    { id: "as17", card: "astim", stem: "Budesonid-formoterol ile MART kullanan hasta alevlenmeden sonra taburcu ediliyor. Kurtarıcı ilaç olarak hangisi doğrudur?",
      opts: ["Ayrıca salbutamol reçete edilir", "Aynı ICS-formoterol inhaleri; ayrıca SABA yazılmaz", "Yalnız ipratropium", "Oral salbutamol", "Montelukast"], ans: 1,
      exp: "MART'ta hem idame hem kurtarıcı aynı ICS-formoterol inhaleridir; ayrıca SABA yazmak kavramsal hatadır. Eylem planında kötüleşmede ICS-formoterol dozu artırılır.", ref: "GINA 2026, Track 1 ve taburculuk" },
    { id: "as18", card: "astim", stem: "Hafif astım alevlenmesinde acil serviste başlangıç tedavisi için GINA 2026'nın yeni alternatifi hangisidir?",
      opts: ["IV magnezyum", "Budesonid-formoterol 160/4,5 µg 2 puf", "Oral montelukast", "IV aminofilin", "Nebül budesonid tek başına"], ans: 1,
      exp: "Hafif sunumda salbutamol 4 puf pMDI + spacer ya da 2026'da eklenen alternatif olarak budesonid-formoterol 160/4,5 µg 2 puf ile başlanır.", ref: "GINA 2026, birinci basamakta yönetim" },
    { id: "as19", card: "astim", stem: "Astım alevlenmesinde antibiyotik için hangisi doğrudur?",
      opts: ["Her alevlenmeye makrolid", "Rutin önerilmez; yalnız bakteriyel enfeksiyon kanıtı varsa", "Ateş yoksa bile 5 gün", "Balgam sarıysa zorunlu", "Yalnız çocuklarda"], ans: 1,
      exp: "Antibiyotik rutin önerilmez; pnömoni ya da bakteriyel sinüzit gibi bakteriyel enfeksiyon kanıtı varsa verilir.", ref: "GINA 2026, acil serviste tedavi" },
    { id: "as20", card: "astim", stem: "Gebe astım hastası alevlenmeyle geliyor. Hangisi doğrudur?",
      opts: ["Gebelikte steroid kontrendikedir", "Akut tedavi yaklaşımı değişmez; maternal hipoksemiden kaçınmak fetüs için kritiktir, ICS kesilmez", "SABA kullanılmaz", "Oksijen hedefi %88", "Yalnız gözlem"], ans: 1,
      exp: "Kontrolsüz astım gebelikte kontrollüden daha risklidir. Alevlenmede SABA, sistemik steroid ve gerekirse oksijen verilir; ICS kesilmez.", ref: "GINA 2026, gebelik" }
  ]
});
})();
