/* Acil kartların üstü: önce yapılacaklar, sonra dozlar, sonra uyarı.
   Her sayı kartın kendi bölümlerinde de geçer. Kartta doz değişirse burası da değişir; yeni bilgi önce karta girer.
   zaman: adım numarası yerine süre. dozlar: [başlık, [[ilaç, doz, not]]]. */
window.ACILX_UST = {
  "yenidogan-resus": {
    adimlar: [
      "Kurula, ısıt, sırtını ov. İyiyse kordon <b>en az 60 saniye</b> bekler. Rutin aspirasyon yok.",
      "Solumuyor, iç çekiyor ya da hız <b>100'ün altı</b>: 60 saniye dolmadan <b>ventilasyon</b>, 20-30 cmH2O, 30-60/dk.",
      "Hız yükselmiyorsa <b>göğüs kalkıyor mu?</b> Başı konumla, maskeyi oturt, basıncı artır, larengeal maske ya da tüp.",
      "Göğsü kaldıran 30 saniyeden sonra hız <b>60'ın altı</b>: kompresyon <b>3:1</b>, %100 oksijen, göbek veni.",
      "60 saniye kompresyondan sonra hâlâ 60'ın altı: <b>epinefrin</b>. Soluk ve kan kaybı varsa hacim."
    ],
    dozlar: [
      ["Epinefrin (0,1 mg/mL)", [
        ["Göbek veni ya da IO","0,01-0,03 mg/kg","0,1-0,3 mL/kg; ardından 3 mL SF. 3 kg bebekte 0,3-0,9 mL. 3-5 dakikada bir."],
        ["Endotrakeal","0,05-0,1 mg/kg","0,5-1 mL/kg; yalnız damar yolu hazırlanırken. Yol açılınca damar dozunu beklemeden ver."]
      ]],
      ["Hacim", [
        ["SF ya da 0 Rh negatif kan","10-20 mL/kg","5-10 dakikada. Yalnız kan kaybı bulgusu varken."]
      ]],
      ["Oksijen", [
        ["Başlangıç","%21","35 hafta ve üstü. 32-34 hafta %21-30, 32 haftanın altı %30-100."]
      ]]
    ],
    uyari: "1 mg/mL ampul sulandırılmadan on kat derişiktir: 1 mL ampul 9 mL SF ile 0,1 mg/mL olur. Ampulün üstündeki mg'yi oku."
  },
  kardiyoversiyon: {
    adimlar: [
      "Bozulmanın nedeni <b>ritim mi?</b> Sepsis ya da kanama ise önce onu tedavi et.",
      "Hızlı ve instabil: <b>senkronu aç, işareti R dalgalarında gör</b>, kısa sedasyon, şok.",
      "Senkron tutmuyor, polimorfik VT ya da nabız yok: <b>senkronsuz, yüksek enerji</b>.",
      "Yavaş ve instabil: <b>atropin</b>; geniş QRS'li ileri blokta ve kalp nakillide ona güvenme.",
      "Transkütan pacing: 70/dk, yakalayana kadar akım. <b>Femoral nabız 70 değilse yakalamamıştır.</b> Transvenöz pili ara."
    ],
    dozlar: [
      ["Senkronize şok (bifazik)", [
        ["AF","En az 200 J","ERC 2025: cihazın en yüksek enerjisi."],
        ["Flutter","200 J (AHA)","ERC 2025: 70-120 J, artır."],
        ["Dar QRS düzenli","100 J (AHA)","ERC 2025: 70-120 J, artır."],
        ["Monomorfik VT, nabızlı","100 J (AHA)","ERC 2025: 120-150 J, artır."],
        ["Çocuk","0,5-1 J/kg","Tutmazsa 2 J/kg."]
      ]],
      ["Yavaş ritim", [
        ["Atropin","1 mg IV","3-5 dakikada bir, toplam 3 mg. ERC 2025: 0,5 mg."],
        ["Adrenalin infüzyonu","2-10 µg/dk"],
        ["Dopamin infüzyonu","5-20 µg/kg/dk"],
        ["Aminofilin","100-200 mg yavaş IV","Kalp nakillide atropin yerine (ERC 2025)."]
      ]]
    ],
    uyari: "Her şoktan sonra senkronu yeniden kontrol et. Hasta VF'ye girdiyse senkron açıkken cihaz boşalmaz."
  },
  "spontan-ptx": {
    adimlar: [
      "Hipotansiyon ya da ağır hipoksi varsa <b>tansiyon pnömotoraks</b> say, grafiyi bekleme.",
      "<b>Belirti yok ya da çok az:</b> boyuta bakmadan gözlem.",
      "<b>Yüksek risk</b> (hipoksi, iki taraf, akciğer hastalığı, 50 yaş üstü sigaracı, hemopnömotoraks): girişim güvenliyse göğüs dreni, değilse BT.",
      "<b>Belirtili, yüksek risk yok:</b> aralık 2 cm ve üstüyse aspirasyon, ayaktan dren cihazı ya da gözlem; hastayla seç.",
      "Kadın hastada <b>son adet tarihini ve önceki atakların zamanını</b> sor."
    ],
    dozlar: [],
    uyari: "Büle dren takma: kenar içe bakıyor ve tek lobu izliyorsa önce BT."
  },
  sak: {
    adimlar: [
      "Ağrı <b>saniyeler içinde</b> doruğa çıktıysa saati yaz ve <b>kontrastsız BT</b> iste.",
      "BT normal ve <b>6 saat geçtiyse</b> BT anjiyo ya da lomber ponksiyon.",
      "Kanama varsa <b>nöroşirürji</b>, yoğun bakım, damar görüntüleme.",
      "Ağrıyı ve kusmayı düzelt, sonra <b>SKB 120-160</b>.",
      "<b>GKS 1 puan düşerse</b> BT'yi yinele."
    ],
    dozlar: [
      ["İlaç", [
        ["Nimodipin","60 mg ağızdan","4 saatte bir, ilk 96 saatte başla. Tansiyon ilacı olarak değil."]
      ]]
    ],
    uyari: "Nimodipin damardan verilmez. Nitrogliserin ve nitroprussid kafa içi basıncı artırır."
  },
  "hipertansif-acil": {
    adimlar: [
      "Dinlendir, iki koldan yinele. <b>Yeni organ hasarı var mı?</b>",
      "<b>Yoksa:</b> damardan ilaç verme. Eski ilacı başlat ya da artır, kontrol günü ver.",
      "<b>Varsa:</b> monitör, damardan titre edilen ilaç, ilk saatte en çok <b>%25</b> düşüş.",
      "<b>Diseksiyon:</b> önce nabız 60, sonra SKB 100-120. <b>İnme ve gebelik:</b> kendi eşiği.",
      "Kokain ve amfetaminde <b>önce benzodiazepin</b>."
    ],
    dozlar: [
      ["Başlangıç dozu", [
        ["Nikardipin","5 mg/saat","5-15 dakikada bir artır."],
        ["Labetalol","20 mg IV","Dekompanse yetmezlik, astım ve ileri blokta verme."],
        ["Nitrogliserin","5-10 mcg/dk","Akciğer ödemi ve iskemi. Nörolojik acilde verme."],
        ["Nitroprussid","0,25-0,5 mcg/kg/dk","Diğerleri yetmezse. Gebede verme."]
      ]]
    ],
    uyari: "Dil altı nifedipin verme. Belirtisiz hastada acilde hedef rakam yoktur."
  },
  "saha-triyaj": {
    adimlar: [
      "Kapasiteyi sor: yetiyorsa <b>en ağır hasta</b>, aşılıyorsa <b>kısa bir işle kurtulacak</b> olan önce.",
      "Adını ve ne olduğunu sor: <b>10 saniyede</b> havayolu, solunum ve bilinç. Dış kanamayı ayrıca ara.",
      "Bası kol ya da bacak kanamasını tutmuyorsa <b>turnike</b>: yaranın 5-8 cm üstüne, uçtaki nabız kaybolana kadar, saatiyle.",
      "Devirde <b>20-30 saniye eller çekilir</b>. Yaralanma, turnike ve TXA saatini yaz.",
      "Uzun sırt tahtasını erken çıkar; omurga koruması sürer."
    ],
    dozlar: [],
    uyari: "Boyun, kasık ve koltuk altına turnike konmaz. Kanayan yere görmeden klemp atılmaz."
  },
  "oh-arrest": {
    adimlar: [
      "Bilinci yok ve normal solumuyorsa <b>arrest kabul et</b>. Horlama ve kısa kasılma yanıltır.",
      "Telefonda erişkine <b>yalnız kompresyon</b>, bebek ve çocuğa <b>kompresyon ve soluk</b> tarif et.",
      "Kalıcı ROSC'a kadar <b>olay yerinde</b> kal. Yalnız sahada verilemeyecek tedavi için taşı.",
      "Sahadan gelen tüpü <b>kapnografi dalgasıyla</b> yeniden doğrula.",
      "ROSC sonrası ST elevasyonu varsa <b>PKG merkezi</b>, ekip yoldan çağrılır."
    ],
    dozlar: [],
    uyari: "Entübe olmayan hastada ETCO2 eşiğiyle sonlandırma yapılmaz."
  },
  sevk: {
    adimlar: [
      "Kesin tedavisi sende yoksa <b>resüsitasyon sürerken ara</b>, stabil olmasını bekleme.",
      "Şimdiki tedaviyi ya da hedefi değiştirmeyecek görüntüleme için <b>bekletme</b>.",
      "Riskli havayolunu, büyüyebilecek pnömotoraksı ve kanamayı <b>çıkmadan çöz</b>.",
      "Hekim hekimi arar: <b>S-xABCDE-BAR</b>, son cümle ne istediğin.",
      "Çıkmadan <b>xABCDE'yi yinele</b>, bütün hat ve tüpleri sabitle, ısıt."
    ],
    dozlar: [],
    uyari: "Antibiyotik ve tetanos araç gelene kadar yapılır; araç onları beklemez. İnmede kapıdan giriş ile çıkış arası hedef en fazla 120 dakika."
  },
  arrest: {
    adimlar: [
      "Nabza <b>en fazla 10 saniye</b> bak, kesin nabız yoksa kompresyona başla.",
      "Kompresyon <b>100-120/dk</b>, en az 5 cm, 6 cm'yi geçmeden. İleri havayolu yoksa <b>30:2</b>.",
      "VF ya da nabızsız VT'de <b>beklemeden şok</b>, ritme bakmadan kompresyona dön.",
      "Damar yolu önce IV, olmazsa IO. <b>Epinefrin 1 mg, 3-5 dakikada bir</b>; ilk dozun zamanı ritme göre.",
      "Tüpün yerini <b>sürekli kapnografiyle</b> doğrula."
    ],
    dozlar: [
      ["Şok", [
        ["İlk enerji","Üretici önerisi","Bilinmiyorsa maksimum. ERC 2025: bifazikte en az 150 J."]
      ]],
      ["İlaçlar", [
        ["Epinefrin","1 mg IV/IO","3-5 dakikada bir. Şoklanamaz ritimde mümkün olan en erken. Şoklanabilir ritimde ilk şoklar başarısız olduktan sonra (ERC: 3. şoktan sonra)."],
        ["Amiodaron","300 mg","Dirençli VF ya da nabızsız VT; gerekirse 150 mg. ERC: 3. şoktan sonra 300 mg, 5. şoktan sonra 150 mg."],
        ["Lidokain","100 mg","Amiodaron yoksa ya da yerel karar lidokainse. 5. şoktan sonra ek 50 mg."]
      ]]
    ],
    uyari: "Rutin kalsiyum, bikarbonat ve magnezyum önerilmez."
  },
  isk: {
    adimlar: [
      "Kapıdan sonra <b>25 dakikada kontrastsız BT</b>. Hacmi ABC/2 ile yaz.",
      "Antikoagülanı kes, <b>60 dakika içinde geri döndür</b>. İlaç ve son doz belliyse test bekleme.",
      "<b>SKB 140-220 ise 130-140'a indir</b>, ilaç başladıktan sonra 30-60 dakikada.",
      "Nöroşirürjiyi <b>60 dakika içinde</b> ara: serebellar kanama, hidrosefali, ventrikül içi kanama ya da ≥20 mL.",
      "GKS ≤8 ya da kötüleşiyorsa havayolunu güvene al. Glukozu ve ateşi düzelt."
    ],
    dozlar: [
      ["Varfarin", [
        ["4 faktörlü PCC, INR ≥2","25-50 IU/kg IV","Doz INR ve kiloya göre."],
        ["PCC, INR 1,3-1,9","10-20 IU/kg IV"],
        ["K vitamini","5-10 mg IV","PCC ile birlikte, her INR'de."]
      ]],
      ["DOAK", [
        ["Dabigatran: idarusizumab","5 g IV","2 × 2,5 g. Yoksa aPCC ya da PCC, ek olarak hemodiyaliz."],
        ["Xa inhibitörü: 4 faktörlü PCC","Kurum protokolü","Kılavuz metninde hastaya özel tek doz yok. Andeksanet önerilmiyor."]
      ]],
      ["Heparin", [
        ["Protamin","Yavaş IV","10 dakikada en çok 50 mg. DMAH'ı kısmen geri çevirir."]
      ]]
    ],
    uyari: "SKB'yi 130'un altına indirme. SKB &gt;220 ise yavaş indir: ilk düşüş %30'dan az. Steroid ve profilaktik antiepileptik verme."
  },
  status: {
    zaman: ["0-5 dk","5-20 dk","20-40 dk","40-60 dk"],
    adimlar: [
      "Havayolu, oksijen, EKG monitörü, <b>parmak ucu glukoz</b>. Nöbetin başladığı saati yaz.",
      "<b>Benzodiazepin</b>, tam doz. Damar yolu yoksa IM midazolam.",
      "<b>İkinci basamaktan biri</b>, tek doz.",
      "Anestezik doz ve <b>sürekli EEG</b>."
    ],
    dozlar: [
      ["Glukoz &lt;60 mg/dL ise", [
        ["Erişkin, %50 dekstroz","50 mL","Önce 100 mg IV tiyamin."],
        ["Çocuk ≥2 yaş, %25 dekstroz","2 mL/kg"],
        ["Çocuk &lt;2 yaş, %12,5 dekstroz","4 mL/kg"]
      ]],
      ["5-20 dk: benzodiazepin, biri", [
        ["Midazolam IM","10 mg (&gt;40 kg)","5 mg (13-40 kg). Tek doz."],
        ["Lorazepam IV","0,1 mg/kg","En çok 4 mg/doz, bir kez tekrarlanabilir."],
        ["Diazepam IV","0,15-0,2 mg/kg","En çok 10 mg/doz, bir kez tekrarlanabilir."]
      ]],
      ["20-40 dk: ikinci basamak, biri", [
        ["Levetirasetam","60 mg/kg","En çok 4500 mg."],
        ["Valproik asit","40 mg/kg","En çok 3000 mg."],
        ["Fosfenitoin","20 mg FE/kg","En çok 1500 mg FE."],
        ["Fenobarbital IV","15 mg/kg","Hiçbiri yoksa."]
      ]]
    ],
    uyari: "Benzodiazepini bölme, tam doz ver."
  }
};
