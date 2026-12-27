/* Acil kartların üstü: önce yapılacaklar, sonra dozlar, sonra uyarı.
   Her sayı kartın kendi bölümlerinde de geçer. Kartta doz değişirse burası da değişir; yeni bilgi önce karta girer.
   zaman: adım numarası yerine süre. dozlar: [başlık, [[ilaç, doz, not]]]. */
window.ACILX_UST = {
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
