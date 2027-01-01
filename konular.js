/* AcilX konu kartları ve soruları (günlük konu planı).
   data.js ile aynı yapı: kaynaklar, kategoriler, kartlar ve sorular eklenir.
   Cümleler bizim; kaynak künyeleri kaynaklar.js içinde. */
(function () {
  const D = window.ACILX, Q = window.ACILX_SORULAR = window.ACILX_SORULAR || [];
  function T(o) {
    Object.assign(D.sources, o.sources || {});
    (o.cats || []).forEach(c => { if (!D.cats.some(x => x.id === c.id)) D.cats.push(c); });
    if (o.card) { const i = D.cards.findIndex(c => c.id === o.card.id); if (i >= 0) D.cards[i] = o.card; else D.cards.push(o.card); }
    (o.extra || []).forEach(e => { const c = D.cards.find(x => x.id === e.card); if (c) c.sections.push(...e.sections); });
    (o.sorular || []).forEach(q => { if (!Q.some(x => x.id === q.id)) Q.push(q); });
  }
// 00-hastane-oncesi.js
T({
  cats: [{ id: "hastaneoncesi", name: "Hastane öncesi", hint: "112, saha triyajı, sevk" }],
  card: {
    id: "hastane-oncesi",
    title: "Hastane öncesi sistem ve tıbbi yönlendirme",
    cat: "hastaneoncesi",
    src: "AHA25",
    checked: "29 Aralık 2026",
    tags: "112 ambulans ems hastane öncesi prehospital çağrı merkezi komuta kontrol tıbbi yönlendirme danışman hekim paramedik att als bls kalite önceden haber prenotifikasyon ön bildirim istasyon yönetmelik",
    lead: "Acil hekiminin sahadaki üç işi: ekibe uzaktan karar desteği vermek, gelecek hastaya hazırlanmak, sonra geri bildirimle sistemi düzeltmek. Önceden haber verilen hasta daha hızlı tedavi alır.",
    sections: [
      { h: "Çağrı merkezinin işi", items: [
        "<b>İlk soru adrestir.</b> Hasta soruları konum alındıktan sonra gelir; hat düşse bile ekip yola çıkar.",
        "Yanıtsız ve solunumu yok ya da anormal olan hasta <b>arrest kabul edilir</b>, arayana hemen kompresyon tarif edilir (bkz. Hastane dışı arrest).",
        "Göğüs ağrısında özel araçla gelmek önerilmez. Yolda aritmi ya da arrest olursa bunu yalnız ambulans yakalar ve tedavi eder.",
        "Görüntülü çağrı arrestte makul olabilir, ama kanıtı zayıf (2b)."
      ] },
      { h: "Ekip: kim gidiyor", items: [
        "Arrestte sahada ileri yaşam desteği verebilen bir klinisyen olması ve rolleri dağıtacak kadar kişi bulunması makul (2a). Ekip için kesin bir ideal sayı yok.",
        "Kritik bakım eğitimi almış hekim ya da paramedik ekipleri, standart ileri yaşam desteğine göre daha iyi sonuçla ilişkili: taburculuk için OR 1,34; 30. gün iyi nörolojik sonuç için OR 1,56. Kanıt gözlemsel, öneri zayıf ve kaynağı yeterli sistemler için.",
        "<b>Deneyim sonucu değiştirir.</b> Son üç yılda 17'den fazla arreste girmiş paramedikle taburculuk oranı, en fazla 6 arreste girmiş olana göre daha yüksek (aOR 1,50). Az vaka gören ekip simülasyonla ya da deneyimli biriyle desteklenir."
      ] },
      { h: "Hekimin uzaktan yönlendirmesi", items: [
        "<b>Önceden yazılı protokol</b> ekibin sormadan yapacaklarını belirler; <b>anlık danışma</b> protokole uymayan hastada devreye girer. İkisi birbirinin yerini tutmaz.",
        "Hastanın doğru hastaneye gitmesinden yalnız ekip değil, sistemi yöneten hekim de sorumludur."
      ] },
      { h: "Önceden haber gelince acilde ne değişir", items: [
        "<b>STEMI:</b> kateter ekibi hasta yoldayken çağrılır; uygun hasta acile uğramadan laboratuvara alınabilir.",
        "<b>İnme:</b> BT boşaltılır. ABD kayıtlarında haber verilen hastanın görüntülemesi kapıdan sonra 31 yerine 26, trombolizi 80 yerine 78 dakikada başladı. Asıl kazanç görüntülemede.",
        "<b>Travma:</b> ekip toplanır, roller verilir, oda ve sıvılar ısıtılır, havayolu ve göğüs tüpü malzemesi açılır, gerekirse masif transfüzyon haberi verilir.",
        "Haber gelmesi hazırlık yapılması demek değildir. Haberi alan kişi ekibi toplamıyorsa kazanç kaybolur."
      ] },
      { h: "Kalite: neyi ölçeceksin", items: [
        "Çağrıda arrestin tanınması ve telefonla KPR'ye başlanması, sistemin kalite kayıtlarının parçasıdır (1).",
        "Sahada entübasyon yapan sistem genel başarı oranını sürekli izlemek zorundadır (1). Oran düşükse supraglottik havayolu daha doğru seçimdir.",
        "Arrest sonrası hemen yapılan kısa değerlendirme ile sonradan veriyle yapılan değerlendirme farklı eksikleri gösterir; ikisi birlikte makul (2a).",
        "Travmada ambulans kaydı hastane dosyasıyla yan yana konur; ambulans, acil ve cerrahi aynı masada bakar."
      ] },
      { h: "Türkiye'de çerçeve", items: [
        "Ambulans hizmeti 112 üzerinden yürür; ekip hastayı stabilize edip hastaneye taşır. Hekimin sahada uzun tedavi verdiği Fransız-Alman modelinden bu yönüyle ayrılır.",
        "Temel metinler: Acil Sağlık Hizmetleri Yönetmeliği (2000) ve Ambulanslar ile Ambulans Hizmetleri Yönetmeliği (2006). İkisi de sonradan değişti; istasyon tipi, personel ve sevk kuralı için yürürlükteki metne bakılır.",
        "Acil servisler I, II ve III. seviye olarak ayrılır. Bu seviyeler, ABD'nin travma merkezi düzeyleriyle aynı şey değildir; numaralar eşleştirilmez."
      ] }
    ]
  },
  sorular: []
});

T({
  card: {
    id: "saha-triyaj",
    title: "Saha triyajı ve ambulanstan devir",
    cat: "hastaneoncesi",
    src: "ATLS11",
    checked: "29 Aralık 2026",
    tags: "triyaj saha triyajı kitlesel yaralanma çok yaralılı afet mist imist-ambo devir teslim handover travma merkezi kırmızı sarı kriter turnike sırt tahtası omurga pelvik kuşak adli delil",
    lead: "Triyajda iki soru var: önce kim, sonra nereye. Kaynak yetiyorsa en ağır hasta öne geçer; yetmiyorsa kısa bir işle kurtulacak olan. Devir tek kişiden, kısa ve sessizlikte alınır.",
    sections: [
      { h: "Önce kim", html:
          "<p>Kapıda tek soru sorulur: <b>şu anki ekip ve malzeme hepsine yeter mi?</b></p>" +
          "<table class='stack'><thead><tr><th>Cevap</th><th>Olayın adı</th><th>Kimden başlanır</th></tr></thead><tbody>" +
          "<tr><td>Yeter</td><td>Çok yaralılı olay</td><td>Ölüme en yakın olandan</td></tr>" +
          "<tr><td>Yetmez</td><td>Kitlesel yaralanma</td><td>Kısa bir işle kurtulacak olandan. Çok uğraş isteyip şansı az olan bekler</td></tr>" +
          "</tbody></table>" +
          "<p>Sabit bir hasta sayısı yok. Beş ağır yaralı, gece tek hekimli bir hastanede kitlesel olaydır; büyük bir merkezde değildir.</p>" +
          "<p>Yeni hasta ya da yeni ekip geldiğinde sıra baştan kurulur.</p>" },
      { h: "İlk on saniye", items: [
        "\"Adın ne, ne oldu?\" diye sor. Cümle kurup olayı anlatan hasta, o an havayolunu, nefesini ve bilincini idare ediyordur.",
        "Cevap gelmiyorsa ya da anlamsızsa, nedenini bulmadan başka işe geçme.",
        "Bu soru <b>dış kanamayı göstermez</b>. Konuşan hastanın da altına ve giysisinin içine bakılır."
      ] },
      { h: "Turnike: beş karar", html:
          "<table class='stack'><thead><tr><th>Soru</th><th>Cevap</th></tr></thead><tbody>" +
          "<tr><td>Takayım mı?</td><td>Kol ya da bacak kanıyor ve bası tutmuyorsa evet. Kan fışkırıyorsa ya da uzuv koptu kopacaksa bekleme</td></tr>" +
          "<tr><td>Nereye?</td><td>Giysiyi aç, yaranın 5-8 cm üstüne tak. Orası diz ya da dirsekse daha yukarı çık</td></tr>" +
          "<tr><td>Ne kadar sıkı?</td><td>Uçtaki nabız kaybolana kadar. Canı yanacaktır: ağrı kesici ver, gevşetme</td></tr>" +
          "<tr><td>Hâlâ kanıyor</td><td>İkincisini birincinin yukarısına ekle</td></tr>" +
          "<tr><td>Ne kadar kalsın?</td><td>Saatini üstüne yaz. İlk iki saatte komplikasyon artışı görülmedi. Birincil bakı bitince sor: bu işi bası ya da cerrahi devralabilir mi?</td></tr>" +
          "</tbody></table>" +
          "<p>Boyun, kasık ve koltuk altı turnike tutmaz: yara gazlı bezle doldurulup elle bastırılır. Kanayan yere görmeden klemp atılmaz.</p>" },
      { h: "Sahada kalan ve yola kalan işler", items: [
        "Olay yerinde yalnız beklemeyecek iş yapılır: kanamayı durdurmak, havayolunu açmak, şoka müdahale etmek, omurgayı korumak. Damar yolu ve ayrıntılı muayene için oyalanılmaz.",
        "<b>Pelvik kuşak</b> bel hizasına değil, büyük trokanterlerin üstüne gelir. Yukarıda kalmışsa acilde ilk işlerden biri indirmektir.",
        "<b>Uzun sırt tahtası</b> hastayı taşımak içindir. Omurgayı sabitlemez, bası yarası yapar; acilde erkenden çıkarılır, omurga koruması sürer.",
        "Adli olayda giysi, mermi ve kesici cisim atılmaz, tutanakla kolluğa verilir."
      ] },
      { h: "Hangi travma merkezine", items: [
        "<b>Kırmızı ölçüt</b>, yani ciddi fizyolojik bozulma: bölgede en çok olanağı olan travma merkezi.",
        "<b>Sarı ölçüt</b>, yani orta risk: uygun bir travma merkezi yeter. Örneğin kabinin yolcu tarafında 30 cm'den, herhangi bir yerde 45 cm'den fazla içeri çökmesi.",
        "Hiçbir ölçüt tutmasa da ekibin içine sinmeyen hasta üst merkeze götürülebilir. Yaşlı, çocuk ve gebede daha kolay karar verilir.",
        "<b>Düzeyler ABD düzenidir.</b> Amerikan Cerrahlar Birliği I. düzey için yılda en az 1200 travma hastası ya da ISS'si 15'in üstünde 240 hasta ister. Türkiye'deki acil servis seviyeleri bu ölçütle belirlenmez."
      ] },
      { h: "Hasta gelmeden", items: [
        "Gelen haber herkesin göreceği yere yazılır: yaş, mekanizma, en kötü tansiyon, yapılanlar, tahmini varış.",
        "Lider yüksek sesle dağıtır: havayolu kimde, kanama kimde, kaydı kim tutuyor. İlk beş dakikada ne yapılacağı konuşulur.",
        "Isıtıcı açılır, laringoskop ve aspiratör denenir, herkes giyinir. Şok haberi geldiyse kan bankası ve cerrah şimdi aranır."
      ] },
      { h: "Devir: MIST ve IMIST-AMBO", html:
          "<p>Hayatı o an tehdit eden bir durum yoksa <b>eller 20-30 saniye hastadan çekilir</b>, göz teması kurulur, tek kişi konuşur, ekip dinler. Kompresyon yapılan hasta önce sedyeye alınır, devir basıya ara vermeden dinlenir.</p>" +
          "<table class='stack'><thead><tr><th>Harf</th><th>İçerik</th></tr></thead><tbody>" +
          "<tr><td>I</td><td>Kimlik: ad, yaş, cinsiyet</td></tr>" +
          "<tr><td>M</td><td>Mekanizma ve <b>saati</b>; travma dışında ana yakınma</td></tr>" +
          "<tr><td>I</td><td>Bulunan ve şüphelenilen yaralanmalar</td></tr>" +
          "<tr><td>S</td><td>Bulgular: vital değerler, GKS, en kötü değer ve gidişi</td></tr>" +
          "<tr><td>T</td><td>Yapılanlar: turnike saati, TXA saati, sıvı ve kan, havayolu</td></tr>" +
          "<tr><td>AMBO</td><td>Alerji, ilaçlar (özellikle antikoagülan), özgeçmiş, diğer (aile, eşya, adli durum)</td></tr>" +
          "</tbody></table>" +
          "<p>Saati olan üç bilgi ayrıca yazılır: yaralanma, turnike ve TXA.</p>" }
    ]
  },
  sorular: []
});

T({
  card: {
    id: "oh-arrest",
    title: "Hastane dışı arrest: çağrıdan nakile",
    cat: "hastaneoncesi",
    src: "AHA25",
    checked: "29 Aralık 2026",
    tags: "hastane dışı kardiyak arrest ohca telefonla kpr t-cpr dispeç agonal gasping aed sahada resüsitasyon nakil mekanik kpr sonlandırma tor utor ecpr arrest merkezi nalokson dnacpr yavaş kod slow code",
    lead: "Yanıtsız ve normal solumuyorsa arresttir, telefonda kompresyon başlatılır. Resüsitasyon kalıcı ROSC'a kadar olay yerinde sürer; KPR altında taşımak yalnız sahada verilemeyecek bir tedavi varsa anlamlıdır.",
    sections: [
      { h: "Telefonda tanı: iki soru", items: [
        "<b>Bilinci açık mı? Normal soluyor mu?</b> İkisine de hayırsa arrest kabul edilir. Bu iki soru hastane dışı arrestlerin %92'sini yakalar.",
        "En sık iki tuzak: agonal solunumu nefes saymak ve arrestin başındaki kasılmayı nöbet sanmak. \"Garip soluyor\" ya da \"horluyor\" cevabı agonal solunumu düşündürür.",
        "Çocukta telefonda tanıma oranı daha düşüktür."
      ] },
      { h: "Telefonla KPR", items: [
        "<b>Erişkinde yalnız kompresyon</b> tarif edilir (1, A). Üç randomize çalışmanın birleşik analizinde sağkalım soluklu tarife göre daha iyi (RR 1,22; bir ek yaşam için 41 hasta).",
        "<b>Bebek ve çocukta soluk da eklenir</b> (1): arrest çoğunlukla asfiksiye bağlıdır.",
        "Hasta sert zemine yatırılır, ekip gelene kadar hat açık tutulur, yakındaki AED getirtilir.",
        "Halka açık alanda defibrilatör programı sağkalımı iki katına çıkardı (RR 2,0); kullanım oranı hâlâ düşük.",
        "Opioid şüphesinde nalokson verilir ama KPR'yi geciktirmez."
      ] },
      { h: "Sahada kal mı, taşı mı", items: [
        "Çoğu erişkin ve çocukta <b>kalıcı ROSC sağlanana kadar olay yerinde</b> resüsitasyon yapılır (2a). Yolda KPR'nin kalitesi düşer, ekip için de tehlikelidir.",
        "27.705 hastalık eşleştirilmiş kayıt karşılaştırmasında taburculuk, KPR altında taşınanlarda %4,0, sahada tedavi edilenlerde %8,5. ERC derlemesinde ise iki yaklaşım arasında anlamlı fark yok ve kanıt kesinliği çok düşük.",
        "<b>Erken taşımayı düşündüren tek soru:</b> hastanede verip sahada veremeyeceğim ne var? Örnek: deneyimli merkezde, dikkatle seçilmiş hastada ECPR (2b); ağır hipotermide ECLS yapabilen merkez.",
        "Mekanik KPR cihazı rutin kullanılmaz (3: Yarar yok); taşıma sırasında olduğu gibi elle basının zor ya da tehlikeli olduğu durumda düşünülür."
      ] },
      { h: "Sahada havayolu", items: [
        "İleri havayolu kompresyonu kesecekse ertelenir. Balon-maske kabul edilir bir başlangıçtır.",
        "Entübasyon başarısı düşük ya da eğitimi az olan sistemde <b>supraglottik havayolu</b> seçilir (2a).",
        "Çocukta sahada balon-maske, ileri havayolu yerine makul seçimdir (2a).",
        "Sahada takılan her tüp acilde <b>kapnografi dalgasıyla yeniden</b> doğrulanır. Tanınmamış yanlış yerleşim, çalışmalarda ekibe göre %0,5-17 arasında."
      ] },
      { h: "Başlamamak ve sonlandırmak", items: [
        "KPR'ye başlanmayacak üç durum: kurtarıcı için ciddi tehlike, geri dönüşsüz ölümün nesnel bulguları, geçerli resüsitasyon istemiyorum belgesi. Kuşku varsa başlanır; sonradan durdurulabilir.",
        "Kural ekibe göre seçilir: ileri yaşam desteği yok ya da gecikecekse <b>BLS kuralı</b> (1), sahada varsa <b>ALS kuralı</b> (2a), ikisi kademeli çalışıyorsa <b>evrensel kural</b> (2a).",
        "Kural, yerelde sınanmadan uygulanmaz. Hastane içi arrestte tek başına sonlandırma gerekçesi olmaz.",
        "Entübe hastada 20 dakikalık ileri yaşam desteğine rağmen ETCO2'nin 10 mmHg'yi geçmemesi kararın <b>bir parçası</b> olabilir (2b). Entübe olmayanda ETCO2 eşiği kullanılmaz (3: Zarar). Tek başına 20'nin üstünde olması da sonlandırmayı engellemez.",
        "Göstermelik, yavaş KPR etik değildir.",
        "Sahada sonlandıran ekip ölüm haberi verme eğitimi almış olmalıdır (1)."
      ] },
      { h: "ROSC sonrası nereye", items: [
        "ST elevasyonu varsa PKG yapabilen merkez.",
        "Diğer hastada <b>arrest merkezine taşımak 2b'ye geriledi</b>: ARREST çalışmasında en yakın acile göre 30 günlük ölüm farkı çıkmadı. Yerelde arrest sonrası bakım verilemiyorsa makul olabilir.",
        "ERC 2025 travma dışı arrestte yerel protokole göre arrest merkezini düşünmeyi öneriyor. İki kılavuz burada aynı güçte konuşmuyor.",
        "Sahada soğuk sıvıyla soğutma yapılmaz."
      ] }
    ]
  },
  sorular: []
});

T({
  card: {
    id: "hedef-hastane",
    title: "Zaman kritik hastada hedef hastane",
    cat: "hastaneoncesi",
    src: "G03",
    checked: "29 Aralık 2026",
    tags: "hedef hastane doğru hastane stemi pkg primer pci fibrinolitik inme trombektomi lvo racecat mobil inme ünitesi travma merkezi kardiyojenik şok sepsis hastane öncesi antibiyotik bypass önceden haber dido",
    lead: "En yakın hastane her zaman en doğru hastane değildir. STEMI'de sınır ilk temastan cihaza 120 dakika. İyi işleyen inme ağında ise uzak trombektomi merkezine uğramadan gitmek kazandırmaz.",
    sections: [
      { h: "Tek tabloda", html:
          "<table class='stack'><thead><tr><th>Hasta</th><th>Nereye</th><th>Süre</th></tr></thead><tbody>" +
          "<tr><td>STEMI</td><td>PKG yapabilen merkez, kateter ekibi yoldan çağrılır</td><td>İlk temastan cihaza ≤90 dakika; sevk varsa ≤120</td></tr>" +
          "<tr><td>STEMI, PKG gecikmesi &gt;120 dakika</td><td>Fibrinolitik verilir, sonra hemen PKG merkezine</td><td>Semptom &lt;12 saat ve kontrendikasyon yoksa</td></tr>" +
          "<tr><td>Kardiyojenik şoklu enfarktüs</td><td>PKG ve tercihen mekanik destek olan merkez</td><td>Şok gecikme nedeni değil, acele nedeni</td></tr>" +
          "<tr><td>İnme</td><td>Tromboliz verebilen en yakın uygun merkez</td><td>Önceden haber her hastada</td></tr>" +
          "<tr><td>Ağır travma</td><td>Kırmızı ölçütte bölgede en çok olanağı olan travma merkezi</td><td>Olay yerinde süre en aza iner</td></tr>" +
          "</tbody></table>" },
      { h: "STEMI", items: [
        "İlk tıbbi temas, <b>EKG çekip yorumlayabilen ve defibrilasyon yapabilen</b> kişinin hastaya ulaştığı andır. Kapı değil, bu an sayılır.",
        "EKG ilk temastan sonra <b>10 dakika içinde</b> çekilir ve okunur. Tanısal değilse ve kuşku sürüyorsa tekrarlanır.",
        "Doğrudan PKG merkezine gitmek, önce en yakın hastaneye uğramaktan daha kısa reperfüzyon süresi ve daha düşük ölümle ilişkili. 90 dakika tutmuyorsa 120 dakikaya kadar doğrudan taşıma düşünülebilir.",
        "Her 30 dakikalık gecikme, bir yıllık ölüm riskini göreceli olarak %7,5 artırır.",
        "Üç adım süreyi kısaltır: yoldan kateter aktivasyonu, tek telefonla sevk, acile uğramadan laboratuvar."
      ] },
      { h: "İnme", items: [
        "Ambulansta kısa bir inme ölçeği yapılır. RACECAT'te büyük damar tıkanıklığı kuşkusu sahada RACE puanının 4'ü geçmesiyle kondu. Son normal görüldüğü saat ve antikoagülan adı yolda öğrenilir.",
        "<b>İyi işleyen sevk ağında</b> yakın merkezi atlayıp uzaktaki trombektomi merkezine gitmek sonucu iyileştirmez. RACECAT'te trombektomi merkezine tahmini yol ortanca 61, yakın merkeze 17 dakikaydı; trombektomi arttı (%48,8'e karşı %39,4) ama tromboliz azaldı (%47,5'e karşı %60,4).",
        "Aynı çalışmada son tanısı beyin kanaması olan hasta uzun taşımadan zarar gördü. Sahada kanama ile iskemi ayrılamaz.",
        "<b>Ağ zayıfsa</b> doğrudan en yakın trombektomi merkezi düşünülebilir. Uzun yol tromboliz şansını azaltır; saati baştan hesapla.",
        "<b>Sahada tansiyon düşürülmez.</b> 130-140 hedefi bütün hastalarda fark yaratmadı; sonradan kanama çıkanlarda yararlı, iskemi çıkanlarda zararlıydı. Ambulans ikisini ayıramaz.",
        "Nitrogliserin bandı da takılmaz: iki çalışmada yarar yok, biri beyin kanamalı hastalardaki güvenlik kaygısıyla erken durduruldu.",
        "<b>Mobil inme ünitesi</b> varsa çağrıya o gönderilir. ABD çalışmasında tromboliz, belirti başlangıcından 108 yerine 72 dakika sonra verildi ve üç aylık sonuç daha iyiydi."
      ] },
      { h: "Sepsis", items: [
        "Ambulansta standart bir tarama aracı kullanılır ve hastaneye sepsis kuşkusuyla haber verilir.",
        "Sahada antibiyotik yalnız <b>septik şok ya da hipotansiyon</b> varsa ve hastaneye varış <b>60 dakikadan uzun</b> sürecekse düşünülür. Önce tarama sistemi kurulmuş olmalıdır."
      ] },
      { h: "Bölgede önceden yazılacaklar", items: [
        "Hangi hasta hangi merkeze gider, kim arar, kim kabul eder: karar gece üçte değil, önceden verilir.",
        "Her merkezin yapabildiği yazılıdır: PKG, trombektomi, nöroşirürji, mekanik dolaşım desteği, travma düzeyi.",
        "Süre hedefleri ölçülür: STEMI'de ilk temastan cihaza, inmede kapıdan girip sevkle çıkışa kadar."
      ] }
    ]
  },
  sorular: []
});

T({
  card: {
    id: "sevk",
    title: "Hastaneler arası sevk ve nakil",
    cat: "hastaneoncesi",
    src: "ATLS11",
    checked: "29 Aralık 2026",
    tags: "sevk nakil transfer hastaneler arası helikopter kara ambulansı hava ambulansı s-xabcde-bar sbar dido kapıdan kapıya stabilizasyon refakat üst merkez yoğun bakım nakli",
    lead: "İhtiyaç kapasiteyi aştığı anda sevk başlar, birincil bakının ortasında bile. Yola çıkmadan yolda öldürecek sorun çözülür; kararı değiştirmeyecek tetkik için beklenmez.",
    sections: [
      { h: "Ne zaman", html:
          "<p>Soru \"stabil mi?\" değil, <b>\"kesin tedavisi burada var mı?\"</b> Yoksa telefon, resüsitasyon sürerken açılır. Havayolu ve göğüsteki basınç burada çözülür, gerisi için yola çıkılır.</p>" +
          "<table class='stack'><thead><tr><th>Sende yoksa</th><th>Bekletme</th></tr></thead><tbody>" +
          "<tr><td>Cerrah, ameliyathane</td><td>Şokta olan; pelvisten ya da gövde içine kanayan; boynu, göğsü ya da karnı delinmiş hasta</td></tr>" +
          "<tr><td>Damar cerrahı</td><td>Kırık ya da çıkıkla birlikte ayağı soğuk, nabzı alınamayan hasta</td></tr>" +
          "<tr><td>Beyin cerrahı</td><td>GKS'si izlemde düşen, yeni taraf bulgusu çıkan hasta</td></tr>" +
          "<tr><td>Yoğun bakım</td><td>Yelken göğüs; solunumu yorulan çoklu kaburga kırığı</td></tr>" +
          "<tr><td>Göz, yüz, el, boyun cerrahisi</td><td>Göz delinmesi, parçalı yüz kırığı, el yaralanması, boyunda büyüyen şişlik ya da cilt altı hava</td></tr>" +
          "</tbody></table>" +
          "<p>Yanık, gebe, çocuk ve yaşlıda telefon daha erken açılır.</p>" +
          "<p><b>İnmede</b> kapıdan giriş ile sevkle çıkış arası en fazla 120 dakika olmalıdır. Bu süre ancak hastaneler arasında önceden yazılmış protokolle tutar.</p>" },
      { h: "Tetkik için bekleme", items: [
        "Şu anki tedaviyi değiştirmeyecek görüntüleme için sevk bekletilmez.",
        "Kendine tek soru sor: bu sonuç <b>şimdi</b> yapacağımı ya da hastanın gideceği yeri değiştirir mi? Hayırsa yola çıkılır."
      ] },
      { h: "Yola çıkmadan", items: [
        "<b>Araçta yapılması en zor işi burada yap.</b> Havayolundan kuşkun varsa şimdi entübe et. Ventilatöre bağlanacak hastada pnömotoraks varsa tüpü şimdi tak.",
        "<b>Kanamayı yola bırakma.</b> Turnikenin saati okunuyor mu, kuşak yerinde mi, kan araca kondu mu?",
        "<b>Her hattı elinle izle.</b> Çalışıyor mu, bantlı mı? Sedyeye geçerken çıkabilir. Entübe hastada kapnografi bağlı gider.",
        "GKS'yi sedasyondan önce yaz. Hastayı ört, aracın ısıtıcısını açtır.",
        "Antibiyotik ve tetanos, araç gelene kadar yapılır; araç onları beklemez.",
        "Kapıda <b>xABCDE bir kez daha</b>, ezberden değil listeden."
      ] },
      { h: "Hangi araç, kiminle", items: [
        "<b>Yolda ne gerekecek?</b> Ekibi bu belirler. Pompa ve ventilatörle giden hasta yoğun bakım nakli ister; hasta, burada aldığından daha azıyla yola çıkmaz.",
        "<b>Ne kadar sürer, yol açık mı?</b> Kar, trafik ve arazi kilometreden önemlidir.",
        "<b>Uçacaksa nereye inecek, hava nasıl?</b> İkisinin cevabı yoksa helikopter seçenek değildir.",
        "<b>Araç gidince bölgede kim kalıyor?</b> Tek ambulansı üç saatliğine göndermek de bir karardır.",
        "Yol için yazılı talimat verilir: süren ilaçlar, tansiyon ve solutma hedefi, aranacak numara."
      ] },
      { h: "Telefon: S-xABCDE-BAR", html:
          "<p>Hekim hekimi arar. Harfler sırayı tutar; konuşma üç parçadır.</p>" +
          "<p><b>Açılış (S).</b> \"İlçe hastanesinden acil uzmanıyım. 34 yaşında, motosiklet kazası, pelvis kırığı, şokta. Ameliyathanem yok, size göndermek istiyorum.\"</p>" +
          "<p><b>Gövde (x, A, B, C, D, E).</b> \"Kuşak bağlı, üç ünite kan gitti, hâlâ kanıyor. Entübe, satürasyon 97, göğüs temiz. Tansiyon 88/50, iki geniş damar yolu var, TXA 14.20'de verildi. Uyutmadan önce GKS 14, pupiller eşit. Isısı 35,1.\"</p>" +
          "<p><b>Kapanış (B, A, R).</b> \"Apiksaban kullanıyor, son doz bu sabah. Beni kaygılandıran pelvis. Kapıda cerrahi ekip ve hazır ameliyathane istiyorum.\"</p>" +
          "<p>Kanama havayolundan önce, istek en sonda söylenir. Epikriz, görüntüler, laboratuvar ve ilaç saatleri hastayla gider.</p>" },
      { h: "Sevk gecikirse", items: [
        "Araç gelmediyse hasta hâlâ senindir. Birincil bakıyı belirli aralıkla yinele, ısıtmayı ve kanama kontrolünü sürdür, karşı merkeze değişikliği bildir.",
        "Kurtulma olasılığı çok düşükse yola çıkmadan önce hasta ve yakınlarıyla ne beklendiği ve ne istendiği konuşulur.",
        "Her sevk sonradan yeniden açılır: telefon kaçta edildi, hasta kaçta çıktı, arada ne bekletti?"
      ] }
    ]
  },
  sorular: []
});

  // 00c-ders-tarama-1.js
T({
  card: {
    id: "spontan-ptx",
    title: "Spontan pnömotoraks (primer, sekonder, katamenyal)",
    cat: "pulmoner",
    src: "BTS23",
    checked: "1 Ocak 2027",
    tags: "spontan pnömotoraks ptx pnx primer sekonder katamenyal adet mens menstrüasyon endometriozis bül bleb aspirasyon ambulatuvar heimlich göğüs dreni göğüs tüpü gözlem konservatif plörodezis plörektomi uçuş dalış gebelik birt-hogg-dube lam marfan kistik fibrozis nüks yineleme",
    lead: "Kararı boyut değil hasta verir: belirti var mı, yüksek risk özelliği var mı, girişim güvenli mi? Belirtisi az primer pnömotoraks büyük de olsa izlenebilir. Yineleyen sağ pnömotorakslı kadına adetle ilişkisini sor.",
    sections: [
      { h: "Önce türünü belirle", items: [
        "<b>Primer:</b> bilinen ya da şüphelenilen akciğer hastalığı yok. Apikal bleb ya da bül yırtılır. Sigara, erkek cinsiyet, Marfan ve mitral prolapsus riski artırır.",
        "<b>Sekonder:</b> altta akciğer hastalığı var, en sık KOAH. <b>50 yaş üstü ve sigara öyküsü</b> olan da tanısı konmamış olsa bile sekonder sayılır (BTS 2023).",
        "Ani nefes darlığı ve aynı tarafta plöritik ağrı. En sık muayene bulgusu sinüs taşikardisidir; solunum sesleri normal duyulabilir.",
        "Hipotansiyon, ağır hipoksi ya da trakea kayması varsa bu kartı bırak: <b>tansiyon pnömotoraks</b>, grafi beklenmez."
      ]},
      { h: "Karar yolu: üç soru", html:
          "<p>BTS 2023'te boyut artık girişim endikasyonu değildir. Yalnız iğnenin güvenle girip giremeyeceğini söyler.</p>" +
          "<table class='stack'><thead><tr><th>Soru</th><th>Yanıt</th><th>Yapılacak</th></tr></thead><tbody>" +
          "<tr><td>1. Belirti var mı?</td><td>Yok ya da çok az</td><td>Boyuta bakmadan gözlem</td></tr>" +
          "<tr><td>2. Yüksek risk özelliği var mı?</td><td>Var</td><td>Girişim güvenliyse göğüs dreni; değilse BT ve yeniden değerlendirme</td></tr>" +
          "<tr><td>3. Girişim güvenli mi?</td><td>Güvenli, yüksek risk yok</td><td>Hastayla seç: gözlem, ayaktan dren cihazı ya da iğne aspirasyonu</td></tr>" +
          "<tr><td></td><td>Güvenli değil, yüksek risk yok</td><td>Gözlem</td></tr>" +
          "</tbody></table>" +
          "<p><b>Yüksek risk özellikleri (biri yeter):</b> dolaşım bozukluğu (tansiyon), belirgin hipoksi, iki taraflı pnömotoraks, altta akciğer hastalığı, 50 yaş ve üstünde belirgin sigara öyküsü, hemopnömotoraks.</p>" +
          "<p><b>Güvenli aralık:</b> grafide yanda ya da apekste 2 cm ve üstü; ya da BT'de güvenle ulaşılabilen herhangi bir boyut.</p>" },
      { h: "Seçenekler ve izlem", items: [
        "<b>Gözlem:</b> primer olan taburcu edilip 2-4 günde bir görülür, sekonder olan yatarak izlenir. Belirti çıkarsa ya da pnömotoraks büyürse dren ve yatış.",
        "<b>İğne aspirasyonu:</b> başarı, belirtinin geçmesi ve grafide kalıcı düzelmedir. Olmazsa dren. 4 litreden fazla hava geliyorsa kaçak sürüyordur, çekmeye devam etme.",
        "<b>Ayaktan dren cihazı (tek yönlü valf):</b> yalnız destek, deneyim ve kontrol yolu olan merkezde; 2-3 günde bir görülür.",
        "<b>Göğüs dreni:</b> nontravmatik olguda çoğu kez 10-14F yeter; mekanik ventilasyon ya da büyük kaçakta daha geniş. Her gün değerlendirilir.",
        "Gözlemle yineleme daha az: 1000 hastada 111, girişimle 179 (BTS 2023 derlemesi).",
        "<b>Oksijen</b> (%28 üstü) emilimi 3-4 kat hızlandırır. KOAH'ta hedefli ver, karbondioksite dikkat.",
        "Süren kaçakta negatif emmenin yararını gösteren kanıt yok. 5-7 gün drene rağmen kaçak sürüyorsa göğüs cerrahisi."
      ]},
      { h: "Katamenyal pnömotoraks: adetle gelen", items: [
        "<b>Ne zaman:</b> adetten önceki ya da sonraki <b>72 saat</b> içinde göğüs ağrısı, nefes darlığı, bazen hemoptizi. Çoğunlukla <b>sağ</b> tarafta ve adetle birlikte yineler.",
        "<b>Kimde:</b> pelvik endometriozis öyküsü olabilir. Yineleyen pnömotoraks nedeniyle ameliyat edilen kadınların <b>%25'e varanında</b> saptanmış; gözden kaçıyor.",
        "<b>Neden:</b> diyaframdaki küçük deliklerden karın ve genital yoldan hava geçmesi en çok kabul gören açıklama. Visseral plevradaki endometriyal odakların aşındırması da olası.",
        "<b>Acildeki drenaj kararı aynıdır:</b> belirti, yüksek risk, güvenli girişim. Bül ya da KOAH olmaması tanıyı zayıflatmaz, tersine düşündürür.",
        "BTS 2023 katamenyal tipi yüksek risk listesinde ayrıca saymaz; alttaki plevra hastalığı nedeniyle <b>sekonder gibi davranmak</b>, yani yatırarak izlemek daha güvenlidir.",
        "<b>Acilde yazılacak cümle:</b> son adet tarihi, önceki ataklar ve tarihleri, hangi taraf, endometriozis öyküsü. Gebelik testi iste.",
        "<b>Sonrası:</b> göğüs cerrahisi ve kadın hastalıkları birlikte: hormon tedavisi, VATS ile diyafram ve plevranın görülmesi, ameliyat sonrası over baskılanması."
      ]},
      { h: "Özel hastalar", items: [
        "<b>Gebe:</b> nefes darlığı ve fetal sıkıntı yoksa ve 2 cm'den küçükse gözlem; değilse aspirasyon ya da dren. Doğum planı göğüs hastalıkları, cerrahi ve kadın doğumla birlikte yapılır.",
        "<b>Aile öyküsü (yaklaşık %10):</b> Birt-Hogg-Dubé, tuberoskleroz, lenfanjiyoleyomiyomatozis, Marfan, Ehlers-Danlos. BT ve ileri inceleme için yönlendir.",
        "<b>Kistik fibrozis:</b> küçük ve belirtisizse gözlem ya da aspirasyon, büyükse dren.",
        "<b>HIV ve pneumocystis:</b> akciğer nekrozu nedeniyle kaçak sürer, basit aspirasyon tutmaz; dren.",
        "<b>Büllü akciğer:</b> bülün kenarı içe bakar ve tek lobu izler. Ayırt edemiyorsan BT; büle dren takmak bronkoplevral fistül yapar."
      ]},
      { h: "Taburculuk, uçuş, dalış, yineleme", items: [
        "Nefes darlığı artarsa hemen dönmesini yaz. Gözlem ya da aspirasyon sonrası grafi <b>2-4 haftada</b>.",
        "<b>Uçuş:</b> grafide tam düzelme görüldükten <b>7 gün</b> sonra. Kapalı pnömotoraks sürerken uçmaz.",
        "<b>Tüplü dalış</b> kalıcı olarak önerilmez; istisna cerrahi plörektomi gibi kesin bir önlem.",
        "Sigarayı bırakmak yinelemeyi azaltır. İlk ataktan sonra yineleme primerde %32, sekonderde %13-39.",
        "<b>Cerrahiye yönlendir:</b> aynı tarafta ikinci atak, karşı tarafta ilk atak, eşzamanlı iki taraflı, süren kaçak, spontan hemotoraks. Pilot ve dalgıçta ilk atakta bile."
      ]}
    ]
  },
  sorular: []
});

T({
  card: {
    id: "sak",
    title: "Subaraknoid kanama",
    cat: "noro",
    src: "TINT9",
    checked: "1 Ocak 2027",
    tags: "subaraknoid kanama sak gök gürültüsü baş ağrısı ani baş ağrısı anevrizma ottawa ksantokromi lomber ponksiyon lp bt anjiyo nimodipin vazospazm hidrosefali yeniden kanama ense sertliği hayatının en kötü baş ağrısı sentinel",
    lead: "Saniyeler içinde doruğa çıkan baş ağrısı aksi gösterilene kadar subaraknoid kanamadır. Saat belirleyicidir: ilk 6 saatte normal BT çok güçlüdür, sonra duyarlılık düşer. Tanı konduysa iş yeniden kanamayı önlemektir.",
    sections: [
      { h: "Kimde düşün", items: [
        "<b>Gök gürültüsü:</b> saniyeler içinde en şiddetli hâline ulaşan ağrı. Bu yakınmayla gelenlerin %11-25'inde subaraknoid kanama çıkar.",
        "En kötü ağrısı olmasa da <b>eskilerinden farklı</b> karakter ve şiddette ağrı yeter.",
        "Bilinç kaybı, nöbet, çift görme, ense sertliği, kusma ya da odak bulgu eşlik edebilir. Yaklaşık beşte biri ıkınma, egzersiz ya da cinsel ilişkiyle başlar.",
        "Hastaların <b>yarısında bilinç normaldir</b>; en çok bunlar atlanır.",
        "<b>Ağrı kesiciyle geçmesi tanıyı dışlatmaz.</b>",
        "Olguların %75'i anevrizma yırtığıdır; %20'sinde neden bulunamaz. Anevrizması olanların beşte birinde ikincisi vardır."
      ]},
      { h: "Ottawa kuralı: kimi görüntülemeden bırakabilirim", items: [
        "Yalnız bilinci açık, odak bulgusu ve bilinen anevrizması olmayan, travmasız yeni baş ağrılı erişkinde kullan.",
        "<b>Biri varsa ileri inceleme:</b> 40 yaş ve üstü, boyun ağrısı ya da sertliği, tanıklı bilinç kaybı, eforla başlama, gök gürültüsü tarzı başlangıç, muayenede boyun fleksiyonunda kısıtlılık.",
        "Duyarlılığı %100, özgüllüğü düşüktür: <b>dışlamak için</b> kullanılır, pozitif çıkması tanı koydurmaz."
      ]},
      { h: "Saate göre tanı", html:
          "<table class='stack'><thead><tr><th>Başlangıçtan beri</th><th>Kontrastsız BT</th><th>Normalse</th></tr></thead><tbody>" +
          "<tr><td>6 saatten az</td><td>Duyarlılık en yüksek</td><td>Muayene normal, cihaz yeni ve filmi deneyimli radyolog okuduysa anevrizma kanaması pratikte dışlanır</td></tr>" +
          "<tr><td>6-12 saat</td><td>Yaklaşık %98</td><td>BT anjiyo ya da lomber ponksiyon</td></tr>" +
          "<tr><td>24 saat</td><td>%91-93</td><td>BT anjiyo ya da lomber ponksiyon</td></tr>" +
          "<tr><td>1 hafta</td><td>Yaklaşık %50</td><td>BT'ye güvenme; lomber ponksiyon ve damar görüntüleme</td></tr>" +
          "</tbody></table>" +
          "<p>BT ile BT anjiyo birlikte normalse dışlama olasılığı %99,4. BT anjiyo rastlantısal anevrizma da gösterebilir.</p>" +
          "<p><b>Lomber ponksiyon:</b> ksantokromi kanamadan yaklaşık 12 saat sonra gelişir, erken örnekte yokluğu dışlatmaz. Ksantokromi yoksa ve son tüpte eritrosit 5×10⁶/L'nin altındaysa kanama dışlanır. Menenjiti de gösterir. Koagülopati ve trombositopenide sakıncalı olabilir.</p>" },
      { h: "Tanı konduktan sonra", items: [
        "Monitörlü yatak, sık GKS ve pupil. <b>GKS'de 1 puanlık düşüş</b> komplikasyonun ilk işareti olabilir: BT'yi yinele.",
        "<b>Yeniden kanama</b> en çok ilk 2-12 saatte. Ağrıyı, kusmayı ve tansiyonu düzelt.",
        "<b>Tansiyon:</b> SKB 120-160 mmHg arası, titre edilen ilaçla. Labetalol ya da nikardipin. <b>Nitrogliserin ve nitroprussid verme</b>, kafa içi basıncı artırır.",
        "<b>Nimodipin 60 mg ağızdan 4 saatte bir</b>, ilk 96 saat içinde başlanır. Amacı tansiyon değil, vazospazma bağlı iskemiyi önlemektir.",
        "Antifibrinolitik rutin verilmez; iskemi riskini artırır. Statin ve magnezyum ölümü azaltmadı.",
        "Nöbet %5-20. Profilaksi tartışmalı, kararı nöroşirürji ya da yoğun bakımla ver.",
        "Ateşi, hipotermiyi ve yüksek şekeri düzelt: gecikmiş iskemiyle ilişkili.",
        "Her hasta nöroşirürjiye danışılır ve yoğun bakıma yatar."
      ]},
      { h: "Kötüleşen hastada ne ara", items: [
        "<b>İlk saatler:</b> yeniden kanama, akut hidrosefali, nöbet, kardiyak hasar ve akciğer ödemi.",
        "<b>2. gün ile 3. hafta arası:</b> vazospazm ve gecikmiş serebral iskemi.",
        "Her zaman: hiponatremi, hipoksi, tromboemboli, sepsis."
      ]}
    ]
  },
  sorular: []
});

T({
  card: {
    id: "hipertansif-acil",
    title: "Hipertansif acil ve belirtisiz yüksek tansiyon",
    cat: "kardiyo",
    src: "TINT9",
    checked: "1 Ocak 2027",
    tags: "hipertansiyon hipertansif acil emergency urgency ivedi yüksek tansiyon tansiyon 180/120 hipertansif kriz ensefalopati pres labetalol esmolol nikardipin nitrogliserin nitroprussid fentolamin feokromositoma preeklampsi klonidin organ hasarı dil altı",
    lead: "Rakam değil organ hasarı acil yapar. Hasar varsa damardan titre edilen ilaç ve hedef, hasar yoksa ağızdan tedavi ve kontrol. Belirtisiz hastada tansiyonu acilde hızla indirmek yarar sağlamaz, zarar verebilir.",
    sections: [
      { h: "İlk soru: organ hasarı var mı", items: [
        "Eşik: SKB <b>180</b> ya da DKB <b>120</b> mmHg'nin üstü. Hasta dinlenirken, doğru manşonla, <b>iki koldan</b> yinele; yüksek olan kolu izle.",
        "<b>Hipertansif acil:</b> bu değerle birlikte beyin, kalp, aort, böbrek, retina ya da gebelikle ilgili <b>yeni</b> hasar.",
        "Sor ve ara: göğüs ya da sırt ağrısı, nefes darlığı, bilinç değişikliği, görme kaybı, odak bulgu, idrar azalması, gebelik, bırakılan ilaç, kokain ve amfetamin.",
        "Şüpheye göre: EKG, troponin, kreatinin, idrar, grafi, göz dibi, BT. Kollar arası 20 mmHg ve üstü fark aort diseksiyonunu düşündürür, yokluğu dışlatmaz.",
        "Ağrı, panik ve dolu mesane tansiyonu yükseltir: önce onları düzelt."
      ]},
      { h: "Ne kadar ve ne hızla", items: [
        "<b>Genel kural:</b> ilk saatte en çok <b>%25</b> düşüş, sonraki 2-6 saatte 160/100 civarı, 24-48 saatte olağan değere.",
        "Daha hızlısı beyin, kalp ve böbrek iskemisi yapar: kronik hipertansifte akım eğrisi yukarı kaymıştır.",
        "<b>Kurala uymayanlar:</b> aort diseksiyonu, ağır preeklampsi ve eklampsi, feokromositoma krizi (daha hızlı); iskemik inme (daha yavaş ya da hiç)."
      ]},
      { h: "Organa göre hedef ve ilaç", html:
          "<table class='stack'><thead><tr><th>Tablo</th><th>Hedef</th><th>İlaç</th></tr></thead><tbody>" +
          "<tr><td>Aort diseksiyonu</td><td>İlk saatte SKB 100-120, nabız 60 ve altı</td><td>Opioid, <b>önce</b> esmolol ya da labetalol; yetmezse sonra nikardipin ya da nitroprussid</td></tr>" +
          "<tr><td>Akut akciğer ödemi</td><td>Nefes darlığı düzelene kadar hızlı ön yük ve ard yük azaltma</td><td>NIV ve nitrogliserin; diüretik ikinci sırada</td></tr>" +
          "<tr><td>Akut koroner sendrom</td><td>İskemi ağrısı ve tansiyon</td><td>Nitrogliserin; yetmezlik yoksa beta bloker</td></tr>" +
          "<tr><td>Hipertansif ensefalopati</td><td>İlk saatte ortalama basınçta en çok %20-25 düşüş</td><td>Nikardipin ya da labetalol; nitrogliserin verme</td></tr>" +
          "<tr><td>İskemik inme</td><td>Tromboliz öncesi &lt;185/110, sonrasında 24 saat &lt;180/105; reperfüzyon yoksa 220/120'ye kadar dokunma</td><td>Labetalol ya da nikardipin</td></tr>" +
          "<tr><td>İntraserebral kanama</td><td>SKB 130-140, 130'un altına inme</td><td>Nikardipin ya da labetalol</td></tr>" +
          "<tr><td>Subaraknoid kanama</td><td>SKB 120-160</td><td>Labetalol ya da nikardipin</td></tr>" +
          "<tr><td>Ağır preeklampsi, eklampsi</td><td>160/110 ve üstü 15 dakika sürerse 30-60 dakika içinde tedavi</td><td>Labetalol, nikardipin ya da ağızdan nifedipin; nöbet için magnezyum</td></tr>" +
          "<tr><td>Kokain, amfetamin</td><td>Ajitasyon ve tansiyon</td><td><b>Önce benzodiazepin</b>, sonra fentolamin ya da nitrogliserin</td></tr>" +
          "<tr><td>Feokromositoma krizi</td><td>Hızlı kontrol</td><td>Fentolamin; beta bloker ancak alfa blokajdan sonra</td></tr>" +
          "<tr><td>Akut böbrek hasarı</td><td>Genel kural</td><td>Nikardipin</td></tr>" +
          "</tbody></table>" },
      { h: "İlaçlar", items: [
        "<b>Nikardipin:</b> 5 mg/saat ile başla, 5-15 dakikada bir artır. Nörolojik acillerde iyi seçenek. Diseksiyonda tek başına verme: refleks taşikardi yapar.",
        "<b>Labetalol:</b> 20 mg IV ile başla. Alfa ve beta bloker. Dekompanse kalp yetmezliği, astım, ileri blok ve bradikardide verme.",
        "<b>Esmolol:</b> yarı ömrü yaklaşık 9 dakika; kesince etkisi hızla geçer. Dozu kurum protokolünden.",
        "<b>Nitrogliserin:</b> 5-10 mcg/dk ile başla; akciğer ödeminde daha yüksek dozlar için akut kalp yetmezliği kartı. Son PDE5 inhibitörü kullanımı, sağ ventrikül infarktı ve ağır aort darlığında verme.",
        "<b>Nitroprussid:</b> 0,25-0,5 mcg/kg/dk ile başla, diğerleri yetmezse. Siyanür birikir (böbrek ve karaciğer yetmezliği), kafa içi basıncı artırır, gebede verilmez.",
        "<b>Klonidin kesilmesi:</b> klonidini yeniden başlat (0,2-0,3 mg ağızdan); saf beta bloker tansiyonu daha da yükseltebilir.",
        "Gebede ACE inhibitörü, ARB ve nitroprussid verilmez."
      ]},
      { h: "Organ hasarı yoksa", items: [
        "180/120 üstü olsa bile <b>damardan ilaç yok, hedef rakam yok</b>. Akut tedavi kısa dönemde ölüm ve hastalığı azaltmaz.",
        "Belirtisiz hastalarda rutin testlerin %6'sından azında tansiyona bağlı anormallik çıkar; testi öyküye göre iste.",
        "Bıraktığı ilacı yeniden başlat ya da tedaviyi güçlendir. Düşüş günler ve haftalar içinde olur.",
        "<b>Dil altı nifedipin verme:</b> denetlenemeyen düşüş inme ve infarkt yapar.",
        "Taburcu ederken yaz: hangi ilacı alacak, ne zaman kontrole gidecek, hangi belirtide dönecek."
      ]}
    ]
  },
  sorular: []
});

  // 00b-kisim4.js
T({
  card: {
    id: "yenidogan-resus",
    title: "Yenidoğan resüsitasyonu: doğum anı",
    cat: "resus",
    src: "AHA25",
    checked: "31 Aralık 2026",
    tags: "yenidoğan bebek doğum acilde doğum hızlı doğum apne gasping mekonyum kordon klempleme göbek ven kateteri 3:1 kompresyon balon maske ppv larengeal maske epinefrin spo2 preduktal hipotermi hie soğutma nrp prematüre term nls apgar",
    lead: "Yenidoğanda sorun neredeyse her zaman akciğerdedir: kalp hızı düşükse önce havalandır. Solumayan, iç çeken ya da kalp hızı 100'ün altında kalan bebekte ventilasyon doğumdan sonraki 60 saniye içinde başlar. Kompresyon ancak göğsü kaldıran 30 saniyelik ventilasyona rağmen hız 60'ın altındaysa gelir.",
    sections: [
      { h: "Doğum acilde olacaksa", items: [
        "<b>Bir kişi yalnız bebeğindir.</b> Annenin ekibinden ayrı, ilk basamakları ve ventilasyonu yapabilen biri (1).",
        "Bebek çıkmadan risk sorulur, malzeme listeden denetlenir (1): ısıtıcı, havlu, uygun boy maske ve balon, oksimetre, EKG elektrodu, laringoskop, tüp ya da larengeal maske, göbek kateteri, epinefrin.",
        "Riskli doğumda roller önceden paylaşılır: kim lider, kim havayolunda, kim göbek veninde.",
        "Yenidoğanların <b>%5-10'u</b> soluması için yardım ister. Çoğu ventilasyonla düzelir."
      ] },
      { h: "İlk 60 saniye", items: [
        "<b>Kordon:</b> hemen resüsitasyon gerekmiyorsa en az 60 saniye bekle; 37 haftanın altında öneri daha güçlü (1), termde 2a. 28 haftanın altında kordon sağılmaz (zararlı, kafa içi kanama).",
        "<b>Isı:</b> hedef 36,5-37,5 °C. 36'nın altı da 38'in üstü de zararlı. İyi bebek anne göğsüne; erken doğanda plastik örtü, şapka, ısıtıcı ve sıcak oda (23 °C ve üstü).",
        "<b>Uyar:</b> kurula, sırtını ve ayak tabanını ov. Yanıt yoksa uyarmayı uzatma, ventilasyona geç.",
        "<b>Aspirasyon rutin değildir</b>, mekonyumlu sıvıda da (yararsız). Yalnız ventilasyon gerekirken yol tıkalı görünüyorsa ağız ve burun; tüpten sonra bile hava geçmiyorsa trakea aspire edilir."
      ] },
      { h: "Kalp hızı kararı verir", html:
          "<table class='stack'><thead><tr><th>Bulgu</th><th>Yapılacak</th></tr></thead><tbody>" +
          "<tr><td>Soluyor, hız 100 ve üstü</td><td>Isıt, izle. Erken doğan zorlanıyorsa CPAP.</td></tr>" +
          "<tr><td>Apne, iç çekme ya da hız 100'ün altı</td><td>60 saniye dolmadan ventilasyon</td></tr>" +
          "<tr><td>Ventilasyonla hız yükselmiyor</td><td>Göğüs kalkıyor mu? Düzeltici basamaklar</td></tr>" +
          "<tr><td>Göğsü kaldıran 30 sn ventilasyon, hız hâlâ 60'ın altı</td><td>Kompresyon 3:1, ileri havayolu, %100 oksijen</td></tr>" +
          "<tr><td>60 sn kompresyon, hız hâlâ 60'ın altı</td><td>Epinefrin, tercihen göbek veninden</td></tr>" +
          "</tbody></table>" +
          "<p>Hızı en çabuk ve doğru EKG verir; oskültasyon ve oksimetre yedektir. Kompresyon sırasında EKG kullanılır (1). Ekranda ritim varken nabız olmayabilir (NEA): kalp sesini ya da nabzı da yokla.</p>" },
      { h: "Ventilasyon: asıl tedavi", items: [
        "Başlangıç tepe basıncı <b>20-30 cmH2O</b>, dakikada <b>30-60</b>, her şişirme 0,5-1 saniye. Göğüs kalkınca basıncı azaltmayı unutma; fazla hacim zararlı.",
        "28 haftanın altında 5 saniyeden uzun şişirme yapılmaz (zararlı).",
        "<b>İşe yaradığının ölçüsü kalp hızının yükselmesidir.</b> Yükselmiyorsa: başı yeniden konumla, maskeyi oturt ya da iki elle tut, ağzı aç ve gerekiyorsa aspire et, basıncı artır, sonra tüp ya da larengeal maske.",
        "Larengeal maske 34 hafta ve üstünde, maske yetmediğinde entübasyona makul seçenek (2a). Entübasyonda video laringoskop yararlı (2a).",
        "Her 30 saniyelik gecikme ölüm ya da uzamış yatış riskini %16 artırıyor (gözlemsel)."
      ] },
      { h: "Oksijen: havayla başla, sağ elden ölç", html:
          "<p>Başlangıç: 35 hafta ve üstü %21; 32-34 hafta %21-30; 32 haftanın altı %30-100. Sonra oksimetreye göre ayarla. Prob <b>sağ el ya da bileğe</b> takılır (duktus öncesi).</p>" +
          "<table class='stack'><thead><tr><th>Doğumdan sonra</th><th>Hedef SpO2</th></tr></thead><tbody>" +
          "<tr><td>2 dakika</td><td>%65-70</td></tr><tr><td>3 dakika</td><td>%70-75</td></tr><tr><td>4 dakika</td><td>%75-80</td></tr>" +
          "<tr><td>5 dakika</td><td>%80-85</td></tr><tr><td>10 dakika</td><td>%85-95</td></tr></tbody></table>" +
          "<p>İlk dakikalarda %70 olağandır; rakama değil kalp hızına ve gidişe bak.</p>" },
      { h: "Kompresyon ve ilaç", items: [
        "<b>3 bası 1 soluk</b>: dakikada 90 bası ve 30 soluk, eşzamanlı. İki başparmak önde, eller göğsü sarar; sternumun alt üçte biri, ksifoidin üstü; derinlik ön-arka çapın üçte biri. Basan kişi 2-5 dakikada bir, hız bakılırken değişir.",
        "<b>Damar yolu göbek venidir</b> (1). Olmuyorsa intraosseöz (2a).",
        "Endotrakeal epinefrin, damar yolu hazırlanırken verilebilir ama dozu yüksektir. Göbek yolu açılınca <b>3-5 dakikayı bekleme</b>, damar dozunu hemen ver (2a).",
        "Soluk, nabzı zayıf, kan kaybı öyküsü olan ve epinefrine yanıtsız bebekte hacim: SF ya da 0 Rh negatif kan. Kan kaybı yoksa sıvı verme. Tansiyon pnömotoraksı da düşün."
      ] },
      { h: "Sonrası ve durma kararı", items: [
        "Uzun ventilasyon, kompresyon ya da epinefrin alan bebek yakın izlenir; <b>kan şekerine erken bak</b>, normalde kalana kadar yinele.",
        "36 hafta ve üstünde orta-ağır hipoksik iskemik ensefalopatide <b>tedavi edici hipotermi</b> (1): ilk 6 saatte başlar, 33,5-34,5 °C, 72 saat. Acilin işi saati yazmak, erken aramak ve ateşi önlemek. 36 haftanın altında yarar gösterilmedi, zarar olabilir.",
        "İstenmeden 36 °C altına düşen bebek ısıtılır; hızlı ya da yavaş ısıtma arasında fark gösterilmedi.",
        "Bütün basamaklar yapıldığı hâlde kalp atımı yoksa durma, doğumdan <b>yaklaşık 20 dakika</b> sonra ekip ve aileyle konuşulur (1). 10. dakikada Apgar 0 tek başına karar verdirmez."
      ] }
    ]
  },
  sorular: []
});
T({
  card: {
    id: "kardiyoversiyon",
    title: "Kardiyoversiyon ve geçici pacing",
    cat: "resus",
    src: "AHA25",
    src2: "ERC25",
    checked: "31 Aralık 2026",
    tags: "kardiyoversiyon senkronize şok enerji joule senkron r dalgası sedasyon ped yerleşimi anteroposterior anterolateral icd kalıcı pil transkütan pacing transvenöz pacing yakalama capture perküsyon pacing yumruk pacing atropin aminofilin kalp nakli flutter af vt svt",
    lead: "İnstabilitenin nedeni ritimse ilaç beklenmez: hızlıysa senkronize şok, yavaşsa atropin, yanıt yoksa pacing. İki işlemde de en sık hata cihazın ekranına inanmaktır: şoktan önce senkron işaretini, pacingden sonra nabzı kontrol et.",
    sections: [
      { h: "Önce soru: suçlu ritim mi?", items: [
        "Hipotansiyon, bilinç değişikliği, şok, iskemik göğüs ağrısı ya da akut kalp yetmezliği <b>taşikardiden kaynaklanıyorsa</b> hemen senkronize kardiyoversiyon (1).",
        "Hızlı ventrikül yanıtı sepsis, kanama ya da hipovoleminin sonucuysa şok sorunu çözmez; önce nedeni tedavi et.",
        "Nabız yoksa bu kart değil: defibrilasyon ve arrest algoritması.",
        "ERC: yapısal kalp hastalığı olan ya da kalbi bilinmeyen <b>stabil</b> monomorfik VT'de de kardiyoversiyon önerilir."
      ] },
      { h: "Hangi ritme kaç joule (bifazik)", html:
          "<table class='stack'><thead><tr><th>Ritim</th><th>AHA 2025</th><th>ERC 2025</th></tr></thead><tbody>" +
          "<tr><td>AF</td><td>En az 200 J (2a)</td><td>Cihazın en yükseği</td></tr>" +
          "<tr><td>Flutter</td><td>200 J düşünülebilir (2b)</td><td>70-120 J, artır</td></tr>" +
          "<tr><td>Dar QRS düzenli</td><td>100 J</td><td>70-120 J, artır</td></tr>" +
          "<tr><td>Monomorfik VT, nabızlı</td><td>100 J</td><td>120-150 J, artır</td></tr>" +
          "<tr><td>Polimorfik VT, sürüyor</td><td>Senkronsuz, yüksek enerji</td><td>Senkronize edilemiyorsa senkronsuz</td></tr>" +
          "</tbody></table>" +
          "<p>İki kılavuz flutter ve VT'de ayrışır; biri yanlış değil, bölümün protokolü hangisiyse o. Çocukta 0,5-1 J/kg, sonra 2 J/kg.</p>" +
          "<p>360 J'a kadar bifazik şokta kalp hasarında artış gösterilmedi. Yüksek başlamak daha az şok ve daha kısa sedasyon demektir.</p>" },
      { h: "Şoktan önce", items: [
        "<b>Senkronu aç, işaretin her R dalgasına düştüğünü gözle.</b> T dalgasını sayıyorsa derivasyonu ya da genliği değiştir. T'ye denk gelen şok VF yapabilir.",
        "Senkron tutmuyor ve hasta kötüyse <b>oyalanma, senkronsuz ver</b>.",
        "Bilinci açık hastaya sedasyon ve analjezi; tansiyonu düşürebileceğini hesaba kat. Ağır instabilitede sedasyon şoku geciktirmez.",
        "Pil ya da ICD varsa ped cihazdan en az <b>8 cm</b> uzağa. AF'de ön-yan ve ön-arka yerleşim arasında gösterilmiş fark yok.",
        "Her şoktan sonra ritme, nabza ve <b>senkronun hâlâ açık olup olmadığına</b> bak. Hasta VF'ye girdiyse senkronu kapat, defibrile et."
      ] },
      { h: "Şok tutmadıysa", items: [
        "AF'de önce işlemi düzelt: pedin üstüne bastırmak başarıyı %87'den 93'e, pedin yerini değiştirmek 96'ya çıkardı. İkili senkron şokun eklediği azdır, yararı belirsiz (2b).",
        "Dönüp hemen bozulan ritim başka bir sorundur: enerji değil, neden ve antiaritmik gerekir.",
        "ERC: hâlâ instabilse amiodaron <b>300 mg IV, 10-20 dakikada</b> (ya da prokainamid 10-15 mg/kg, 20 dakikada), sonra yeniden şok.",
        "AF 48 saatten uzun ya da süresi belirsizse acil şok gecikmez, ama antikoagülasyon unutulmaz (bkz. Atriyal fibrilasyon)."
      ] },
      { h: "Yavaş ve instabil: pacing ne zaman", items: [
        "Geri döndürülebilir nedeni aynı anda ara: hipoksi, iskemi, potasyum, ilaç, hipotermi. <b>Hipoksik hastada pacing başarısızlığı ve ölüm daha sık.</b>",
        "Atropin ilk basamaktır (2a). Geniş QRS'li ileri blokta işe yaramaz, bloğu artırabilir. <b>Kalp nakillide verme:</b> ileri blok ya da sinüs durması yapabilir; aminofilin kullanılır.",
        "Atropin yetmediyse adrenalin ya da dopamin infüzyonu ile transkütan pacing eşdeğer köprülerdir (2b): elindekini ve bildiğini seç. Dopaminle pacingi karşılaştıran çalışmada taburculuk farksızdı.",
        "Sürüyorsa geçici transvenöz pil (2a). Damar yolu yoksa ve ileri blok varsa damar yolunu beklemeden transkütan pacing düşünülebilir (2b).",
        "<b>Asistolide P dalgası ara.</b> P varsa pacinge yanıt olabilir. P yoksa ve yerleşmiş arrestte pacing yararsızdır, kompresyonu böler (3)."
      ] },
      { h: "Transkütan pacing: yakaladı mı?", items: [
        "Pedleri tak, hızı 70/dk'ya ayarla, akımı yakalayana kadar artır. Uyanık hastada ağrılıdır; analjezi ve sedasyon ver.",
        "<b>Elektriksel yakalama:</b> her uyarıdan sonra geniş QRS ve T dalgası. Yalnız uyarı çizgisi ya da kas titremesi yakalama değildir; ekran seni yanıltabilir.",
        "<b>Mekanik yakalama:</b> ayarladığın hızda nabız, oksimetre dalgası ya da ultrasonda kasılma, yükselen tansiyon. Boyun nabzı kas kasılmasıyla karışır, femorali yokla.",
        "Yakalamıyorsa akımı artır, pedin yerini değiştir, hipoksi, asidoz ve potasyumu düzelt.",
        "Cihaz gelene kadar bilinci açık hastada <b>yumrukla pacing</b> denenebilir: sternum alt ucunun soluna, dakikada 50-70 ritmik vuruş; etkinliği kanıtlanmamış.",
        "Hepsi köprüdür: transvenöz pili çalıştığı anda ara, durmasını bekleme."
      ] }
    ]
  },
  sorular: []
});

  // 01-arrest.js
T({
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
      { h: "Tanıma ve başlama", items: [
        "Yanıtsız ve solunumu yok ya da yalnız gasping varsa arrest kabul edilir. Gasping hastane dışı arrestlerin %40-60'ında görülür ve en sık kaçırma nedenidir.",
        "Sağlık çalışanı nabzı <b>en fazla 10 saniye</b> arar; kesin nabız yoksa kompresyona başlar.",
        "Sıra kompresyonla başlar (C-A-B). Yalnız kurtarıcı önce yardım çağırır, sonra hemen kompresyona geçer.",
        "Rutin krikoid bası önerilmez. Bazal kafatası kırığı ya da ağır koagülopatide nazofaringeal değil orofaringeal airway seçilir."
      ]},
      { h: "Kaliteli KPR ölçütleri", items: [
        "Derinlik <b>en az 5 cm, 6 cm'yi geçmeden</b>; hız <b>100-120/dk</b>; her basıdan sonra göğsün tam geri gelmesi.",
        "Hastanın gövdesi kurtarıcının diz hizasında olmalı; eller sternumun alt yarısında.",
        "Kompresyon fraksiyonu en az %60; iyi ekipler %80'in üstüne çıkar. Basan kişi yaklaşık 2 dakikada bir değişir.",
        "Şoktan sonra ritme bakmak için durulmaz, kompresyona hemen dönülür.",
        "İleri havayolu yoksa 30:2. Balon-maskede iki elle maske tutmak tek elle E-C tekniğinden üstündür.",
        "Nabzı olan ama solumayan erişkine 6 saniyede bir soluk (10/dk).",
        "Mekanik KPR cihazının rutin kullanımı önerilmez (3: Yarar yok); yalnız elle basının zor ya da tehlikeli olduğu durumlarda.",
        "Head-up KPR klinik çalışma dışında önerilmez."
      ]},
      { h: "Defibrilasyon", items: [
        "Defibrilatör hazırsa tanıklı ya da monitörlü VF/nabızsız VT'de <b>beklemeden şok</b>. İzlenmeyen arrestte defibrilatör hazırlanırken kısa KPR.",
        "Her 1 dakikalık şok gecikmesi sağkalımı yaklaşık %6 azaltır.",
        "Bifazik tercih edilir, tek şok stratejisi seri şoka üstündür. İlk enerji üretici önerisine göre; bilinmiyorsa maksimum.",
        "ERC 2025: bifazikte ilk şok en az 150 J; ritim değerlendirmesi 5 saniye içinde.",
        "Kateter laboratuvarı gibi monitörlü ortamda ilk VF'de 3 ardışık şok düşünülebilir; ilaç zamanlamasında bu üç şok tek şok sayılır (ERC).",
        "Üç şoka dirençli VF'de ped yerini değiştirme ya da çift ardışık defibrilasyonun yararı kanıtlanmamıştır (2b).",
        "Ped çapı 8 cm'den büyük, anterolateral ya da anteroposterior. Sutyen çıkarılmak yerine kaydırılabilir."
      ]},
      { h: "İlaçlar", items: [
        "Yol: önce <b>IV</b> (1, A), olmazsa <b>IO</b> (2a). 2025 çalışmalarında (PARAMEDIC-3, IVIO) iki yol arasında sağkalım farkı yok.",
        "<b>Epinefrin 1 mg, 3-5 dakikada bir.</b> Şoklanamaz ritimde mümkün olan en erken; şoklanabilir ritimde ilk şoklar başarısız olduktan sonra (ERC: 3. şoktan sonra).",
        "PARAMEDIC-2: epinefrin 30 günlük sağkalımı artırdı (%3,2'ye karşı %2,4), iyi nörolojik sağkalımı değiştirmedi; ağır nörolojik hasarla yaşayan oranı arttı.",
        "Yüksek doz epinefrin ve vazopressin önerilmez (3: Yarar yok).",
        "<b>Dirençli VF/nabızsız VT:</b> amiodaron 300 mg, gerekirse 150 mg. AHA 2025: amiodaron ya da lidokain düşünülebilir (2b, ikisi eşdeğer). ERC 2025: amiodaron 3. şoktan sonra 300 mg, 5. şoktan sonra 150 mg; amiodaron yoksa ya da yerel karar lidokainse lidokain 100 mg, 5. şoktan sonra ek 50 mg.",
        "Antiaritmiklerin yararı en çok erken verildiğinde görülür; ALPS'ta IV yol IO'dan daha olumlu.",
        "Rutin <b>kalsiyum, bikarbonat ve magnezyum önerilmez</b> (3: Yarar yok). Kalsiyum hiperkalemi ya da kalsiyum kanal blokeri zehirlenmesinde; bikarbonat hiperkalemi ya da TCA gibi sodyum kanal blokeri zehirlenmesinde; magnezyum torsades de pointes'te.",
        "COCA çalışması: rutin kalsiyum klorür zarar sinyaliyle erken durduruldu; 1 yıllık iyi nörolojik sağkalım daha düşüktü.",
        "Steroid ve beta blokerin yararı belirsiz (2b); beta bloker şoka dirençli VF'de düşünülebilir, kanıt düşük kaliteli."
      ]},
      { h: "Havayolu ve izlem", items: [
        "İleri havayolu kompresyonu kesecekse ilk KPR ve şok denemelerine yanıtsızlığa ya da ROSC'a kadar ertelenir.",
        "Tüp yerini doğrulamada en güvenilir yöntem <b>sürekli dalga formu kapnografi</b>.",
        "Düşük entübasyon başarısı olan ortamda supraglottik havayolu kabul edilir; ETT ile SGA arasında seçim serbest.",
        "ETCO2'de ani yükselme ROSC'u düşündürür. KPR sırasında ulaşılabiliyorsa maksimum FiO2.",
        "Geri döndürülebilir nedeni bulmada POCUS'un yerleşik değeri yoktur (2b). Yerleşmiş arrestte rutin pacing önerilmez."
      ]},
      { h: "Resüsitasyonu sonlandırma", items: [
        "Yalnız BLS varsa BLS kuralı, yalnız ALS varsa ALS kuralı, ikisi birlikte çalışıyorsa evrensel (UTOR) kural.",
        "Entübe hastada 20 dakikalık ALS sonrası ETCO2'nin 10 mmHg'ye ulaşmaması çok bileşenli kararın bir parçası olabilir (2b).",
        "Entübe olmayan hastada ETCO2 eşiğiyle sonlandırma kararı verilmez (3: Zarar)."
      ]},
      { h: "ROSC sonrası hedefler", items: [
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
      exp: "Tanıklı ya da monitörlü VF'de defibrilatör hazırsa şok bekletilmez. Kısa KPR, izlenmeyen arrestte defibrilatör hazırlanırken önerilir. Her dakikalık gecikme sağkalımı yaklaşık %6 azaltır." },
    { id: "ar2", card: "arrest", stem: "Bifazik defibrilatörle şok verildikten hemen sonra ekip ne yapmalıdır?",
      opts: ["Ritmi ve nabzı 10 saniye kontrol etmek", "Kompresyona hemen dönmek", "ETCO2 yükselene kadar beklemek", "İkinci şoku hemen vermek", "Pedleri anteroposterior konuma almak"], ans: 1,
      exp: "Şok sonrası ritim analizi için durulmaz; iki büyük RKÇ duraklamanın sağkalımı artırmadığını gösterdi. Ritim 2 dakikalık döngü sonunda değerlendirilir." },
    { id: "ar3", card: "arrest", stem: "Asistoli ile bulunan erişkinde damar yolu açıldı. Epinefrin zamanlaması için AHA 2025 önerisi hangisidir?",
      opts: ["İlk 2 dakikalık KPR döngüsü bittikten sonra", "Mümkün olan en erken zamanda", "Üçüncü döngüden sonra", "Yalnız ETCO2 10 mmHg'nin altındaysa", "İleri havayolu yerleştikten sonra"], ans: 1,
      exp: "Şoklanamaz ritimde epinefrin mümkün olan en erken verilir (2a). Şoklanabilir ritimde ise ilk defibrilasyon denemeleri başarısız olduktan sonra verilir." },
    { id: "ar4", card: "arrest", stem: "ERC 2025'e göre şoklanabilir ritimde epinefrin ve amiodaron ilk dozları hangi şoktan sonra verilir?",
      opts: ["Epinefrin 1. şoktan, amiodaron 2. şoktan sonra", "İkisi de 2. şoktan sonra", "İkisi de 3. şoktan sonra", "Epinefrin 3. şoktan, amiodaron 5. şoktan sonra", "Epinefrin 2. şoktan, amiodaron 3. şoktan sonra"], ans: 2,
      exp: "ERC 2025'te epinefrin 1 mg ve amiodaron 300 mg 3. şoktan sonra verilir; amiodaronun ikinci dozu (150 mg) 5. şoktan sonradır." },
    { id: "ar5", card: "arrest", stem: "Dirençli VF'de amiodaron yerine lidokain seçilecek. Doğru doz şeması hangisidir?",
      opts: ["1 mg/kg, gerekirse 0,5 mg/kg", "100 mg, gerekirse 50 mg", "50 mg, gerekirse 100 mg", "1,5 mg/kg infüzyon", "300 mg, gerekirse 150 mg"], ans: 1,
      exp: "ERC 2025: lidokain 100 mg IV, 5. şoktan sonra ek 50 mg. AHA 2025 dirençli VF'de amiodaron ya da lidokaini eşdeğer görür (2b)." },
    { id: "ar6", card: "arrest", stem: "Farklılaşmamış hastane dışı arrestte aşağıdakilerden hangisinin rutin kullanımı AHA 2025'te önerilmez sınıfında DEĞİLDİR?",
      opts: ["Kalsiyum", "Sodyum bikarbonat", "Magnezyum", "Vazopressin", "Epinefrin"], ans: 4,
      exp: "Epinefrin 1. sınıf öneridir. Kalsiyum, bikarbonat, magnezyum ve vazopressinin rutin kullanımı 3: Yarar yok sınıfındadır." },
    { id: "ar7", card: "arrest", stem: "Diyaliz hastası evde arrest olmuş, monitörde geniş QRS'li PEA var; potasyum yüksekliğinden şüpheleniliyor. Rutin önerilmeyen ama bu durumda düşünülebilecek ilaç ikilisi hangisidir?",
      opts: ["Magnezyum ve lidokain", "Kalsiyum ve sodyum bikarbonat", "Vazopressin ve steroid", "Amiodaron ve prokainamid", "Atropin ve dopamin"], ans: 1,
      exp: "Kalsiyum ve bikarbonat rutin önerilmez, ama hiperkalemi gibi belirli durumlarda düşünülür. Bikarbonat ayrıca TCA gibi sodyum kanal blokeri zehirlenmesinde, kalsiyum kalsiyum kanal blokeri zehirlenmesinde yer alır." },
    { id: "ar8", card: "arrest", stem: "PARAMEDIC-2 çalışmasında hastane dışı arrestte epinefrin için hangisi doğrudur?",
      opts: ["30 günlük sağkalım değişmedi, iyi nörolojik sağkalım arttı", "30 günlük sağkalım arttı, iyi nörolojik sağkalım değişmedi", "Hem sağkalım hem nörolojik sonuç kötüleşti", "Yalnız asistolide yarar gösterildi", "ROSC'u azalttı ama taburculuğu artırdı"], ans: 1,
      exp: "30 günlük sağkalım %3,2'ye karşı %2,4 ile epinefrin grubunda yüksekti; iyi nörolojik sonuçla taburculuk farklı değildi, ağır nörolojik hasarla yaşayanlar daha fazlaydı. Kılavuzlar epinefrini önermeye devam ediyor." },
    { id: "ar9", card: "arrest", stem: "Kalsiyumun arrestte rutin kullanımını sınayan COCA çalışmasının sonucu hangisidir?",
      opts: ["ROSC'u belirgin artırdı", "Yarar göstermedi ve zarar sinyaliyle erken durduruldu", "Yalnız VF'de sağkalımı artırdı", "Nörolojik sonucu iyileştirdi", "Hiperkalemi alt grubunda zarar gösterdi"], ans: 1,
      exp: "COCA ara analizde kalsiyum grubunda zarar sinyali nedeniyle durduruldu; 1 yıllık iyi nörolojik sağkalım daha düşüktü (%3,6'ya karşı %8,6)." },
    { id: "ar10", card: "arrest", stem: "Hastane dışı arrestte damar yolu seçimi için AHA 2025 önerisi ve 2025 çalışmalarının sonucu hangisidir?",
      opts: ["Önce IO; IV ile sağkalım daha düşük", "Önce IV, olmazsa IO; iki yol arasında sağkalım farkı yok", "Önce santral ven", "IM epinefrin IV kadar etkili, ilk seçenek", "Önce endotrakeal yol"], ans: 1,
      exp: "IV önce denenir (1, A), başarısızsa IO (2a, A). PARAMEDIC-3 ve IVIO'da 30 günlük sağkalım ve nörolojik sonuçta fark yoktu. IM epinefrinin kanıtı yetersiz." },
    { id: "ar11", card: "arrest", stem: "Erişkin KPR'de kompresyon için hangisi doğrudur?",
      opts: ["Derinlik 4-5 cm, hız 100/dk", "Derinlik en az 5 cm ama 6 cm'yi aşmadan, hız 100-120/dk", "Derinlik 6-7 cm, hız 120-140/dk", "Derinlik göğüs çapının yarısı", "Hız 80-100/dk, derinlik 5 cm"], ans: 1,
      exp: "En az 5 cm derinlik daha iyi taburculukla ilişkili; 6 cm'yi aşan derinlikte sağkalım düşüyor. 100-119/dk en iyi sonuçla ilişkili aralık." },
    { id: "ar12", card: "arrest", stem: "Entübe edilmiş arrest hastasında tüp yerini doğrulamak ve izlemek için en güvenilir yöntem hangisidir?",
      opts: ["Oskültasyon", "Göğüs grafisi", "Kolorimetrik CO2 dedektörü", "Sürekli dalga formu kapnografi", "Tüpte buğulanma"], ans: 3,
      exp: "AHA 2025 sürekli dalga formu kapnografiyi en güvenilir yöntem olarak önerir (1)." },
    { id: "ar13", card: "arrest", stem: "Entübe hastada 20 dakikalık ileri yaşam desteğinden sonra ETCO2 8 mmHg. Bu bulgunun yeri için hangisi doğrudur?",
      opts: ["Tek başına sonlandırma için yeterlidir", "Çok bileşenli sonlandırma kararının bir parçası olabilir", "Entübe hastada ETCO2 kullanılmaz", "Kompresyon derinliğini artırma gerekçesidir, kararla ilgisi yoktur", "ETCO2 20 mmHg'nin altındaysa her zaman sonlandırılır"], ans: 1,
      exp: "Entübe hastada 20 dakika sonra 10 mmHg'ye ulaşılamaması çok bileşenli kararın bir bileşeni olabilir (2b). Entübe olmayan hastada ETCO2 eşiğiyle karar verilmez (3: Zarar)." },
    { id: "ar14", card: "arrest", stem: "Hem BLS hem ALS ekiplerinin birlikte çalıştığı kademeli bir sistemde hangi sonlandırma kuralı önerilir?",
      opts: ["BLS kuralı", "ALS kuralı", "Evrensel (UTOR) kural", "Yalnız ETCO2 kuralı", "Hiçbir kural kullanılmaz"], ans: 2,
      exp: "2025'te kural ekibin yetkisine göre seçilir: yalnız BLS'de BLS kuralı, yalnız ALS'de ALS kuralı, kademeli sistemde evrensel kural (2a)." },
    { id: "ar15", card: "arrest", stem: "ROSC sonrası entübe ve komadaki hastada SpO2 %100, PaO2 280 mmHg. Oksijen için doğru hedef hangisidir?",
      opts: ["PaO2'yi 300 mmHg üstünde tutmak", "FiO2'yi düşürüp SpO2 %90-98 hedeflemek", "SpO2 %88-92", "FiO2 1,0'da 24 saat sürdürmek", "SpO2 %85 üstü yeterli"], ans: 1,
      exp: "Güvenilir ölçüm olunca FiO2 titre edilir; hedef SpO2 %90-98 (PaO2 60-105 mmHg). Hipoksemiden de kaçınılır." },
    { id: "ar16", card: "arrest", stem: "ROSC sonrası 5. dakikada çekilen EKG'de anteriyor ST elevasyonu var; 30 dakika sonraki EKG normale dönmüş. Hasta komada, hemodinamisi stabil, aritmi yok. En uygun yaklaşım hangisidir?",
      opts: ["Acil koroner anjiyografi", "Fibrinolitik", "Acil anjiyografi önerilmez; seçici ya da gecikmeli strateji", "Mekanik dolaşım desteği", "Hemen tüm lezyonlara revaskülarizasyon"], ans: 2,
      exp: "İlk 8 dakikadaki EKG'de yalancı STEMI paterni sık. Kalıcı ST elevasyonu, şok, elektriksel instabilite ya da süren iskemi yoksa komadaki hastada acil anjiyografi önerilmez (3: Yarar yok)." },
    { id: "ar17", card: "arrest", stem: "ROSC sonrası komutlara yanıtsız hastada sıcaklık yönetimi için doğru hedef ve süre hangisidir?",
      opts: ["33 °C, 12 saat", "32-37,5 °C arası, en az 36 saat", "Yalnız ateş çıkarsa tedavi", "36 °C, 6 saat", "34 °C, 72 saat zorunlu"], ans: 1,
      exp: "Yanıtsız tüm erişkinlerde protokollü sıcaklık kontrolü önerilir (1). Hedef 32-37,5 °C; en az 36 saat sürdürmek makul (2a). TTM2'de hipotermi ile normotermi farklı değildi." },
    { id: "ar18", card: "arrest", stem: "ROSC sonrası 24. saatte hastada EEG karşılığı olmayan miyoklonus var. Doğru yaklaşım hangisidir?",
      opts: ["Miyoklonusu baskılamak için propofol infüzyonu", "Kötü prognoz kabul edip desteği çekmek", "Baskılama amaçlı tedavi vermemek", "Rutin antiepileptik profilaksi başlamak", "Kas gevşetici ile sürekli paralizi"], ans: 2,
      exp: "2025'te eklenen bölüme göre EEG karşılığı olmayan miyoklonusu baskılamak önerilmez (3: Yarar yok). Miyoklonus tek başına kötü prognoz göstergesi de değildir; önce hızlı EEG çekilir." },
    { id: "ar19", card: "arrest", stem: "ROSC sonrası nöroprognoz için hangisi doğrudur?",
      opts: ["24. saatte tek bir kötü bulgu yeterlidir", "Normotermi ve sedasyon kesilmesinden en az 72 saat sonra çok bileşenli değerlendirilir", "72 saat içinde EEG reaktivitesinin yokluğu kesin kötü prognozdur", "Korunmuş pupil refleksi tek başına iyi prognozu gösterir", "Ekstansör motor yanıt tek başına yeterlidir"], ans: 1,
      exp: "Karar çok bileşenli ve en az 72 saat sonra verilir. 72 saat içinde EEG reaktivitesinin yokluğu kötü prognoz için kullanılmamalı; korunmuş pupil refleksi tek başına iyi prognozu desteklemez; ekstansör yanıtın yalancı pozitifliği %75'e çıkabilir." },
    { id: "ar20", card: "arrest", stem: "Dirençli VF'de üç şoktan sonra ped yerini değiştirmek ya da iki defibrilatörle çift ardışık şok vermek için AHA 2025 ne der?",
      opts: ["Her ikisi de 1. sınıf öneri", "Çift ardışık şok önerilir, ped değişimi önerilmez", "Her ikisinin de yararı kanıtlanmamıştır (2b)", "Her ikisi de zararlıdır (3)", "Yalnız monofazik cihazda önerilir"], ans: 2,
      exp: "Üç ardışık şoka dirençli VF'de vektör değişimi ve çift ardışık defibrilasyonun yararı kanıtlanmamıştır (2b, B-R); rutin kullanım için erken." }
  ]
});

  // 02-sepsis.js
T({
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
      { h: "Tarama ve tanı", items: [
        "Hastanede tarama için <b>qSOFA tek başına kullanılmaz</b>; NEWS, NEWS2, MEWS ya da SIRS önerilir (güçlü).",
        "Ambulansla gelen akut hastada standart tarama aracı kullanılır (yeni).",
        "Sepsis tek bir biyobelirteç ya da testle ne doğrulanır ne dışlanır.",
        "Kan kültürü mümkün olan en erken ve tercihen antibiyotikten önce alınır; ama kültür için antibiyotik geciktirilmez. Antibiyotik önce başlarsa kültür pozitifliği belirgin düşer.",
        "Laktat ölçülür. 2-4 mmol/L arası orta yükseklik de artmış ölümle ilişkili."
      ]},
      { h: "Antibiyotik zamanı", items: [
        "<b>Şok varsa</b> (sepsis kesin, olası ya da yalnız mümkün olsa da): hemen, tercihen 1 saat içinde.",
        "<b>Şok yok, sepsis kesin ya da olası:</b> 1 saat içinde.",
        "<b>Şok yok, sepsis yalnız mümkün:</b> hızlı değerlendirme; şüphe sürerse ilk şüpheden itibaren 3 saat içinde.",
        "Şok yok ve enfeksiyon olasılığı düşükse antibiyotik yakın izlemle ertelenebilir.",
        "Hastane öncesi antibiyotik: septik şok ve hastaneye varış 60 dakikadan uzunsa düşünülür (yeni).",
        "Başlama kararında prokalsitonin yerine klinik değerlendirme kullanılır."
      ]},
      { h: "Kaynak kontrolü ve spektrum", items: [
        "Kaynak kontrolü gereken tanıda tercihen <b>6 saat içinde</b> girişim.",
        "Çok ilaca dirençli etken için yüksek riskte (önceki kolonizasyon, uzun geniş spektrum kullanımı, uzun yatış) kapsama; düşük riskte kapsama yok.",
        "Rutin ampirik antifungal yok; immünsüpresyon, uzun antibiyotik ya da karın kaynağı gibi risklerde düşünülür.",
        "Anaerop kapsama yalnız risk varsa: karın içi, derin jinekolojik kaynak, nekrotizan yumuşak doku, baş-boyun enfeksiyonu, SSS apsesi, ampiyem.",
        "Beta laktamlarda yükleme dozundan sonra <b>uzatılmış infüzyon</b> (güçlü, orta kanıt; BLING III dahil meta-analizde ölüm azaldı).",
        "Duyarlılık belli olunca daraltma yapılır; uygun kaynak kontrolünde kısa süre tercih edilir."
      ]},
      { h: "Sıvı", items: [
        "Hipoperfüzyon ya da şokta ilk 3 saatte <b>en az 30 mL/kg kristaloid</b>. VKİ 30'un üstündeyse gerçek değil <b>ayarlanmış ya da ideal kilo</b> kullanılır (yeni).",
        "Ayarlanmış kilo = ideal kilo + 0,4 × (gerçek kilo − ideal kilo).",
        "İlk sıvı <b>dengeli kristaloid</b> (Ringer laktat). İstisna: sepsis + travmatik beyin hasarında %0,9 NaCl; albüminden de kaçınılır.",
        "Siroz ya da çok miktarda kristaloid almış hastada albümin eklenebilir. Nişasta ve jelatin önerilmez.",
        "Sıvıyı yönlendirmede statik ölçüler yerine dinamik ölçüler (pasif bacak kaldırma, atım hacmi değişimi). Laktatta normalleşme değil düşme eğilimi izlenir; kapiller dolum zamanı yardımcıdır."
      ]},
      { h: "Vazopresör ve OAB", items: [
        "Kristaloid bolusa rağmen hipotansiyon sürerse vazopresör; ağır instabil şokta sıvı ile eşzamanlı başlanabilir.",
        "Vazopresör <b>periferik damardan başlanır</b>, santral kateter beklenmez.",
        "Hedef OAB <b>65 mmHg</b>; <b>65 yaş ve üstünde 60-65 mmHg</b> aralığı düşünülür (yeni).",
        "İlk ajan <b>norepinefrin</b>. Doz artıyorsa <b>vazopressin</b> eklenir (yarar norepinefrin <15 µg/dk iken daha belirgin). Yine yetmezse <b>epinefrin</b>.",
        "Kalp disfonksiyonunda ilk ajan norepinefrin ya da epinefrin eşdeğer: taşikardide norepinefrin, bradikardide epinefrin tercih edilebilir.",
        "Sıvı ve OAB yeterliyken hipoperfüzyon sürüyorsa ve kalp disfonksiyonu varsa norepinefrine dobutamin ya da tek başına epinefrin.",
        "Önerilmeyenler: dopamin ilk ajan olarak, terlipressin, levosimendan, septik şokta <b>beta bloker</b> (yeni).",
        "Yüksek ya da artan doz vazopresör, sık kan gazı gereksinimi ya da tutarsız noninvaziv ölçümde arter kateteri tercih edilir."
      ]},
      { h: "Destek tedavileri", items: [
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
      exp: "Şok varsa sepsis kesin, olası ya da yalnız mümkün olsun, antibiyotik hemen ve tercihen 1 saat içinde başlar. 3 saatlik pencere yalnız şoku olmayan 'mümkün sepsis' içindir." },
    { id: "sp2", card: "sepsis", stem: "Ateşli, idrar yolu enfeksiyonu düşünülen hastada OAB 78 mmHg, laktat 1,6; sepsis olasılığı orta (mümkün). Antibiyotik zamanlaması için doğru ifade hangisidir?",
      opts: ["Hemen, 1 saat içinde zorunlu", "Hızlı değerlendirme; şüphe sürerse ilk şüpheden itibaren 3 saat içinde", "24 saat izlem", "Yalnız kültür pozitifse", "6 saat içinde"], ans: 1,
      exp: "Şok yokken yalnız mümkün sepsiste zaman sınırlı hızlı değerlendirme yapılır; enfeksiyon şüphesi sürerse antibiyotik 3 saat içinde başlar." },
    { id: "sp3", card: "sepsis", stem: "Serviste yatan hastalarda sepsis taraması için SSC 2026'nın güçlü önerisi hangisidir?",
      opts: ["qSOFA tek başına", "qSOFA yerine NEWS, NEWS2, MEWS ya da SIRS", "Yalnız prokalsitonin", "Yalnız laktat ≥4", "Konak yanıtı hızlı testleri"], ans: 1,
      exp: "qSOFA tek başına tarama aracı olarak kullanılmaz; NEWS, NEWS2, MEWS ya da SIRS önerilir (güçlü, orta kanıt). Hızlı konak yanıtı testleri için öneri verilemedi." },
    { id: "sp4", card: "sepsis", stem: "Boyu 170 cm, kilosu 120 kg (VKİ yaklaşık 41) septik şok hastasında başlangıç sıvı miktarı nasıl hesaplanır?",
      opts: ["Gerçek kiloyla 30 mL/kg, yaklaşık 3,6 L", "Ayarlanmış ya da ideal kiloyla 30 mL/kg, yaklaşık 2,7 L", "Sabit 1 L", "Sıvı verilmez, doğrudan vazopresör", "20 mL/kg gerçek kiloyla"], ans: 1,
      exp: "VKİ 30'un üstünde 30 mL/kg ayarlanmış ya da ideal kiloya göre hesaplanır. Kılavuz tablosunda 1,7 m ve 120 kg için yaklaşık 2,7 L verilir." },
    { id: "sp5", card: "sepsis", stem: "Ayarlanmış vücut ağırlığı formülü hangisidir?",
      opts: ["İdeal kilo + 0,4 × (gerçek kilo − ideal kilo)", "Gerçek kilo × 0,8", "İdeal kilo × 1,2", "(Gerçek + ideal) / 2", "İdeal kilo + 0,25 × gerçek kilo"], ans: 0,
      exp: "Ayarlanmış kilo = ideal kilo + 0,4 × (gerçek kilo − ideal kilo); ideal kilo Devine formülüyle hesaplanır." },
    { id: "sp6", card: "sepsis", stem: "Motorsiklet kazası sonrası travmatik beyin hasarı olan hastada aspirasyon pnömonisine bağlı septik şok gelişti. Başlangıç sıvısı için en uygun seçim hangisidir?",
      opts: ["Ringer laktat", "%0,9 NaCl", "%4 albümin", "Hidroksietil nişasta", "Jelatin"], ans: 1,
      exp: "Genel olarak dengeli kristaloid tercih edilir; ama sepsis + travmatik beyin hasarında dengeli kristaloidle zarar sinyali olduğu için %0,9 NaCl önerilir ve albüminden kaçınılır." },
    { id: "sp7", card: "sepsis", stem: "72 yaşında septik şok hastasında norepinefrin başlandı. Başlangıç OAB hedefi için SSC 2026'nın yeni önerisi hangisidir?",
      opts: ["75-80 mmHg", "≥70 mmHg", "60-65 mmHg aralığı", "≥85 mmHg", "55 mmHg"], ans: 2,
      exp: "Genel hedef 65 mmHg; 65 yaş ve üstünde 60-65 mmHg aralığı düşünülür (yeni, koşullu). Hasta düzeyinde meta-analizde bu yaş grubunda düşük hedef ölümü azalttı." },
    { id: "sp8", card: "sepsis", stem: "Septik şokta norepinefrin dozu giderek artıyor, OAB hâlâ 60 mmHg. Sıradaki ilaç hangisidir?",
      opts: ["Dopamin", "Vazopressin", "Terlipressin", "Levosimendan", "Esmolol"], ans: 1,
      exp: "Artan norepinefrin gereksiniminde vazopressin eklenir; yarar norepinefrin dozu düşükken (<15 µg/dk) daha belirgin. Vazopressine rağmen yetmezse epinefrin eklenir." },
    { id: "sp9", card: "sepsis", stem: "Septik şok ve sol ventrikül disfonksiyonu olan hastada nabız 42/dk sinüs bradikardisi var. İlk vazopresör seçiminde hangisi tercih edilebilir?",
      opts: ["Norepinefrin", "Epinefrin", "Fenilefrin", "Vazopressin", "Dopamin"], ans: 1,
      exp: "Kalp disfonksiyonu eşlik eden septik şokta norepinefrin ya da epinefrin ilk ajan olarak eşdeğerdir; bradikardide epinefrin, taşikardide norepinefrin tercih edilebilir." },
    { id: "sp10", card: "sepsis", stem: "Septik şokta santral venöz kateter henüz yok. Vazopresör için doğru yaklaşım hangisidir?",
      opts: ["Santral kateter takılana kadar beklenir", "Periferik damardan başlanır", "Yalnız IO yol kullanılır", "Önce 60 mL/kg sıvı tamamlanır", "IM epinefrin verilir"], ans: 1,
      exp: "OAB'yi düzeltmek için vazopresör periferik damardan başlanır, santral erişim beklenmez." },
    { id: "sp11", card: "sepsis", stem: "Septik şokta taşikardiyi azaltmak için kısa etkili beta bloker (esmolol, landiolol) için SSC 2026 ne önerir?",
      opts: ["Nabız >95/dk ise önerilir", "Önerilmez", "Yalnız AF'de önerilir", "Yalnız vazopressinle birlikte", "Öneri verilemedi"], ans: 1,
      exp: "Septik şok tedavisinde beta bloker önerilmez (yeni, koşullu karşıt öneri)." },
    { id: "sp12", card: "sepsis", stem: "Sepsiste beta laktam idame uygulaması için güçlü öneri hangisidir?",
      opts: ["30 dakikalık klasik bolus", "Yükleme dozundan sonra uzatılmış ya da sürekli infüzyon", "Yalnız IM", "Günde tek doz", "TDM olmadan kullanılmaz"], ans: 1,
      exp: "Yükleme dozundan sonra uzatılmış infüzyon klasik bolusa tercih edilir (güçlü, orta kanıt). BLING III dahil meta-analizde kısa dönem ölüm azaldı; piperasilin-tazobaktam ve karbapenemlerde etki daha belirgin." },
    { id: "sp13", card: "sepsis", stem: "Toplum kökenli pnömoniye bağlı sepsiste anaerop risk faktörü yok. Ampirik rejim için hangisi doğrudur?",
      opts: ["Her sepsiste anaerop kapsanır", "Anaerop kapsamı olmayan rejim seçilir", "Metronidazol mutlaka eklenir", "Karbapenem zorunlu", "Antifungal eklenir"], ans: 1,
      exp: "Anaerop riski olmayan hastada anaerop kapsamayan rejim önerilir. Anaerop kapsama karın içi, derin jinekolojik, nekrotizan yumuşak doku, baş-boyun, SSS apsesi ve ampiyemde düşünülür." },
    { id: "sp14", card: "sepsis", stem: "Kolanjitli septik şok hastasında biliyer drenaj gerekiyor. Kaynak kontrolü için önerilen süre hangisidir?",
      opts: ["24 saat içinde", "Tercihen tanıdan itibaren 6 saat içinde", "Antibiyotik 48 saat verildikten sonra", "72 saat içinde", "Yalnız kültür pozitifse"], ans: 1,
      exp: "Kaynak kontrolü gereken anatomik tanıda erken girişim, tercihen 6 saat içinde önerilir." },
    { id: "sp15", card: "sepsis", stem: "30 mL/kg sıvıdan sonra laktat 6'dan 4,8 mmol/L'ye düştü. Sıvı yönetiminde ne izlenir?",
      opts: ["Laktat normale dönene kadar agresif sıvı", "Laktattaki düşüş eğilimine göre bireyselleştirme", "Santral venöz basınç 8-12 mmHg", "Yalnız idrar çıkışı", "Laktat ölçümü kesilir"], ans: 1,
      exp: "Seri laktat ölçümü kullanılır; normalleşmeyi zorlamak yerine düşüş eğilimine göre sıvı bireyselleştirilir. Statik ölçüler yerine dinamik ölçüler önerilir." },
    { id: "sp16", card: "sepsis", stem: "Septik şokta kortikosteroid için SSC 2026 önerisi ve panelin yaygın pratiği hangisidir?",
      opts: ["Önerilmez", "IV kortikosteroid düşünülür; pratikte günde 200 mg hidrokortizon, aralıklı doz", "Yalnız ACTH testi düşükse", "Deksametazon 20 mg tek doz", "Fludrokortizon tek başına"], ans: 1,
      exp: "Septik şokta IV kortikosteroid düşünülür (koşullu). Meta-analizde şok düzelmesi belirgin arttı, ölüm hafif azaldı; hiperglisemi ve hipernatremi riski arttı. Panelin %90'ı günde 200 mg hidrokortizon kullanıyor." },
    { id: "sp17", card: "sepsis", stem: "Sepsis ve akut hipoksemik solunum yetmezliği (PaO2/FiO2 150) olan, entübasyon gerektirmeyen hastada ilk solunum desteği hangisidir?",
      opts: ["Rezervuarlı maske", "Yüksek akımlı nazal kanül", "NIV (BiPAP)", "Hemen entübasyon", "HFNC ve NIV dönüşümlü"], ans: 1,
      exp: "Yüksek akımlı nazal kanül hem standart oksijene hem NIV'e ilk tedavi olarak tercih edilir; HFNC ile NIV dönüşümlü kullanıma da tercih edilir (yeni)." },
    { id: "sp18", card: "sepsis", stem: "Septik şokta laktik asidoz (pH 7,26) var, böbrek fonksiyonu normal. Sodyum bikarbonat için doğru ifade hangisidir?",
      opts: ["Vazopresör gereksinimini azaltmak için verilir", "Bu hastada önerilmez; pH ≤7,2 ve evre 2-3 AKI birlikteyse kullanılabilir", "Her laktik asidozda verilir", "pH <7,35'te verilir", "Yalnız laktat >10'da"], ans: 1,
      exp: "Hemodinamiği düzeltmek amacıyla bikarbonat önerilmez. Ağır asidemi (pH ≤7,2) ve AKIN evre 2-3 böbrek hasarı birlikteyse kullanılabilir." },
    { id: "sp19", card: "sepsis", stem: "Aşağıdakilerden hangisi SSC 2026'da sepsiste önerilmeyenler arasında DEĞİLDİR?",
      opts: ["IV C vitamini", "Probiyotik", "Polimiksin B hemoperfüzyonu", "Glukoz ≥180 mg/dL'de insülin", "IVIG"], ans: 3,
      exp: "Glukoz ≥180 mg/dL'de insülin başlanması güçlü öneridir. C vitamini, probiyotik, polimiksin B hemoperfüzyonu ve IVIG önerilmez." },
    { id: "sp20", card: "sepsis", stem: "Septik şok hastası hastaneye 75 dakikalık ambulans yolculuğuyla getirilecek. Hastane öncesi antibiyotik için SSC 2026 ne der?",
      opts: ["Hiçbir koşulda önerilmez", "Septik şok ve varış 60 dakikadan uzunsa düşünülür; önce hastane öncesi tarama sistemi kurulmuş olmalı", "Tüm ateşli hastalara verilir", "Yalnız kültür alınabiliyorsa", "Yalnız helikopterde"], ans: 1,
      exp: "Kesin ya da olası sepsis + hipotansiyon varsa ve hastane değerlendirmesine 60 dakikadan fazla süre olacaksa ambulansta antibiyotik düşünülür; bunun için hastane öncesi sepsis taraması kurulmuş olmalı (yeni)." }
  ]
});

  // 03-tasiaritmi.js
T({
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
      { h: "Stabilite", items: [
        "İnstabilite bulguları: hipotansiyon, akut bilinç değişikliği, şok bulguları, iskemik göğüs ağrısı, akut kalp yetmezliği. Bulgunun taşikardiye bağlı olduğu düşünülüyorsa <b>senkronize kardiyoversiyon</b>; ilaçla zaman kaybedilmez.",
        "Yüksek hız tek başına instabilite değildir. Hız 150'nin altındaysa ateş, ağrı, hipovolemi, sepsis gibi ikincil sinüs taşikardisi nedenleri araştırılır.",
        "Bilinç açıksa ve hemodinami izin veriyorsa kısa sedasyon; ağır instabilitede sedasyon için kardiyoversiyon geciktirilmez.",
        "Nabızsız VT/VF arrest algoritmasıyla yönetilir."
      ]},
      { h: "Kardiyoversiyon enerjisi", items: [
        "<b>AHA 2025:</b> AF en az <b>200 J</b> bifazik (2a), flutter 200 J (2b); dar QRS düzenli taşikardi ve monomorfik VT 100 J.",
        "<b>ERC 2025:</b> AF'de cihazın maksimum enerjisiyle başlamak makul; flutter, SVT ve monomorfik VT'de düşük başla, kademeli artır. Sedasyon altında en fazla 3 deneme.",
        "<b>Polimorfik VT senkronize edilemez:</b> nabızlı olsa da yüksek enerjili senkronize olmayan şok (defibrilasyon).",
        "ERC: kardiyoversiyon başarısız ve hasta instabilse amiodaron 300 mg 10-20 dakikada (ya da prokainamid 10-15 mg/kg 20 dakikada), sonra yeniden kardiyoversiyon; ardından 24 saatte 900 mg amiodaron.",
        "Senkron modu her şoktan sonra kontrol edilir; şok T dalgasına denk gelirse VF tetiklenebilir."
      ]},
      { h: "Dar QRS düzenli taşikardi (SVT)", items: [
        "AVNRT ve AVRT SVT'lerin yaklaşık %90'ı ve ikisi de reentri: AV düğümü geçici bloke eden her şey devreyi kırabilir.",
        "1. adım <b>modifiye Valsalva (REVERT):</b> yarı oturur pozisyonda 40 mmHg ile 15 saniye ıkınma, ardından hemen sırtüstü ve bacaklar 45° kaldırılıp 15 saniye. Klasik Valsalvanın başarısı yaklaşık %5-20. Karotis masajı üfürüm yoksa tek taraflı 5-10 saniye.",
        "2. adım <b>adenozin 6 mg hızlı IV bolus + hemen 20 mL SF</b>, gerekirse 12 mg, sonra yine 12 mg. Proksimal büyük ven tercih edilir; yarı ömrü saniyeler.",
        "Adenozinin geçici yan etkileri (göğüste basınç, kızarma, kısa asistoli hissi) önceden anlatılır. Kalp nakillisinde doz azaltılır; dipiridamol etkisini artırır, teofilin ve kafein azaltır; dekompanse astım ve KOAH'ta dikkat.",
        "3. adım verapamil 0,075-0,15 mg/kg IV, 2 dakikada (ortalama 5-10 mg; ERC 2025) ya da diltiazem 0,25 mg/kg, ya da IV beta bloker. Hipotansiyonda ve sistolik kalp yetmezliğinde kaçınılır.",
        "Ventrikül hızı tam 150 civarındaysa 2:1 iletimli flutter düşün. Adenozin flutter ve atriyal taşikardiyi sonlandırmaz, P ya da F dalgalarını açığa çıkarır."
      ]},
      { h: "WPW ve ön uyarımlı AF", items: [
        "Düzensiz, çok hızlı (>200/dk), QRS genişliği vurudan vuruya değişen taşikardi: ön uyarımlı AF.",
        "<b>AV düğüm blokerleri kontrendike:</b> adenozin, verapamil, diltiazem, digoksin (bazı yazarlara göre beta bloker de). İletim aksesuar yola kayar, VF gelişebilir.",
        "İnstabilse senkronize kardiyoversiyon; stabilse <b>prokainamid</b> ya da ibutilid. Antidromik AVRT de geniş QRS'lidir, prokainamid seçilir."
      ]},
      { h: "Geniş QRS ve VT", items: [
        "Geniş QRS'li düzenli taşikardilerin yaklaşık %80'i VT. Tanı kesin değilse VT gibi tedavi edilir; VT'ye verapamil vermek kollapsa yol açabilir.",
        "VT lehine: geçirilmiş MI ya da yapısal kalp hastalığı, AV disosiyasyon, füzyon ya da yakalama vuruları, QRS >160 ms, prekordiyal konkordans.",
        "Stabil monomorfik VT: <b>prokainamid</b> 20-50 mg/dk (aritmi durana, hipotansiyon gelişene, QRS %50'den fazla uzayana ya da 17 mg/kg'a kadar) ya da <b>amiodaron</b> 150 mg 10 dakikada, sonra 1 mg/dk 6 saat. Yanıt yoksa kardiyoversiyon.",
        "Prokainamid uzun QT ve kalp yetmezliğinde kullanılmaz; düşük EF'de amiodaron tercih edilir. Lidokain iskemik VT'de ikinci basamak. Sotalol AHA 2025 algoritmasından çıkarıldı.",
        "<b>Torsades de pointes:</b> magnezyum 8 mmol IV 10 dakikada, gerekirse bir kez tekrarlanır (ERC 2025; yaklaşık 2 g magnezyum sülfat, gram karşılığı hesaplandı). Serum Mg normal olsa da verilir. QT uzatan ilaçları kes, K ve Mg'yi düzelt; durak bağımlı torsadesta pacing ya da izoproterenolle hızı 90-110'a çıkar.",
        "Geri döndürülebilir neden olmadan hemodinamik olarak anlamlı sürekli VT/VF geçirene ICD (Sınıf I)."
      ]},
      { h: "Atriyal fibrilasyon", items: [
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
      exp: "REVERT tekniği klasik Valsalvaya göre başarıyı belirgin artırır ve stabil hastada adenozinden önce denenir. Adenozin yavaş değil hızlı bolus ve hemen SF ile verilir." },
    { id: "ta2", card: "tasiaritmi", stem: "SVT'de adenozin uygulamasıyla ilgili hangisi doğrudur?",
      opts: ["6 mg yavaş infüzyon, 10 dakikada", "6 mg hızlı bolus + hemen 20 mL SF; gerekirse 12 mg, sonra yine 12 mg", "12 mg ile başlanır, sonra 6 mg", "Distal el sırtı veni tercih edilir", "Teofilin alanlarda doz azaltılır"], ans: 1,
      exp: "Yarı ömrü saniyeler olduğu için proksimal büyük venden hızlı bolus ve hemen SF itmesi gerekir. Teofilin ve kafein etkiyi azaltır; kalp nakillisinde ve dipiridamol kullananda doz azaltılır." },
    { id: "ta3", card: "tasiaritmi", stem: "Dar QRS düzenli taşikardide ventrikül hızı sabit 150/dk. Adenozin sonrası testere dişi dalgalar belirginleşiyor, taşikardi sürüyor. Tanı hangisidir?",
      opts: ["AVNRT", "Ortodromik AVRT", "2:1 iletimli atriyal flutter", "Sinüs taşikardisi", "Multifokal atriyal taşikardi"], ans: 2,
      exp: "Hızın tam 150 olması 2:1 flutteri düşündürür. Adenozin AV düğümü geçici bloke ederek F dalgalarını açığa çıkarır ama flutteri sonlandırmaz." },
    { id: "ta4", card: "tasiaritmi", stem: "22 yaşında erkek, çarpıntı; EKG'de 240/dk, düzensiz, QRS genişliği vurudan vuruya değişen taşikardi. KB 112/70. Hangi ilaç verilmemelidir?",
      opts: ["Prokainamid", "İbutilid", "Verapamil", "Senkronize kardiyoversiyon hazırlığı", "Elektrolit düzeltme"], ans: 2,
      exp: "Tablo ön uyarımlı (WPW) AF'dir. Verapamil, diltiazem, adenozin ve digoksin AV düğümü bloke ederek iletimi aksesuar yola kaydırır ve VF'yi tetikleyebilir. Stabilse prokainamid ya da ibutilid." },
    { id: "ta5", card: "tasiaritmi", stem: "Geçirilmiş anteriyor MI öyküsü olan 66 yaşında hastada QRS 170 ms düzenli geniş QRS'li taşikardi, AV disosiyasyon var; KB 124/78, bilinci açık. EF'nin %30 olduğu biliniyor. En uygun ilaç hangisidir?",
      opts: ["Verapamil", "Prokainamid", "Amiodaron 150 mg 10 dakikada", "Adenozin", "Diltiazem"], ans: 2,
      exp: "Bulgular VT lehine. Stabil monomorfik VT'de prokainamid ya da amiodaron seçilir; kalp yetmezliği ve düşük EF'de prokainamidden kaçınılır, amiodaron tercih edilir." },
    { id: "ta6", card: "tasiaritmi", stem: "Stabil monomorfik VT'de prokainamid infüzyonu sırasında hangisi ilacı durdurma ölçütü DEĞİLDİR?",
      opts: ["Aritminin baskılanması", "Hipotansiyon gelişmesi", "QRS'nin bazale göre %50'den fazla uzaması", "17 mg/kg toplam doza ulaşılması", "Nabzın 100'ün altına inmesi"], ans: 4,
      exp: "Prokainamid aritmi baskılanana, hipotansiyon gelişene, QRS %50'den fazla uzayana ya da 17 mg/kg'a ulaşana kadar 20-50 mg/dk verilir." },
    { id: "ta7", card: "tasiaritmi", stem: "Haloperidol ve hidroksizin alan hastada QTc 560 ms; monitörde kısa süreli torsades de pointes atakları var, nabızlı ve bilinci açık. Serum Mg 2,1 mg/dL. İlk tedavi hangisidir?",
      opts: ["Amiodaron 300 mg", "Magnezyum sülfat 8 mmol (yaklaşık 2 g) IV, 10 dakikada", "Prokainamid", "Sotalol", "Mg normal olduğu için yalnız izlem"], ans: 1,
      exp: "Torsadesta ilk tedavi serum Mg normal olsa da IV magnezyumdur: ERC 2025'e göre 8 mmol 10 dakikada, gerekirse bir kez tekrar (yaklaşık 2 g; gram karşılığı hesaplandı). QT uzatan ilaçlar kesilir, K ve Mg düzeltilir. Amiodaron, prokainamid ve sotalol QT'yi uzatır." },
    { id: "ta8", card: "tasiaritmi", stem: "Nabızlı polimorfik VT'de hasta hipotansif ve konfüze. Elektriksel tedavi nasıl uygulanır?",
      opts: ["Senkronize 100 J", "Senkronize 50 J", "Senkronize olmayan yüksek enerjili şok (defibrilasyon)", "Transkütan pacing", "Önce amiodaron, şok yok"], ans: 2,
      exp: "Polimorfik VT'de QRS morfolojisi değiştiği için cihaz senkronize olamaz; senkronizasyon denemesi gecikmeye yol açar. VF gibi yüksek enerjili senkronize olmayan şok verilir." },
    { id: "ta9", card: "tasiaritmi", stem: "AF'li hastada hipotansiyon ve akciğer ödemi var; senkronize kardiyoversiyon yapılacak. AHA 2025'e göre bifazik ilk enerji hangisidir?",
      opts: ["50 J", "100 J", "120 J", "En az 200 J", "360 J zorunlu"], ans: 3,
      exp: "AHA 2025 AF'de en az 200 J ile başlamayı önerir (2a), flutterde 200 J düşünülebilir (2b); düşük başlangıç şokları daha düşük başarıyla ilişkili. ERC 2025 AF'de cihazın maksimum enerjisini makul görür." },
    { id: "ta10", card: "tasiaritmi", stem: "AHA 2025 ile ERC 2025'in kardiyoversiyon enerji yaklaşımı için hangisi doğrudur?",
      opts: ["İkisi de AF'de 120 J önerir", "AHA AF'de 200 J; ERC AF'de cihaz maksimumu, diğer ritimlerde düşük başlayıp artırma", "ERC tüm ritimlerde 360 J önerir", "AHA monomorfik VT'de 200 J önerir", "İkisi de polimorfik VT'de senkronize şok önerir"], ans: 1,
      exp: "AHA sabit değer verir (AF/flutter 200 J, SVT ve monomorfik VT 100 J). ERC AF'de maksimum enerji, flutter, SVT ve VT'de düşük başlayıp kademeli artırma önerir. Polimorfik VT her ikisinde de senkronize edilmez." },
    { id: "ta11", card: "tasiaritmi", stem: "Taşiaritmide instabil hastada kardiyoversiyon iki kez başarısız oldu, hasta hâlâ hipotansif. ERC 2025'e göre sıradaki adım hangisidir?",
      opts: ["Adenozin 12 mg", "Amiodaron 300 mg 10-20 dakikada, sonra yeniden kardiyoversiyon", "Verapamil 5 mg", "Dördüncü ve beşinci şoku art arda vermek", "Digoksin yükleme"], ans: 1,
      exp: "Sedasyon altında en fazla 3 deneme önerilir. Başarısızlıkta amiodaron 300 mg 10-20 dakikada (ya da prokainamid 10-15 mg/kg) verilip kardiyoversiyon yinelenir; ardından 24 saatte 900 mg amiodaron." },
    { id: "ta12", card: "tasiaritmi", stem: "Bilinen sistolik kalp yetmezliği (EF %25) olan hastada hızlı ventrikül yanıtlı AF, KB 96/60, akciğer ödemi yok. Hız kontrolü için hangisinden kaçınılmalıdır?",
      opts: ["Digoksin", "Diltiazem", "Amiodaron", "Dikkatli titre edilen beta bloker", "Altta yatan nedeni araştırmak"], ans: 1,
      exp: "Düşük EF'li hastada nondihidropiridin KKB'nin negatif inotropik etkisi nedeniyle kaçınılır. Dikkatli beta bloker, digoksin ya da amiodaron seçilebilir." },
    { id: "ta13", card: "tasiaritmi", stem: "Stabil hızlı ventrikül yanıtlı AF'de ESC 2024'e göre başlangıç hız kontrol hedefi hangisidir?",
      opts: ["İstirahat <60/dk", "İstirahat <80/dk zorunlu", "İstirahat <110/dk", "İstirahat <130/dk", "Hız hedefi yok"], ans: 2,
      exp: "Çoğu hastada başlangıçta gevşek hız kontrolü (<110/dk) yeterlidir; semptom sürerse ya da taşikardiye bağlı kardiyomiyopati riski varsa daha sıkı (<80/dk) hedef düşünülür." },
    { id: "ta14", card: "tasiaritmi", stem: "Çarpıntısı sabah uyandığında başlamış (yaklaşık 30 saat önce) AF hastası stabil; mitral darlık ve mekanik kapak yok. Kardiyoversiyon için doğru yaklaşım hangisidir?",
      opts: ["3 hafta antikoagülan beklenmeli", "TEE zorunlu", "Kardiyoversiyon yapılabilir; sonra en az 4 hafta antikoagülan", "Kardiyoversiyon kontrendike", "Yalnız hız kontrolü yapılabilir"], ans: 2,
      exp: "Süre kesin olarak 48 saatten kısaysa ve ek risk yoksa kardiyoversiyon antikoagülan beklenmeden yapılabilir; sonrasında en az 4 hafta antikoagülan önerilir, uzun dönem karar CHA2DS2-VA'ya göre." },
    { id: "ta15", card: "tasiaritmi", stem: "Başlangıç zamanını bilmeyen stabil AF hastasında elektif kardiyoversiyon planlanıyor. Ön koşul hangisidir?",
      opts: ["Yalnız heparin bolusu yeterli", "En az 3 hafta terapötik antikoagülan ya da TEE ile sol atriyal apendikste trombüs dışlanması", "D-dimer negatifliği", "CHA2DS2-VA 0 olması", "Ekokardiyografide EF >%50 olması"], ans: 1,
      exp: "Süre 48 saati aşıyor ya da bilinmiyorsa kardiyoversiyon trombüs fırlatma riski taşır; önce en az 3 hafta antikoagülan ya da TEE ile trombüs dışlanır. İnstabil hastada bu kural kardiyoversiyonu geciktirmez." },
    { id: "ta16", card: "tasiaritmi", stem: "68 yaşında kadın, hipertansif, başka hastalığı yok, yeni AF. ESC 2024'e göre CHA2DS2-VA puanı ve antikoagülan önerisi hangisidir?",
      opts: ["3 puan, Sınıf I", "2 puan, Sınıf I", "2 puan, IIa", "1 puan, gerekmez", "3 puan, IIa"], ans: 1,
      exp: "CHA2DS2-VA'da cinsiyet puanı yok. Hipertansiyon 1 + yaş 65-74 1 = 2 puan; ≥2 puanda oral antikoagülan Sınıf I, tercih DOAK." },
    { id: "ta17", card: "tasiaritmi", stem: "ESC 2024 AF kılavuzunun kanama riski yaklaşımı için hangisi doğrudur?",
      opts: ["HAS-BLED ≥3 ise antikoagülan verilmez", "HAS-BLED yerine değiştirilebilir kanama riskleri düzeltilir; kanama riski tek başına antikoagülanı kesme gerekçesi değildir", "Kanama riski hiç değerlendirilmez", "Tüm hastalara aspirin eklenir", "Warfarin DOAK'a tercih edilir"], ans: 1,
      exp: "ESC 2024 yapılandırılmış HAS-BLED skorunu artık önermez; kontrolsüz HT, birlikte antiplatelet/NSAİİ, alkol ve labil INR gibi değiştirilebilir riskler düzeltilir. 2023 ACC/AHA ise HAS-BLED'i korur." },
    { id: "ta18", card: "tasiaritmi", stem: "Yapısal kalp hastalığı olmayan hastada AF'nin farmakolojik kardiyoversiyonu için flekainid verilecek. Birlikte ne önerilir ve neden?",
      opts: ["Digoksin; hız artışını önlemek için", "Beta bloker ya da KKB; 1:1 iletimli flutter ve paradoksal hızlanma riski nedeniyle", "Magnezyum; torsadesi önlemek için", "Adenozin; ritmi doğrulamak için", "Hiçbir şey; flekainid tek başına güvenli"], ans: 1,
      exp: "Flekainid ve propafenon AF'yi flutter'a çevirip 1:1 AV iletimle çok hızlı ventrikül yanıtına yol açabilir; bu yüzden AV düğüm blokeriyle birlikte kullanılır. Yapısal kalp hastalığında amiodaron seçilir." },
    { id: "ta19", card: "tasiaritmi", stem: "Hızı 135/dk dar QRS'li taşikardisi olan, ateşli ve hipotansif pnömoni hastasında taşikardi düzenli, P dalgaları her QRS'den önce görülüyor. En doğru yaklaşım hangisidir?",
      opts: ["Senkronize kardiyoversiyon", "Adenozin", "Sepsis ve hipovolemiyi tedavi etmek", "Amiodaron", "Diltiazem"], ans: 2,
      exp: "150'nin altındaki hızlarda ve P dalgaları normal göründüğünde önce ikincil sinüs taşikardisi düşünülür. İnstabilite taşikardiye bağlı değilse kardiyoversiyon çözüm değildir; altta yatan neden tedavi edilir." },
    { id: "ta20", card: "tasiaritmi", stem: "Geniş QRS'li düzenli taşikardide tanı belirsiz ve hasta stabil. Neden VT gibi tedavi edilir?",
      opts: ["Çünkü geniş QRS'lilerin çoğu aberan SVT'dir", "Çünkü VT'yi SVT gibi tedavi etmek (ör. verapamil) kollapsa yol açabilir, tersi ciddi zarar vermez", "Çünkü adenozin VT'de kesin tedavidir", "Çünkü VT'de kardiyoversiyon kontrendikedir", "Çünkü amiodaron SVT'yi kötüleştirir"], ans: 1,
      exp: "Geniş QRS'li düzenli taşikardilerin yaklaşık %80'i VT. VT'ye verapamil vermek hemodinamik kollapsa yol açabilir; SVT'ye amiodaron ya da kardiyoversiyon uygulamanın ciddi zararı yoktur." }
  ]
});

  // 04-bradikardi.js
T({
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
      { h: "Tedavi basamakları", items: [
        "<b>Atropin 1 mg IV</b>, 3-5 dakikada bir, toplam 3 mg (AHA 2025; ERC 0,5 mg). Hemodinamik bozukluklu bradikardide makul (2a).",
        "Atropin sinüs bradikardisi ve AV düğüm bloklarında etkili; <b>Mobitz II ve geniş QRS'li tam blokta etkisiz</b>. MI ve hipoksemide miyokard O2 tüketimini artırabilir.",
        "Atropine yanıt yoksa: <b>dopamin 5-20 µg/kg/dk</b> ya da <b>epinefrin 2-10 µg/dk</b> infüzyon, ya da transkütan pacing (2b); transvenöz pil hazırlanırken köprü.",
        "Dirençli instabil bradikardide geçici transvenöz pacing (2a). Damar yolu yoksa instabil yüksek dereceli blokta acil pacing düşünülebilir.",
        "<b>Transkütan pacing:</b> pedler anteroposterior ya da anteriyor-apikal; hız 70/dk ile başla; akımı elektriksel ve mekanik yakalama sağlanana kadar artır; çoğu hastada sedasyon gerekir."
      ]},
      { h: "Özel nedenler", items: [
        "<b>Beta bloker zehirlenmesi:</b> bradikardi + hipotansiyon + hipoglisemi. <b>KKB zehirlenmesi:</b> bradikardi + hipotansiyon + hiperglisemi.",
        "İkisinde de: ilk 1 saatte aktif kömür, yüksek doz insülin (1 Ü/kg bolus, sonra 1-10 Ü/kg/saat; AHA 2025), kalsiyum tuzları, glukagon (beta blokerde 3-10 mg IV, sonra 3-5 mg/saat), norepinefrin ya da epinefrin; dirençli şokta ECMO. Lipid emülsiyonunun bu şokta yararı belirsizdir (AHA 2025, 2b).",
        "<b>Hiperkalemi:</b> sivri T, PR uzaması, QRS genişlemesi, P kaybı. Atropin ve pacing çoğu kez işe yaramaz; kalsiyum, insülin-glukoz, diyaliz.",
        "<b>Hipotermi:</b> Osborn (J) dalgası, uzamış aralıklar. Atropin ve pacing çoğu kez etkisiz; kontrollü ısıtma.",
        "Kalıcı pil (Sınıf I): semptomatik sinüs düğümü disfonksiyonu, semptomatik tam blok, Mobitz II (semptomdan bağımsız), yüksek dereceli blok, alternan dal bloğu."
      ]}
    ]
  },
  sorular: [
    { id: "br1", card: "bradikardi", stem: "74 yaşında hasta, baş dönmesi; nabız 38/dk, KB 78/44, konfüze. EKG'de dar QRS'li sinüs bradikardisi. İlk ilaç ve dozu hangisidir?",
      opts: ["Atropin 0,5 mg, toplam 1 mg", "Atropin 1 mg IV, 3-5 dakikada bir, toplam 3 mg", "Adenozin 6 mg", "Epinefrin 1 mg bolus", "İzoproterenol bolus"], ans: 1,
      exp: "AHA 2025 atropin dozunu 1 mg, 3-5 dakikada bir, en fazla 3 mg olarak verir; ERC 0,5 mg ile başlar. Dar QRS'li sinüs bradikardisinde atropin etkilidir." },
    { id: "br2", card: "bradikardi", stem: "EKG'de PR aralığı sabit, ara ara QRS düşüyor, QRS 140 ms. Hasta hipotansif. Hangisi doğrudur?",
      opts: ["Wenckebach; atropin büyük olasılıkla yeterli", "Mobitz II; atropin büyük olasılıkla etkisiz, erken pacing hazırlığı", "1. derece blok; tedavi gerekmez", "Kavşak ritmi; izlem", "Sinüs aritmisi; tedavi gerekmez"], ans: 1,
      exp: "Sabit PR ile birden düşen QRS ve geniş QRS His-Purkinje düzeyinde Mobitz II'yi gösterir. Atropin AV düğüme etkilidir; infranodal blokta etkisizdir, erken transkütan pacing gerekir." },
    { id: "br3", card: "bradikardi", stem: "Mobitz I (Wenckebach) blok için hangisi doğrudur?",
      opts: ["PR sabit, ani QRS düşmesi", "PR giderek uzar, sonra QRS düşer; blok AV düğümde ve genellikle iyi huylu", "Her zaman kalıcı pil gerekir", "QRS her zaman geniştir", "Atropin kontrendikedir"], ans: 1,
      exp: "Wenckebach'ta PR giderek uzar ve bir QRS düşer; P-P sabit, R-R düzensiz; QRS dar. Asemptomatik ise tedavi gerektirmez." },
    { id: "br4", card: "bradikardi", stem: "Tam AV bloklu hastada geniş QRS'li kaçış ritmi 28/dk. Bu ritim için hangisi doğrudur?",
      opts: ["Kavşak kaçışıdır, stabildir", "Ventriküler kaçıştır, instabildir; atropine yanıt beklenmez", "Atropin ilk ve kesin tedavidir", "Pacing kontrendikedir", "Tedavi gerekmez"], ans: 1,
      exp: "Ventriküler kaçış geniş QRS'li ve 20-40/dk'dır, instabildir. Kavşak kaçışı dar QRS 40-60/dk'dır. Geniş QRS'li bradikardide atropin etkisizdir, erken pacing gerekir." },
    { id: "br5", card: "bradikardi", stem: "2:1 AV blokta tipini ayırmaya yardımcı bulgu hangisidir?",
      opts: ["PR'nin giderek uzaması", "QRS genişliği ve atropine yanıt: dar QRS ve atropinle düzelme tip I'i düşündürür", "P dalgası morfolojisi", "Hastanın yaşı", "Troponin düzeyi"], ans: 1,
      exp: "2:1 blokta ardışık iletim olmadığı için PR uzaması görülemez. Dar QRS ve atropin ya da egzersizle düzelme tip I, geniş QRS ve kötüleşme tip II lehinedir; kesin ayrım için elektrofizyolojik çalışma gerekebilir." },
    { id: "br6", card: "bradikardi", stem: "Atropine yanıt vermeyen instabil bradikardide transvenöz pil hazırlanırken köprü tedavi seçenekleri hangisidir?",
      opts: ["Adenozin veya verapamil", "Dopamin 5-20 µg/kg/dk ya da epinefrin 2-10 µg/dk infüzyonu ya da transkütan pacing", "Amiodaron yükleme", "Magnezyum 2 g", "Digoksin"], ans: 1,
      exp: "Atropine yanıtsız bradikardide IV adrenerjik agonistler (dopamin, epinefrin) ya da transkütan pacing düşünülebilir (2b); medikal tedaviye dirençli persistan instabil bradikardide geçici transvenöz pacing makul (2a)." },
    { id: "br7", card: "bradikardi", stem: "Transkütan pacing uygulamasında hangisi doğrudur?",
      opts: ["Hız 40/dk ile başlanır", "Elektriksel yakalama monitörde görülünce yeterlidir", "Hız 70/dk ile başlanır, akım yakalama sağlanana kadar artırılır; elektriksel ve mekanik yakalama doğrulanır", "Sedasyon kontrendikedir", "Asistolide ilk tedavidir"], ans: 2,
      exp: "Başlangıç hızı 70/dk; akım yakalama sağlanana kadar artırılır. Monitördeki elektriksel yakalama tek başına yetmez, nabızla mekanik yakalama doğrulanır. Çoğu hastada sedasyon gerekir; yerleşmiş arrestte rutin pacing önerilmez." },
    { id: "br8", card: "bradikardi", stem: "Bilinmeyen miktarda ilaç almış hastada nabız 40/dk, KB 70/40, kan şekeri 48 mg/dL. Hangi zehirlenme en olasıdır?",
      opts: ["Kalsiyum kanal blokeri", "Beta bloker", "Digoksin", "Organofosfat", "TCA"], ans: 1,
      exp: "Bradikardi + hipotansiyon + hipoglisemi beta bloker zehirlenmesini düşündürür. KKB zehirlenmesinde ise tipik olarak hiperglisemi görülür." },
    { id: "br9", card: "bradikardi", stem: "Verapamil zehirlenmesinde bradikardi, hipotansiyon ve kan şekeri 310 mg/dL var. Antidot tedavisinin temel taşlarından hangisi yanlış verilmiştir?",
      opts: ["Kalsiyum tuzları", "Yüksek doz insülin 1 Ü/kg bolus, sonra 1-10 Ü/kg/saat", "Norepinefrin", "Hiperglisemi olduğu için insülin kontrendike", "Dirençli şokta ECMO"], ans: 3,
      exp: "KKB zehirlenmesinde hiperglisemi tipiktir ve yüksek doz insülin tedavinin temelidir; hiperglisemi insülini engellemez (glukoz izlenerek verilir)." },
    { id: "br10", card: "bradikardi", stem: "Diyaliz hastasında nabız 36/dk, sivri T dalgaları ve geniş QRS var. En uygun ilk yaklaşım hangisidir?",
      opts: ["Atropin 1 mg ve transkütan pacing yeterlidir", "Kalsiyum, insülin-glukoz ve diyaliz planı; atropin ve pacing çoğu kez etkisizdir", "Amiodaron", "Adenozin", "Yalnız izlem"], ans: 1,
      exp: "Hiperkalemiye bağlı bradikardide atropin ve pacing genellikle işe yaramaz; kalsiyumla membran stabilizasyonu, insülin-glukozla potasyumu hücre içine alma ve diyaliz gerekir." },
    { id: "br11", card: "bradikardi", stem: "Kafa travmalı hastada bilinç bozuluyor; KB 190/100, nabız 46/dk, solunumu düzensiz. Bu bradikardinin nedeni hangisidir?",
      opts: ["İnferior MI", "Artmış kafa içi basınç (Cushing refleksi)", "Beta bloker kullanımı", "Hipotiroidi", "Vazovagal senkop"], ans: 1,
      exp: "Hipertansiyon, bradikardi ve düzensiz solunum üçlüsü artmış kafa içi basıncı gösteren Cushing refleksidir; tedavi nedene yönelir." },
    { id: "br12", card: "bradikardi", stem: "Aşağıdakilerden hangisi kalıcı pil için Sınıf I endikasyon DEĞİLDİR?",
      opts: ["Semptomatik sinüs düğümü disfonksiyonu", "Mobitz II (semptomdan bağımsız)", "Alternan dal bloğu", "Asemptomatik 1. derece AV blok (PR 230 ms)", "Semptomatik 3. derece AV blok"], ans: 3,
      exp: "Asemptomatik 1. derece blok tedavi gerektirmez. Semptomatik sinüs düğümü hastalığı, semptomatik tam blok, Mobitz II, yüksek dereceli blok ve alternan dal bloğu Sınıf I endikasyondur." },
    { id: "br13", card: "bradikardi", stem: "Akut inferior MI'lı hastada nabız 42/dk, dar QRS'li 2. derece Wenckebach blok, KB 84/50. Atropin verilirken nelere dikkat edilir?",
      opts: ["Atropin inferior MI'da kontrendikedir", "Atropin etkili olabilir ama miyokard O2 tüketimini artırabilir; gerekli en düşük doz ve yakın izlem", "Atropin yerine adenozin verilir", "Doz 3 mg tek seferde verilir", "Önce digoksin verilir"], ans: 1,
      exp: "Dar QRS'li AV düğüm bloğunda atropin etkilidir; ancak MI ve hipoksemide miyokardın oksijen talebini artırabileceği için dikkatli kullanılır." },
    { id: "br14", card: "bradikardi", stem: "Hasta sinüs sendromu için hangisi doğrudur?",
      opts: ["En sık nedeni miyokardit", "Sinüs duraklaması >3 saniye, bradikardi-taşikardi sendromu görülebilir; semptomatikse kalıcı pil", "Atropinle kalıcı tedavi edilir", "Yalnız gençlerde görülür", "Ablasyon ilk tedavidir"], ans: 1,
      exp: "Hasta sinüs sendromunda sinüs bradikardisi, >3 saniyelik duraklama, yavaş AF ve bradikardi-taşikardi sendromu görülebilir; en sık neden yaşa bağlı fibrozis, semptomatikse kalıcı pil." },
    { id: "br15", card: "bradikardi", stem: "Beta bloker zehirlenmesinde glukagon dozu hangisidir?",
      opts: ["0,5 mg IM", "3-10 mg IV, sonra 3-5 mg/saat infüzyon", "50 mg IV bolus", "1 mg/kg", "Glukagon kullanılmaz"], ans: 1,
      exp: "Sunumdaki şema glukagon 3-10 mg IV, ardından 3-5 mg/saat infüzyondur; yüksek doz insülin, kalsiyum ve vazopresörlerle birlikte kullanılır." },
    { id: "br16", card: "bradikardi", stem: "Akut semptomatik bradikardide AHA 2025'in 1. sınıf önerisi hangisidir?",
      opts: ["Tüm hastalara transvenöz pil", "Geri döndürülebilir nedenlerin değerlendirilmesi ve tedavisi", "Rutin izoproterenol", "Rutin magnezyum", "Atropin 0,5 mg sınırı"], ans: 1,
      exp: "Akut semptomatik bradikardide reversibl nedenlerin değerlendirilmesi ve tedavisi 1. sınıf öneridir; atropin 2a, adrenerjik ajanlar ve transkütan pacing 2b'dir." },
    { id: "br17", card: "bradikardi", stem: "Bifasiküler blok (RBBB + sol anteriyor fasiküler blok) olan hastada açıklanamayan senkop öyküsü var. En doğru yorum hangisidir?",
      opts: ["Bulgular masumdur, taburcu", "Kalan tek fasikül de tutulursa tam blok gelişebilir; pil endikasyonu açısından değerlendirme", "Dal blokları bradikardi yapmaz, ilgisiz", "Atropin profilaksisi", "Yalnız ekokardiyografi yeterli"], ans: 1,
      exp: "Bifasiküler blokta üç iletim yolundan ikisi tutulmuştur; kalan yol tutulursa tam AV blok gelişir. Senkop varsa pil endikasyonu gündeme gelir." },
    { id: "br18", card: "bradikardi", stem: "Kor hipotermide (28 °C) bradikardisi olan hastada hangisi doğrudur?",
      opts: ["Atropin ilk tedavidir", "Transkütan pacing ilk tedavidir", "Atropin ve pacing çoğu kez etkisizdir; kontrollü ısıtma esastır", "İzoproterenol verilir", "Bradikardi hipotermide görülmez"], ans: 2,
      exp: "Hipotermide bradikardi sıktır ve atropin ile pacing çoğu kez işe yaramaz; tedavinin temeli kontrollü ısıtmadır. EKG'de Osborn (J) dalgası görülebilir." },
    { id: "br19", card: "bradikardi", stem: "Damar yolu açılamayan, instabil yüksek dereceli AV bloklu hastada ilk yaklaşım hangisidir?",
      opts: ["IO yol açılana kadar beklemek", "Acil pacing düşünmek", "IM atropin", "Endotrakeal atropin", "Yalnız oksijen"], ans: 1,
      exp: "AHA 2025: instabil yüksek dereceli AV blokta IV/IO erişim yoksa acil pacing düşünülebilir (2b)." },
    { id: "br20", card: "bradikardi", stem: "1. derece AV blok için hangisi doğrudur?",
      opts: ["PR >200 ms, değişken; QRS düşer", "PR >200 ms sabit, her P'yi QRS izler; genellikle asemptomatik ve tedavi gerektirmez", "Her zaman atropin gerekir", "Mobitz II'nin erken evresidir", "Kalıcı pil Sınıf I endikasyonudur"], ans: 1,
      exp: "1. derece blokta PR uzun ama sabittir ve iletim 1:1'dir; genellikle tedavi gerekmez. PR >300 ms ve semptom varsa pacing düşünülebilir (2a)." }
  ]
});

  // 05-koah.js
T({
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
      { h: "Tanım ve taklitçiler", items: [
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
      exp: "Beş ölçütün hepsi orta düzeyde; ağır için PaO2 ≤60 mmHg ve/veya hiperkapni ile asidoz gerekir. Bu hastada ikisi de yok." },
    { id: "ko2", card: "koah", stem: "KOAH alevlenmesinde SABA nebülizasyonu için hangisi doğrudur?",
      opts: ["Nebülizatör oksijenle çalıştırılmalı", "Nebülizatör hava ile çalıştırılmalı; oksijenle nebül PaCO2'yi yükseltebilir", "Yüksek doz sürekli SABA tercih edilir", "pMDI nebülizatörden belirgin üstündür", "IV salbutamol ilk seçenektir"], ans: 1,
      exp: "Oksijenle çalıştırılan nebülizasyon PaCO2 artışı riski taşır; hava kaynaklı nebül tercih edilir. pMDI ile nebülizatör arasında FEV1 farkı yoktur, yüksek doz SABA'dan kaçınılır." },
    { id: "ko3", card: "koah", stem: "KOAH alevlenmesinde sistemik steroid için GOLD 2026 önerisi hangisidir?",
      opts: ["Metilprednizolon 125 mg IV, 14 gün", "Prednizon 40 mg/gün, 5 gün; oral IV kadar etkili", "Prednizon 60 mg, azaltarak 3 hafta", "Steroid yalnız eozinofil >300'de", "Yalnız inhale steroid"], ans: 1,
      exp: "Önerilen 40 mg prednizon eşdeğeri 5 gündür; uzun kürler pnömoni ve ölüm riskini artırır, oral uygulama IV kadar etkilidir. Eozinofil temelli karar henüz rutin pratik değil." },
    { id: "ko4", card: "koah", stem: "Hangi KOAH alevlenmesinde antibiyotik endikasyonu YOKTUR?",
      opts: ["Dispne artışı ve balgam pürülansında artış", "NIV gereken hasta", "Önceki alevlenmede balgam kültürü pozitif", "Dispne ve balgam miktarında artış, pürülans değişmemiş, ateş yok", "Ateş, dispne ve pürülan balgam"], ans: 3,
      exp: "Dört semptomdan en az ikisi olmalı ve biri pürülans artışı olmalı; ya da ventilasyon gereksinimi ya da önceki pozitif kültür. Pürülans yoksa ve yalnız dispne ile miktar artmışsa ölçüt karşılanmaz." },
    { id: "ko5", card: "koah", stem: "Ayaktan tedavi edilecek KOAH alevlenmesinde antibiyotik süresi ne olmalıdır?",
      opts: ["≤5 gün", "10 gün", "14 gün", "21 gün", "Kültür sonucuna kadar"], ans: 0,
      exp: "Ayaktan tedavide ≤5 gün önerilir; kısa süre uzun tedaviyle aynı klinik ve bakteriyolojik etkinliğe sahip. Genel önerilen süre 5-7 gün." },
    { id: "ko6", card: "koah", stem: "KOAH alevlenmesinde kan gazında pH 7,30, PaCO2 62 mmHg; hasta uyanık ve koopere. En uygun solunum desteği hangisidir?",
      opts: ["Yalnız rezervuarlı maske", "NIV", "Hemen entübasyon", "Yüksek akım NIV'den üstün, ilk seçenek", "Aminofilin infüzyonu"], ans: 1,
      exp: "PaCO2 ≥45 ve pH <7,35 tek başına NIV endikasyonudur; NIV ilk ventilasyon modudur, ölüm ve entübasyonu azaltır. Hiperkapnik yetmezlikte ERS NIV'i yüksek akıma tercih eder." },
    { id: "ko7", card: "koah", stem: "Aşağıdakilerden hangisi tek başına NIV başlatmak için yeterli DEĞİLDİR?",
      opts: ["PaCO2 50 mmHg ve pH 7,31", "Aksesuar kas kullanımı ve paradoks solunumla ağır dispne", "Ek oksijene rağmen süren hipoksemi", "PaCO2 52 mmHg ve pH 7,38", "Solunum kası yorgunluğu bulguları"], ans: 3,
      exp: "Hiperkapni asidozla birlikte (pH <7,35) olmalıdır; pH normal kompanse hiperkapni tek başına NIV endikasyonu değildir. Ağır dispne ve kas yorgunluğu bulguları gaz sonucu beklenmeden NIV kararı verdirebilir." },
    { id: "ko8", card: "koah", stem: "NIV başlanan KOAH hastasında aşağıdakilerden hangisi entübasyon endikasyonudur?",
      opts: ["PaCO2'nin 58'den 52'ye düşmesi", "Sedasyonla kontrol edilemeyen ajitasyon ve sekresyonlarını atamama", "SS'nin 28'den 22'ye inmesi", "Hafif burun köprüsü kızarıklığı", "CRP yüksekliği"], ans: 1,
      exp: "NIV toleranssızlığı, sedasyonla kontrol edilemeyen ajitasyon, sekresyonları atamama, masif aspirasyon, dirençli instabilite ve hayatı tehdit eden hipoksemi invaziv ventilasyon endikasyonlarıdır." },
    { id: "ko9", card: "koah", stem: "KOAH alevlenmesinde IV aminofilin için GOLD 2026 ne der?",
      opts: ["İlk basamak bronkodilatör", "SABA'ya yanıtsızlıkta önerilir", "Önerilmez; yan etki riski yarardan ağır basar", "Yalnız NIV'de önerilir", "Yalnız gece verilir"], ans: 2,
      exp: "IV metilksantinler (teofilin, aminofilin) yan etki profili nedeniyle önerilmez." },
    { id: "ko10", card: "koah", stem: "KOAH alevlenmesinde antibiyotik kararında biyobelirteç kullanımı için hangisi doğrudur?",
      opts: ["Prokalsitonin algoritması YBÜ'de önerilir", "Nokta bakım CRP'si antibiyotik kullanımını güvenle azaltır; prokalsitonin protokolleri önerilmez", "CRP kullanılmaz", "Prokalsitonin <0,25'te antibiyotik zorunlu", "Biyobelirteç yalnız ayaktan hastada kontrendike"], ans: 1,
      exp: "CRP rehberli reçete sonuçları kötüleştirmeden antibiyotik kullanımını azalttı. Prokalsitonin hastanede kullanımı azaltmadı ve YBÜ'de daha yüksek ölümle ilişkilendirildi; GOLD önermiyor." },
    { id: "ko11", card: "koah", stem: "Geçen yıl yatış gerektirmeyen tek bir orta alevlenme geçirmiş, CAT skoru 8 olan KOAH hastası GOLD 2026'ya göre hangi gruptadır?",
      opts: ["A", "B", "E", "C", "D"], ans: 2,
      exp: "GOLD 2026'da tek bir orta ya da ağır alevlenme, semptomdan bağımsız olarak E grubu için yeterlidir (eskiden ≥2 orta ya da ≥1 ağır gerekiyordu)." },
    { id: "ko12", card: "koah", stem: "LABA+LAMA kullanırken alevlenmeyle gelen hastada kan eozinofili 180/µL. Taburculukta idame tedavi için önerilen değişiklik hangisidir?",
      opts: ["ICS eklenmez", "ICS eklenip LABA+LAMA+ICS'ye geçilir", "LAMA kesilip LABA+ICS'ye geçilir", "Roflumilast zorunlu", "Teofilin eklenir"], ans: 1,
      exp: "LABA+LAMA altında alevlenen hastada eozinofil ≥100 ise üçlü tedaviye geçilir; eozinofil arttıkça yarar büyür. LABA+ICS ikilisi artık önerilmez." },
    { id: "ko13", card: "koah", stem: "KOAH alevlenmesi sonrası taburcu edilen hastalarla ilgili hangisi doğrudur?",
      opts: ["Kalp-damar riski 1 hafta içinde normale döner", "30 günde %30-50'si yeniden yatar; ilk ay içinde kontrol önerilir", "Uzun süreli oksijen ihtiyacı taburculukta belirlenir", "Rehabilitasyon 6 ay sonra başlar", "İnhaler tekniği kontrolü gerekmez"], ans: 1,
      exp: "Yeniden yatış sıktır ve ölümle ilişkilidir; ilk ay içinde erken kontrol yeniden yatışı azaltır. Kalp-damar risk 1 yıla kadar yüksek kalır; uzun süreli oksijen ihtiyacı izlemde belirlenir." },
    { id: "ko14", card: "koah", stem: "KOAH alevlenmesiyle yatan hastada NIV 2. gün başarılı; hasta 4 saattir desteksiz rahat soluyor. NIV için doğru adım hangisidir?",
      opts: ["Kademeli ayırma protokolü zorunlu", "Ayırma süreci olmadan doğrudan kesilebilir", "En az 72 saat daha sürdürülür", "Yüksek akıma geçilmeden kesilemez", "Gece NIV 2 hafta sürdürülür"], ans: 1,
      exp: "Hasta düzeldiyse ve en az 4 saat desteksiz soluyabiliyorsa NIV ayırma dönemine gerek olmadan kesilebilir." },
    { id: "ko15", card: "koah", stem: "KOAH alevlenmesi düşünülen hastada aşağıdakilerden hangisi alevlenmeyi taklit edebilecek durumlardan biri olarak SAYILMAZ?",
      opts: ["Pulmoner emboli", "Pnömotoraks", "Akut kalp yetmezliği", "Pnömoni", "Hipertiroidi"], ans: 4,
      exp: "GOLD pnömoni, PE, akut kalp yetmezliği, MI ve aritmiler ile pnömotoraksı alevlenmeyi taklit eden ya da kötüleştiren durumlar olarak sayar." },
    { id: "ko16", card: "koah", stem: "Hiperkapnik KOAH alevlenmesinde yüksek akımlı nazal kanülün yeri için hangisi doğrudur?",
      opts: ["NIV'in yerini tamamen almıştır", "NIV kontrendike ya da tolere edilemiyorsa ya da NIV'e ek olarak seçenektir; ERS NIV'i tercih eder", "Hiç kullanılmaz", "Yalnız evde kullanılır", "Entübasyondan sonra kontrendikedir"], ans: 1,
      exp: "Yüksek akım hipoksemik, hiperkapnik ya da NIV'i tolere edemeyen hastada seçenektir; ancak hiperkapnik yetmezlikte ERS NIV'i tercih eder. Çalışmalarda yüksek akım kolundaki hastaların yaklaşık %30'u 6. saatte NIV'e geçti." },
    { id: "ko17", card: "koah", stem: "KOAH ve koroner arter hastalığı olan, beta bloker kullanan hasta alevlenmeyle geliyor. Taburculukta beta bloker için doğru yaklaşım hangisidir?",
      opts: ["KOAH nedeniyle kesilir", "Kalp-damar endikasyonu varsa sürdürülür; KOAH tanısı tek başına engel değildir", "Yalnız selektif olmayan beta bloker", "Yarı doza indirilir", "Kalsiyum kanal blokerine geçilir"], ans: 1,
      exp: "Komorbiditeler kendi kılavuzlarına göre tedavi edilir; kalp-damar endikasyonu olan KOAH hastasında beta blokerden kaçınılmamalıdır." },
    { id: "ko18", card: "koah", stem: "Yatan KOAH alevlenmesi hastasında aşağıdaki adjuvan uygulamalardan hangisi önerilir?",
      opts: ["Rutin IV aminofilin", "Farmakolojik tromboemboli profilaksisi", "Rutin prokalsitonin rehberli antibiyotik", "14 günlük steroid", "Oksijenle nebül"], ans: 1,
      exp: "Yatan KOAH hastalarında DVT/PE riski artmıştır (PE %5,9'a kadar); tromboemboli profilaksisi uygulanmalıdır." },
    { id: "ko19", card: "koah", stem: "Yatan KOAH hastasında solunum sayısı 30, nabız 115, aksesuar kas kullanımı var, yeni gelişen konfüzyon mevcut; FiO2 %40 ile hipoksemi düzelmiyor, PaCO2 68 mmHg, pH 7,22. Bu tablo hangi sınıftadır?",
      opts: ["Solunum yetmezliği yok", "Solunum yetmezliği var, hayatı tehdit etmiyor", "Ventilatuar yetmezlik (hayatı tehdit eden)", "Hafif alevlenme", "Orta alevlenme"], ans: 2,
      exp: "Akut bilinç değişikliği, FiO2 >%40 ile düzelmeyen hipoksemi ve PaCO2 >60 ile pH ≤7,25 birlikteliği hayatı tehdit eden ventilatuar yetmezlik sınıfıdır." },
    { id: "ko20", card: "koah", stem: "Sık alevlenen, FEV1'i %40, kronik bronşiti olan ve üçlü tedaviye rağmen alevlenen sigara içen hastada eozinofil 60/µL. Hangisi uygun seçenektir?",
      opts: ["Dupilumab", "Roflumilast eklenmesi", "ICS dozunu iki katına çıkarmak", "Azitromisin (sigara içtiği için en uygun)", "LABA+ICS'ye geçiş"], ans: 1,
      exp: "Eozinofil <100 olan hastada ICS'nin ek yararı sınırlıdır. FEV1 <%50, kronik bronşit ve önceki yatış varsa roflumilast; azitromisin özellikle sigara içmeyenlerde düşünülür. Biyolojikler eozinofil ≥300'de gündeme gelir." }
  ]
});

  // 06-astim.js
T({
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
      exp: "GINA 2026: anafilaksi ile astım birlikteliğinde önce epinefrin, sonra bronkodilatör verilir; sıra tersine çevrilmez." },
    { id: "as2", card: "astim", stem: "Astım alevlenmesiyle gelen erişkinde SpO2 oda havasında %93. Oksijen için GINA 2026 önerisi hangisidir?",
      opts: ["Rezervuarlı maskeyle %100", "SpO2 %92'nin altında olmadığı için oksijen verilmez", "Hedef %98-100", "Nazal 4 L/dk rutin", "Yalnız nebül oksijenle yapılır"], ans: 1,
      exp: "2026'da hedefler aşağı çekildi: SpO2 <%92 olmadıkça oksijen verilmez, erişkin ve 6-11 yaşta üst hedef %95; aşırı oksijen zararlı olabilir." },
    { id: "as3", card: "astim", stem: "Orta-ağır astım alevlenmesinde salbutamol uygulaması için hangisi doğrudur?",
      opts: ["Nebülizatör pMDI+spacer'dan her zaman üstündür", "pMDI + spacer 4-10 puf, ilk saatte 20 dakikada bir; orta-ağır olguda nebüle eşdeğer", "IV salbutamol ilk seçenektir", "Saatte bir 2 puf yeterli", "pMDI çalkalanmadan kullanılır"], ans: 1,
      exp: "pMDI + spacer orta-ağır olguda nebülizatöre eşdeğerdir ve enfeksiyon yayılımını azaltır; nebül yalnız hayatı tehdit edende tercih edilir. IV beta agonistin kanıtı yoktur; pMDI her puftan önce çalkalanır." },
    { id: "as4", card: "astim", stem: "Ağır astım alevlenmesinde hasta yorgun, uykulu; oskültasyonda hışıltı duyulmuyor. Bu bulgu için doğru yorum hangisidir?",
      opts: ["Bronkospazm çözülmüş, iyileşme", "Hava akımı çok azalmış; hayatı tehdit eden sessiz göğüs", "Pnömotoraks kesin", "Sedasyon için uygun an", "Yalnız gözlem yeterli"], ans: 1,
      exp: "Sessiz göğüs, hava akımının hışıltı bile oluşturamayacak kadar azaldığını gösterir; hayatı tehdit eden bulgudur ve acil müdahale gerektirir." },
    { id: "as5", card: "astim", stem: "Ağır astım alevlenmesinde sistemik steroid için hangisi doğrudur?",
      opts: ["İlk saat içinde oral prednizolon 40-50 mg; IV yalnız oral alamayanda, etkinliği eşdeğer", "IV metilprednizolon oraldan üstündür", "Steroid yalnız yatırılan hastaya", "Steroid 3 haftada azaltılarak kesilir", "İnhale steroid sistemik steroidin yerini tutar"], ans: 0,
      exp: "Sistemik steroid mümkünse ilk saat içinde başlanır; oral IV'ye non-inferiordür. Kür 5-7 gündür ve azaltma gerekmez." },
    { id: "as6", card: "astim", stem: "Yoğun SABA, ipratropium ve sistemik steroide 1 saatte yanıt vermeyen ağır astımda sıradaki ilaç hangisidir?",
      opts: ["Aminofilin yükleme", "IV magnezyum sülfat", "IV salbutamol", "Heliox", "Antibiyotik"], ans: 1,
      exp: "Yoğun ilk tedaviye yetersiz yanıt veren ağır olguda IV magnezyum düşünülür. Aminofilin, IV beta agonist ve heliox rutin önerilmez." },
    { id: "as7", card: "astim", stem: "Ajite, ağır astım alevlenmesi olan hastayı sakinleştirmek için midazolam istendi. Doğru yaklaşım hangisidir?",
      opts: ["Düşük doz midazolam güvenlidir", "Sedatif kontrendike; ajitasyon hipoksiye bağlı olabilir, hipoksi düzeltilir", "Haloperidol tercih edilir", "Morfin verilir", "Fiziksel kısıtlama"], ans: 1,
      exp: "Akut astımda sedatifler solunum depresyonu riski nedeniyle kontrendikedir; ajite hasta hipoksik olabilir." },
    { id: "as8", card: "astim", stem: "Astım alevlenmesiyle gelen hastada aşağıdakilerden hangisi rutin olarak İSTENMEZ?",
      opts: ["Başvuruda PEF ölçümü", "Taburculuk öncesi PEF ölçümü", "Akciğer grafisi ve arter kan gazı", "SpO2 izlemi", "Anafilaksi bulgularını aramak"], ans: 2,
      exp: "Grafi ve kan gazı rutin istenmez; yalnız alternatif tanı şüphesi ya da hayatı tehdit eden ve yanıtsız olguda. Akciğer fonksiyonu başvuruda ve taburculuk öncesi ölçülmelidir." },
    { id: "as9", card: "astim", stem: "Aşağıdakilerden hangisi ölümcül ya da ölüme yakın astım için kırmızı bayrak DEĞİLDİR?",
      opts: ["Daha önce astım nedeniyle entübasyon", "Son bir yılda astım nedeniyle yatış", "Oral steroidi geçen hafta kesmiş olmak", "Ayda 3 kutu SABA kullanımı", "Çocuklukta başlamış alerjik astım ve düzenli ICS kullanımı"], ans: 4,
      exp: "Kırmızı bayraklar: önceki entübasyon, son 1 yılda yatış ya da birden çok acil başvurusu, oral steroid kullanımı ya da yakın kesilmesi, aşırı SABA, ICS kullanmamak, psikiyatrik hastalık ve besin alerjisi." },
    { id: "as10", card: "astim", stem: "Status astmatikusta entübasyon için tercih edilen indüksiyon ajanı ve gerekçesi hangisidir?",
      opts: ["Propofol; hızlı etki", "Ketamin; bronkodilatör ve hemodinamik olarak görece stabil", "Etomidat; bronkodilatör etkisi en güçlü", "Morfin; analjezi", "Tiyopental; histamin salımı"], ans: 1,
      exp: "Ketamin bronkodilatör etkisi ve katekolamin salımıyla görece hemodinamik stabilitesi nedeniyle tercih edilir. Morfin ve atrakuryum gibi histamin salan ajanlardan kaçınılır." },
    { id: "as11", card: "astim", stem: "Entübe astım hastasında başlangıç ventilatör ayarı için en uygun kombinasyon hangisidir?",
      opts: ["TV 8-10 mL/kg, SS 20, PEEP 10", "TV 5-6 mL/kg, SS 10-12, I:E 1:4-1:5, dış PEEP sıfır ya da çok düşük", "TV 6 mL/kg, SS 30, I:E 1:1", "Hedef normal PaCO2 ve pH", "Düşük inspiratuvar akım 30 L/dk"], ans: 1,
      exp: "Amaç normal PaCO2 değil, gaz hapsini önleyecek uzun ekspiryumdur: düşük TV ve SS, kısa inspiryum, yüksek akım, sıfır ya da düşük PEEP; pH 7,15-7,20'ye kadar tolere edilir." },
    { id: "as12", card: "astim", stem: "Entübasyondan 10 dakika sonra astımlı hastada KB 70/40'a düştü, SpO2 %84. İlk yapılması gereken hangisidir?",
      opts: ["Bilateral iğne dekompresyonu", "Hastayı ventilatörden ayırıp göğsün 30-60 saniye pasif boşalmasına izin vermek", "PEEP'i artırmak", "Adrenalin 1 mg bolus", "Tüpü çıkarıp yeniden entübe etmek"], ans: 1,
      exp: "En sık neden gaz hapsi (auto-PEEP). Ventilatörden ayırıp pasif deflasyona izin vermek hem tanı hem tedavidir; hızlı düzelirse neden budur. Düzelmezse pnömotoraks, tüp sorunu ve hipovolemi araştırılır." },
    { id: "as13", card: "astim", stem: "Ventilatördeki astım hastasında tepe basıncı 48 cmH2O, plato basıncı 24 cmH2O. Doğru yorum hangisidir?",
      opts: ["Barotravma riski çok yüksek, hemen TV düşürülür", "Tepe basıncı rezistif basınçtır; plato <30 olduğu sürece kabul edilebilir", "Tüp tıkalı, değiştirilmeli", "PEEP artırılmalı", "Pnömotoraks kesin"], ans: 1,
      exp: "Astımda yüksek tepe basıncı hava yolu direncini yansıtır, alveol basıncını değil. Hedef plato basıncını 30 cmH2O'nun altında tutmaktır." },
    { id: "as14", card: "astim", stem: "Astımlı hastada entübasyon sonrası hipotansiyonun en sık nedenlerinden biri olan ve öncesinde önlem alınması gereken durum hangisidir?",
      opts: ["Anafilaksi", "Göreli hipovolemi; preoksijenasyon ve sıvı yüklemesi yapılır", "Hipertermi", "Hipoglisemi", "Hiperkalemi"], ans: 1,
      exp: "Bu hastalar çoğu kez dehidrattır ve pozitif basınçlı ventilasyon venöz dönüşü azaltır; entübasyon öncesi intravasküler hacim ve preoksijenasyon en üst düzeye çıkarılır." },
    { id: "as15", card: "astim", stem: "Astımda yüksek PaCO2 ile ilgili hangisi doğrudur?",
      opts: ["PaCO2 >45 her zaman entübasyon gerektirir", "Tek başına yüksek PaCO2 entübasyon endikasyonu değildir; ilerleyici hiperkapni ve pH <7,25 klinikle birlikte değerlendirilir", "Hiperkapni astımda görülmez", "Bikarbonat infüzyonu rutin verilir", "PaCO2 düşükse hasta güvendedir"], ans: 1,
      exp: "İlerleyici hiperkapni ile asidoz (pH <7,25) klinik tabloyla birlikte değerlendirilir; yüksek PaCO2 tek başına endikasyon değildir." },
    { id: "as16", card: "astim", stem: "Astım alevlenmesi sonrası taburcu edilen hastada hangisi doğrudur?",
      opts: ["Oral steroid 3 haftada azaltılarak kesilir", "ICS içeren idame tedavi başlanır ya da artırılır, kontrol ilk hafta içinde", "Yalnız SABA reçetesi yeterlidir", "Kontrol 3 ay sonra", "PEF ölçümü gerekmez"], ans: 1,
      exp: "İdame ICS başlanmadan taburcu edilen hasta yüksek tekrar riski taşır. Oral steroid 5-7 gün, azaltma gerekmez; ilk hafta içinde kontrol; taburculuk öncesi akciğer fonksiyonu tekrarlanır." },
    { id: "as17", card: "astim", stem: "Budesonid-formoterol ile MART kullanan hasta alevlenmeden sonra taburcu ediliyor. Kurtarıcı ilaç olarak hangisi doğrudur?",
      opts: ["Ayrıca salbutamol reçete edilir", "Aynı ICS-formoterol inhaleri; ayrıca SABA yazılmaz", "Yalnız ipratropium", "Oral salbutamol", "Montelukast"], ans: 1,
      exp: "MART'ta hem idame hem kurtarıcı aynı ICS-formoterol inhaleridir; ayrıca SABA yazmak kavramsal hatadır. Eylem planında kötüleşmede ICS-formoterol dozu artırılır." },
    { id: "as18", card: "astim", stem: "Hafif astım alevlenmesinde acil serviste başlangıç tedavisi için GINA 2026'nın yeni alternatifi hangisidir?",
      opts: ["IV magnezyum", "Budesonid-formoterol 160/4,5 µg 2 puf", "Oral montelukast", "IV aminofilin", "Nebül budesonid tek başına"], ans: 1,
      exp: "Hafif tabloda salbutamol 4 puf pMDI + spacer ya da 2026'da eklenen alternatif olarak budesonid-formoterol 160/4,5 µg 2 puf ile başlanır." },
    { id: "as19", card: "astim", stem: "Astım alevlenmesinde antibiyotik için hangisi doğrudur?",
      opts: ["Her alevlenmeye makrolid", "Rutin önerilmez; yalnız bakteriyel enfeksiyon kanıtı varsa", "Ateş yoksa bile 5 gün", "Balgam sarıysa zorunlu", "Yalnız çocuklarda"], ans: 1,
      exp: "Antibiyotik rutin önerilmez; pnömoni ya da bakteriyel sinüzit gibi bakteriyel enfeksiyon kanıtı varsa verilir." },
    { id: "as20", card: "astim", stem: "Gebe astım hastası alevlenmeyle geliyor. Hangisi doğrudur?",
      opts: ["Gebelikte steroid kontrendikedir", "Akut tedavi yaklaşımı değişmez; maternal hipoksemiden kaçınmak fetüs için kritiktir, ICS kesilmez", "SABA kullanılmaz", "Oksijen hedefi %88", "Yalnız gözlem"], ans: 1,
      exp: "Kontrolsüz astım gebelikte kontrollüden daha risklidir. Alevlenmede SABA, sistemik steroid ve gerekirse oksijen verilir; ICS kesilmez." }
  ]
});

  // 07-inme.js
T({
  cats: [{ id: "noro", name: "Nöroloji", hint: "İnme, status epileptikus" }],
  card: {
    id: "inme",
    title: "Akut iskemik inme",
    cat: "noro",
    src: "INME26",
    checked: "22 Aralık 2026",
    tags: "inme stroke iskemik tromboliz tenekteplaz alteplaz trombektomi evt lvo nihss aspects baziler dapt kan basıncı glukoz wake-up dwi flair perfüzyon kraniektomi",
    lead: "Defisit dizabilite yapıyorsa NIHSS'e bakmadan tromboliz; 4,5 saatte tenekteplaz 0,25 mg/kg veya alteplaz 0,9 mg/kg. LVO'da trombektomi, artık büyük çekirdek ve bazilerde de.",
    sections: [
      { h: "Hastane öncesi", items: [
        "Ambulansta kısa inme ölçeği (LVO taraması dahil) kullanılır ve hastaneye önceden haber verilir: görüntüleme ve iğne süreleri kısalır.",
        "Sahada nitrogliserin bandı zararlı olabilir; uzaktan iskemik kondisyonlama ve sahada SKB 130-140 hedefi fayda göstermedi.",
        "İyi işleyen transfer ağı varsa uzak trombektomi merkezine doğrudan gitmek sonucu iyileştirmez; ağ zayıfsa en yakın trombektomi merkezine gitmek makul.",
        "Mobil inme ünitesi varsa konvansiyonel ambulansa tercih edilir: tromboliz daha erken ve daha sık yapılır.",
        "Hastaneler arası transferde kapıya giriş-çıkış süresi hedefi 120 dakikanın altıdır."
      ]},
      { h: "Görüntüleme", items: [
        "Kontrastsız BT çoğu hasta için trombolize yeter; hedef 25 dakika içinde görüntüleme.",
        "LVO şüphesinde BT anjiyo kreatinin beklenmeden çekilir; kontrastla böbrek hasarı riski düşüktür.",
        "Ek çok kesitli görüntüleme 4,5 saat içindeki trombolizi geciktirmemelidir.",
        "İlk 6 saatte trombektomi kararı için BT + BTA yeter; 6-24 saatte perfüzyon veya MR desteği yararlı.",
        "Çocukta ani fokal defisit, ilk nöbet dahil, inme olarak düşünülür; tercih MR/MRA."
      ]},
      { h: "Tromboliz", items: [
        "<b>Disabling defisit</b> (tam hemianopsi, ağır afazi, yer çekimine karşı güçsüzlük, belirgin ihmal) skordan bağımsız tedavi gerektirir.",
        "Hafif ve dizabilite yapmayan defisitte (izole duyu kaybı, izole yüz düşüklüğü) tromboliz önerilmez; ikili antiplatelet tercih edilir.",
        "<b>Tenekteplaz 0,25 mg/kg (en çok 25 mg) tek bolus</b> = alteplaz 0,9 mg/kg (en çok 90 mg, %10 bolus, kalanı 60 dk). 0,4 mg/kg tenekteplaz kullanılmaz.",
        "Pıhtılaşma testi beklenmeden başlanabilir (bozukluk şüphesi yoksa); antiplatelet kullanıyor olmak engel değildir.",
        "Mikrokanama taraması için MR beklenmez; 1-10 mikrokanamada tromboliz makul.",
        "Hafif-orta erken iskemik değişiklik engel değildir; belirgin hipodansite ise öyle.",
        "<b>Uzatılmış pencere:</b> uyanma inmesinde DWI pozitif-FLAIR negatif uyumsuzluk; 4,5-9 saatte perfüzyonda kurtarılabilir doku; trombektomiye ulaşamayacak LVO'da 24 saate kadar.",
        "Argatroban veya eptifibatidi trombolize eklemek fayda sağlamaz."
      ]},
      { h: "Trombektomi", items: [
        "Ön dolaşım proksimal tıkanıklık (ICA/M1), 0-6 saat, NIHSS ≥6, öncesi mRS 0-1, ASPECTS 3-10: güçlü öneri.",
        "6-24 saat, 80 yaş altı, ASPECTS 3-5 büyük çekirdek, kitle etkisi yok: güçlü öneri (yeni).",
        "0-6 saat, 80 yaş altı, ASPECTS 0-2: makul (yeni).",
        "<b>Baziler tıkanıklık:</b> 24 saat içinde, NIHSS ≥10, PC-ASPECTS ≥6, mRS 0-1: güçlü öneri. NIHSS 6-9'da kanıt zayıf.",
        "Nondominant M2, distal MCA, ACA ve PCA tıkanıklığında trombektomi önerilmez.",
        "BT'de ≥26 mL çok koyu hipodansite varsa trombektominin faydası şüpheli, ödem riski yüksek."
      ]},
      { h: "Kan basıncı ve glukoz", items: [
        "<b>Tromboliz öncesi</b> <185/110 mmHg'ye indirilir; infüzyon sırasında ve sonraki 24 saatte >180/105 olursa tedavi edilir.",
        "Trombolizden sonra SKB'yi <140'a zorlamak ek fayda sağlamaz.",
        "Başarılı trombektomiden sonra ilk 72 saatte SKB <140 hedefi <b>zararlı</b>.",
        "Reperfüzyon almayan hastada KB <220/120 ise ilk 48-72 saatte düşürmek fayda sağlamaz; AKS, kalp yetmezliği, diseksiyon, eklampsi gibi eşlik edenlerde erken tedavi edilir.",
        "Glukoz <60 mg/dL düzeltilir; kalıcı hiperglisemide hedef 140-180 mg/dL. 80-130 hedefli IV insülin önerilmez.",
        "Ateş (>37,5°C) tedavi edilip kaynağı aranır; normotermik hastada indüklenmiş hipotermi önerilmez."
      ]},
      { h: "Antitrombotik ve sonrası", items: [
        "Aspirin 48 saat içinde; trombolize aday hastada akut tedavinin yerine geçmez.",
        "NIHSS ≤3 minör inme veya ABCD2 ≥4 TİA, tromboliz almamış: aspirin + klopidogrel (yüklemeli) 21 gün, sonra tek ajan.",
        "Üçlü antiplatelet zararlı. AF'li hafif inmede erken DOAK güvenli kabul edilir.",
        "Ağız yoluyla bir şey vermeden önce yatak başı yutma testi yapılır.",
        "60 yaş ve altı, malign MCA infarktı, 48 saatte kötüleşme: dekompresif kraniektomi mortaliteyi düşürür ve fonksiyonu iyileştirir; 60 üstünde yalnız sağkalım artar.",
        "Serebellar infarktta obstrüktif hidrosefali: ventrikülostomi. Ödemde steroid, barbitürat ve hipotermi verilmez."
      ]}
    ]
  },
  sorular: [
    { id: "in1", card: "inme", stem: "68 yaşında hasta, 2 saat önce başlayan sağ bacak güçsüzlüğüyle yürüyemiyor; NIHSS 2. BT normal. En uygun yaklaşım hangisidir?",
      opts: ["NIHSS <5 olduğu için ikili antiplatelet", "Dizabilite yapan defisit olduğundan tromboliz", "Yalnız aspirin ve gözlem", "Önce perfüzyon BT", "Trombektomi için transfer"], ans: 1,
      exp: "Tromboliz kararı skora değil defisitin hastayı engelleyip engellemediğine göre verilir. Yürüyememek dizabilite yapan bir kayıptır, NIHSS düşük olsa da tromboliz önerilir." },
    { id: "in2", card: "inme", stem: "Başlangıcı 90 dakika önce olan ve yalnız sol yüz-kolda hissizlik tarif eden hastada (NIHSS 1, güç tam) önerilen tedavi hangisidir?",
      opts: ["Alteplaz 0,9 mg/kg", "Tenekteplaz 0,25 mg/kg", "Aspirin + klopidogrel", "Tenekteplaz 0,4 mg/kg", "Tedavi gerekmez, taburcu"], ans: 2,
      exp: "Hafif ve dizabilite yapmayan defisitte trombolizin ikili antiplatelete üstünlüğü gösterilemedi; kanama ve erken kötüleşme daha fazla. Bu grupta ikili antiplatelet tercih edilir." },
    { id: "in3", card: "inme", stem: "80 kg hastaya tenekteplaz verilecek. Doğru doz ve uygulama hangisidir?",
      opts: ["32 mg bolus", "20 mg tek bolus", "25 mg tek bolus", "72 mg, %10 bolus kalanı 1 saatte", "40 mg bolus"], ans: 1,
      exp: "Doz 0,25 mg/kg, en çok 25 mg, tek bolus: 80 kg için 20 mg. 25 mg yalnız 100 kg ve üzerinde ulaşılan tavandır; 0,4 mg/kg dozu zarar sinyali nedeniyle kullanılmaz." },
    { id: "in4", card: "inme", stem: "Tromboliz infüzyonu sürerken KB 188/102 mmHg ölçülüyor. Doğru yaklaşım hangisidir?",
      opts: ["Değer 185/110 altında olduğu için müdahale yok", "İnfüzyonu kalıcı olarak kes", "Antihipertansif ver; hedef 180/105 ve altı", "SKB'yi 120'nin altına indir", "Yalnız ölçüm sıklığını azalt"], ans: 2,
      exp: "185/110, tedaviye başlayabilmek için geçilmesi gereken eşiktir. İnfüzyon sırasında ve sonraki 24 saatte bakım eşiği 180/105'tir; aşılırsa ölçüm sıklaştırılır ve antihipertansif verilir." },
    { id: "in5", card: "inme", stem: "M1 tıkanıklığında başarılı reperfüzyon (mTICI 2b) sağlanan hastada ilk 72 saatte kan basıncı hedefi için hangisi doğrudur?",
      opts: ["SKB <120 hedeflenmeli", "SKB <140 agresif hedef zararlı bulundu", "SKB <140 sonucu iyileştirir", "Hiç izlem gerekmez", "DKB <60 hedeflenmeli"], ans: 1,
      exp: "İki yüksek kaliteli RCT'de trombektomi sonrası agresif SKB düşürmek daha az bağımsızlık ve daha fazla ölümle ilişkilendi; <120 hedefi erken kötüleşmeyi artırdı. Kılavuzda zararlı olarak yer alır." },
    { id: "in6", card: "inme", stem: "Tromboliz ve trombektomi yapılmayan iskemik inmede KB 200/110 mmHg; eşlik eden başka acil durum yok. İlk 48 saat için doğru yaklaşım hangisidir?",
      opts: ["Hemen nikardipinle 140'a indir", "%25 hızla düşür", "Rutin düşürme fayda sağlamaz; izle", "Oral nifedipin ver", "Labetalol infüzyonuyla 160'a indir"], ans: 2,
      exp: "Reperfüzyon almamış hastada KB 220/120'nin altındaysa ilk 48-72 saatte düşürmek ölüm ve bağımlılığı azaltmaz; hastaların çoğunda KB kendiliğinden iner." },
    { id: "in7", card: "inme", stem: "Uyandığında sağ hemiparezi ve afazi fark edilen hastada son iyi görülme 9 saat önce. MR'de DWI'de lezyon var (MCA alanının üçte birinden küçük), FLAIR'de belirgin sinyal yok. Hangisi doğrudur?",
      opts: ["Pencere geçti, yalnız aspirin", "Tromboliz faydalı olabilir", "Tromboliz kontrendike, FLAIR negatif olduğu için", "Önce BT perfüzyon zorunlu", "Yalnız LVO varsa tedavi"], ans: 1,
      exp: "DWI pozitif-FLAIR negatif uyumsuzluk lezyonun büyük olasılıkla 4,5 saatten genç olduğunu gösterir. Bilinmeyen başlangıçta, semptom fark edildikten 4,5 saat içinde bu ölçütlerle tromboliz faydalı olabilir." },
    { id: "in8", card: "inme", stem: "Baziler arter tıkanıklığında trombektomi için güçlü (sınıf 1) öneri hangi koşullarda geçerlidir?",
      opts: ["6 saat içinde, her NIHSS", "24 saat içinde, NIHSS ≥10, PC-ASPECTS ≥6, öncesi mRS 0-1", "12 saat içinde, NIHSS ≥6", "24 saat içinde, NIHSS 6-9", "Yalnız tromboliz almamışsa"], ans: 1,
      exp: "Yeni iki RCT sonrası baziler tıkanıklıkta 24 saate kadar trombektomi güçlü öneri aldı: NIHSS ≥10, PC-ASPECTS ≥6, öncesi mRS 0-1. NIHSS 6-9'da kanıt yeterli değil." },
    { id: "in9", card: "inme", stem: "Belirti başlangıcından 10 saat sonra gelen 70 yaşında hastada ICA tıkanıklığı, NIHSS 16, ASPECTS 4, kitle etkisi yok, öncesi mRS 0. Hangisi doğrudur?",
      opts: ["Büyük çekirdek nedeniyle trombektomi kontrendike", "Trombektomi önerilir", "Yalnız tromboliz", "Yalnız perfüzyon uyumsuzluğu varsa düşünülür", "Önce dekompresif kraniektomi"], ans: 1,
      exp: "2026'nın en büyük yeniliği: 6-24 saatte, 80 yaş altı, ASPECTS 3-5 büyük çekirdekli ve kitle etkisi olmayan hastada trombektomi güçlü öneri. Bağımsızlık oranı küçük çekirdektekinden düşük ama medikal tedaviye göre iki kattan fazla." },
    { id: "in10", card: "inme", stem: "Hangi tıkanıklıkta trombektomi önerilmez?",
      opts: ["ICA terminal", "M1", "Dominant proksimal M2", "Distal MCA veya ACA", "Baziler arter"], ans: 3,
      exp: "Nondominant veya kodominant proksimal M2, distal MCA, ACA ve PCA tıkanıklığında trombektomi çalışmaları negatif çıktı; önerilmez. Dominant proksimal M2'de makul kabul edilir." },
    { id: "in11", card: "inme", stem: "İnmede glukoz yönetimiyle ilgili hangisi doğrudur?",
      opts: ["IV insülinle 80-130 mg/dL hedeflenir", "Kalıcı hiperglisemide hedef 140-180 mg/dL", "Glukoz 60 altında olsa da tedavi gerekmez", "Hiperglisemi trombolizi kesin engeller", "Rutin dekstrozlu sıvı verilir"], ans: 1,
      exp: "SHINE çalışmasında sıkı kontrol fayda sağlamadı, ağır hipoglisemi yalnız yoğun kolda görüldü. Bu yüzden 80-130 hedefi önerilmez; 140-180 makul, <60 düzeltilir." },
    { id: "in12", card: "inme", stem: "Tromboliz adayı hastada BT anjiyo çekilmek isteniyor, kreatinin sonucu henüz yok. Doğru yaklaşım hangisidir?",
      opts: ["Kreatinin çıkana kadar bekle", "BTA'dan vazgeç", "Kreatinin beklemeden çek", "Önce hidrasyon, 1 saat sonra çek", "Yalnız MRA çek"], ans: 2,
      exp: "LVO şüphesinde damar görüntülemesi kreatinin beklenerek geciktirilmez; kontrasta bağlı böbrek hasarı oranı düşük, gecikmenin bedeli ise büyüktür." },
    { id: "in13", card: "inme", stem: "Hastane öncesi bakımda kılavuzun açıkça zararlı olarak nitelediği uygulama hangisidir?",
      opts: ["Hastaneye önceden haber vermek", "Kısa inme ölçeği kullanmak", "Transdermal nitrogliserin", "Kan şekeri ölçmek", "Mobil inme ünitesi"], ans: 2,
      exp: "Sahada transdermal nitrogliserin fayda sağlamadı ve zararlı olabilir; bir çalışmada intraserebral kanamalı hastalarda 7 günlük ölüm belirgin arttı ve çalışma erken durduruldu." },
    { id: "in14", card: "inme", stem: "NIHSS 3 olan, tromboliz almamış non-kardiyoembolik minör inmede önerilen antitrombotik rejim hangisidir?",
      opts: ["Aspirin tek başına 90 gün", "Aspirin + klopidogrel (yüklemeli) 21 gün, sonra tek ajan", "Aspirin + klopidogrel 90 gün ve üzeri", "Üçlü antiplatelet", "Erken tam doz heparin"], ans: 1,
      exp: "Minör inme ve yüksek riskli TİA'da 21 günlük ikili antiplatelet tekrar inmeyi azaltır; 90 günden uzun sürdürmek fayda eklemez, kanamayı artırır. Üçlü antiplatelet zararlı." },
    { id: "in15", card: "inme", stem: "Trombolize uygun hastada MR'de mikrokanama durumu bilinmiyor. Doğru yaklaşım hangisidir?",
      opts: ["MR çekilip mikrokanama dışlanana kadar beklenir", "MR beklenmeden tromboliz verilir", "Tromboliz yerine aspirin", "Yalnız alteplaz verilebilir", "Önce SWI sekansı zorunlu"], ans: 1,
      exp: "10'dan fazla mikrokanama olasılığı çok düşüktür; bunu aramak için trombolizi geciktirmek mantıklı değildir. Bilinmeyen yükte MR beklenmez, 1-10 mikrokanamada da tromboliz makuldür." },
    { id: "in16", card: "inme", stem: "55 yaşında hasta, geniş sol MCA infarktı; ikinci gün bilinci kötüleşiyor, medikal tedaviye yanıt yok. Hangisi doğrudur?",
      opts: ["Kortikosteroid ve hiperventilasyon", "Dekompresif kraniektomi + duraplasti önerilir", "Barbitürat koması", "İndüklenmiş hipotermi", "Yalnız palyatif bakım"], ans: 1,
      exp: "60 yaş ve altında, tek taraflı MCA infarktında 48 saat içinde kötüleşen hastada dekompresif kraniektomi mortaliteyi yaklaşık yarı yarıya azaltır ve fonksiyonu iyileştirir. Steroid, barbitürat ve hipotermi ödem tedavisinde verilmez." },
    { id: "in17", card: "inme", stem: "Uzatılmış pencerede tenekteplazın faydası gösterilen çalışmayla gösterilemeyen çalışma arasındaki temel fark neydi?",
      opts: ["Kullanılan doz", "Hastaların hızlı trombektomiye erişimi", "Yaş ortalaması", "NIHSS eşiği", "Görüntüleme yöntemi"], ans: 1,
      exp: "TRACE-III'te hastalar hızlı trombektomi alamıyordu ve tenekteplaz faydalı bulundu; TIMELESS'ta trombektomi hızlıydı ve ek fayda gösterilemedi. Uzatılmış pencerede tromboliz asıl olarak trombektomiye ulaşamayacak hastada değerlidir." },
    { id: "in18", card: "inme", stem: "Bölgede iyi işleyen ağ var: yerel merkezler tromboliz yapıyor ve hızlı transfer sağlanıyor. LVO şüpheli hasta için 50 dakika uzaktaki trombektomi merkezine doğrudan gitmek hakkında hangisi doğrudur?",
      opts: ["Her zaman üstündür", "3 aylık sonucu iyileştirmez", "Mortaliteyi azaltır", "Trombolizi artırır", "Kanamalı inmede daha iyidir"], ans: 1,
      exp: "RACECAT ve TRIAGE-STROKE iyi işleyen sistemde doğrudan uzak merkeze gitmenin 90 günlük sonucu değiştirmediğini gösterdi; kanamalı inmede uzak merkeze gidenlerde sonuç daha kötüydü." },
    { id: "in19", card: "inme", stem: "Tromboliz adayı hastada hangisi yanlıştır?",
      opts: ["Antiplatelet kullanımı tromboliz engeli değildir", "Anormallik şüphesi yoksa koagülasyon sonucu beklenmeyebilir", "Hafif erken iskemik değişiklik engel değildir", "IV aspirin trombolizle eş zamanlı verilir", "Hipoglisemi düzeltildikten sonra defisit sürüyorsa tedavi edilir"], ans: 3,
      exp: "IV aspirin tromboliz başlangıcından önceki 90 dakika içinde veya eş zamanlı verilmez; kanama riskini artırır. Diğer ifadeler kılavuzla uyumludur." },
    { id: "in20", card: "inme", stem: "Serebellar infarktı olan hastada bilinç bozuluyor; BT'de obstrüktif hidrosefali var. İlk girişim hangisidir?",
      opts: ["Mannitol tek başına", "Ventrikülostomi", "Lomber ponksiyon", "Deksametazon", "Tromboliz"], ans: 1,
      exp: "Obstrüktif hidrosefali gelişen serebellar infarktta ventrikülostomi nörolojik sonucu iyileştirir ve mortaliteyi azaltır; infarkt boyutuna göre dekompresif kraniektomi eklenebilir. LP herniasyon riski taşır." }
  ]
});

  // 07b-isk.js
T({
  card: {
    id: "isk",
    title: "Spontan intraserebral kanama",
    cat: "noro",
    src: "ICH26",
    checked: "29 Aralık 2026",
    tags: "intraserebral kanama intraparankimal parankim içi beyin kanaması hemorajik inme isk ich code ich kan basıncı skb pcc k vitamini idarusizumab andeksanet trombosit nöbet hidrosefali evd serebellar kanama lober bazal ganglion ivh abc/2",
    lead: "İlk 60 dakikada BT, tansiyon, antikoagülanın geri döndürülmesi ve nöroşirürji birlikte yürür. SKB 140-220 ise ilaç başladıktan sonra 30-60 dakikada 130-140'a indir; 130'un altına inme.",
    sections: [
      { h: "Tanı ve ilk değerlendirme", items: [
        "Muayene ya da ölçek kanamayı iskemik inmeden ayırmaz. <b>Kontrastsız BT, kapıdan sonraki 25 dakika içinde</b>. BT görülmeden tansiyonu yoğun düşürme: türü belli olmayan inmede hastane öncesi yoğun düşürme yarar göstermedi.",
        "Öyküde ilk iki soru: <b>son normal görüldüğü saat</b> ve <b>antikoagülan/antiplatelet adı, son doz saati</b>. Hipertansiyonu ve sempatomimetik maddeyi de sor.",
        "GKS ve NIHSS yaz. Hemogram, PT/INR, aPTT, kreatinin, karaciğer testleri, glukoz, troponin ve EKG; gerekene toksikoloji ve gebelik testi.",
        "Hematom hacmini ABC/2 ile hesapla: tansiyon, sevk ve cerrahi kararı bu sayıya bağlı.",
        "Hematom en çok ilk saatlerde büyür. <b>GKS düşerse BT'yi hemen tekrarla:</b> büyüme, hidrosefali, ödem, herniasyon. BT kötüleşmeyi açıklamıyorsa nöbeti düşün, EEG iste.",
        "Damarsal neden için BT anjiyo iste: <b>lober kanama ve <70 yaş; derin ya da arka çukur kanaması ve <45 yaş; 45-70 yaşta hipertansiyonu olmayan derin ya da arka çukur kanaması</b>. Tansiyon ve antidot BT anjiyoyu beklemez."
      ] },
      { h: "İlk 60 dakika (Code ICH)", items: [
        "Görüntüleme: varıştan sonra <b>≤25 dakika</b>.",
        "İlk antihipertansif: varıştan sonra <b>≤60 dakika</b>; hedef tansiyona ulaşma: ilaç başladıktan sonra <b>≤30 dakika</b>. Bu, ekibin süre hedefidir; tansiyon önerisinin kendisi 30-60 dakikaya izin verir.",
        "Antikoagülanı geri döndürmeye başlama: <b>≤60 dakika</b>.",
        "Nöroşirürji görüşü: <b>≤60 dakika</b>.",
        "Yoğun bakım gerekiyorsa acilden çıkış: <b>≤3 saat</b>.",
        "İlk 6 saatte gelende tansiyon, glukoz, ateş ve varfarinin geri döndürülmesi <b>tek paket</b> olarak uygulanır; paket işlevsel sonucu iyileştirir (güçlü öneri)."
      ] },
      { h: "Kan basıncı", items: [
        "<b>SKB 140-220:</b> ilaç başladıktan sonra 30-60 dakikada <b>130-140 mmHg</b> (güçlü öneri). Code ICH süre hedefi bunun hızlı ucudur: 30 dakika. En çok yarar NIHSS <20 ve hacim <30 mL olanda, ilk 6 saatte; büyümeyi önleme etkisi ilk 3 saatte belirgin.",
        "<b>130 mmHg alt sınırdır:</b> altına inerse antihipertansifi kes.",
        "<b>SKB >220:</b> daha yavaş indir. İlk düşüş başlangıç değerinin %30'undan az olsun (ara hedef 160-180), sonra 130-140. Hızlı düşüş böbreğe zarar verir.",
        "<b>Hacim ≥30 mL, NIHSS ≥20 ya da cerrahi gereken hasta:</b> SKB 140-220 ise 130-140 hedefi makul ama kanıt daha zayıf; dikkatli indir.",
        "Tansiyonu dalgalandırma. Hızlı başlayan, kısa etkili ve titre edilebilen ilaç seç; kılavuz tek bir ilacı öne çıkarmıyor. Venöz vazodilatörler zararlı olabilir."
      ] },
      { h: "Antikoagülanı geri döndürme", html:
          "<p>İlacı hemen kes. İlaç ve son doz saati belliyse <b>INR ya da anti-Xa sonucunu bekleme</b>.</p>" +
          "<table class='stack'><thead><tr><th>İlaç</th><th>Tedavi</th><th>Not</th></tr></thead><tbody>" +
          "<tr><td>Varfarin, INR ≥2</td><td>4 faktörlü PCC 25-50 IU/kg IV + K vitamini 5-10 mg IV</td><td>PCC dozu INR ve kiloya göre. Hedef INR &lt;1,5. TDP'den hızlı ve üstün.</td></tr>" +
          "<tr><td>Varfarin, INR 1,3-1,9</td><td>PCC 10-20 IU/kg IV + K vitamini 5-10 mg IV</td><td>Yüksek PCC dozu tromboz riskini artırır.</td></tr>" +
          "<tr><td>Dabigatran</td><td>İdarusizumab 5 g IV (2 × 2,5 g)</td><td>Yoksa aPCC (serilerde 50 Ü/kg) ya da PCC; hemodiyaliz düzeyi düşürür, kesilince geri yükselebilir.</td></tr>" +
          "<tr><td>Rivaroksaban, apiksaban, edoksaban</td><td>4 faktörlü PCC (ya da aPCC)</td><td>Kılavuz metni hastaya özel tek bir doz vermiyor; sağlıklı gönüllülerde 37,5-50 IU/kg testleri düzeltti. Kurum protokolüne uy.</td></tr>" +
          "<tr><td>Fraksiyone olmayan heparin</td><td>Protamin IV, yavaş</td><td>10 dakikada en çok 50 mg; küçük dozları tekrarlamak yeğdir.</td></tr>" +
          "<tr><td>DMAH</td><td>Protamin IV</td><td>Etkiyi yalnız kısmen geri çevirir.</td></tr>" +
          "</tbody></table>" +
          "<p><b>Andeksanet alfa artık önerilmiyor:</b> iskemik inmeyi artırdı (%6,5'e karşı %1,5) ve Aralık 2025'te ABD pazarından çekildi.</p>" +
          "<p><b>Aktif kömür:</b> son DOAK dozu 2 saat içindeyse ek seçenek; emilimi apiksabanda 6, rivaroksabanda 8 saate kadar azalttı. Havayolu güvende değilse verme.</p>" },
      { h: "Antiplatelet, TXA ve trombosit", items: [
        "Aspirin kullanan ve ameliyat planlanmayan hastaya <b>trombosit verme</b>: işlevsel sonucu kötüleştirdi, hematom büyümesini azaltmadı. Acil kraniyotomiye gidiyorsa kararı nöroşirürjiyle ver.",
        "TXA, desmopressin ve rFVIIa rutin verilmez: işlevsel yarar göstermediler, rFVIIa arteriyel tromboz yapar."
      ] },
      { h: "Destek tedavisi ve kötüleşen hasta", items: [
        "<b>Havayolu:</b> GKS ≤8 ya da kötüleşen hastada entübasyonu düşün.",
        "<b>Kafa içi basınç:</b> herniasyon bulgusunda mannitol ya da hipertonik salin bolusu basıncı geçici düşürür ve cerrahiye köprü olur; profilaktik verilmez. <b>Steroid verilmez.</b> Hidrosefali bilinci bozuyorsa ventrikül drenajı (EVD) için nöroşirürjiyi çağır.",
        "<b>Nöbet:</b> nöbet varsa tedavi et. Nöbeti olmayana <b>profilaktik antiepileptik verme</b>.",
        "<b>Glukoz:</b> 40-60 mg/dL altını hemen düzelt; 180-200 mg/dL üstünü tedavi et. Sıkı kontrol hipoglisemi yapar.",
        "<b>Ateş:</b> yükselince ilaçla düşürmek makul.",
        "Ağızdan ilaç, su ya da yemek vermeden önce yutma testi."
      ] },
      { h: "Nöroşirürji ve sevk", items: [
        "<b>Sevk et ya da nöroşirürjiyi hemen çağır:</b> hidrosefali, ventrikül içi kanama, infratentoryal yerleşim ya da supratentoryal hacim ≥20 mL.",
        "<b>Serebellar kanama:</b> nörolojik kötüleşme, beyin sapı basısı, hidrosefali ya da hacim ≥15 mL varsa acil cerrahi boşaltma. Tek başına EVD yetmeyebilir.",
        "<b>Lober kanama, 30-80 mL, GKS 5-14, 80 yaş altı, öncesinde bağımsız:</b> 24-48 saat içinde minimal invaziv boşaltma işlevsel sonucu iyileştirir (güçlü öneri, yeni). Aramayı ertelersen bu süre kaçar.",
        "<b>Derin kanama</b> (bazal ganglion, talamus): boşaltmanın işlevsel yararı belirsiz, ama hacim ≥20 mL ise sevk yine makul.",
        "<b>Sevkten önce</b> havayolunu ve hemodinamiyi güvene al; tansiyon ve geri döndürme tedavisini başlat, alıcı merkeze bırakma."
      ] },
      { h: "Erken karar tuzağı", items: [
        "ICH skoru şiddeti anlatır; <b>tek başına tedaviyi sınırlama gerekçesi değildir</b>.",
        "Önceden yazılı isteği yoksa yeni DNAR kararı ve destek çekme <b>en az 48 saat</b> ertelenir. DNAR yalnız arrest için geçerlidir, diğer tedavileri kısıtlamaz."
      ] }
    ]
  }
});

  // 08-status.js
T({
  cats: [{ id: "noro", name: "Nöroloji", hint: "İnme, status epileptikus" }],
  card: {
    id: "status",
    title: "Konvülzif status epileptikus",
    cat: "noro",
    src: "SE16",
    checked: "22 Aralık 2026",
    tags: "status epileptikus nöbet konvülziyon benzodiazepin midazolam lorazepam diazepam fosfenitoin valproat levetirasetam fenobarbital propofol tiyamin glukoz",
    lead: "5 dakikayı geçen nöbet status kabul edilir. 5. dakikada tam doz benzodiazepin, 20. dakikada ikinci basamak tek doz, 40. dakikada anestezik doz ve sürekli EEG.",
    sections: [
      { h: "Tanım ve zaman çizelgesi", items: [
        "Klasik tanım 30 dakika; tedavi için 5 dakika kullanılır, çünkü 5 dakikayı geçen nöbet büyük olasılıkla uzar.",
        "<b>0-5 dk stabilizasyon</b>, <b>5-20 dk başlangıç tedavisi</b>, <b>20-40 dk ikinci basamak</b>, <b>40-60 dk üçüncü basamak</b>.",
        "Ağır veya yoğun bakım hastasında basamaklar hızlı geçilebilir, ikinci basamak atlanıp üçüncüye geçilebilir.",
        "Her basamakta nöbet durduysa ve hasta bazal durumuna döndüyse destek tedavisine geçilir."
      ]},
      { h: "0-5 dakika: stabilizasyon", items: [
        "Havayolu, solunum, dolaşım ve nörolojik muayene; nöbet başlangıç zamanı kaydedilir.",
        "Oksijen verilir, gerekirse entübasyon düşünülür; EKG monitörü bağlanır.",
        "Parmak ucu glukoz <60 mg/dL ise erişkinde <b>önce 100 mg IV tiyamin, sonra 50 mL %50 dekstroz</b>; çocukta ≥2 yaş 2 mL/kg %25, <2 yaş 4 mL/kg %12,5 dekstroz.",
        "Damar yolu; elektrolit, hemogram, toksikoloji ve gerekiyorsa antiepileptik düzeyi."
      ]},
      { h: "5-20 dakika: benzodiazepin", items: [
        "<b>IM midazolam</b> 10 mg (>40 kg) veya 5 mg (13-40 kg), tek doz.",
        "<b>IV lorazepam</b> 0,1 mg/kg (en çok 4 mg/doz), bir kez tekrarlanabilir.",
        "<b>IV diazepam</b> 0,15-0,2 mg/kg (en çok 10 mg/doz), bir kez tekrarlanabilir.",
        "Damar yolu yoksa IM midazolam IV lorazepamdan daha etkili bulundu.",
        "Bunlar yoksa: IV fenobarbital 15 mg/kg, rektal diazepam 0,2-0,5 mg/kg (en çok 20 mg), intranazal veya bukkal midazolam.",
        "Doz bölünmeden tam verilir; yalnız IV lorazepam ve diazepam bir kez tekrarlanır.",
        "Tedavi edilmeyen status, benzodiazepinden daha çok solunum sorununa yol açar."
      ]},
      { h: "20-40 dakika: ikinci basamak (tek doz)", items: [
        "Birbirine üstünlüğü kanıtlanmış seçenek yok; biri seçilir, tek doz verilir.",
        "<b>Fosfenitoin</b> 20 mg FE/kg (en çok 1500 mg FE).",
        "<b>Valproik asit</b> 40 mg/kg (en çok 3000 mg).",
        "<b>Levetirasetam</b> 60 mg/kg (en çok 4500 mg).",
        "Hiçbiri yoksa IV fenobarbital 15 mg/kg.",
        "İkisi de varsa tolerabilite nedeniyle fosfenitoin fenitoine tercih edilir; fenitoin kabul edilebilir alternatif.",
        "Çocukta valproat fenobarbitale benzer etkili, yan etkisi daha az."
      ]},
      { h: "40-60 dakika: üçüncü basamak", items: [
        "Kanıta dayalı tercih yok: ikinci basamağı tekrarlamak ya da anestezik dozda tiyopental, midazolam, pentobarbital veya propofol.",
        "Anestezik tedavi sürekli EEG izlemiyle yapılır.",
        "Erişkinde ikinci tedavi ilkinden daha az, üçüncüsü belirgin olarak daha az etkilidir: ilk dozu doğru ve zamanında vermek kritik."
      ]}
    ]
  },
  sorular: [
    { id: "se1", card: "status", stem: "Evde başlayan ve 7 dakikadır süren jeneralize tonik-klonik nöbet; paramedikte damar yolu yok, hasta 70 kg. En uygun ilk ilaç hangisidir?",
      opts: ["Rektal diazepam 5 mg", "IM midazolam 10 mg", "IM lorazepam 4 mg", "IM fenitoin", "Damar yolu açılana kadar bekle"], ans: 1,
      exp: "RAMPART çalışmasında damar yolu olmayan hastada IM midazolam (40 kg üstünde 10 mg) IV lorazepamdan daha etkili bulundu. Fenitoin IM verilmez; damar yolunu beklemek nöbeti uzatır." },
    { id: "se2", card: "status", stem: "25 kg çocukta IM midazolam dozu hangisidir?",
      opts: ["10 mg", "5 mg", "2,5 mg", "0,5 mg/kg", "1 mg"], ans: 1,
      exp: "Algoritmada IM midazolam 40 kg üstünde 10 mg, 13-40 kg arasında 5 mg, tek doz olarak verilir." },
    { id: "se3", card: "status", stem: "Status tedavisinde hangi benzodiazepin bir kez tam dozda tekrarlanabilir?",
      opts: ["IM midazolam", "Rektal diazepam", "IV lorazepam ve IV diazepam", "Bukkal midazolam", "Hiçbiri tekrarlanmaz"], ans: 2,
      exp: "Başlangıç tedavisi bölünmeden tam doz verilir ve tekrarlanmaz; istisna IV lorazepam ve IV diazepamdır, bunlar bir kez tam dozda tekrarlanabilir." },
    { id: "se4", card: "status", stem: "Nöbetle gelen alkol bağımlısı erişkinde parmak ucu glukoz 45 mg/dL. Doğru sıra hangisidir?",
      opts: ["Yalnız %50 dekstroz 50 mL", "100 mg IV tiyamin, ardından 50 mL %50 dekstroz", "Önce lorazepam, glukoz sonra", "Glukagon IM", "%5 dekstroz infüzyonu"], ans: 1,
      exp: "Stabilizasyon basamağında glukoz <60 mg/dL ise erişkinde önce 100 mg IV tiyamin, sonra 50 mL %50 dekstroz verilir." },
    { id: "se5", card: "status", stem: "18 aylık nöbetli çocukta glukoz 40 mg/dL. Verilecek dekstroz hangisidir?",
      opts: ["2 mL/kg %25 dekstroz", "4 mL/kg %12,5 dekstroz", "1 mL/kg %50 dekstroz", "10 mL/kg %5 dekstroz", "5 mL/kg %10 dekstroz bolus yok"], ans: 1,
      exp: "Algoritmaya göre 2 yaş ve üstünde 2 mL/kg %25, 2 yaş altında 4 mL/kg %12,5 dekstroz verilir." },
    { id: "se6", card: "status", stem: "İki doz IV lorazepama rağmen nöbet 22. dakikada sürüyor. 60 kg hasta için uygun ikinci basamak hangisidir?",
      opts: ["Üçüncü doz lorazepam", "Levetirasetam 60 mg/kg (3600 mg) tek doz", "Levetirasetam 500 mg", "Valproat 10 mg/kg", "Hemen propofol infüzyonu"], ans: 1,
      exp: "20-40. dakikada ikinci basamak tek, tam doz verilir: levetirasetam 60 mg/kg (en çok 4500 mg), valproat 40 mg/kg (en çok 3000 mg) veya fosfenitoin 20 mg FE/kg (en çok 1500 mg FE). Benzodiazepin üçüncü kez verilmez." },
    { id: "se7", card: "status", stem: "100 kg hastada valproik asit yükleme dozu hangisidir?",
      opts: ["4000 mg", "3000 mg", "2000 mg", "1500 mg", "4500 mg"], ans: 1,
      exp: "Valproik asit 40 mg/kg, en çok 3000 mg: 100 kg için hesap 4000 mg ama tavan 3000 mg'dır." },
    { id: "se8", card: "status", stem: "90 kg hastaya fosfenitoin verilecek. Doğru doz hangisidir?",
      opts: ["1800 mg FE", "1500 mg FE", "900 mg FE", "20 mg/kg fenitoin değil, 10 mg FE/kg", "3000 mg FE"], ans: 1,
      exp: "Fosfenitoin 20 mg FE/kg, en çok 1500 mg FE. 90 kg için hesap 1800 mg FE olsa da tavan 1500 mg FE'dir." },
    { id: "se9", card: "status", stem: "İkinci basamak ilaçların karşılaştırması için kılavuz ne söyler?",
      opts: ["Levetirasetam açıkça üstündür", "Fenitoin ilk seçenektir", "Birbirine üstünlüğü kanıtlanmış seçenek yoktur", "Valproat çocukta kontrendikedir", "Fenobarbital ilk tercihtir"], ans: 2,
      exp: "Fosfenitoin, valproik asit ve levetirasetam arasında üstünlük gösteren kanıt yoktur; biri seçilip tek doz verilir. Fenobarbital ancak bunlar yoksa alternatiftir." },
    { id: "se10", card: "status", stem: "Fenobarbitalin başlangıç tedavisinde ilk seçenek olarak önerilmemesinin nedeni hangisidir?",
      opts: ["Etkisiz olması", "Daha yavaş uygulanması", "Çocukta kontrendike olması", "Daha fazla solunum depresyonu", "IM verilememesi"], ans: 1,
      exp: "IV fenobarbital başlangıç tedavisi olarak etkin ve iyi tolere edilir; ancak benzodiazepinlere göre daha yavaş uygulandığı için ilk seçenek değil alternatif konumundadır." },
    { id: "se11", card: "status", stem: "Status epileptikusta benzodiazepin ve solunum depresyonu hakkında hangisi doğrudur?",
      opts: ["Benzodiazepin alanlarda solunum depresyonu plaseboya göre daha fazla", "Benzodiazepin alanlarda solunum depresyonu plaseboya göre daha az", "Solunum riski nedeniyle doz yarıya bölünmeli", "Benzodiazepin sonrası rutin entübasyon gerekir", "Fenobarbital daha güvenlidir"], ans: 1,
      exp: "Hastane öncesi RCT'de solunum ve dolaşım olayları benzodiazepin kollarında plasebodan daha azdı: solunum sorunları büyük ölçüde tedavi edilmeyen statusun sonucudur. Doz bölmek etkinliği azaltır." },
    { id: "se12", card: "status", stem: "Hangi başlangıç tedavisi seçeneği 'mevcut değilse' grubundadır (birinci basamak değil)?",
      opts: ["IV lorazepam", "IV diazepam", "IM midazolam", "Rektal diazepam", "Üçü de birinci basamak"], ans: 3,
      exp: "Birinci tercih üç eşdeğer seçenektir: IM midazolam, IV lorazepam, IV diazepam. Bunlar yoksa IV fenobarbital, rektal diazepam, intranazal veya bukkal midazolam kullanılır." },
    { id: "se13", card: "status", stem: "Nöbet 40. dakikayı geçti, iki basamak tedavi başarısız. Hangisi doğrudur?",
      opts: ["Üçüncü kez benzodiazepin", "İkinci basamağı tekrarlamak veya EEG izlemli anestezik doz (midazolam, propofol, tiyopental, pentobarbital)", "Bekleyip izlemek", "Yalnız fenitoin infüzyonu", "Magnezyum sülfat"], ans: 1,
      exp: "Üçüncü basamakta kanıta dayalı tercih yoktur; ikinci basamağın tekrarı ya da anestezik dozda ajanlar sürekli EEG izlemiyle kullanılır." },
    { id: "se14", card: "status", stem: "Erişkinde ardışık tedavilerin etkinliği hakkında hangisi doğrudur?",
      opts: ["Üç basamak eşit etkilidir", "İkinci tedavi ilkinden az, üçüncü belirgin olarak az etkilidir", "İkinci tedavi en etkilisidir", "Üçüncü basamak her zaman nöbeti durdurur", "Etkinlik ilaca değil yaşa bağlıdır"], ans: 1,
      exp: "Erişkinde ikinci tedavi ilkinden daha az, üçüncü tedavi ise belirgin olarak daha az etkilidir. Bu nedenle ilk benzodiazepini zamanında ve tam dozda vermek en kritik adımdır." },
    { id: "se15", card: "status", stem: "VA status çalışmasında başlangıç tedavisinde tek anlamlı ikili karşılaştırma hangisiydi?",
      opts: ["Diazepam lorazepamdan üstün", "Lorazepam fenitoinden üstün", "Fenobarbital lorazepamdan üstün", "Fenitoin diazepamdan üstün", "Hiçbir fark yok"], ans: 1,
      exp: "Belirgin statusta önceden belirlenen anlamlılığa ulaşan tek ikili karşılaştırma lorazepamın fenitoine üstünlüğüydü; fenitoin tek başına ilk tedavi değildir." },
    { id: "se16", card: "status", stem: "Çocukta ikinci basamakta valproat ile fenobarbital karşılaştırmasının sonucu hangisidir?",
      opts: ["Fenobarbital daha etkili ve güvenli", "Benzer etkinlik, valproatta yan etki daha az", "Valproat çocukta kontrendike", "Fenobarbital daha hızlı", "İkisi de etkisiz"], ans: 1,
      exp: "Sınıf II çalışmada etkinlik benzerdi (%90'a %77, fark anlamsız) ama klinik olarak önemli yan etki valproat kolunda belirgin olarak daha azdı (%24'e %74)." },
    { id: "se17", card: "status", stem: "Fenitoin ile fosfenitoin arasındaki tercih için hangisi doğrudur?",
      opts: ["Fenitoin daha etkilidir", "İkisi de varsa tolerabilite nedeniyle fosfenitoin; fenitoin kabul edilebilir alternatif", "Fosfenitoin yalnız çocukta", "Fenitoin IM tercih edilir", "Fosfenitoin kontrendikedir"], ans: 1,
      exp: "İkisi de mevcutsa tolerabilite nedeniyle fosfenitoin tercih edilir; fenitoin kabul edilebilir bir alternatiftir." },
    { id: "se18", card: "status", stem: "Status epileptikusun tedavi amaçlı 5 dakika tanımının dayanağı hangisidir?",
      opts: ["5 dakikada kalıcı nöron hasarı başlar", "5 dakikayı geçen nöbet büyük olasılıkla uzar", "EEG 5 dakikada normale döner", "Benzodiazepinler 5 dakikadan sonra etkisizdir", "ILAE 30 dakikayı kaldırdı"], ans: 1,
      exp: "Kalıcı hasarla ilişkili süre klasik 30 dakikadır. Nöbetlerin çoğu kısa sürer ve 5 dakikayı geçen nöbet büyük olasılıkla uzayacağı için tedavi protokolleri 5 dakikayı kullanır." },
    { id: "se19", card: "status", stem: "Çocukta IV lorazepam ile IV diazepam karşılaştırılan sınıf I çalışmanın sonucu hangisidir?",
      opts: ["Lorazepam belirgin üstün", "Etkinlik farkı yok; lorazepamda sedasyon daha fazla", "Diazepam daha az solunum depresyonu yapar", "Diazepam daha etkili", "Lorazepam daha az sedasyon yapar"], ans: 1,
      exp: "Etkinlik iki kolda yaklaşık %72'ydi ve fark yoktu; yardımlı ventilasyon oranı benzerdi, sedasyon lorazepam kolunda daha sıktı." },
    { id: "se20", card: "status", stem: "Fenobarbital ikinci basamakta ne zaman seçilir?",
      opts: ["Her zaman ilk tercih", "Fosfenitoin, valproat ve levetirasetamın hiçbiri yoksa", "Yalnız erişkinde", "Benzodiazepinle aynı anda", "Yalnız 40. dakikadan sonra"], ans: 1,
      exp: "Yan etkileri nedeniyle IV fenobarbital (15 mg/kg) ikinci basamakta yalnız önerilen üç ilaçtan hiçbiri mevcut değilse alternatiftir." }
  ]
});

  // 09-dka.js
T({
  cats: [{ id: "endokrin", name: "Endokrin", hint: "DKA, HHS" }],
  card: {
    id: "dka",
    title: "Diyabetik ketoasidoz",
    cat: "endokrin",
    src: "DKA24",
    checked: "22 Aralık 2026",
    tags: "dka diyabetik ketoasidoz bhb keton insülin friii potasyum sıvı öglisemik sglt2 serebral ödem çocuk ispad jbds bikarbonat rezolüsyon",
    lead: "Tanı ve takip artık kan BHB ile. Önce sıvı, K+ 3,5 altındaysa insülinden önce potasyum; insülin 0,1 Ü/kg/saat sabit hız, glukoz 250 altına inince dekstroz ekle ve hızı 0,05'e düşür.",
    sections: [
      { h: "Tanı ve şiddet", items: [
        "Üçlü: glukoz >200 mg/dL veya bilinen diyabet, <b>kan BHB >3 mmol/L</b> (ölçülemiyorsa idrar ketonu ≥2+), pH <7,3 ve/veya HCO3 <18.",
        "Anyon açığı artık birincil tanı ve şiddet ölçütü değil.",
        "<b>Hafif:</b> pH >7,25, HCO3 ≥15, bilinç normal: serviste, uygunsa subkutan insülinle yönetilebilir.",
        "<b>Orta:</b> pH 7,00-7,25, HCO3 10-15. <b>Ağır:</b> BHB >6, pH <7,00, HCO3 <10 veya bilinç değişikliği: yoğun bakım.",
        "İdrar ketonu yalnız asetoasetatı ölçer: başta ketozu az, iyileşirken fazla gösterir; takipte yanıltır.",
        "<b>Öglisemik DKA:</b> SGLT2 inhibitörü, gebelik, açlıkta glukoz normal olabilir; ilaç derhal kesilir."
      ]},
      { h: "Tetikleyici ve ilk değerlendirme", items: [
        "Enfeksiyon en sık; insülin atlama veya pompa arızası, yeni tanı tip 1, MI/inme, ilaçlar (SGLT2i, steroid, antipsikotik), pankreatit, gebelik.",
        "Her hastada EKG, hemogram, idrar ve gerekirse akciğer grafisi.",
        "Kussmaul solunumu asidoza solunumsal yanıttır. Karın ağrısı cerrahi karınla karışabilir: asidoz düzeldiği halde sürerse cerrahi neden aranır."
      ]},
      { h: "Sıvı (erişkin, 70 kg örnek)", items: [
        "SKB <90: 500 mL %0,9 NaCl 10-15 dakikada, gerekirse tekrar; düzelmezse yoğun bakım.",
        "Sonra 1 L/1 saat, 1 L/2 saat, 1 L/2 saat, 1 L/4 saat, 1 L/6 saat; ikinci litreden itibaren KCl eklenir.",
        "Genç erişkin, yaşlı, gebe, kalp veya böbrek yetmezliğinde daha yavaş.",
        "Glukoz <250 mg/dL (14 mmol/L) olunca %10 dekstroz 125 mL/saat eklenir.",
        "Çok miktarda salin hiperkloremik asidoz yapabilir; tedaviyi değiştirmez."
      ]},
      { h: "İnsülin", items: [
        "<b>Sabit hızlı IV infüzyon 0,1 Ü/kg/saat</b>, tip 1 veya 2 fark etmez; rutin bolus gerekmez, kayan ölçek önerilmez.",
        "Hasta bazal insülin (glargin, detemir) kullanıyorsa kesilmez, olağan dozunda sürer.",
        "Glukoz <250 mg/dL: dekstroz eklenir, hız 0,05 Ü/kg/saate düşürülür; hipoglisemi ve hipokalemi azalır.",
        "Keton saatte 0,5 mmol/L'den, glukoz saatte 3 mmol/L'den az düşüyorsa hız artırılır.",
        "Glukoz normale döndü diye insülin kesilmez: hedef keton ve asidozun düzelmesi."
      ]},
      { h: "Potasyum ve diğerleri", items: [
        "<b>K+ >5,5:</b> eklenmez, sık ölçülür. <b>3,5-5,5:</b> her litreye 40 mmol KCl. <b><3,5:</b> uzman, yoğun potasyum ve insülin geciktirilir.",
        "Toplam vücut potasyumu düşüktür; asidoz serum K+'yı yüksek gösterir, insülin hızla düşürür. Hipokalemi en tehlikeli komplikasyondur.",
        "Bikarbonat pH >6,9'da faydasız; paradoks santral asidoz ve hipokalemi yapabilir.",
        "Rutin fosfat faydasız; yalnız kalp yetmezliği, anemi, solunum depresyonu veya çok düşük fosfatta.",
        "İzlem: saatlik glukoz ve keton; kan gazı 60. dk ve 2. saatte; elektrolit 2, 6, 12 ve 24. saatte."
      ]},
      { h: "Düzelme ve geçiş", items: [
        "<b>Düzelme:</b> BHB <0,6 mmol/L ve venöz pH >7,3 (JBDS'de veya HCO3 >18); glukozun normal olması şart değil.",
        "Hasta ağızdan alabiliyorsa subkutan insüline geçilir; IV insülin <b>SC dozdan 1-2 saat sonra</b> kesilir. Erken kesmek ketoasidozu geri getirir.",
        "SGLT2i ilişkili DKA'da ilaç rutin olarak yeniden başlanmaz; tip 1'de kullanılmaz.",
        "Taburculuk istisnadır; tetikleyici, eğitim ve insülin planı netleşmeden gönderilmez."
      ]},
      { h: "Çocukta DKA", items: [
        "Şok yoksa %0,9 NaCl 10-20 mL/kg 1-2 saatte; şokta 10 mL/kg artışlarla en çok 40 mL/kg; kalan açık 36-48 saatte.",
        "İnsülin sıvıdan <b>yaklaşık 1 saat sonra</b>, 0,05-0,1 Ü/kg/saat; <b>bolus yapılmaz</b>.",
        "Glukoz 150-250 mg/dL'de tutulacak şekilde dekstroz eklenir; asidoz düzelene kadar insülin hızı genelde değişmez.",
        "PECARN: sıvı hızı ve NaCl içeriği nörolojik sonucu değiştirmedi."
      ]},
      { h: "Serebral ödem", items: [
        "Çocuk DKA'sının %0,3-1'inde, ama DKA ölümlerinin %25-50'sinden sorumlu.",
        "Risk: <5 yaş, yeni tanı, pH <7,1, pCO2 <21, BUN >20, uzun semptom süresi.",
        "Uyarı: tedavi sonrası yeni baş ağrısı, bilinç azalması, düzeldikten sonra tekrarlayan kusma, bradikardi + hipertansiyon, fokal defisit.",
        "<b>Görüntüleme beklenmeden</b> %3 salin 2,5-5 mL/kg veya mannitol 0,5-1 g/kg; sıvı yarı idame hızına, baş 30°.",
        "Entübasyondan mümkünse kaçınılır: PaCO2'nin hızla yükselmesi kafa içi basıncı artırır."
      ]}
    ]
  },
  sorular: [
    { id: "dk1", card: "dka", stem: "Empagliflozin kullanan tip 2 diyabetli hasta bulantı, kusma ve karın ağrısıyla geliyor. Glukoz 160 mg/dL, pH 7,18, HCO3 11, BHB 4,8 mmol/L. Hangisi doğrudur?",
      opts: ["Glukoz düşük olduğu için DKA dışlanır", "Öglisemik DKA; SGLT2 inhibitörü kesilir, dekstrozla birlikte insülin başlanır", "Yalnız sıvı yeterli, insülin gerekmez", "Laktik asidoz, metformin kesilir", "Alkolik ketoasidoz"], ans: 1,
      exp: "SGLT2 inhibitörü kullanan hastada glukoz normal ya da hafif yüksek olsa bile DKA olabilir. Keton ve asidoz varsa öglisemik DKA olarak tedavi edilir, ilaç derhal kesilir; ketoz insülinle çözülür, hipoglisemiyi önlemek için dekstroz gerekir." },
    { id: "dk2", card: "dka", stem: "DKA'lı hastada başlangıç K+ 3,1 mmol/L. Doğru yaklaşım hangisidir?",
      opts: ["Hemen 0,1 Ü/kg/saat insülin", "Potasyum replasmanı başlanır, K+ 3,5'in üstüne çıkınca insülin eklenir", "Potasyum yalnız insülinden sonra", "Bikarbonat ver", "K+ normal sayılır, tedavi değişmez"], ans: 1,
      exp: "İnsülin potasyumu hücre içine sokarak serum düzeyini hızla düşürür. Başlangıç K+ <3,5 ise önce potasyum verilir, uzman değerlendirir ve insülin K+ 3,5'in üstüne çıkınca başlanır." },
    { id: "dk3", card: "dka", stem: "DKA tedavisinde 4. saatte glukoz 230 mg/dL, BHB 2,4 mmol/L, pH 7,24. Doğru adım hangisidir?",
      opts: ["İnsülini kes, SC'ye geç", "%10 dekstroz ekle, insülini 0,05 Ü/kg/saate düşürmeyi düşün", "İnsülini 0,2'ye çıkar", "Sıvıyı durdur", "Bikarbonat ver"], ans: 1,
      exp: "Glukoz 250 mg/dL'nin altına inince %10 dekstroz (125 mL/saat) eklenir ve sabit hız 0,05 Ü/kg/saate düşürülmesi düşünülür. Keton ve asidoz sürdüğü için insülin kesilmez." },
    { id: "dk4", card: "dka", stem: "2024 konsensüsüne göre DKA düzelme ölçütü hangisidir?",
      opts: ["Glukoz <200 ve anyon açığı <12", "BHB <0,6 mmol/L ve venöz pH >7,3", "İdrarda keton negatif", "Glukoz <150 mg/dL", "HCO3 >15 tek başına"], ans: 1,
      exp: "Yeni ölçüt BHB <0,6 mmol/L ve venöz pH >7,3'tür; glukozun normale dönmesi şart değildir. Eski glukoz ve anyon açığı temelli ölçüt yerini bırakmıştır." },
    { id: "dk5", card: "dka", stem: "DKA'sı düzelen, yemek yiyebilen hastada SC insüline geçerken IV infüzyon ne zaman kesilir?",
      opts: ["SC insülinle aynı anda", "SC kısa etkili insülinden 1-2 saat sonra", "SC insülinden 6 saat sonra", "SC insülinden 30 dakika önce", "Glukoz normale dönünce"], ans: 1,
      exp: "IV insülin, SC insülin etki göstermeye başlamadan kesilirse ketoasidoz geri döner; bu yüzden SC kısa etkili dozdan 1-2 saat sonra kesilir." },
    { id: "dk6", card: "dka", stem: "Glargin kullanan tip 1 diyabetli hasta DKA ile yatırıldı. Bazal insülin için doğru yaklaşım hangisidir?",
      opts: ["IV insülin sürdükçe kesilir", "Olağan dozunda ve saatinde sürdürülür", "Doz iki katına çıkarılır", "Yalnız düzelme sonrası başlanır", "IV insülinle aynı anda bolus yapılır"], ans: 1,
      exp: "Bazal analog insülin DKA tedavisi sırasında kesilmez, olağan dozunda sürer; IV insülin kesildiğinde rebound hiperglisemi ve ketozu önler." },
    { id: "dk7", card: "dka", stem: "DKA'da başlangıç K+ 4,6 mmol/L. Potasyum için doğru yaklaşım hangisidir?",
      opts: ["Replasman gerekmez", "Her litre sıvıya 40 mmol KCl", "Her litreye 10 mmol KCl", "Santral yoldan yoğun KCl", "Yalnız oral potasyum"], ans: 1,
      exp: "Serum K+ 3,5-5,5 arasında her litre sıvıya 40 mmol KCl eklenir; >5,5'te eklenmez ama sık ölçülür, <3,5'te uzman değerlendirmesi gerekir." },
    { id: "dk8", card: "dka", stem: "pH 7,02, HCO3 6 olan DKA hastasında bikarbonat için hangisi doğrudur?",
      opts: ["pH <7,1 olduğu için rutin verilir", "pH >6,9'da faydası yok, verilmez", "Hipokalemiyi düzeltir", "Serebral ödemi önler", "Yalnız çocukta verilir"], ans: 1,
      exp: "pH >6,9 olan hastada bikarbonatın faydası yoktur. Paradoks santral sinir sistemi asidozu ve hipokalemiyi kötüleştirebilir; daha ağır asidozda bile kanıt zayıftır." },
    { id: "dk9", card: "dka", stem: "2024 konsensüsüne göre ağır DKA'yı tanımlayan bulgu hangisidir?",
      opts: ["pH 7,20", "HCO3 13", "BHB 4 mmol/L", "Bilinç değişikliği", "Anyon açığı 14"], ans: 3,
      exp: "Ağır DKA: BHB >6 mmol/L, pH <7,00, HCO3 <10 veya bilinç değişikliği. pH 7,20 ve HCO3 13 orta şiddettir; anyon açığı artık şiddet ölçütü değildir." },
    { id: "dk10", card: "dka", stem: "pH 7,28, HCO3 16, BHB 4 mmol/L, bilinci açık ve oral alabilen DKA hastası için 2024'ün getirdiği yenilik hangisidir?",
      opts: ["Rutin yoğun bakım yatışı", "Uygunsa serviste subkutan insülinle yönetilebilir", "Acilden taburcu", "Yalnız oral sıvı", "Bikarbonat infüzyonu"], ans: 1,
      exp: "Hafif ve komplike olmayan orta DKA, klinik uygunsa yoğun bakım yerine serviste veya gözlemde, hatta subkutan insülinle yönetilebilir. Taburculuk yine istisnadır." },
    { id: "dk11", card: "dka", stem: "DKA'da idrar keton testiyle tedavi yanıtını izlemek neden yanıltıcıdır?",
      opts: ["BHB'yi fazla ölçer", "Yalnız asetoasetatı ölçer; tedavide BHB asetoasetata dönüştüğü için ketozu olduğundan fazla gösterir", "İdrar ketonu hiç oluşmaz", "Dekstroz testi bozar", "İnsülin testi negatifleştirir"], ans: 1,
      exp: "Nitroprussid testi asetoasetatı ölçer. DKA'da BHB/asetoasetat oranı 10:1'e kadar çıkar; tedavide BHB asetoasetata oksitlenir, idrar testi iyileşme sırasında yanlış yüksek kalır." },
    { id: "dk12", card: "dka", stem: "70 kg erişkinde SKB 82 mmHg ile gelen DKA'da ilk sıvı hangisidir?",
      opts: ["1 L %0,9 NaCl 1 saatte", "500 mL %0,9 NaCl 10-15 dakikada, gerekirse tekrar", "20 mL/kg %0,45 NaCl", "%5 dekstroz", "Albümin"], ans: 1,
      exp: "SKB <90 ise 500 mL %0,9 NaCl 10-15 dakikada verilir ve SKB 90'ın üstüne çıkana kadar tekrarlanabilir; düzelmezse yoğun bakım çağrılır." },
    { id: "dk13", card: "dka", stem: "Pediatrik DKA'da insülin için hangisi doğrudur?",
      opts: ["Sıvıyla aynı anda 0,1 Ü/kg bolus", "Sıvı başladıktan yaklaşık 1 saat sonra infüzyon, bolus yok", "Yalnız SC insülin", "0,2 Ü/kg/saat", "Glukoz normale dönünce durdurulur"], ans: 1,
      exp: "ISPAD 2022: infüzyon sıvıdan yaklaşık 1 saat sonra 0,05-0,1 Ü/kg/saat başlanır; IV veya IM bolus verilmez çünkü serebral ödem riskini teorik olarak artırabilir." },
    { id: "dk14", card: "dka", stem: "6 yaşında DKA'lı çocukta tedavinin 4. saatinde yeni baş ağrısı, uykuya eğilim, kalp hızı 58 ve KB 135/85 gelişiyor. İlk adım hangisidir?",
      opts: ["Acil BT çekip sonucu beklemek", "Görüntüleme beklemeden %3 salin veya mannitol", "Sıvı hızını iki katına çıkarmak", "Hemen entübe edip hiperventile etmek", "İnsülin bolusu"], ans: 1,
      exp: "Uyarı bulgusu varsa serebral ödem varsayılır ve görüntüleme beklenmeden %3 salin 2,5-5 mL/kg veya mannitol 0,5-1 g/kg verilir; sıvı yarı idame hızına indirilir, baş 30° kaldırılır. BT ancak stabilizasyondan sonra." },
    { id: "dk15", card: "dka", stem: "Serebral ödemli DKA çocuğunda entübasyondan mümkünse kaçınılmasının nedeni hangisidir?",
      opts: ["Aspirasyon riski düşük olduğu için", "Kompansatuar hipokapni kaybolup PaCO2 hızla yükselince kafa içi basınç artar", "Sedasyon ilaçları hipoglisemi yapar", "Larinks ödemi", "Ventilatör hiperkalemi yapar"], ans: 1,
      exp: "DKA'da önceden var olan kompansatuar hipokapni iyi tolere edilir; entübasyon sırasında PaCO2'nin hızla yükselmesi serebral vazodilatasyona ve kafa içi basıncın daha da artmasına yol açar." },
    { id: "dk16", card: "dka", stem: "Pediatrik DKA'da serebral ödem için risk faktörü olmayan hangisidir?",
      opts: ["5 yaş altı", "Yeni tanı tip 1 diyabet", "pCO2 <21 mmHg", "BUN >20 mg/dL", "Başlangıç glukozunun 300 mg/dL olması"], ans: 4,
      exp: "Tanımlanan risk faktörleri 5 yaş altı, yeni tanı, pH <7,1, pCO2 <21, BUN >20, ağır DKA ve uzun semptom süresidir; tek başına orta düzey glukoz yüksekliği bunlar arasında değildir." },
    { id: "dk17", card: "dka", stem: "PECARN DKA sıvı çalışmasının bulgusu hangisidir?",
      opts: ["Yavaş sıvı serebral ödemi belirgin azalttı", "Sıvı hızı ve NaCl içeriği nörolojik sonucu değiştirmedi", "%0,45 NaCl daha güvenli", "Hızlı sıvı mortaliteyi artırdı", "Bolus sıvı kontrendike"], ans: 1,
      exp: "1300'den fazla pediatrik epizotta ne sıvı hızı ne de %0,9-%0,45 NaCl farkı nörolojik sonucu anlamlı değiştirdi; yavaş sıvının serebral ödemi önlediği varsayımı sorgulanır hale geldi." },
    { id: "dk18", card: "dka", stem: "DKA tedavisinde 3. saatte ketonlar saatte 0,3 mmol/L düşüyor, glukoz 420 mg/dL'de. Doğru adım hangisidir?",
      opts: ["İnsülin hızı artırılır", "İnsülin azaltılır", "Dekstroz eklenir", "Bikarbonat verilir", "Değişiklik gerekmez"], ans: 0,
      exp: "Beklenen düşüş keton için saatte en az 0,5 mmol/L, glukoz için saatte 3 mmol/L'dir. Yanıt yetersizse sabit hızlı infüzyon artırılır, azaltılmaz." },
    { id: "dk19", card: "dka", stem: "DKA'da rutin fosfat replasmanı için hangisi doğrudur?",
      opts: ["Her hastaya verilir", "Sonuca faydası gösterilmedi; yalnız kalp yetmezliği, anemi, solunum depresyonu veya çok düşük fosfatta", "Hipokalsemiyi önler", "Yalnız çocukta verilir", "İnsülin yerine geçer"], ans: 1,
      exp: "Rutin fosfat replasmanının sonuca faydası gösterilmemiştir; kardiyak disfonksiyon, anemi, solunum depresyonu veya fosfat <0,32 mmol/L gibi özel durumlarda düşünülür." },
    { id: "dk20", card: "dka", stem: "Büyük hacim %0,9 NaCl alan DKA hastasında keton 0,4 mmol/L, pH 7,31, ama HCO3 17 ve klor yüksek. Yorum hangisidir?",
      opts: ["DKA sürüyor, insülin artırılır", "Hiperkloremik anyon açığı normal asidoz; ketoasidoz düzelmiş, tedaviyi değiştirmez", "Laktik asidoz", "Bikarbonat endikasyonu", "Böbrek yetmezliği"], ans: 1,
      exp: "Büyük hacim salin hiperkloremik, anyon açığı normal asidoz yapabilir; keton düzelmişken HCO3 düşük kalabilir. Klinik önemi sınırlıdır, kendiliğinden düzelir." }
  ]
});

  // 10-travma.js
T({
  cats: [{ id: "travma", name: "Travma", hint: "ATLS, hemorajik şok" }],
  card: {
    id: "travma",
    title: "Çoklu travma: birincil bakı (ATLS 11)",
    cat: "travma",
    src: "ATLS11",
    checked: "22 Aralık 2026",
    tags: "travma atls xabcde turnike masif transfüzyon txa izin verilen hipotansiyon pelvik binder tansiyon pnömotoraks hemotoraks fast kompartman açık kırık gustilo pediatrik gebe yaşlı",
    lead: "Önce ölümcül dış kanama (x), sonra ABCDE. Kristaloid yalnız köprü; erken masif transfüzyon 1:1:1 ve 3 saat içinde TXA. Sistolik düşüklük şokun geç bulgusudur.",
    sections: [
      { h: "xABCDE", items: [
        "<b>x:</b> yalnız hayatı tehdit eden dış kanama varsa havayolundan önce ele alınır: doğrudan bası, hemostatik gazlı bezle paketleme, turnike. Turnike hastanede de ilk basamak seçenek.",
        "<b>A:</b> havayolu servikal koruma ile birlikte. Kafa tabanı veya orta yüz kırığında nazofaringeal havayolu kullanılmaz.",
        "<b>B:</b> nabız oksimetresi parsiyel basınç ölçmez; karbonmonoksitte yanlış normal gösterebilir.",
        "<b>C:</b> PEA'da tamponad, tansiyon pnömotoraks, derin hipovolemi düşünülür. Kısa ve geniş kateter; olmazsa humerus veya tibiadan İO.",
        "<b>E:</b> tamamen soyulur ama ısıtılır: hipotermi, koagülopati ve asidoz ölümcül üçlüdür.",
        "İkincil bakı ancak birincil bakı bitip hasta stabil olduğunda ya da resüsitasyona yanıt verdiğinde başlar; her kötüleşmede birincil bakıya dönülür."
      ]},
      { h: "Hasar kontrol resüsitasyonu", items: [
        "<b>İzin verilen hipotansiyon:</b> kanama kontrol edilene kadar KB normale zorlanmaz; büyük hacim sıvı pıhtıyı bozar ve dilüsyonel koagülopati yapar.",
        "Kristaloid ilk resüsitasyon sıvısı değil, kana kadar köprüdür.",
        "Masif transfüzyon erken başlatılır: eritrosit:plazma:trombosit 1:1:1 ya da düşük titreli O grubu tam kan. O grubu ürün çocuk doğurma potansiyeli olan hastada Rh negatif, diğerlerinde Rh pozitif seçilir.",
        "<b>TXA:</b> yaralanmadan sonra 3 saat içinde 1 g bolus + 1 g infüzyon; kafa travmasında 2 g bolus desteklenir.",
        "Sistolik KB şokun geç bulgusudur; taşikardi, taşipne, kapiller dolum gecikmesi ve anksiyete daha erken uyarır.",
        "Yeterli perfüzyon: idrar erişkinde ≥0,5 mL/kg/saat, çocukta 1-2 mL/kg/saat; laktat ve baz açığı izlenir."
      ]},
      { h: "Toraks ve abdomen", items: [
        "Tansiyon pnömotoraks klinik tanıdır, görüntüleme beklenmez; iğne dekompresyonu <b>5. aralık ön aksiller hat</b>.",
        "Masif hemotoraks: tüp takılınca ≥1500 mL ya da 2-4 saat boyunca ≥200 mL/saat drenaj cerrahi kontrol gerektirir.",
        "Tamponadda Beck üçlüsü nadiren tamdır; subksifoid FAST tanıda değerli.",
        "Negatif FAST karın içi yaralanmayı dışlamaz (retroperiton, içi boş organ); stabil hastada kontrastlı BT.",
        "Emniyet kemeri izi içi boş organ ve mezenter yaralanmasını düşündürür.",
        "Stabil dalak veya karaciğer yaralanmasında nonoperatif izlem ± anjiyoembolizasyon standarttır.",
        "Meatusta kan, skrotal ekimoz veya yüksek prostat: kör sonda takılmaz, önce retrograd üretrogram."
      ]},
      { h: "Pelvis ve ekstremite", items: [
        "Hemodinamik bozukluk + pelvik instabilite şüphesi: hemen pelvik bağlayıcı; pelvis tekrar tekrar sıkıştırılarak test edilmez.",
        "Kompartman sendromunda en erken bulgu pasif germeyle orantısız ağrıdır; nabız kaybı geç bulgu. Basınç >30 mmHg ya da diyastolik-kompartman farkı <30 mmHg fasyotomiyi destekler.",
        "Açık kırıkta antibiyotik ideal olarak 1 saat içinde. Tip I-II: sefazolin. Tip III: sefazolin veya seftriaksona gentamisin eklenir.",
        "Toprak, dışkı, çiftlik kirlenmesinde ayrıca yüksek doz penisilin G veya metronidazol; tatlı suda florokinolon, tuzlu suda doksisiklin.",
        "Ampute parça nemli steril gazlı beze sarılır, torbaya konur, torba buzlu suya; doğrudan buza değmez.",
        "Uzun süreli sıkışmada mümkünse kurtarmadan önce sıvı başlanır: miyoglobinüri, hiperkalemi, aritmi."
      ]},
      { h: "Özel gruplar", items: [
        "<b>Çocuk:</b> önlenebilir ölümün en sık nedeni oksijenasyon ve ventilasyon yetersizliği. KB düşmesi için kan hacminin yaklaşık %30'u kaybolmalı; hipotansiyon dekompanse şoktur.",
        "Çocukta ilk sıvı 20 mL/kg kristaloid; yanıtsızlıkta ya da güçlü kanama şüphesinde 10 mL/kg eritrosit veya tam kan. Geçici yanıt verenler ve yanıtsızlar masif transfüzyon adayıdır.",
        "Çocukta kafatası veya kaburga kırığı yüksek enerjiyi gösterir; normal servikal grafi omurilik yaralanmasını dışlamaz.",
        "<b>Gebe:</b> hipotansiyon gelişmeden çok kan kaybedebilir; uterus sola itilir. Hafif mekanizma da fetüs için tehlikeli.",
        "<b>Yaşlı:</b> 'normal' KB görece hipotansiyon olabilir; beta bloker taşikardiyi gizler; antikoagülan ve atrofiyle düşük enerjili düşme bile kafa içi kanama yapar."
      ]},
      { h: "Devir: S-xABCDE-BAR", items: [
        "Durum, sonra kanama kontrolü (turnike, binder, masif transfüzyon), A-E bulguları, arka plan (antikoagülan), değerlendirme ve öneriler.",
        "Merkezin kapasitesi aşılıyorsa nakil erken planlanır."
      ]}
    ]
  },
  sorular: [
    { id: "tr1", card: "travma", stem: "Motosiklet kazası; uyluktan fışkıran arteriyel kanama var, hasta konuşuyor. ATLS 11'e göre ilk öncelik hangisidir?",
      opts: ["Havayolu ve servikal koruma", "Turnike ile kanama kontrolü", "İki geniş damar yolu ve 1 L kristaloid", "FAST", "GKS değerlendirmesi"], ans: 1,
      exp: "xABCDE'de hayatı tehdit eden dış kanama varsa havayolundan önce kontrol edilir; ekstremitede turnike hastane içinde de ilk basamak seçenektir. Hasta konuştuğu için havayolu o an açıktır." },
    { id: "tr2", card: "travma", stem: "Kapalı alanda yangından çıkarılan hastada SpO2 %99. Doğru yorum hangisidir?",
      opts: ["Oksijenasyon yeterli, oksijen gereksiz", "Karbonmonoksitte oksimetre yanlış normal gösterebilir", "SpO2 PaO2'yi doğrudan verir", "Hiperventilasyon var", "Methemoglobinemi dışlanır"], ans: 1,
      exp: "Nabız oksimetresi oksijen ya da karbondioksitin parsiyel basıncını ölçmez ve karbonmonoksit maruziyetinde yanıltıcı biçimde normal görünebilir." },
    { id: "tr3", card: "travma", stem: "Penetran karın yaralanmalı, aktif kanaması süren hastada KB 82/50. Cerrahiye kadar resüsitasyon için hangisi doğrudur?",
      opts: ["KB normale dönene kadar 3 L kristaloid", "İzin verilen hipotansiyon; kristaloid yalnız köprü, erken 1:1:1 kan ürünü", "Vazopressörle SKB 120 hedefi", "Önce albümin", "Yalnız TXA, sıvı yok"], ans: 1,
      exp: "Hasar kontrol resüsitasyonunda kanama kontrol edilene kadar KB normale zorlanmaz; büyük hacim kristaloid pıhtıyı bozar ve dilüsyonel koagülopati yapar. Kan ürünleri erken ve dengeli oranda verilir." },
    { id: "tr4", card: "travma", stem: "Majör kanamalı travma hastasına TXA için doğru uygulama hangisidir?",
      opts: ["24 saate kadar her zaman", "Yaralanmadan 3 saat içinde 1 g bolus + 1 g infüzyon", "Yalnız kafa travmasında", "6 saat içinde 2 g bolus", "Kan ürünlerinden sonra 8 saatte"], ans: 1,
      exp: "TXA yaralanmadan sonraki 3 saat içinde 1 g bolus ve 1 g infüzyon olarak verilir; kafa travmasında 2 g bolus desteklenmektedir." },
    { id: "tr5", card: "travma", stem: "Künt toraks travması; hipotansiyon, solunum sesleri solda yok, trakea sağa deviye. Doğru ilk adım hangisidir?",
      opts: ["Akciğer grafisi çekip doğrulamak", "Sol 5. aralık ön aksiller hattan iğne dekompresyonu", "Sol 2. aralık orta klavikula hattından tüp", "Perikardiyosentez", "Toraks BT"], ans: 1,
      exp: "Tansiyon pnömotoraks klinik tanıdır, görüntüleme beklenmez. Dekompresyon yeri göğüs duvarının daha ince olduğu 5. aralık ön aksiller hattır." },
    { id: "tr6", card: "travma", stem: "Göğüs tüpü takılan hastadan ilk anda 1700 mL kan geliyor. Hangisi doğrudur?",
      opts: ["Tüp klemplenip izlenir", "Cerrahi kanama kontrolü (torakotomi) düşünülür", "Yalnız ikinci tüp", "Yalnız gözlem ve grafi tekrarı", "Drenaj 2000 mL'yi geçmeden işlem gerekmez"], ans: 1,
      exp: "Başlangıçta ≥1500 mL veya 2-4 saat boyunca saatte ≥200 mL drenaj masif hemotoraks lehinedir ve cerrahi kanama kontrolü ihtiyacını düşündürür." },
    { id: "tr7", card: "travma", stem: "Hemodinamisi bozuk, pelvik instabiliteden şüphelenilen hastada doğru yaklaşım hangisidir?",
      opts: ["Pelvisi birkaç kez sıkıştırıp stabiliteyi doğrulamak", "Hemen pelvik bağlayıcı uygulamak", "Önce pelvis BT", "Foley sonda takıp idrar takibi", "Ortopedi gelene kadar beklemek"], ans: 1,
      exp: "Pelvik bağlayıcı pelvik hacmi küçülterek tamponad sağlar ve hızla uygulanır. Pelvisi tekrar tekrar sıkıştırmak oluşmuş pıhtıyı bozup kanamayı artırabilir." },
    { id: "tr8", card: "travma", stem: "Tibia kırığı sonrası alçıdaki hastada ağrı artıyor, ayak başparmağını pasif germek şiddetli ağrı yapıyor, distal nabızlar alınıyor. Yorum hangisidir?",
      opts: ["Nabız var, kompartman sendromu dışlanır", "Kompartman sendromu düşünülür; nabız kaybı geç bulgudur", "Yalnız analjezi artırılır", "DVT öncelikli", "Kırık deplasmanı"], ans: 1,
      exp: "Kompartman sendromunun en erken ve en güvenilir bulgusu pasif germeyle orantısız ağrı ve analjeziye yanıtsızlıktır; nabız kaybını beklemek tanıyı geciktirir." },
    { id: "tr9", card: "travma", stem: "Kompartman basıncı 24 mmHg, diyastolik KB 48 mmHg ölçülüyor. Hangisi doğrudur?",
      opts: ["Basınç 30'un altında, fasyotomi gerekmez", "Fark 24 mmHg (<30); fasyotomi endikasyonu güçlenir", "Ölçüm tekrar edilene kadar bekle", "Mannitol yeterli", "Elevasyon ve soğuk uygulama"], ans: 1,
      exp: "Mutlak basınç >30 mmHg ya da diyastolik KB ile kompartman basıncı arasındaki fark <30 mmHg fasyotomiyi destekler. Burada fark 24 mmHg'dır; klinik şüphe yine önceliklidir." },
    { id: "tr10", card: "travma", stem: "Tarlada traktör kazası; geniş yumuşak doku hasarlı, toprakla kirlenmiş tip III açık tibia kırığı. En uygun antibiyotik rejimi hangisidir?",
      opts: ["Yalnız sefazolin", "Sefazolin + metronidazol", "Sefazolin + gentamisin + yüksek doz penisilin G", "Yalnız doksisiklin", "Siprofloksasin tek başına"], ans: 2,
      exp: "Tip III'te gram negatif kapsam için sefazoline gentamisin eklenir. Toprak, dışkı veya çiftlik kirlenmesinde buna ek olarak Clostridium için yüksek doz penisilin G (alternatif metronidazol) verilir; metronidazol gentamisinin yerine geçmez." },
    { id: "tr11", card: "travma", stem: "Denizde tekne pervanesiyle oluşan açık kırıkta standart rejime eklenecek ajan hangisidir?",
      opts: ["Florokinolon", "Doksisiklin", "Vankomisin", "Metronidazol", "Ek gerekmez"], ans: 1,
      exp: "Tuzlu su maruziyetinde Vibrio kapsamı için doksisiklin, tatlı suda Aeromonas için florokinolon eklenir." },
    { id: "tr12", card: "travma", stem: "Pelvik kırıklı hastada meatusta kan görülüyor. Doğru adım hangisidir?",
      opts: ["Foley sonda takıp hematüriye bakmak", "Retrograd üretrogram, kör sonda yok", "Suprapubik sonda hemen", "BT sistografi önce, sonra sonda", "Sonda nazikçe denenir"], ans: 1,
      exp: "Meatusta kan, skrotal veya perineal ekimoz ya da yüksek prostat üretra yaralanmasını düşündürür; kör sonda kısmi yırtığı tam kesiye çevirebilir. Önce retrograd üretrogram yapılır." },
    { id: "tr13", card: "travma", stem: "Araç kazası sonrası karında emniyet kemeri izi olan, hemodinamisi stabil hastada FAST negatif. Hangisi doğrudur?",
      opts: ["Karın yaralanması dışlandı, taburcu", "İçi boş organ ve mezenter yaralanması dışlanmadı; kontrastlı BT", "DPL zorunlu", "Acil laparotomi", "12 saat sonra FAST tekrarı yeterli"], ans: 1,
      exp: "FAST'ın retroperiton ve içi boş organ yaralanmasında duyarlılığı sınırlıdır; emniyet kemeri izi bu yaralanmaları düşündürür. Stabil hastada kontrastlı BT tercih edilir." },
    { id: "tr14", card: "travma", stem: "5 yaşında çocuk, araç dışı yaya kazası; kalp hızı 160, periferik nabız zayıf, SKB 96. Doğru yorum hangisidir?",
      opts: ["KB normal, şok yok", "Kompanse şok; erken sıvı ve kanama araştırması", "Yalnız ağrıya bağlı taşikardi", "Dekompanse şok", "Nörojenik şok"], ans: 1,
      exp: "Çocukta KB'nin düşmesi için kan hacminin yaklaşık %30'u kaybolmalıdır. Taşikardi ve zayıf perfüzyon hipoveleminin en erken bulgularıdır; hipotansiyon dekompanse şok anlamına gelir." },
    { id: "tr15", card: "travma", stem: "20 kg çocuk, travmatik şokta 20 mL/kg kristaloide yanıt vermedi. Sonraki adım hangisidir?",
      opts: ["İkinci ve üçüncü 20 mL/kg kristaloid", "10 mL/kg eritrosit süspansiyonu veya tam kan", "Dopamin infüzyonu", "Albümin 5 mL/kg", "Yalnız gözlem"], ans: 1,
      exp: "İlk 20 mL/kg kristaloide yanıtsızlıkta ek kristaloid yerine 10 mL/kg eritrosit ya da tam kan verilir; geçici yanıt verenler ve yanıtsızlar masif transfüzyon ve erken cerrahi değerlendirme adayıdır." },
    { id: "tr16", card: "travma", stem: "75 yaşında, beta bloker kullanan hasta düşme sonrası geliyor: kalp hızı 72, KB 118/70. Hangisi doğrudur?",
      opts: ["Vital bulgular normal, şok dışlanır", "Beta bloker taşikardiyi gizler; bazal hipertansiyonda bu KB görece hipotansiyon olabilir", "Bradikardi beklenir, değerlendirme gerekmez", "Yaşlıda ikincil bakı atlanır", "Yalnız ortopedik değerlendirme"], ans: 1,
      exp: "Yaşlıda beta bloker taşikardi yanıtını maskeler, bazal hipertansiyon nedeniyle 'normal' KB görece hipotansiyon olabilir. Antikoagülan ve atrofiyle düşük enerjili düşme bile ciddi kafa içi yaralanma yapabilir." },
    { id: "tr17", card: "travma", stem: "32 haftalık gebe, araç kazası; KB 92/60 ve sırtüstü yatıyor. Birincil bakıda yapılacak kritik manevra hangisidir?",
      opts: ["Trendelenburg", "Uterusu sola itmek veya sol yana eğim", "Bacakları kaldırıp sıvı kısıtlamak", "Acil sezaryen", "Yalnız fetal monitör"], ans: 1,
      exp: "İlerleyen gebelikte uterus vena kavaya bası yapıp venöz dönüşü azaltır; uterus sola itilir ya da sol yana eğim verilir. Gebe hipotansiyon gelişmeden daha çok kan kaybedebilir." },
    { id: "tr18", card: "travma", stem: "Kafa travmalı, kulaktan BOS gelen ve periorbital ekimozu olan hastada havayolu için hangisinden kaçınılır?",
      opts: ["Çene itme manevrası", "Nazofaringeal havayolu", "Orofaringeal havayolu", "Oksijen maskesi", "Aspirasyon"], ans: 1,
      exp: "Kafa tabanı kırığı, yüz travması ya da orta yüz hasarı varsa nazofaringeal havayolu kullanılmaz." },
    { id: "tr19", card: "travma", stem: "Kafa travmasında beyin hasarının şiddetini gösteren GKS hangi koşulda değerlendirilir?",
      opts: ["Olay yerinde, sedasyon sonrası", "Resüsitasyondan sonra, sedasyon ve kas gevşetici olmadan", "Entübasyondan hemen sonra", "Herhangi bir anda, fark etmez", "Yalnız BT sonrası"], ans: 1,
      exp: "Şiddet, resüsitasyon sonrası ve sedasyon ya da kas blokajı olmadan ölçülen toplam GKS ile tanımlanır. Hipoksi ve hipotansiyon ikincil beyin hasarını artırır." },
    { id: "tr20", card: "travma", stem: "Parmağı travmatik amputasyona uğrayan hastada ampute parça nasıl taşınır?",
      opts: ["Doğrudan buz üzerinde", "Nemli steril gazlı beze sarılı, torbada, torba buzlu suda", "Serum fizyolojik içinde yüzdürülerek", "Oda ısısında kuru", "Alkollü gazlı bezle"], ans: 1,
      exp: "Parça nemli steril gazlı beze sarılıp sızdırmaz torbaya konur ve torba buzlu suya yerleştirilir; doğrudan buzla temas donma hasarı yapar." }
  ]
});

  // 11-toks.js
T({
  cats: [{ id: "toks", name: "Toksikoloji", hint: "Antidotlar, kritik zehirlenmeler" }],
  card: {
    id: "toks",
    title: "Kritik zehirlenmeler ve antidotlar",
    cat: "toks",
    src: "AHA25",
    checked: "22 Aralık 2026",
    tags: "zehirlenme toksikoloji antidot nalokson flumazenil beta bloker kalsiyum kanal blokeri yüksek doz insülin glukagon siyanür hidroksokobalamin digoksin fab lipid emülsiyonu methemoglobinemi metilen mavisi organofosfat atropin pralidoksim trisiklik bikarbonat kokain sempatomimetik ecmo",
    lead: "Kritik zehirlenmede standart resüsitasyon önce gelir; antidot onu geciktirmez. Dirençli kardiyojenik şokta VA-ECMO iyi bir seçenektir.",
    sections: [
      { h: "Opioid ve benzodiazepin", items: [
        "Nabızlı solunum arrestinde ventilasyon ve <b>nalokson</b>; nalokson çağrıyı ve resüsitasyonu geciktirmez.",
        "Arrestte nalokson ancak standart resüsitasyonu aksatmıyorsa makul.",
        "Yanıt veren hasta solunum depresyonu tekrarlama riski geçene kadar izlenir; gerekirse tekrar doz.",
        "Opioid + benzodiazepin şüphesinde önce nalokson.",
        "Flumazenil yalnız saf benzodiazepin zehirlenmesinde ve kontrendikasyon yoksa; arrestte yeri yok, nöbet veya aritmi riskinde <b>zararlı</b>."
      ]},
      { h: "Beta bloker ve kalsiyum kanal blokeri", items: [
        "Vazopresöre dirençli hipotansiyonda <b>yüksek doz insülin</b> (öglisemiyle) ve vazopresör verilir.",
        "Beta blokerde semptomatik bradikardi veya hipotansiyonda glukagon bolus + infüzyon makul; KKB'de glukagonun yararı belirsiz.",
        "KKB'de kalsiyum makul; beta blokerde düşünülebilir.",
        "Atenolol, nadolol, sotalolde hemodiyaliz düşünülebilir.",
        "Lipid emülsiyonu ve metilen mavisi bu gruplarda belirsiz; dirençli kardiyojenik şokta ECLS makul."
      ]},
      { h: "Sodyum kanal blokeri (TSA)", items: [
        "Kardiyotoksisitede <b>sodyum bikarbonat</b>; ventile hastada hiperventilasyonla birlikte makul.",
        "Hedef pH yaklaşık 7,50 veya QRS daralması; Na 155 mEq/L'yi, pH 7,55'i geçmez.",
        "Sınıf Ia/Ic kaynaklı toksisitede lidokain düşünülebilir; dirençlide lipid emülsiyonu."
      ]},
      { h: "Spesifik antidotlar", items: [
        "<b>Siyanür:</b> hidroksokobalamin; yoksa sodyum nitrit + sodyum tiyosülfat. Yangında CO ile birlikteyse ve hidroksokobalamin yoksa yalnız tiyosülfat (nitrit methemoglobinle oksijen taşınmasını daha da bozar).",
        "<b>Digoksin:</b> yaşamı tehdit eden toksisitede digoksin Fab; bufo kurbağası ve sarı zakkumda makul. Diyaliz, hemoperfüzyon, plazmaferez önerilmez.",
        "<b>Lokal anestezik toksisitesi:</b> lipid emülsiyonu; nöbette benzodiazepin; geniş QRS'de bikarbonat.",
        "<b>Methemoglobinemi:</b> metilen mavisi; yanıtsızsa exchange veya hiperbarik oksijen; metilen mavisi olmazsa askorbik asit. N-asetilsistein önerilmez."
      ]},
      { h: "Organofosfat ve karbamat", items: [
        "<b>Atropin hemen;</b> bradikardi dozunun çok üstü gerekebilir, tam atropinizasyona kadar her 5 dakikada doz ikiye katlanır.",
        "Erken entübasyon; nöbet ve ajitasyonda benzodiazepin; koruyucu ekipman ve cilt dekontaminasyonu.",
        "Organofosfatta pralidoksim makul.",
        "Süksinilkolin ve mivakuryum kullanılmaz: kolinesterazla yıkılırlar, etki saatlerce uzar."
      ]},
      { h: "Kokain ve sempatomimetikler", items: [
        "Ciddi ajitasyonda sedasyon; sedasyonsuz uzun fiziksel tespit zararlı.",
        ">40°C hipertermide buzlu su immersiyonu.",
        "Kokainde geniş QRS'li taşikardi veya arrestte bikarbonat ya da lidokain makul.",
        "Koroner vazospazm ve hipertansif acilde nitrat, fentolamin veya KKB; <b>beta bloker önerilmez</b>.",
        "Uçucu hidrokarbon koklamaya bağlı dirençli ventriküler aritmide beta bloker düşünülebilir; epinefrin zararlı olabilir."
      ]}
    ]
  },
  sorular: [
    { id: "tk1", card: "toks", stem: "Amlodipin ile intihar girişimi; vazopresör infüzyonuna rağmen KB 74/40, kalp hızı 52. Güçlü (sınıf 1) öneri hangisidir?",
      opts: ["Glukagon bolus + infüzyon", "Yüksek doz insülin", "Lipid emülsiyonu", "Metilen mavisi", "Hemodiyaliz"], ans: 1,
      exp: "KKB zehirlenmesinde hipotansiyonda yüksek doz insülin ve vazopresör güçlü öneridir. Glukagon, metilen mavisi ve lipid emülsiyonunun KKB'de yararı belirsizdir; amlodipin diyalizle uzaklaştırılamaz." },
    { id: "tk2", card: "toks", stem: "Hangi beta bloker zehirlenmesinde hemodiyaliz düşünülebilir?",
      opts: ["Propranolol", "Metoprolol", "Atenolol", "Karvedilol", "Labetalol"], ans: 2,
      exp: "Atenolol, nadolol ve sotalol suda çözünen, proteine az bağlanan ajanlardır; bunlarda hemodiyaliz düşünülebilir. Propranolol yağda çözünür ve diyalizle uzaklaşmaz." },
    { id: "tk3", card: "toks", stem: "Amitriptilin alan hastada QRS 150 ms, KB 80/50. Bikarbonat tedavisinde sınır değerler hangisidir?",
      opts: ["pH 7,45 ve Na 145", "pH 7,55 ve Na 155'i aşmamak", "pH 7,65 ve Na 160", "pH 7,35, Na sınırsız", "Yalnız QRS 100 altına inene kadar sınırsız"], ans: 1,
      exp: "Hedef pH yaklaşık 7,50 ya da QRS daralmasıdır; serum sodyumu 155 mEq/L'yi, pH 7,55'i geçmemelidir." },
    { id: "tk4", card: "toks", stem: "Bilinen epilepsisi ve trisiklik kullanımı olan hasta benzodiazepinle birlikte bilinçsiz geliyor. Flumazenil hakkında hangisi doğrudur?",
      opts: ["Tanı ve tedavi için verilir", "Nöbet ve aritmi riski nedeniyle zararlı", "Arrest gelişirse verilir", "Nalokson yerine geçer", "Yalnız çocukta kontrendike"], ans: 1,
      exp: "Flumazenil nöbet eşiğini düşürür ve çekilme tetikleyebilir; nöbet veya aritmi riski yüksek hastada zararlıdır. Benzodiazepin ilişkili arrestte rolü yoktur." },
    { id: "tk5", card: "toks", stem: "Kapalı alan yangınından çıkarılan, laktatı 12 mmol/L olan ve siyanür zehirlenmesi düşünülen hastada hidroksokobalamin yok. Hangisi makuldür?",
      opts: ["Sodyum nitrit + tiyosülfat", "Yalnız sodyum tiyosülfat", "Yalnız sodyum nitrit", "Metilen mavisi", "Hiçbiri, yalnız oksijen"], ans: 1,
      exp: "Eşzamanlı CO ve siyanür zehirlenmesinde hidroksokobalamin yoksa yalnız sodyum tiyosülfat makuldür. Nitritin oluşturduğu methemoglobin, CO'nun zaten bozduğu oksijen taşınmasını daha da kötüleştirir." },
    { id: "tk6", card: "toks", stem: "Yaşamı tehdit eden digoksin toksisitesinde Fab beklenirken ventriküler aritmi için hangisi düşünülebilir?",
      opts: ["Amiodaron", "Lidokain veya fenitoin", "Prokainamid", "Hemoperfüzyon", "Beta bloker"], ans: 1,
      exp: "Digoksin Fab beklenirken ventriküler aritmilerde lidokain veya fenitoin düşünülebilir. Diyaliz, hemofiltrasyon, hemoperfüzyon ve plazmaferez önerilmez." },
    { id: "tk7", card: "toks", stem: "Sinir bloğu sonrası nöbet ve ardından geniş QRS'li bradikardi gelişen hastada temel tedavi hangisidir?",
      opts: ["Fenitoin", "IV lipid emülsiyonu", "Propofol infüzyonu", "Flumazenil", "Fizostigmin"], ans: 1,
      exp: "Lokal anestezik sistemik toksisitesinde IV lipid emülsiyonu güçlü öneridir; nöbette benzodiazepin, geniş QRS'li taşikardide bikarbonat makuldür." },
    { id: "tk8", card: "toks", stem: "Dapson kullanan hastada çikolata rengi kan, SpO2 %85 ve oksijene yanıtsızlık var; methemoglobin %38. Hangisi önerilmez?",
      opts: ["Metilen mavisi", "Yanıtsızlıkta exchange transfüzyon", "Metilen mavisi yoksa askorbik asit", "N-asetilsistein", "Yanıtsızlıkta hiperbarik oksijen"], ans: 3,
      exp: "Yaşamı tehdit eden methemoglobinemide metilen mavisi verilir; yanıtsızlıkta exchange veya hiperbarik oksijen, metilen mavisi yoksa askorbik asit düşünülebilir. N-asetilsistein fayda göstermedi." },
    { id: "tk9", card: "toks", stem: "Organofosfat zehirlenmesinde bronkore ve bradikardi var; 2 mg atropin sonrası sekresyon azalmadı. Sonraki adım hangisidir?",
      opts: ["Aynı dozu 30 dakika sonra tekrarla", "5 dakika içinde dozu ikiye katla (4 mg), atropinizasyona kadar sürdür", "Atropini kes, pralidoksim yeterli", "Glikopirolat tek başına", "Fizostigmin"], ans: 1,
      exp: "Organofosfatta atropin hemen verilir ve tipik bradikardi dozundan çok yüksek dozlar gerekebilir; tam atropinizasyona kadar her 5 dakikada doz ikiye katlanır." },
    { id: "tk10", card: "toks", stem: "Organofosfat zehirlenmesinde entübasyon için hangi kas gevşetici önerilmez?",
      opts: ["Rokuronyum", "Vekuronyum", "Süksinilkolin", "Sisatrakuryum", "Hepsi kullanılabilir"], ans: 2,
      exp: "Süksinilkolin ve mivakuryum kolinesterazla yıkılır; kolinesteraz inhibe olduğu için etkileri saatlerce uzayabilir. Bu yüzden önerilmezler." },
    { id: "tk11", card: "toks", stem: "Kokain alımı sonrası göğüs ağrısı, KB 210/120 ve koroner vazospazm düşünülüyor. Hangisi önerilmez?",
      opts: ["Benzodiazepin", "Nitrat", "Fentolamin", "Beta bloker", "KKB"], ans: 3,
      exp: "Kokaine bağlı koroner vazospazm ve hipertansif acilde nitrat, fentolamin ve KKB makuldür; beta bloker önerilmez. Ciddi ajitasyonda sedasyon güçlü öneridir." },
    { id: "tk12", card: "toks", stem: "Amfetamin alan ajite hastada ateş 41,2°C. En uygun soğutma yöntemi hangisidir?",
      opts: ["Antipiretik", "Buzlu su immersiyonu", "Dantrolen", "Fiziksel tespitle izlem", "Oda ısısında sıvı"], ans: 1,
      exp: "Sempatomimetiklerde >40°C yaşamı tehdit eden hipertermide buzlu su immersiyonuyla hızlı soğutma önerilir. Sedasyonsuz uzun fiziksel tespit zararlıdır; dantrolenin yeri belirsizdir." },
    { id: "tk13", card: "toks", stem: "Opioid aşırı dozunda nabızlı solunum arresti olan hastada doğru sıra hangisidir?",
      opts: ["Önce nalokson, ventilasyon sonra", "Ventilasyon ve nalokson; nalokson ventilasyonu ve çağrıyı geciktirmez", "Yalnız nalokson, ventilasyon gereksiz", "Göğüs kompresyonu", "Flumazenil"], ans: 1,
      exp: "Nabızlı solunum arrestinde eğitimli kurtarıcı soluk veya balon-maske ventilasyon ve nalokson verir; nalokson standart resüsitasyonu ve acil çağrıyı geciktirmemelidir." },
    { id: "tk14", card: "toks", stem: "Naloksona yanıt veren opioid aşırı dozlu hasta için hangisi doğrudur?",
      opts: ["Hemen taburcu edilir", "Tekrarlayan solunum depresyonu riski geçene kadar izlenir", "Rutin naltrekson başlanır", "Flumazenil eklenir", "İzlem yalnız 15 dakika"], ans: 1,
      exp: "Nalokson etkisi opioidden kısa sürebilir; hasta tekrarlayan solunum depresyonu riski geçene kadar sağlık ortamında izlenir, gerekirse tekrar doz verilir." },
    { id: "tk15", card: "toks", stem: "Ergen, tüpten çakmak gazı koklarken bayılıyor; monitörde dirençli VT var. Hangisi doğrudur?",
      opts: ["Yüksek doz epinefrin", "Beta bloker düşünülebilir; epinefrin zararlı olabilir", "Atropin", "İzoproterenol", "Digoksin"], ans: 1,
      exp: "Uçucu hidrokarbonlar miyokardı katekolaminlere duyarlı hale getirir ('ani koklama ölümü'). Dirençli ventriküler aritmide beta bloker düşünülebilir; epinefrin zararlı olabilir." },
    { id: "tk16", card: "toks", stem: "Metoprolol zehirlenmesinde semptomatik bradikardi ve hipotansiyonda makul ajan hangisidir?",
      opts: ["Glukagon bolus + infüzyon", "Flumazenil", "Fizostigmin", "Pralidoksim", "Hidroksokobalamin"], ans: 0,
      exp: "Beta bloker zehirlenmesinde semptomatik bradikardi veya hipotansiyonda glukagon bolus ve infüzyon makuldür; dirençli hipotansiyonda yüksek doz insülin güçlü öneridir." },
    { id: "tk17", card: "toks", stem: "Zehirlenmiş hastada VA-ECMO'nun etkinliği hangi durumda kanıtlanmamıştır?",
      opts: ["İlaçlara dirençli kardiyojenik şok", "Dirençli aritmi", "Hücresel veya metabolik zehirlenmeye bağlı kollaps", "KKB'ye bağlı dirençli şok", "Beta blokere bağlı dirençli şok"], ans: 2,
      exp: "VA-ECMO farmakolojik tedaviye dirençli kardiyojenik şok, arrest ve aritmide makuldür. Hücresel toksisite, hematolojik veya metabolik zehirlenmeye bağlı kollapsta etkinliği kanıtlanmamıştır." },
    { id: "tk18", card: "toks", stem: "Sarı zakkum yiyen hastada hiperkalemi ve AV blok var. Hangisi makuldür?",
      opts: ["Digoksin Fab", "Hemodiyaliz", "Plazmaferez", "Kalsiyum glukonat ve beta bloker", "Lipid emülsiyonu"], ans: 0,
      exp: "Bufo kurbağası ve sarı zakkum gibi digoksin benzeri glikozitlerde digoksin Fab makuldür; diyaliz ve plazmaferez önerilmez." },
    { id: "tk19", card: "toks", stem: "Opioid ve benzodiazepin birlikte almış, solunum depresyonu olan erişkinde ilk antidot hangisidir?",
      opts: ["Flumazenil", "Nalokson", "İkisi aynı anda", "Fizostigmin", "Antidot verilmez"], ans: 1,
      exp: "Kombine opioid ve benzodiazepin şüphesinde solunum depresyonu veya arrestte önce nalokson verilmesi makuldür; flumazenil nöbet riski nedeniyle tehlikeli olabilir." },
    { id: "tk20", card: "toks", stem: "Kokainli hastada geniş QRS'li taşikardi gelişti. Makul ajanlar hangileridir?",
      opts: ["Prokainamid ve amiodaron", "Sodyum bikarbonat veya lidokain", "Adenozin", "Beta bloker", "Verapamil"], ans: 1,
      exp: "Kokain sodyum kanallarını da bloke eder; geniş QRS'li taşikardi veya arrestte sodyum bikarbonat ve lidokain makuldür." }
  ]
});

  // 12-cevre.js
T({
  cats: [{ id: "cevre", name: "Çevresel", hint: "Hipotermi, sıcak çarpması, boğulma" }],
  card: {
    id: "cevre",
    title: "Çevresel aciller: hipotermi, hipertermi, boğulma",
    cat: "cevre",
    src: "AHA25",
    checked: "22 Aralık 2026",
    tags: "hipotermi hipertermi sıcak çarpması buzlu su immersiyonu boğulma elektrik çarpması gaz embolisi ecls ısıtma defibrilasyon epinefrin dantrolen hiperbarik",
    lead: "Hipotermik arrestte ısıtırken resüsitasyonu sürdür; tek şok, sonra ≥30°C'ye kadar ertele. Hipertermide en az 0,15°C/dk soğut, en iyisi buzlu su; 38,6°C'de dur.",
    sections: [
      { h: "Hipotermi", items: [
        "Belirgin ölümcül yaralanma yoksa tam resüsitasyon hemen başlar ve ısıtmayla birlikte sürer; rijidite ve sabit dilate pupil burada güvenilir ölüm bulgusu değildir.",
        "<b>ECLS ile ısıtma</b> konvansiyonel ısıtmaya göre sağkalım ve nörolojik sonuç avantajı sağlar; karar için HOPE veya ICE skoru makul.",
        "Tek defibrilasyon denenir, başarısızsa çekirdek ısı <b>≥30°C</b> olana kadar sonrakiler ertelenebilir; epinefrin de ≥30°C'ye ertelenebilir.",
        "ECLS ile ısıtma hızı 1,5-5°C/saat; 5°C/saatin altında nörolojik sonuç daha iyi.",
        "6 saat içinde ulaşılabiliyorsa ECLS merkezine nakil düşünülür; arrestte olmayan ama <28°C hastada da ECLS düşünülebilir.",
        "Kurtarma koşulları zorsa aralıklı KPR düşünülebilir. ETCO2 hipotermik arrestte prognoz için kullanılmaz."
      ]},
      { h: "Hipertermi", items: [
        "Çekirdek ısı ≥40°C ve yaşamı tehdit ediyorsa soğutma resüsitasyonla <b>eş zamanlı</b> başlar.",
        "<b>Buzlu su immersiyonu (1-5°C)</b> en hızlı yöntemdir; olmazsa 8-17°C su veya branda üzerinde buzlu su.",
        "Hedef en az <b>0,15°C/dk</b>; daha yavaş soğutma mortaliteyi artırır.",
        "Aktif soğutma <b>38,6°C</b>'de durdurulur; aşırı soğutma koagülopati riski taşır.",
        "Dantrolen malign hipertermi dışında fayda sağlamaz; MDMA'da veri çelişkili."
      ]},
      { h: "Boğulma", items: [
        "Mekanizma hipoksiktir: sudan çıkarınca <b>soluklarla birlikte KPR</b>; KPR AED'den önce başlar.",
        "Eğitimli kurtarıcı varsa %100 oksijen; elde ilk hangi yöntem varsa onunla soluk verilir.",
        "Eğitimli kurtarıcı için önce soluk sonra kompresyonla başlamak düşünülebilir; eğitimsiz kurtarıcıda erişkinde yalnız kompresyon makul.",
        "Şoklanabilir ritim nadir (%2-12) ama sağkalımla ilişkili; AED makul.",
        "Güvenliği tehlikeye atmayan eğitimli kurtarıcı için suda soluk verme düşünülebilir."
      ]},
      { h: "Elektrik ve gaz embolisi", items: [
        "Elektrik çarpmasında standart resüsitasyon; uzun KPR sonrası (70 dakikaya kadar) iyi nörolojik sonuç bildirilmiştir.",
        "Gaz embolisinde %100 oksijen; erişkin ve çocukta hiperbarik oksijen makul.",
        "Hasta düz zeminde sırtüstü ya da derlenme pozisyonunda tutulur; <b>Trendelenburg artık önerilmez</b>.",
        "Yeri biliniyor ve ulaşılabiliyorsa sağ ventrikülden gaz aspirasyonu düşünülebilir."
      ]}
    ]
  },
  sorular: [
    { id: "cv1", card: "cevre", stem: "Karda bulunan, çekirdek ısısı 26°C olan arrest hastaya bir kez defibrilasyon yapıldı, VF sürüyor. Hangisi doğrudur?",
      opts: ["Her 2 dakikada şok ve 3-5 dakikada epinefrin", "KPR ve ısıtma sürerken sonraki şoklar ≥30°C'ye kadar ertelenebilir", "Isı 26°C, resüsitasyon sonlandırılır", "Yalnız amiodaron", "Şok enerjisi iki katına çıkar"], ans: 1,
      exp: "Hipotermik arrestte bir kez defibrilasyon denenip başarısızsa sonrakiler çekirdek ısı ≥30°C olana kadar ertelenebilir; hipotermik kalp ilaçlara az yanıt verdiği ve birikim riski olduğu için epinefrin de ertelenebilir." },
    { id: "cv2", card: "cevre", stem: "Hipotermik arrestte resüsitasyonun sonlandırılması için hangisi güvenilir bir bulgu değildir?",
      opts: ["Ölümcül yaralanma", "Sabit dilate pupil", "Dekapitasyon", "Göğsün donarak kompresyona izin vermemesi", "Hiçbiri"], ans: 1,
      exp: "Belirgin ölümcül yaralanma yoksa tam resüsitasyon başlatılmalıdır; hipotermide rijidite ve sabit dilate pupil güvenilir ölüm bulgusu değildir." },
    { id: "cv3", card: "cevre", stem: "Hipotermik arrestte ECLS ile ısıtma hızı için hangisi doğrudur?",
      opts: ["Olabildiğince hızlı, >10°C/saat", "1,5-5°C/saat; 5°C/saatin altında nörolojik sonuç daha iyi", "0,5°C/saat", "Yalnız pasif ısıtma", "Hız önemsiz"], ans: 1,
      exp: "ECLS ile 1,5-5°C/saat ısıtma düşünülebilir; saatte 5°C'nin altında ısıtmada nörolojik olarak sağlam sağkalım daha yüksek bulunmuştur." },
    { id: "cv4", card: "cevre", stem: "Hipotermik arrestte prognoz tahmini için kullanılmaması gereken parametre hangisidir?",
      opts: ["HOPE skoru", "ICE skoru", "ETCO2", "Potasyum düzeyi", "Mekanizma (çığ, suda boğulma)"], ans: 2,
      exp: "ETCO2 hipotermik arrestte prognoz tahmini için kullanılmamalıdır. ECLS kararında HOPE ve ICE skorlarının kullanımı makuldür." },
    { id: "cv5", card: "cevre", stem: "Maraton sonrası bilinci bulanık koşucunun rektal ısısı 41,5°C. En uygun soğutma ve hedef hangisidir?",
      opts: ["Antipiretik ve fan", "Buzlu su immersiyonu, en az 0,15°C/dk, 38,6°C'de durdur", "Soğuk IV sıvı tek başına, 37°C hedef", "Dantrolen", "Koltuk altına buz, 36°C hedef"], ans: 1,
      exp: "Yaşamı tehdit eden hipertermide buzlu su immersiyonu (1-5°C) tercih edilir; en az 0,15°C/dk soğutma hedeflenir ve aşırı soğutmaya bağlı koagülopatiyi önlemek için 38,6°C'de durulur." },
    { id: "cv6", card: "cevre", stem: "Buzlu su immersiyonu yapılamıyorsa tercih edilebilecek seçenek hangisidir?",
      opts: ["Antipiretik", "8-17°C su immersiyonu veya branda üzerinde buzlu su", "Soğuk havlu ve fan bekleme", "Dantrolen", "Hemodiyaliz"], ans: 1,
      exp: "Buzlu su mümkün değilse ılık su immersiyonu (8-17°C) veya branda destekli buzlu su soğutması tercih edilebilir." },
    { id: "cv7", card: "cevre", stem: "Dantrolenin fayda sağladığı hipertermi hangisidir?",
      opts: ["Egzersiz sıcak çarpması", "Klasik sıcak çarpması", "Malign hipertermi", "Kokain", "Nöroleptik dışı her neden"], ans: 2,
      exp: "Malign hipertermi dışındaki nedenlerde dantrolen yararlı değildir; MDMA ilişkili hipertermide veri çelişkilidir." },
    { id: "cv8", card: "cevre", stem: "Havuzdan çıkarılan, nefes almayan ve nabzı alınmayan çocukta ilk adım hangisidir?",
      opts: ["AED bağlayıp ritim analizi", "Soluklarla birlikte KPR", "Yalnız kompresyon", "Heimlich ile su boşaltma", "Hipotermi düzeltilene kadar beklemek"], ans: 1,
      exp: "Boğulmada mekanizma hipoksik olduğu için sudan çıkarıldıktan sonra soluklarla birlikte KPR yapılır ve KPR AED uygulamasından önce başlatılır." },
    { id: "cv9", card: "cevre", stem: "Boğulmaya bağlı arrestte şoklanabilir ritim için hangisi doğrudur?",
      opts: ["Sık görülür", "Nadir (%2-12) ama sağkalımla ilişkili; AED makul", "Hiç görülmez, AED gereksiz", "Önce AED, sonra soluk", "Yalnız erişkinde"], ans: 1,
      exp: "Boğulmada şoklanabilir ritim nadirdir (%2-12) ama sağkalımla ilişkilidir; AED kullanımı makuldür, KPR ise AED'den önce başlar." },
    { id: "cv10", card: "cevre", stem: "Santral kateter çekilirken ani dispne, hipotansiyon ve bilinç bulanıklığı gelişiyor; hava embolisi düşünülüyor. Hangisi önerilmez?",
      opts: ["%100 oksijen", "Hiperbarik oksijen", "Trendelenburg pozisyonu", "Sırtüstü düz pozisyon", "Sağ ventrikülden aspirasyon (yer biliniyorsa)"], ans: 2,
      exp: "Gaz embolisinde %100 oksijen verilir, hiperbarik oksijen makuldür. Hasta düz zeminde sırtüstü veya derlenme pozisyonunda tutulur; Trendelenburg artık önerilmez." },
    { id: "cv11", card: "cevre", stem: "Yüksek gerilim çarpmasıyla arrest olan hastada resüsitasyon için hangisi doğrudur?",
      opts: ["Özel protokol, kompresyon yok", "Standart resüsitasyon; uzun KPR sonrası iyi sonuç bildirilmiş", "10 dakika sonra sonlandır", "Yalnız ventilasyon", "Önce fasyotomi"], ans: 1,
      exp: "Elektriksel yaralanmaya bağlı arrestte standart resüsitasyon uygulanır; VF, VT veya PEA görülebilir ve 70 dakikaya kadar uzayan KPR sonrası iyi nörolojik sonuç bildirilmiştir." },
    { id: "cv12", card: "cevre", stem: "Arrestte olmayan ama çekirdek ısısı 25°C olan hasta için hangisi düşünülebilir?",
      opts: ["Yalnız pasif ısıtma", "ECLS ile ısıtma", "Sıcak duş", "Hemen epinefrin", "Profilaktik defibrilasyon"], ans: 1,
      exp: "Arrestte olmayan ama 28°C altındaki hastada ECLS ile ısıtma düşünülebilir; bu ısıda kalp aritmiye çok yatkındır." },
    { id: "cv13", card: "cevre", stem: "Çığ altından çıkarılan arrest hasta, ECLS merkezine 4 saatlik mesafede. Hangisi doğrudur?",
      opts: ["Mesafe nedeniyle sonlandır", "6 saat içinde ulaşılabiliyorsa ECLS merkezine nakil düşünülebilir", "Yalnız sahada pasif ısıtma", "Nakil yalnız ROSC sonrası", "ETCO2 <10 ise sonlandır"], ans: 1,
      exp: "6 saat içinde ulaşılabiliyorsa ECLS kapasiteli merkeze transport düşünülebilir; 6 saati aşan hipotermik arrestlerde bile başarılı resüsitasyon bildirilmiştir. ETCO2 prognoz için kullanılmaz." },
    { id: "cv14", card: "cevre", stem: "Boğulma arrestinde eğitimsiz ve soluk vermek istemeyen erişkin tanık için hangisi makuldür?",
      opts: ["Hiçbir şey yapmamak", "Yardım gelene kadar yalnız kompresyon", "Yalnız soluk", "Heimlich", "Hastayı baş aşağı tutmak"], ans: 1,
      exp: "Kurtarıcı isteksiz veya eğitimsizse erişkinde yardım gelene kadar yalnız kompresyon makuldür; eğitimli kurtarıcılar için soluklarla KPR esastır." },
    { id: "cv15", card: "cevre", stem: "Hipertermide soğutma hızı için kılavuzun önerdiği en düşük hedef hangisidir?",
      opts: ["0,05°C/dk", "0,10°C/dk", "0,15°C/dk", "0,5°C/dk", "1°C/dk"], ans: 2,
      exp: "En az 0,15°C/dk hızla soğutma makuldür; daha yavaş soğutma mortaliteyi artırır." },
    { id: "cv16", card: "cevre", stem: "Hipotermik arrest hastasına ECLS ile ısıtma kararı verilirken hangi araç makuldür?",
      opts: ["GKS", "HOPE veya ICE skoru", "Laktat tek başına", "Pupil yanıtı", "Rijidite"], ans: 1,
      exp: "ECLS ile ısıtma kararında HOPE ve ICE gibi prognostik skorların kullanımı makuldür; pupil ve rijidite hipotermide yanıltıcıdır." },
    { id: "cv17", card: "cevre", stem: "Hipotermik arrestte konvansiyonel ısıtmaya göre ECLS ile ısıtmanın avantajı hangisidir?",
      opts: ["Daha ucuz", "Sağkalım ve nörolojik sonuç avantajı", "Her merkezde var", "Defibrilasyon gerektirmez", "Daha az kanama"], ans: 1,
      exp: "ECLS ile ısıtma konvansiyonel ısıtmaya göre sağkalım ve nörolojik sonuç avantajı göstermiştir; mevcutsa kullanılmalıdır." },
    { id: "cv18", card: "cevre", stem: "Boğulma arrestinde eğitimli kurtarıcı varsa oksijen için hangisi doğrudur?",
      opts: ["Oksijen gereksiz", "%100 oksijen verilmeli", "SpO2 %92-96 hedefle düşük akım", "Yalnız ROSC sonrası", "Yalnız çocukta"], ans: 1,
      exp: "Boğulma sonrası arrestte eğitimli kurtarıcılar mevcutsa %100 oksijen verilmelidir; ventilasyon geciktirilmeden ilk mevcut yöntemle başlanır." },
    { id: "cv19", card: "cevre", stem: "Hipertermide aktif soğutmanın durdurulma nedeni olan risk hangisidir?",
      opts: ["Hiperkalemi", "Aşırı soğutma ve koagülopati", "Rabdomiyoliz", "Hipoglisemi", "Hiponatremi"], ans: 1,
      exp: "Aktif soğutma çekirdek ısı 38,6°C'ye ulaşınca durdurulur; aşırı soğutma koagülopati riski taşır." },
    { id: "cv20", card: "cevre", stem: "Hipotermik arrestte epinefrin için hangisi düşünülebilir?",
      opts: ["Doz iki katına çıkarılır", "Çekirdek ısı ≥30°C olana kadar ertelenir", "Her dakika verilir", "Yalnız İO verilir", "Vazopressin ile değiştirilir"], ans: 1,
      exp: "Hipotermik kalp ilaçlara daha az yanıt verir ve epinefrin birikebilir; çekirdek ısı ≥30°C olana kadar ertelenmesi düşünülebilir." }
  ]
});

  // 13-dalblok.js
T({
  card: {
    id: "dalblok",
    title: "Dal blokları ve dal bloğunda MI",
    cat: "kardiyo",
    src: "DALB",
    checked: "22 Aralık 2026",
    tags: "ekg dal bloğu rbbb lbbb sağ dal sol dal sgarbossa smith konkordan diskordan bifasiküler lafb lpfb geniş qrs tavşan kulağı marrow",
    lead: "V1'e bak: M şekli sağ dal, derin S veya QS sol dal. Sağ dalda MI'ı normal ölçütlerle ararsın; sol dalda konkordan değişiklik ve Smith oranı gerekir.",
    sections: [
      { h: "Temel kavramlar", items: [
        "Tam blok QRS ≥120 ms, inkomplet 100-119 ms.",
        "Bloklu dalın ventrikülü hücreden hücreye yavaş iletimle geç uyarılır; QRS genişler ve biçim değişir."
      ]},
      { h: "Sağ dal bloğu", items: [
        "V1-V2'de rSR' (M şekli, 'tavşan kulağı'); I, aVL, V6'da geniş çentikli S (W şekli). Akılda tutmak için: MaRRoW.",
        "V1-V3'te ST çökmesi ve T negatifliği beklenen ikincil değişikliktir.",
        "MI'ı maskelemez: V1-V3 dışındaki ST değişiklikleri normal ölçütlerle değerlendirilir.",
        "Yeni sağ dal + göğüs ağrısı: iskemi ve özellikle sağ kalp yükü ile PE düşünülür.",
        "Sağ dal + sol aks (sol ön fasikül) ya da + sağ aks (sol arka fasikül) = <b>bifasiküler blok</b>: ileri AV blok riski, yakın izlem.",
        "Geniş QRS'li taşikardide sağ dal görünümünde sol 'kulak' sağdakinden yüksekse VT lehine; klasik rSR' aberrasyon lehine.",
        "Sağlıklı kişide de görülebilir."
      ]},
      { h: "Sol dal bloğu", items: [
        "I, aVL, V5-V6'da geniş, çentikli tek tepeli R; V1-V2'de derin QS ya da rS.",
        "I, V5, V6'da septal q kaybolur.",
        "ST-T <b>diskordandır</b>: V1-V2'de ST yükselmesi, V5-V6/I/aVL'de ST çökmesi beklenir.",
        "Genellikle yapısal kalp hastalığını gösterir (iskemik, kardiyomiyopati, hipertansif); sıklıkla sol aks eşlik eder.",
        "Egzersiz stres testi güvenilmez; farmakolojik stres görüntüleme tercih edilir."
      ]},
      { h: "Sol dal bloğunda MI: Sgarbossa ve Smith", items: [
        "<b>Konkordan ST yükselmesi ≥1 mm:</b> 5 puan.",
        "<b>V1-V3'te konkordan ST çökmesi ≥1 mm:</b> 3 puan.",
        "<b>Diskordan ST yükselmesi ≥5 mm:</b> 2 puan.",
        "≥3 puan yüksek özgüllükle akut MI; duyarlılık düşük (yaklaşık %20-36).",
        "<b>Smith değişikliği:</b> üçüncü ölçüt yerine ST yükselmesi / S derinliği oranı ≤ -0,25 kullanılır; orantısal olduğu için duyarlılık belirgin artar.",
        "Göğüs ağrısıyla gelen yeni ya da yeniliği bilinmeyen sol dalda konkordan değişiklik varsa STEMI gibi yönetilir."
      ]}
    ]
  },
  sorular: [
    { id: "db1", card: "dalblok", stem: "Göğüs ağrılı hastada QRS 140 ms; V1'de derin QS, V5-V6'da geniş çentikli R. V5'te 2 mm ST yükselmesi var. Sgarbossa puanı ve yorum hangisidir?",
      opts: ["2 puan, MI değil", "5 puan, yüksek olasılıkla akut MI", "3 puan, belirsiz", "0 puan, beklenen değişiklik", "Sol dalda değerlendirme yapılamaz"], ans: 1,
      exp: "V5'te R pozitifken ST'nin de yükselmesi konkordandır; konkordan ST yükselmesi ≥1 mm tek başına 5 puandır ve ≥3 puan yüksek özgüllükle akut MI gösterir." },
    { id: "db2", card: "dalblok", stem: "Sol dal bloğunda V2'de S dalgası 20 mm derin, ST yükselmesi 6 mm. Smith değişikliğine göre yorum hangisidir?",
      opts: ["Oran -0,30; ≤-0,25 olduğu için orantısız diskordans, MI lehine", "6 mm <5 mm eşiği aşmadığı için normal", "Oran -0,15; normal", "Konkordan değişiklik", "Smith yalnız sağ dalda kullanılır"], ans: 0,
      exp: "ST yükselmesi/S derinliği = 6/-20 = -0,30; ≤-0,25 olduğu için orantısız diskordan ST yükselmesi vardır. Sabit 5 mm eşiği yerine oran kullanmak duyarlılığı artırır." },
    { id: "db3", card: "dalblok", stem: "Sağ dal bloğu olan göğüs ağrılı hastada V1-V3'te ST çökmesi ve T negatifliği, II-III-aVF'de 2 mm ST yükselmesi var. Yorum hangisidir?",
      opts: ["Tümü dal bloğuna bağlı ikincil değişiklik", "V1-V3 beklenen; inferior ST yükselmesi patolojik, MI olarak değerlendirilir", "Sağ dalda MI tanısı konamaz", "Sgarbossa uygulanmalı", "Yalnız troponin beklenir"], ans: 1,
      exp: "Sağ dalda ikincil ST-T değişiklikleri V1-V3 ile sınırlıdır; diğer derivasyonlardaki ST yükselmesi patolojiktir ve normal MI ölçütleriyle değerlendirilir." },
    { id: "db4", card: "dalblok", stem: "EKG'de sağ dal bloğu ve sol aks sapması görülen senkoplu hasta için hangisi doğrudur?",
      opts: ["İzole sağ dal, önemsiz", "Bifasiküler blok; ileri AV blok riski, yakın izlem", "Sol dal bloğu", "Brugada", "WPW"], ans: 1,
      exp: "Sağ dal bloğu ile sol ön fasikül bloğu (sol aks) bifasiküler bloktur ve ileri derecede AV blok riski taşır; senkopla birlikte yakın izlem gerekir." },
    { id: "db5", card: "dalblok", stem: "Sol dal bloğunda hangisi beklenen (normal) bir bulgudur?",
      opts: ["V5-V6'da ST yükselmesi", "V1-V2'de ST çökmesi", "V1-V2'de diskordan ST yükselmesi", "I ve V6'da septal q dalgası", "V2'de konkordan ST çökmesi"], ans: 2,
      exp: "Sol dalda ST-T diskordandır: QRS'in negatif olduğu V1-V2'de ST yükselmesi, pozitif olduğu V5-V6'da ST çökmesi beklenir. Septal q kaybolur; V1-V3'te konkordan ST çökmesi Sgarbossa ölçütüdür." },
    { id: "db6", card: "dalblok", stem: "Orijinal Sgarbossa ölçütlerinin en önemli zayıflığı hangisidir?",
      opts: ["Özgüllüğünün düşük olması", "Duyarlılığının düşük olması (%20-36)", "Sağ dalda kullanılması", "Troponin gerektirmesi", "Yalnız inferior MI'da geçerli olması"], ans: 1,
      exp: "Toplam ≥3 puan yüksek özgüllük sağlar ama duyarlılık yaklaşık %20-36'dır; Smith değişikliği orantısal diskordans kullanarak duyarlılığı artırır." },
    { id: "db7", card: "dalblok", stem: "V1'de rSR' ve V6'da geniş S olan hastada QRS 110 ms. Tanı hangisidir?",
      opts: ["Tam sağ dal bloğu", "İnkomplet sağ dal bloğu", "Sol dal bloğu", "Sol ön fasikül bloğu", "Normal varyant değil, VT"], ans: 1,
      exp: "Sağ dal morfolojisi olup QRS 100-119 ms ise inkomplet, ≥120 ms ise tam blok olarak adlandırılır." },
    { id: "db8", card: "dalblok", stem: "Geniş QRS'li taşikardide sağ dal görünümü var; V1'de ilk (sol) tepe ikinci tepeden belirgin yüksek. Bu bulgu neyi destekler?",
      opts: ["Aberran iletimli SVT", "VT", "Sinüs taşikardisi", "Atriyal flutter", "Hiperkalemi"], ans: 1,
      exp: "Sağ dal morfolojisinde sol kulağın yüksek olması VT lehinedir; klasik rSR' (sağ tepe yüksek) aberran iletimi destekler." },
    { id: "db9", card: "dalblok", stem: "Sol dal bloğu olan hastada V2'de 2 mm ST çökmesi görülüyor (QRS negatif). Puanı nedir?",
      opts: ["0", "2", "3", "5", "Puanlanmaz"], ans: 2,
      exp: "V1-V3'te ≥1 mm konkordan ST çökmesi 3 puandır ve tek başına ≥3 eşiğini karşılar; arka duvar MI'ını düşündürebilir." },
    { id: "db10", card: "dalblok", stem: "Sol dal bloğu olan hastada iskemi araştırması için hangisi tercih edilir?",
      opts: ["Egzersiz EKG stres testi", "Farmakolojik stres görüntüleme", "Holter", "Tilt testi", "Yalnız istirahat EKG'si"], ans: 1,
      exp: "Sol dalda bazal ST-T değişiklikleri olduğundan egzersiz EKG testi güvenilir değildir; farmakolojik stres görüntüleme tercih edilir." },
    { id: "db11", card: "dalblok", stem: "Hangi ifade sol dal bloğu için yanlıştır?",
      opts: ["Genellikle yapısal kalp hastalığı düşündürür", "Sol aks sık eşlik eder", "Septal q korunur", "Disenkroni ve düşük EF yapabilir", "Klasik STEMI ölçütleri kullanılamaz"], ans: 2,
      exp: "Sol dalda septal depolarizasyon ters yönde olduğu için I, V5, V6'daki septal q kaybolur. Sağ dalda ise genellikle korunur." },
    { id: "db12", card: "dalblok", stem: "Dispne ve göğüs ağrısıyla gelen hastada önceki EKG'de olmayan yeni sağ dal bloğu var. Öncelikli düşünülecek tanılardan biri hangisidir?",
      opts: ["Pulmoner emboli", "Hipokalsemi", "Perikardit", "Hipotiroidi", "Anksiyete"], ans: 0,
      exp: "Yeni gelişen sağ dal bloğu ve göğüs ağrısı kardiyak iskemi ve sağ kalp yükü yapan pulmoner emboli açısından şüphe uyandırmalıdır." },
    { id: "db13", card: "dalblok", stem: "Geniş QRS'de ilk adımda sağ ve sol dalı ayırmak için hangi derivasyona bakılır?",
      opts: ["aVR", "V1", "III", "aVL", "V4"], ans: 1,
      exp: "V1 morfolojisi ayırır: M şekli (rSR') sağ dal, derin S veya QS sol dal bloğudur." },
    { id: "db14", card: "dalblok", stem: "Sol dal bloğunda V4'te QRS negatif, ST 4 mm yükselmiş, S 25 mm. Orijinal Sgarbossa ve Smith değerlendirmesi hangisidir?",
      opts: ["İkisi de pozitif", "Sgarbossa 0 puan; Smith oranı -0,16, negatif", "Sgarbossa 2 puan; Smith pozitif", "Konkordan, 5 puan", "Değerlendirilemez"], ans: 1,
      exp: "4 mm diskordan yükselme 5 mm eşiğini aşmaz, Sgarbossa puanı 0'dır. Smith oranı 4/-25 = -0,16 olup -0,25'ten büyüktür; orantılı diskordans, ölçüt karşılanmaz." },
    { id: "db15", card: "dalblok", stem: "Sağ dal bloğu ve sağ aks sapması birlikteliği neyi düşündürür?",
      opts: ["Sağ dal + sol arka fasikül bloğu (bifasiküler)", "Sol dal bloğu", "Normal varyant", "Sol ventrikül hipertrofisi", "Brugada tip 2"], ans: 0,
      exp: "Sağ dal ile sağ aks sapması, sol arka fasikül bloğu eşlik ettiğini düşündürür ve bifasiküler bloktur; ileri AV blok riski taşır." },
    { id: "db16", card: "dalblok", stem: "Sağ dal bloğunda V1-V3 için hangi bulgu beklenir?",
      opts: ["ST yükselmesi", "ST çökmesi ve T negatifliği", "Q dalgası", "Delta dalgası", "Pozitif T ve ST yükselmesi"], ans: 1,
      exp: "Sağ dalda V1-V3'te ST çökmesi ve T negatifliği ikincil repolarizasyon değişikliğidir, patolojik kabul edilmez." },
    { id: "db17", card: "dalblok", stem: "Sol dal bloğunun izole bulgu olarak anlamı için hangisi doğrudur?",
      opts: ["Sağlıklı gençte sık ve önemsiz", "Genellikle altta patolojik bir neden düşündürür", "Hiçbir zaman MI ile ilişkili değildir", "Her zaman geçicidir", "Yalnız hiperkalemide görülür"], ans: 1,
      exp: "Sağ dal sağlıklı kişilerde de görülebilirken sol dal genellikle altta yatan yapısal kalp hastalığını düşündürür." },
    { id: "db18", card: "dalblok", stem: "Smith değişikliğinin orijinal Sgarbossa'dan farkı hangisidir?",
      opts: ["Konkordan ölçütleri kaldırır", "Sabit 5 mm diskordan eşiği yerine ST/S oranı ≤-0,25 kullanır", "Yalnız sağ dalda geçerlidir", "Troponin ekler", "Puan eşiğini 5'e çıkarır"], ans: 1,
      exp: "Smith değişikliği üçüncü ölçütü değiştirir: sabit 5 mm diskordan yükselme yerine ST yükselmesinin önceki S derinliğine oranı ≤-0,25 kullanılır." },
    { id: "db19", card: "dalblok", stem: "Bilinen sol dal bloğu olan hastada göğüs ağrısı var; diskordan değişiklikler orantılı, konkordan değişiklik yok. En uygun yaklaşım hangisidir?",
      opts: ["Otomatik STEMI aktivasyonu", "STEMI ölçütü yok; seri EKG ve troponinle değerlendirme", "Taburcu", "Fibrinolitik", "Egzersiz testi"], ans: 1,
      exp: "Sol dal bloğu tek başına STEMI eşdeğeri değildir; konkordan değişiklik ya da Smith ölçütü yoksa seri EKG ve biyobelirteçle değerlendirilir." },
    { id: "db20", card: "dalblok", stem: "Sağ dal bloğunda I ve V6'daki tipik bulgu hangisidir?",
      opts: ["Derin Q", "Geniş, çentikli S dalgası", "Tek tepeli geniş R", "ST yükselmesi", "Negatif P"], ans: 1,
      exp: "Sağ dalda I, aVL ve V6'da geniş, çentikli S dalgası (W şekli) görülür; tek tepeli geniş R sol dal bulgusudur." }
  ]
});

  // 14-rsi.js
T({
  cats: [{ id: "havayolu", name: "Havayolu", hint: "RSI, zor havayolu" }],
  card: {
    id: "rsi",
    title: "Hızlı ardışık entübasyon (RSI)",
    cat: "havayolu",
    src: "RSI",
    checked: "22 Aralık 2026",
    tags: "rsi entübasyon havayolu lemon roman rods smart preoksijenasyon apneik oksijenasyon niv videolaringoskop buji etomidat ketamin propofol roküronyum süksinilkolin sugammadeks kapnografi dope cico krikotirotomi",
    lead: "Önce resüsite et, sonra entübe et. Kritik hastada preoksijenasyonda NIV, apnede nazik balon-maske, ilk denemede videolaringoskop. Şokta indüksiyonu azalt, paralitiği azaltma.",
    sections: [
      { h: "Endikasyon ve tanımlar", items: [
        "Üç soru: havayolu açık ve korunuyor mu, oksijenasyon-ventilasyon yeterli mi, gidiş kötüleşecek mi?",
        "Öğürme refleksi güvenilmez; GKS ≤8 tek başına mutlak kural değildir. Sekresyonunu yutabilmek daha değerli bir göstergedir.",
        "<b>Başarısız havayolu:</b> deneyimli uygulayıcının 3 başarısız denemesi, denemeden sonra SpO2 ≥%90 korunamaması ya da zorunlu tek en iyi denemenin başarısızlığı.",
        "<b>CICO</b> (entübe edemiyorum, oksijenlendiremiyorum): tek yanıt hemen cerrahi havayolu."
      ]},
      { h: "Zor havayolu", items: [
        "<b>LEMON</b> zor laringoskopi; <b>ROMAN</b> zor balon-maske; <b>RODS</b> zor supraglottik; <b>SMART</b> zor krikotirotomi.",
        "3-3-2: ağız açıklığı 3, hyoid-mentum 3, tiroid-ağız tabanı 2 parmak.",
        "<b>Fizyolojik zor havayolu (HOp):</b> hipotansiyon (SKB <90-100 veya şok indeksi ≥0,9), preoksijenasyona rağmen SpO2 <%93, metabolik asidoz. Sağ ventrikül yetmezliği de riskli.",
        "SMART pozitif olsa da erişkinde CICO'da cerrahi havayolunun mutlak kontrendikasyonu yoktur; küçük çocukta iğne krikotirotomi."
      ]},
      { h: "Preoksijenasyon ve optimizasyon", items: [
        "Geri solumasız maske flush hızında (≥40 L/dk) 3 dakika ya da 8 derin nefes; baş 20-30° yukarı; hedef SpO2 ≥%93-95.",
        "Hipoksemik veya obez hastada <b>NIV ilk tercih</b>: PREOXI'de hipoksemi %9,1'e %18,5, aspirasyon farkı yok.",
        "Nazal kanül 15 L/dk ile apneik oksijenasyon laringoskopi boyunca açık kalır.",
        "Apnede nazik balon-maske (PEEP valfi, düşük hacim, yavaş): PREVENT'te ciddi hipoksemi %10,9'a %22,8, aspirasyon artmadı.",
        "Hipotansiyonda önce resüsitasyon: hipovolemide sıvı/kan, norepinefrin önceden, itme dozu vazopresör hazır. Rutin sıvı bolusu kollapsı azaltmadı (PREPARE II).",
        "Rutin premedikasyon (lidokain, atropin) önerilmez; fentanil seçilmiş hastada (KİBAS, diseksiyon), şokta verilmez."
      ]},
      { h: "İlaçlar", items: [
        "<b>Etomidat</b> 0,3 mg/kg: hemodinamik nötr. <b>Ketamin</b> 1-2 mg/kg: bronkodilatör, solunumu korur. <b>Propofol</b> 0,5-1,5 mg/kg: belirgin hipotansiyon.",
        "Şokta indüksiyon dozu yaklaşık yarıya iner; paralitik dozu asla azaltılmaz.",
        "RSI 2025: ketamin ve etomidatta 28 günlük mortalite farkı yok; kardiyovasküler kollaps ketaminde daha sık (%22,1'e %17,0).",
        "<b>Süksinilkolin</b> 1,5 mg/kg (6-10 dk); kontrendike: hiperkalemi, >72 saatlik yanık/crush/denervasyon, nöromüsküler hastalık, malign hipertermi öyküsü.",
        "<b>Roküronyum</b> 1-1,2 mg/kg (45-70 dk); 0,6 mg/kg RSI için yetersiz. Sugammadeks acil geri çevirmede 16 mg/kg.",
        "Obezde süksinilkolin gerçek, roküronyum ideal vücut ağırlığıyla.",
        "Sugammadeks CICO'yu çözmez; başarısız havayolunun yanıtı cerrahi havayoludur."
      ]},
      { h: "Laringoskopi ve doğrulama", items: [
        "Paralitikten sonra 45-60 sn bekle; kulak-sternal çentik hizası.",
        "Kritik hastada <b>videolaringoskop</b> ilk tercih: DEVICE'ta ilk deneme başarısı %85'e %71.",
        "Kötü görüntüde bimanuel laringoskopi, BURP, buji, cihaz değişikliği; rutin krikoid bası önerilmez. İkinci deneme ilkinin kopyası olmaz.",
        "Kan ve kusmukta SALAD: rijit aspiratör laringoskoptan önce girer, sol hipofarenkse park edilir.",
        "SpO2 <%90-93'e düşüyorsa denemeyi bırak, oksijenlendir.",
        "<b>Dalga formlu kapnografi</b> altın standart; iz yoksa tüp yanlış yerdedir. Oskültasyon ve buğulanma tek başına güvenilmez.",
        "Derinlik: erkek 23, kadın 21 cm (diş hizası), çocuk tüp iç çapı × 3. Kaf 20-30 cmH2O."
      ]},
      { h: "Entübasyon sonrası", items: [
        "Önce analjezi, sonra sedasyon; roküronyumla paralize hastada taşikardi + hipertansiyon farkındalık ya da ağrı demektir.",
        "Entübasyon sonrası hipotansiyon yaklaşık %23. Ventilatörden kısa süre ayırınca KB düzeliyorsa oto-PEEP düşünülür.",
        "<b>DOPE:</b> yer değiştirme, tıkanıklık, pnömotoraks, ekipman. İlk hamle ventilatörden ayırıp %100 oksijenle elle ventilasyon.",
        "Ağır metabolik asidozda hastanın kendi dakika ventilasyonu eşlenir; obstrüktif hastalıkta düşük solunum sayısı, uzun ekspiryum."
      ]}
    ]
  },
  sorular: [
    { id: "rs1", card: "rsi", stem: "Septik şokta, KB 78/45, laktat 6 olan hastada entübasyon gerekiyor. En uygun yaklaşım hangisidir?",
      opts: ["Propofol 1,5 mg/kg ile hemen RSI", "Önce resüsitasyon (vazopresör, gerekirse sıvı), azaltılmış doz etomidat veya ketamin, tam doz paralitik", "Paralitik dozunu yarıya indirmek", "Midazolam 0,3 mg/kg", "Paralitiksiz yalnız sedasyon"], ans: 1,
      exp: "Fizyolojik zor havayolunda önce resüsitasyon yapılır. Şokta indüksiyon dozu azaltılır, paralitik azaltılmaz: dolaşım yavaşladığı için paralitiğin etkisi zaten gecikir." },
    { id: "rs2", card: "rsi", stem: "Kritik erişkinde preoksijenasyon için NIV ile maskeyi karşılaştıran PREOXI çalışmasının sonucu hangisidir?",
      opts: ["NIV aspirasyonu artırdı", "NIV hipoksemiyi yaklaşık yarıya indirdi, aspirasyon farkı yok", "Fark yok", "Maske üstün", "NIV yalnız obezde etkili"], ans: 1,
      exp: "PREOXI'de hipoksemi (SpO2 <%85) NIV ile %9,1, maskeyle %18,5'ti; aspirasyon farkı yoktu. Kritik hastada NIV ilk tercih olarak düşünülür." },
    { id: "rs3", card: "rsi", stem: "İndüksiyon ile laringoskopi arasındaki apneik dönemde balon-maske ventilasyonu için PREVENT çalışması ne gösterdi?",
      opts: ["Aspirasyonu belirgin artırdı", "Ciddi hipoksemiyi yarı yarıya azalttı, aspirasyon artmadı", "Etkisizdi", "Yalnız çocukta faydalı", "Mortaliteyi artırdı"], ans: 1,
      exp: "PREVENT'te nazik balon-maske ventilasyonu ciddi hipoksemiyi %22,8'den %10,9'a indirdi ve operatörün bildirdiği aspirasyonu artırmadı. Düşük basınç, yavaş hız ve PEEP valfi önerilir." },
    { id: "rs4", card: "rsi", stem: "Kronik böbrek hastası, diyaliz gününü kaçırmış ve EKG'de sivri T olan hastaya RSI yapılacak. Paralitik seçimi hangisidir?",
      opts: ["Süksinilkolin 1,5 mg/kg", "Roküronyum 1,2 mg/kg", "Süksinilkolin 0,5 mg/kg", "Veküronyum 0,01 mg/kg", "Paralitik verilmez"], ans: 1,
      exp: "Süksinilkolin potasyumu yaklaşık 0,5 mEq/L yükseltir; bilinen ya da şüpheli hiperkalemide kontrendikedir. Roküronyumun kontrendikasyonu yoktur." },
    { id: "rs5", card: "rsi", stem: "RSI için roküronyum dozu hangisidir?",
      opts: ["0,3 mg/kg", "0,6 mg/kg", "1-1,2 mg/kg", "2 mg/kg", "0,1 mg/kg"], ans: 2,
      exp: "0,6 mg/kg RSI için yetersizdir; ≥1 mg/kg ile süksinilkoline benzer entübasyon koşulları sağlanır. Etki süresi doza bağlı olarak 45-70 dakikadır." },
    { id: "rs6", card: "rsi", stem: "130 kg obez hastada (ideal kilo 70 kg) roküronyum ve süksinilkolin dozlaması için hangisi doğrudur?",
      opts: ["İkisi de gerçek ağırlıkla", "Süksinilkolin gerçek, roküronyum ideal vücut ağırlığıyla", "İkisi de ideal ağırlıkla", "Süksinilkolin ideal, roküronyum gerçek", "Sabit doz"], ans: 1,
      exp: "Süksinilkolin gerçek vücut ağırlığına, roküronyum ideal vücut ağırlığına göre dozlanır." },
    { id: "rs7", card: "rsi", stem: "Videolaringoskop ile direkt laringoskopiyi karşılaştıran DEVICE çalışmasının bulgusu hangisidir?",
      opts: ["Fark yok", "VL'de ilk deneme başarısı %85, DL'de %71", "DL daha başarılı", "VL'de komplikasyon fazla", "Yalnız deneyimli operatörde fark"], ans: 1,
      exp: "DEVICE'ta VL ile ilk deneme başarısı %85,1, DL ile %70,8 oldu; ciddi komplikasyon benzerdi ve çalışma etkinlik nedeniyle erken durduruldu." },
    { id: "rs8", card: "rsi", stem: "Tüp yerini doğrulamada altın standart hangisidir?",
      opts: ["Oskültasyon", "Tüpte buğulanma", "Dalga formlu kapnografi", "SpO2 artışı", "Göğüs hareketi"], ans: 2,
      exp: "Dalga formlu kapnografi en az 7 ardışık solukta kalıcı dalgayla altın standarttır. Oskültasyon, buğulanma, göğüs hareketi ve SpO2 tek başına güvenilmez; iz yoksa tüp yanlış yerdedir." },
    { id: "rs9", card: "rsi", stem: "Entübe hastada SpO2 aniden düşüyor ve tepe basınç yükseliyor. İlk hamle hangisidir?",
      opts: ["PEEP'i artırmak", "Ventilatörden ayırıp %100 oksijenle elle ventilasyon ve DOPE taraması", "Sedasyonu kesmek", "Akciğer grafisi beklemek", "FiO2'yi düşürmek"], ans: 1,
      exp: "Ani desatürasyonda ilk hamle ventilatörden ayırıp elle %100 oksijenle ventile etmektir; böylece sorunun makinede mi hastada mı olduğu anlaşılır. Sonra yer değiştirme, tıkanıklık, pnömotoraks ve ekipman taranır." },
    { id: "rs10", card: "rsi", stem: "Astım alevlenmesiyle entübe edilen hastada entübasyon sonrası KB 70/40'a düşüyor. Ventilatörden ayırınca KB 100/60'a çıkıyor. Neden hangisidir?",
      opts: ["Kardiyojenik şok", "Oto-PEEP (hava hapsi)", "Anafilaksi", "Hipovolemi tek başına", "Sepsis"], ans: 1,
      exp: "Ventilatörden ayırıp göğsün boşalmasına izin verince KB düzeliyorsa oto-PEEP düşünülür; obstrüktif hastalıkta düşük solunum sayısı ve uzun ekspiryum ayarlanır." },
    { id: "rs11", card: "rsi", stem: "Başarısız havayolu tanımına uymayan hangisidir?",
      opts: ["Deneyimli uygulayıcının 3 başarısız denemesi", "Başarısız deneme sonrası SpO2 ≥%90 korunamaması", "Zorunlu tek en iyi denemenin başarısızlığı", "Mallampati 3 olması", "CICO durumu"], ans: 3,
      exp: "Mallampati sınıfı bir öngörüdür, zor havayolunu tahmin eder. Başarısız havayolu, gerçekleşmiş başarısızlığı tanımlar; tanı konduğunda öncelik oksijenasyona geçer." },
    { id: "rs12", card: "rsi", stem: "Kan ve kusmuk dolu havayolunda entübasyon için önerilen teknik hangisidir?",
      opts: ["Önce laringoskop, sonra aspiratör", "SALAD: rijit aspiratör laringoskoptan önce, hipofarenkse park edilir", "Krikoid bası", "Nazotrakeal entübasyon", "Yalnız VL kamerası yeterli"], ans: 1,
      exp: "SALAD'da rijit geniş aspiratör laringoskoptan önce sokulur, sol hipofarenkse park edilir; kamera kirlenebileceği için direkt bakışa izin veren blade ve iki aspiratör hazır olmalıdır." },
    { id: "rs13", card: "rsi", stem: "Krikoid bası için güncel yaklaşım hangisidir?",
      opts: ["Her RSI'da zorunlu", "Rutin önerilmez; görüntüyü bozuyorsa bırakılır", "Aspirasyonu belirgin azalttığı kanıtlandı", "Yalnız VL ile yapılır", "Balon-maske sırasında zorunlu"], ans: 1,
      exp: "IRIS çalışmasında krikoid basının sahte uygulamaya göre aspirasyonu azalttığı gösterilemedi; laringoskopik görüntüyü kötüleştirebilir." },
    { id: "rs14", card: "rsi", stem: "Ketamin ve etomidatı karşılaştıran 2025 RSI çalışmasının sonucu hangisidir?",
      opts: ["Ketaminde mortalite belirgin düşük", "Mortalite farkı yok; kardiyovasküler kollaps ketaminde daha sık", "Etomidatta adrenal yetmezlik mortaliteyi artırdı", "Ketamin kafa içi basıncı artırdı", "Etomidatta kollaps daha sık"], ans: 1,
      exp: "28 günlük mortalite ketaminde %28,1, etomidatta %29,1 ile farksızdı; kardiyovasküler kollaps ketaminde %22,1, etomidatta %17,0 idi." },
    { id: "rs15", card: "rsi", stem: "Status astmatikusta entübasyon için en uygun indüksiyon ajanı hangisidir?",
      opts: ["Etomidat", "Ketamin", "Midazolam 0,3 mg/kg", "Tiyopental", "Fentanil tek başına"], ans: 1,
      exp: "Ketamin bronkodilatör etkisi nedeniyle astım ve bronkospazmda öne çıkar; propofol de uygun bir seçenektir." },
    { id: "rs16", card: "rsi", stem: "Roküronyum 1,2 mg/kg sonrası 'entübe edemiyorum, oksijenlendiremiyorum' durumu gelişti. Doğru yanıt hangisidir?",
      opts: ["Sugammadeks 16 mg/kg ve beklemek", "Hemen cerrahi havayolu", "Üçüncü laringoskopi denemesi", "Nalokson", "Süksinilkolin eklemek"], ans: 1,
      exp: "Sugammadeks CICO'yu çözmez; hasta zamanında ve yeterli soluyamayabilir. CICO'nun tek yanıtı hemen cerrahi havayoludur." },
    { id: "rs17", card: "rsi", stem: "Süksinilkolin için kontrendikasyon olmayan hangisidir?",
      opts: ["4 gün önceki geniş yanık", "Malign hipertermi öyküsü", "Duchenne müsküler distrofi", "Akut 2 saatlik yanık", "Bilinen hiperkalemi"], ans: 3,
      exp: "Yanık, crush ve denervasyonda risk 72 saatten sonra artar; akut dönemde süksinilkolin kullanılabilir. Malign hipertermi öyküsü, nöromüsküler hastalık ve hiperkalemi kontrendikasyondur." },
    { id: "rs18", card: "rsi", stem: "Ajite, hipoksik ve maskeyi tolere etmeyen hastada preoksijenasyon için uygun teknik hangisidir?",
      opts: ["Crash entübasyon", "Geciktirilmiş ardışık entübasyon (DSI)", "Uyanık fiberoptik", "Hemen RSI", "Nazotrakeal kör entübasyon"], ans: 1,
      exp: "DSI ajite, hipoksik ve preoksijenasyona uyum sağlayamayan hastada kullanılır: önce preoksijenasyon sağlanır, entübasyon ardışık basamakları bundan sonra gelir." },
    { id: "rs19", card: "rsi", stem: "Erkek erişkinde diş hizasında başlangıç tüp derinliği hangisidir?",
      opts: ["19 cm", "21 cm", "23 cm", "26 cm", "Tüp iç çapı × 3"], ans: 2,
      exp: "Başlangıç değeri erkekte 23, kadında 21 cm (diş hizası), çocukta tüp iç çapı × 3 cm'dir; kesin konum grafi veya USG ile doğrulanır." },
    { id: "rs20", card: "rsi", stem: "Kafa içi basınç artışı olan hastada RSI öncesi fentanil için hangisi doğrudur?",
      opts: ["Her hastaya rutin", "Sempatik yanıtı azaltmak için seçilmiş hastada makul, hipotansif hastada verilmez", "Kontrendike", "Lidokainle birlikte zorunlu", "Paralitikten sonra verilir"], ans: 1,
      exp: "Rutin premedikasyon önerilmez; fentanil KİBAS, aort diseksiyonu gibi durumlarda sempatik yanıtı baskılamak için seçilmiş hastada makuldür, şok ve hipotansiyonda verilmez." }
  ]
});

  // 15-anafilaksi.js
T({
  card: {
    id: "anafilaksi",
    title: "Anafilaksi ve anjiyoödem",
    cat: "resus",
    src: "ANAF",
    checked: "22 Aralık 2026",
    tags: "anafilaksi adrenalin epinefrin im otoenjektör anjiyoödem ace inhibitörü herediter c1 esteraz icatibant skombroid ürtiker glukagon beta bloker bifazik gözlem refrakter",
    lead: "Havayolu, solunum veya dolaşım sorunu varsa adrenalin IM, uyluk ön yan yüze, gecikmeden. Antihistaminik ve steroid adrenalinin yerine geçmez.",
    sections: [
      { h: "Tanı", items: [
        "<b>WAO 2020:</b> akut cilt-mukoza tutulumu + solunum, düşük KB/organ disfonksiyonu veya ağır GİS bulgusundan biri; ya da bilinen/olası alerjen sonrası cilt olmasa da akut hipotansiyon, bronkospazm veya larinks tutulumu.",
        "Cilt bulguları %10-20 olguda yoktur; tek başına yaygın ürtiker veya anjiyoödem ABC sorunu yoksa anafilaksi değildir.",
        "Böcek sokmasında tek başına karın ağrısı ve kusma anafilaksi olabilir.",
        "Olguların yaklaşık %30'unda tetikleyici bulunamaz; parenteral maruziyet oraldan daha ağır seyreder."
      ]},
      { h: "Adrenalin", items: [
        "<b>IM 1:1000 (1 mg/mL), 0,01 mg/kg:</b> erişkin ve >12 yaş 0,5 mg; 6-12 yaş 0,3 mg; 6 ay-6 yaş 0,15 mg; <6 ay 0,1-0,15 mg.",
        "Gerekirse 5 dakika sonra ikinci IM doz.",
        "Tetikleyici uzaklaştırılır (arı iğnesi çıkarılır, kusturulmaz); ABCDE ve tam monitör.",
        "Oksijen: hedef SpO2 %94-98 (tip 2 solunum yetmezliğinde %88-92).",
        "Sıvı bolusu: erişkin 500 mL, çocuk 10 mL/kg kristaloid.",
        "Üst havayolu ödeminde IM adrenalinden sonra 5 mL 1:1000 nebülize adrenalin eklenebilir; alternatif değildir."
      ]},
      { h: "Refrakter anafilaksi", items: [
        "İki IM dozdan sonra solunum veya dolaşım sorunu sürüyorsa refrakterdir.",
        "İnfüzyon hazırlanana kadar 5 dakikada bir IM sürdürülür; sonra <b>IV adrenalin infüzyonu</b>, monitörde ve 5 dakikada bir KB ile.",
        "Hazırlık: 1 mg adrenalin 100 mL SF içinde (10 mcg/mL). <b>0,5 mL/kg/saat</b> ile başlanır (yaklaşık 0,1 mcg/kg/dk); hipotansif ya da hipoksik hastada 1 mL/kg/saat. 70 kg için 35-70 mL/saat (350-700 mcg/saat). Yanıta göre titre edilir (RCUK 2021, ERC 2025).",
        "Beta bloker kullananda adrenaline yanıt azalır: IV adrenalin ve sıvıya yanıtsızlıkta glukagon: erişkinde 1-5 mg IV; çocukta 20-30 mcg/kg IV puşe, en çok 1 mg (AHA 2025).",
        "Arrestte IM emilim güvenilmez; standart arrest algoritması uygulanır. ROSC sonrası hastaların yaklaşık %70'inde adrenalin infüzyonu gerekir."
      ]},
      { h: "Diğer ilaçlar", items: [
        "Antihistaminiklerin anafilaksi tedavisinde yeri yoktur; cilt bulgularını hafifletir. Taburculukta sedatize etmeyen H1 bloker (setirizin).",
        "Steroid rutin önerilmez; astım atağına benzeyen tabloda ve refrakter olguda düşünülebilir. Bifazik reaksiyonu önlediğine dair kanıt yoktur.",
        "Bronkodilatörler adrenalin alternatifi değildir."
      ]},
      { h: "Gözlem ve taburculuk", items: [
        "<b>2 saat:</b> 30 dakika içinde verilen tek doza 5-10 dakikada tam yanıt, tam düzelme, evde otoenjektör ve yanında takip edecek biri.",
        "<b>En az 6 saat:</b> iki doz adrenalin gerektiyse ya da önceki bifazik reaksiyon öyküsü varsa.",
        "<b>En az 12 saat:</b> ikiden fazla doz, ağır astım veya solunum tutulumu, alerjen emilimi sürüyorsa, gece geç saatte izlem sağlanamayacaksa.",
        "Taburculuk öncesi ağızdan alım ve ayağa kalkma görülür; herkes alerji-immünolojiye yönlendirilir, otoenjektör reçete edilir."
      ]},
      { h: "Anjiyoödem ve skombroid", items: [
        "<b>ACE inhibitörü anjiyoödemi</b> bradikinin aracılıdır, IgE değil; klasik alerji ilaçları etkisiz. Seçenekler: icatibant, C1 esteraz inhibitörü 1000 U IV, TDP; ilaç değiştirilir.",
        "<b>Herediter anjiyoödem:</b> C1 esteraz eksikliği/disfonksiyonu; C4 düşük. Tedavi C1 esteraz inhibitörü, icatibant, ekallantid; alerji ilaçları etkisiz.",
        "<b>Skombroid:</b> bozulmuş ton, uskumru, sardalya, hamsi, palamut gibi balıkta histamin; 10-90 dakikada kızarıklık, baş ağrısı, taşikardi, ishal; aynı balığı yiyenlerde de görülür. Destek ve H1 bloker; adrenalin ve steroid genellikle gerekmez."
      ]}
    ]
  },
  sorular: [
    { id: "an1", card: "anafilaksi", stem: "Penisilin IM sonrası 5 dakikada dudak şişliği, ses kısıklığı ve stridor gelişen 70 kg erişkinde ilk ilaç ve uygulama hangisidir?",
      opts: ["Feniramin IV", "Adrenalin 0,5 mg IM (1:1000), uyluk ön yan yüz", "Metilprednizolon IV", "Adrenalin 1 mg IV bolus", "Salbutamol nebül"], ans: 1,
      exp: "Havayolu tutulumu olan anafilakside ilk tedavi IM adrenalindir: erişkin ve 12 yaş üstünde 0,5 mg 1:1000. IV bolus arrest dışında önerilmez; antihistaminik ve steroid adrenalinin yerine geçmez." },
    { id: "an2", card: "anafilaksi", stem: "8 yaşında çocukta anafilaksi için IM adrenalin dozu hangisidir?",
      opts: ["0,15 mg", "0,3 mg", "0,5 mg", "0,05 mg", "1 mg"], ans: 1,
      exp: "Yaşa göre IM dozlar: >12 yaş 0,5 mg, 6-12 yaş 0,3 mg, 6 ay-6 yaş 0,15 mg, 6 ay altı 0,1-0,15 mg (yaklaşık 0,01 mg/kg)." },
    { id: "an3", card: "anafilaksi", stem: "Yaygın ürtikeri ve dudakta hafif şişliği olan, solunum ve dolaşımı normal hasta için doğru yorum hangisidir?",
      opts: ["Anafilaksi, adrenalin zorunlu", "ABC sorunu olmadığı için tek başına anafilaksi değil", "Hemen entübasyon", "IV adrenalin infüzyonu", "Glukagon"], ans: 1,
      exp: "Tek başına yaygın ürtiker veya anjiyoödem, havayolu, solunum ya da dolaşım sorunu yoksa anafilaksi değildir; göze batan cilt bulgusuna gereksiz adrenalin uygulamak sık yapılan bir hatadır." },
    { id: "an4", card: "anafilaksi", stem: "Arı sokmasından sonra cilt bulgusu olmadan yalnız şiddetli kramp tarzı karın ağrısı ve tekrarlayan kusma gelişen hastada hangisi doğrudur?",
      opts: ["Gastroenterit, antiemetik yeter", "Anafilaksi olabilir; ABC değerlendirilip adrenalin düşünülür", "Cilt bulgusu yoksa anafilaksi dışlanır", "Yalnız H2 bloker", "Skombroid"], ans: 1,
      exp: "Böcek sokmalarında tek başına karın ağrısı ve kusma anafilaksi bulgusu olabilir; cilt bulguları olguların %10-20'sinde görülmez." },
    { id: "an5", card: "anafilaksi", stem: "Metoprolol kullanan hastada iki IM doz ve IV adrenaline, sıvıya rağmen hipotansiyon sürüyor. Eklenecek ilaç hangisidir?",
      opts: ["Atropin", "Glukagon 1-5 mg IV", "Ek antihistaminik", "Metilen mavisi zorunlu", "Kalsiyum glukonat"], ans: 1,
      exp: "Beta bloker kullananda adrenaline yanıt azalır; IV adrenalin ve sıvıya yanıtsızlıkta glukagon erişkinde 1-5 mg IV verilir (AHA 2025)." },
    { id: "an6", card: "anafilaksi", stem: "Refrakter anafilaksinin tanımı hangisidir?",
      opts: ["Tek dozdan sonra kaşıntının sürmesi", "İki IM doz adrenaline rağmen solunum veya dolaşım bulgusunun sürmesi", "Bifazik reaksiyon", "Antihistaminiğe yanıtsızlık", "6 saatten uzun ürtiker"], ans: 1,
      exp: "İki IM doz adrenalinden sonra solunum ya da kardiyovasküler bulguların düzelmemesi refrakter anafilaksidir; IV adrenalin infüzyonuna geçilir, hazırlanana kadar 5 dakikada bir IM sürer." },
    { id: "an7", card: "anafilaksi", stem: "70 kg hastada refrakter anafilakside IV adrenalin infüzyonu nasıl hazırlanır ve başlanır?",
      opts: ["1 mg/10 mL bolus", "1 mg adrenalin 100 mL SF içinde, 0,5-1 mL/kg/saat (35-70 mL/saat)", "1 mg/1 L, 10 mL/saat", "0,5 mg IM her saat", "10 mg/100 mL, 5 mL/saat"], ans: 1,
      exp: "1 mg adrenalin 100 mL serum fizyolojiğe eklenir (10 mcg/mL); 0,5-1 mL/kg/saat ile başlanır, 70 kg için 35-70 mL/saat (350-700 mcg/saat). Kardiyak monitör ve 5 dakikada bir KB gerekir." },
    { id: "an8", card: "anafilaksi", stem: "Anafilakside steroid kullanımı için hangisi doğrudur?",
      opts: ["Bifazik reaksiyonu önler, herkese verilir", "Rutin önerilmez; astımla karışan veya refrakter olguda düşünülebilir", "Adrenalinin yerine geçer", "Yalnız çocukta", "Kontrendike"], ans: 1,
      exp: "Steroidin rutin kullanımı önerilmez ve bifazik reaksiyonu önlediğine dair kanıt yoktur; astım atağına benzeyen durumda ve refrakter anafilakside düşünülebilir." },
    { id: "an9", card: "anafilaksi", stem: "Tek doz IM adrenaline 5 dakikada tam yanıt veren, evde otoenjektörü ve yanında refakatçisi olan hasta ne kadar gözlenir?",
      opts: ["Hemen taburcu", "2 saat", "6 saat", "12 saat", "24 saat"], ans: 1,
      exp: "30 dakika içinde verilen tek doza 5-10 dakikada tam yanıt, tam düzelme, evde otoenjektör ve yanında takip edecek kişi varsa 2 saat sonra taburcu düşünülebilir." },
    { id: "an10", card: "anafilaksi", stem: "Anafilakside 3 doz IM adrenalin gereken ve solunum tutulumu ağır olan hasta en az ne kadar gözlenir?",
      opts: ["2 saat", "4 saat", "6 saat", "12 saat", "Gözlem gerekmez"], ans: 3,
      exp: "İkiden fazla doz adrenalin, ağır astım reaksiyonu veya solunum tutulumu, süren alerjen emilimi ya da izlem sağlanamayacak gece saatleri en az 12 saat gözlem gerektirir." },
    { id: "an11", card: "anafilaksi", stem: "Daha önce bifazik reaksiyon öyküsü olan hasta tek doza yanıt verdi. Gözlem süresi en az ne kadardır?",
      opts: ["1 saat", "2 saat", "6 saat", "12 saat", "48 saat"], ans: 2,
      exp: "İki doz adrenalin gerektiyse ya da önceki bifazik reaksiyon öyküsü varsa en az 6 saat gözlem önerilir." },
    { id: "an12", card: "anafilaksi", stem: "Ramipril kullanan hastada ürtikersiz dil ve dudak şişliği var. Hangisi doğrudur?",
      opts: ["IgE aracılı, antihistaminik ve steroid etkili", "Bradikinin aracılı; klasik alerji ilaçları etkisiz, icatibant veya C1 esteraz inhibitörü düşünülür", "Herediter anjiyoödem, C4 normaldir", "Skombroid", "ACE inhibitörü sürdürülür"], ans: 1,
      exp: "ACE inhibitörü anjiyoödemi IgE aracılı değil bradikinin aracılıdır; klasik alerji ilaçları faydasızdır. İcatibant, C1 esteraz inhibitörü veya TDP kullanılabilir; ilaç değiştirilir." },
    { id: "an13", card: "anafilaksi", stem: "Tekrarlayan ürtikersiz anjiyoödem atakları olan genç hastada herediter anjiyoödemi destekleyen laboratuvar bulgusu hangisidir?",
      opts: ["Yüksek IgE", "Düşük C4", "Yüksek triptaz", "Eozinofili", "Yüksek CRP"], ans: 1,
      exp: "Herediter anjiyoödem C1 esteraz inhibitörü eksikliği veya disfonksiyonudur; tanıda düşük C4 düzeyi kullanılır. Klasik alerji ilaçları etkisizdir." },
    { id: "an14", card: "anafilaksi", stem: "Aynı sofrada palamut yiyen üç kişide 30 dakika içinde yüz kızarıklığı, baş ağrısı, çarpıntı ve ishal gelişiyor. Tanı ve tedavi hangisidir?",
      opts: ["Anafilaksi, IM adrenalin", "Skombroid zehirlenmesi; destek ve H1 bloker", "Botulizm, antitoksin", "Siguatera", "Besin alerjisi, steroid"], ans: 1,
      exp: "Skombroid, bozulmuş histidinden zengin balıklarda oluşan histamine bağlıdır; aynı balığı yiyenlerde de görülür. Tedavi destek ve H1 antagonistidir; adrenalin ve steroid genellikle endike değildir." },
    { id: "an15", card: "anafilaksi", stem: "Anafilaktik arrestte adrenalin için hangisi doğrudur?",
      opts: ["IM 0,5 mg ile devam", "IM emilim güvenilmez; standart arrest algoritması", "Yalnız nebül adrenalin", "Önce antihistaminik", "Adrenalin verilmez"], ans: 1,
      exp: "Arrestte IM yolun emilimi güvenilir değildir; kardiyak arrest algoritması izlenir. AHA 2025 arrestte izotonik IV sıvıyı makul bulur." },
    { id: "an16", card: "anafilaksi", stem: "Anafilakside üst havayolu ödemi için nebülize adrenalin hakkında hangisi doğrudur?",
      opts: ["IM adrenalinin yerine geçer", "IM adrenalinden sonra 5 mL 1:1000 eklenebilir, alternatif değildir", "Yalnız çocukta", "1:10000'den 1 mL", "Kontrendike"], ans: 1,
      exp: "IM adrenalin yapıldıktan sonra üst havayolu obstrüksiyonu için 1:1000 adrenalinden 5 mL nebülize verilebilir; IM adrenalinin alternatifi değildir." },
    { id: "an17", card: "anafilaksi", stem: "Anafilakside hipotansif erişkin için ilk sıvı bolusu hangisidir?",
      opts: ["2 L kolloid", "500 mL kristaloid", "10 mL/kg albümin", "250 mL %3 NaCl", "Sıvı verilmez"], ans: 1,
      exp: "Sıvı resüsitasyonunda erişkine 500 mL, çocuğa 10 mL/kg kristaloid (%0,9 NaCl veya dengeli) bolus verilir." },
    { id: "an18", card: "anafilaksi", stem: "Antihistaminiklerin anafilaksideki yeri hangisidir?",
      opts: ["İlk basamak ilaçtır", "Anafilaksi tedavisinde yeri yok; cilt bulgularını hafifletir", "Hipotansiyonu düzeltir", "Bronkospazmı çözer", "Bifazik reaksiyonu önler"], ans: 1,
      exp: "Antihistaminiklerin anafilaksi tedavisinde yeri yoktur; yalnız cilt bulgularını hafifletebilir. H2 bloker önerilmez." },
    { id: "an19", card: "anafilaksi", stem: "İlk IM adrenalinden 5 dakika sonra hırıltı ve hipotansiyon sürüyor. Sonraki adım hangisidir?",
      opts: ["30 dakika beklemek", "İkinci IM adrenalin dozu", "Steroid ve beklemek", "Antihistaminik", "Hemen glukagon"], ans: 1,
      exp: "Gerekirse 5 dakika sonra ikinci IM doz verilir; iki doza rağmen sürerse refrakter kabul edilip IV infüzyona geçilir." },
    { id: "an20", card: "anafilaksi", stem: "Anafilakside oksijen hedefi hangisidir?",
      opts: ["Her hastada %100", "SpO2 %94-98; tip 2 solunum yetmezliğinde %88-92", "%85 yeterli", "Oksijen verilmez", "%99-100"], ans: 1,
      exp: "Rezervuarlı maskeyle oksijen verilir; hedef SpO2 %94-98, tip 2 solunum yetmezliği olanlarda %88-92." }
  ]
});

  // 16-aky.js
T({
  card: {
    id: "aky",
    title: "Akut kalp yetmezliği",
    cat: "kardiyo",
    src: "AKY",
    checked: "22 Aralık 2026",
    tags: "akut kalp yetmezliği pulmoner ödem nt-probnp bnp b çizgisi nitrogliserin nitroprussid furosemid diüretik cpap niv hipertansif nyha",
    lead: "Tedavi hemodinami ve hacim odaklı. Hipertansif tabloda önce yüksek doz nitrat; normotansif konjesyonda IV diüretik. Normal natriüretik peptit AKY'yi olası dışı bırakır.",
    sections: [
      { h: "Tanı", items: [
        "Tek bir tanı testi yoktur; öykü, muayene, EKG, natriüretik peptit ve yatak başı USG birlikte değerlendirilir.",
        "<b>NT-proBNP ile tanıya yaklaşma:</b> <55 yaş >450, 55-75 yaş >900, >75 yaş >1800 pg/mL.",
        "<b>Dışlama eşikleri:</b> BNP <100, NT-proBNP <300, MR-proANP <120 pg/mL. Yüksek değer kalp dışı nedenlerde de görülür.",
        "BNP yarılanma ömrü yaklaşık 20 dk, NT-proBNP yaklaşık 2 saat.",
        "Akciğer USG: iki ya da daha fazla alanda ≥3 B çizgisi veya 8 bölgenin tamamında ≥10 B çizgisi oldukça özgül; B çizgisi yokluğu dışlamada natriüretik peptit kadar duyarlı.",
        "Sol yetmezlik: ortopne, PND, raller, S3. Sağ yetmezlik: boyun ven dolgunluğu, hepatomegali, hepatojuguler reflü, periferik ödem.",
        "EKG tetikleyici nedeni (iskemi, MI, aritmi) aramak için çekilir."
      ]},
      { h: "Oksijenasyon", items: [
        "Gerekirse HFNO, CPAP/NIV; yetersizlikte supraglottik ya da invaziv ventilasyon."
      ]},
      { h: "Hipertansif AKY", items: [
        "Kalp afterload'a duyarlıdır; bazı hastalarda SKB 150 bile dekompanzasyon yapar.",
        "<b>Nitrogliserin:</b> damar yolu açılana kadar dil altı 400 mcg (1-2 puf), 1-5 dakikada tekrarlanabilir; sonra IV. Yüksek dozda afterload'u da düşürür. Hipotansiyona dikkat.",
        "<b>Nitroprussid:</b> dirençli hipertansiyonda ya da 200 mcg/dk nitrogliserine rağmen; 0,3 mcg/kg/dk başla, 5-10 dakikada titre et, en çok 10 mcg/kg/dk.",
        "Hipertansif AKY'de vazodilatörsüz diürez artmış mortaliteyle ilişkilidir; diüretik KB kontrolünden sonra, gerekiyorsa."
      ]},
      { h: "Normotansif AKY ve diüretik", items: [
        "Konjesyon bulguları ve normal oksijenasyonda önce diürez.",
        "Barsak ödemi oral emilimi azaltır; semptomu az olsa da IV doz verilir.",
        "<b>Doz:</b> loop diüretik kullanmayana 40 mg IV furosemid; kullanana önceki günlük oral dozun 1-2,5 katı, iki IV bolusa bölünerek 12 saat arayla.",
        "İdrar takibi şart; yanıt düşükse doz iki katına çıkarılıp 30-60 dakikada tekrarlanabilir.",
        "Diüretiğe rağmen süren konjesyon vazodilatör ya da başka tedavi ihtiyacını gösterir."
      ]},
      { h: "Kaçınılacaklar", items: [
        "Morfin uzamış yatış ve mortaliteyle ilişkili; verilecekse düşük doz.",
        "Beta bloker akut dönemde başlanmaz (kronik dönemde mortaliteyi azaltır).",
        "Acilde ACE inhibitörü ve ARB başlamayı destekleyen yeterli çalışma yok.",
        "NSAİİ sodyum ve su tutar; dikkat."
      ]}
    ]
  },
  sorular: [
    { id: "ky1", card: "aky", stem: "Ani dispne, yaygın raller, SpO2 %86, KB 210/120 olan hastada ilk ilaç tedavisi hangisidir?",
      opts: ["Furosemid 80 mg IV tek başına", "Yüksek doz nitrogliserin (dil altı, ardından IV) ve NIV", "Morfin 10 mg IV", "Metoprolol IV", "Dobutamin"], ans: 1,
      exp: "Hipertansif akut kalp yetmezliğinde öncelik afterload ve preload'u azaltan yüksek doz nitrattır; vazodilatörsüz diürez artmış mortaliteyle ilişkilidir. Oksijenasyon için NIV kullanılır." },
    { id: "ky2", card: "aky", stem: "68 yaşında dispneli hastada NT-proBNP 1100 pg/mL. Yaşa göre yorum hangisidir?",
      opts: ["Eşiğin altında, AKY olası değil", "55-75 yaş için >900 eşiğini aşıyor, AKY lehine", "Yalnız >1800 anlamlı", "NT-proBNP yaşa göre değişmez", "Yalnız BNP kullanılır"], ans: 1,
      exp: "NT-proBNP tanıya yaklaşma eşikleri yaşa göre değişir: <55 yaş >450, 55-75 yaş >900, >75 yaş >1800 pg/mL." },
    { id: "ky3", card: "aky", stem: "Dispneli hastada NT-proBNP 180 pg/mL. Hangisi doğrudur?",
      opts: ["AKY tanısı konur", "<300 olduğu için AKY olası değildir", "Yaşla yorumlanamaz", "Ekokardiyografi şart değildir ama AKY kesin", "BNP tekrarlanmalı"], ans: 1,
      exp: "Dışlama eşikleri BNP <100, NT-proBNP <300, MR-proANP <120 pg/mL'dir; normal natriüretik peptit düzeyinde AKY olası değildir." },
    { id: "ky4", card: "aky", stem: "Nitrogliserin 200 mcg/dk infüzyonuna rağmen hipertansiyonu süren AKY'de sonraki ajan ve başlangıç dozu hangisidir?",
      opts: ["Nitroprussid 0,3 mcg/kg/dk, 5-10 dakikada titre", "Nitroprussid 10 mcg/kg/dk bolus", "Esmolol", "Hidralazin IM", "Enalapril oral"], ans: 0,
      exp: "Dirençli hipertansiyonda ya da 200 mcg/dk nitrogliserine rağmen IV nitroprussid endikedir; 0,3 mcg/kg/dk başlanır, 5-10 dakikada titre edilir, en çok 10 mcg/kg/dk." },
    { id: "ky5", card: "aky", stem: "Daha önce diüretik kullanmayan, normotansif, ödemli AKY hastasında başlangıç diüretik dozu hangisidir?",
      opts: ["Furosemid 20 mg oral", "Furosemid 40 mg IV bolus", "Furosemid 200 mg IV", "Spironolakton 25 mg", "Hidroklorotiyazid"], ans: 1,
      exp: "Loop diüretik kullanmayan hastada 40 mg IV furosemid başlangıç için idealdir; barsak ödemi oral emilimi azaltacağından IV yol tercih edilir." },
    { id: "ky6", card: "aky", stem: "Evde günde 80 mg oral furosemid alan hastada IV diüretik dozu nasıl hesaplanır?",
      opts: ["40 mg IV tek doz", "Günlük oral dozun 1-2,5 katı (80-200 mg), iki IV bolusa bölünerek 12 saat arayla", "Oral dozun yarısı IV", "Oral doza devam", "Sabit 500 mg"], ans: 1,
      exp: "IV doz önceki günün toplam oral dozunun 1-2,5 katıdır; iki bolusa bölünüp 12 saat arayla verilir." },
    { id: "ky7", card: "aky", stem: "IV furosemide 1 saatte idrar yanıtı yetersiz. Sonraki adım hangisidir?",
      opts: ["Diüretiği kesmek", "Dozu iki katına çıkarıp idrara göre 30-60 dakikada tekrar", "Oral doza geçmek", "Sıvı yüklemek", "Morfin eklemek"], ans: 1,
      exp: "Diüretik yanıtı idrar takibiyle izlenir; yanıt düşükse doz iki katına çıkarılır ve ihtiyaca göre 30-60 dakika arayla tekrarlanabilir." },
    { id: "ky8", card: "aky", stem: "Akciğer USG'de kalp yetmezliği tanısı için özgül kabul edilen bulgu hangisidir?",
      opts: ["Tek alanda 1 B çizgisi", "İki ya da daha fazla alanda en az 3 B çizgisi", "A çizgileri", "Akciğer kayması yokluğu", "Lung point"], ans: 1,
      exp: "İkiden fazla alanda en az 3 B çizgisi veya 8 bölgenin tamamında ≥10 B çizgisi kalp yetmezliği için oldukça özgüldür; B çizgisi yokluğu dışlamada natriüretik peptit kadar duyarlıdır." },
    { id: "ky9", card: "aky", stem: "AKY'de morfin kullanımı için hangisi doğrudur?",
      opts: ["Rutin önerilir", "Uzamış yatış ve mortaliteyle ilişkili; verilecekse düşük doz", "Preload'u azalttığı için ilk tercih", "Yalnız NIV ile birlikte", "Kontrendike değil, yüksek doz"], ans: 1,
      exp: "Morfin uzun hastanede kalış ve mortalite gibi olası yan etkileri nedeniyle kullanılacaksa düşük dozda kullanılmalıdır." },
    { id: "ky10", card: "aky", stem: "AKY ile gelen hastada akut dönemde hangisi başlanmaz?",
      opts: ["Nitrogliserin", "IV furosemid", "Beta bloker", "CPAP", "Oksijen"], ans: 2,
      exp: "Beta blokerler akut kalp yetmezliğinde başlanmaz; kronik dönemde sempatik sistemi baskılayarak mortaliteyi ve semptomları azaltır." },
    { id: "ky11", card: "aky", stem: "Hipertansif AKY'de nitrogliserin damar yolu açılana kadar nasıl verilir?",
      opts: ["Dil altı 400 mcg (1-2 puf), 1-5 dakikada tekrarlanabilir", "Transdermal 5 mg tek", "IM 1 mg", "Oral 40 mg", "Verilmez"], ans: 0,
      exp: "IV yol sağlanana kadar dil altı 1-2 puf (400 mcg) verilir ve 1-5 dakika aralıkla tekrarlanabilir; hipotansiyona dikkat edilir." },
    { id: "ky12", card: "aky", stem: "Hangisi sağ ventrikül yetmezliği bulgusudur?",
      opts: ["Ortopne", "Paroksismal noktürnal dispne", "Hepatojuguler reflü", "Pulmoner raller", "Pulsus alternans"], ans: 2,
      exp: "Boyun ven dolgunluğu, hepatomegali, hepatojuguler reflü, asit ve periferik ödem sağ yetmezlik bulgularıdır; ortopne, PND ve raller sol yetmezliği düşündürür." },
    { id: "ky13", card: "aky", stem: "Diyastolik disfonksiyonun en sık nedeni hangisidir?",
      opts: ["Miyokardit", "Kronik hipertansiyona bağlı ventrikül hipertrofisi", "Alkol", "Kapak hastalığı", "Sepsis"], ans: 1,
      exp: "Korunmuş EF'li yetmezlikte ventrikül gevşemesi bozulur; en sık neden kronik hipertansiyon ve ventrikül hipertrofisidir." },
    { id: "ky14", card: "aky", stem: "BNP ile NT-proBNP arasındaki farklardan biri hangisidir?",
      opts: ["BNP inaktiftir", "NT-proBNP'nin yarılanma ömrü (yaklaşık 2 saat) BNP'den (yaklaşık 20 dk) uzundur", "İkisi atriyumdan salınır", "NT-proBNP aktif hormondur", "BNP böbrek yetmezliğinden etkilenmez"], ans: 1,
      exp: "BNP fizyolojik aktif, yarılanma ömrü yaklaşık 20 dakika; NT-proBNP inaktif, yarılanma ömrü yaklaşık 2 saattir. İkisi de esas olarak ventrikülden salınır." },
    { id: "ky15", card: "aky", stem: "Kalp yetmezliği tanısından sonra 5 yıllık mortalite yaklaşık ne kadardır?",
      opts: ["%5", "%15", "%30", "%50", "%80"], ans: 3,
      exp: "Kalp yetmezliği tanısı sonrası hastaların 5 yıl içindeki mortalitesi yaklaşık %50'dir." },
    { id: "ky16", card: "aky", stem: "Spironolaktonun kalp yetmezliğinde kullanılma nedeni hangisidir?",
      opts: ["Güçlü diüretik etkisi", "Remodeling üzerine etkisiyle mortaliteyi azaltması", "Akut pulmoner ödemi çözmesi", "Hipokalemi yapması", "Afterload'u düşürmesi"], ans: 1,
      exp: "Potasyum tutucu diüretikler diüretik etkilerinden çok remodeling üzerindeki etkileri ve mortaliteyi azaltmaları için kullanılır." },
    { id: "ky17", card: "aky", stem: "Loop diüretiğe rağmen konjesyon ve dispnesi süren hastada bu durum neyi gösterir?",
      opts: ["Diüretiğin kesilmesi gerektiğini", "Vazodilatör ya da başka bir tedavi ihtiyacını", "Tanının yanlış olduğunu", "Hipovolemiyi", "Morfin ihtiyacını"], ans: 1,
      exp: "Loop diüretik tedavisine rağmen devam eden konjesyon veya dispne vazodilatör ya da başka bir tedaviye ihtiyaç olduğunu gösterir." },
    { id: "ky18", card: "aky", stem: "Hafif semptomlu AKY hastasında diüretiğin oral yerine IV verilme nedeni hangisidir?",
      opts: ["Daha ucuz", "Barsak ödemi oral emilimi azaltabilir", "Oral form yok", "Hipokalemiyi önler", "Böbreği korur"], ans: 1,
      exp: "Az semptomlu hastalar da IV doz almalıdır; barsak ödemi başlangıçta verilen oral dozun emilimini azaltabilir." },
    { id: "ky19", card: "aky", stem: "AKY ile gelen hastada EKG çekilmesinin temel amacı hangisidir?",
      opts: ["Tanıyı koymak", "Tetikleyen nedeni (iskemi, MI, aritmi) bulmak", "EF'yi ölçmek", "NT-proBNP yerine geçmek", "Diüretik dozunu belirlemek"], ans: 1,
      exp: "EKG altta yatan ya da tetikleyen nedeni bulmak için kullanılır; iskemi, MI veya aritmi tabloya neden olabilir." },
    { id: "ky20", card: "aky", stem: "NYHA sınıf III kalp yetmezliği hangisini tanımlar?",
      opts: ["Kısıtlama yok", "Olağan aktivitede semptom", "Olağandan daha az aktivitede belirgin semptom, istirahatte rahat", "İstirahatte semptom", "Yalnız ağır egzersizde semptom"], ans: 2,
      exp: "Sınıf III'te fiziksel aktivitede belirgin sınırlama vardır: istirahatte rahattır ama olağandan daha az aktivite semptoma yol açar. Sınıf IV'te istirahatte de semptom olabilir." }
  ]
});

  // 17-senkop.js
T({
  card: {
    id: "senkop",
    title: "Senkop",
    cat: "kardiyo",
    src: "SENK",
    checked: "22 Aralık 2026",
    tags: "senkop presenkop bayılma vazovagal ortostatik kardiyak aritmi aort stenozu hcm karotis sinüs kanada senkop risk skoru csrs ekg qt",
    lead: "Acildeki amaç nedeni bulmaktan çok ölüm ve ciddi olay riskini belirlemek. Herkese EKG; nedeni açıklanamayanda Kanada skoru. Prodromsuz, eforla ya da yatarken olan senkop kardiyak düşündürür.",
    sections: [
      { h: "Tanım ve nedenler", items: [
        "Kendiliğinden ve tam düzelen, postüral tonus kaybıyla giden kısa bilinç kaybı. Presenkop aynı mekanizma ve riski taşır, aynı yönetilir.",
        "Beyin perfüzyonu yaklaşık 10 saniye kesilirse ya da %35-50 azalırsa gelişir.",
        "Dağılım: vazovagal %21, kardiyak %10, ortostatik %9, ilaç %7, nörolojik %4, belirlenemeyen %37.",
        "Kalıcı nörolojik defisit ya da süren bilinç bozukluğu varsa gerçek senkop değildir."
      ]},
      { h: "Kardiyak senkop", items: [
        "Yapısal: aort darlığı (göğüs ağrısı, eforla dispne, senkop üçlüsü), hipertrofik kardiyomiyopati, masif PE, akut MI.",
        "Aritmiye bağlı senkop tipik olarak prodromsuz ve anidir.",
        "Eforla senkop, ani çarpıntı sonrası senkop, yapısal kalp hastalığı, ailede ani ölüm kırmızı bayraktır.",
        "65 yaş üstünde açıklanamayan düşme ya da tek araçlı kaza (yoldan çıkma) senkop olabilir."
      ]},
      { h: "Refleks ve ortostatik", items: [
        "Vazovagal: yavaş başlangıç ve prodrom; yaşla sıklığı azalır.",
        "Karotis sinüs sendromu: tıraş, baş çevirme, sıkı yaka; >3 saniye asistoli. Acilde karotis masajı yapılmaz.",
        "Ortostatik hipotansiyon: ayağa kalkınca SKB >20 veya DKB >10 mmHg düşüş. Yaşlıda nedeni ortostaza bağlamadan önce ciddi nedenler dışlanır.",
        "Yılda beşten fazla tekrarlayan senkop aritmiden çok vazovagal ya da psikiyatrik neden düşündürür.",
        "Kısa tonik-klonik kasılmalar senkopta da görülür; postiktal dönem, dil ısırma, aura nöbeti düşündürür."
      ]},
      { h: "Değerlendirme", items: [
        "Olmazsa olmaz: ayrıntılı öykü, kardiyak ve nörolojik muayene, ortostatik vitaller, iki koldan KB, rektal muayene, EKG ve ritim izlemi.",
        "EKG dışında rutin test yoktur; laboratuvar öykü ve muayeneye göre. Doğurganlık çağındaki kadında gebelik testi.",
        "Yüksek BUN 30 günlük kötü sonucu, troponin ve natriüretik peptit morbidite riskini öngörür.",
        "Tam düzelen izole senkopta nörolojik neden düşünülmüyorsa BT/MR gerekmez.",
        "Senkopla gelenlerde PE sıklığı %0,06-1,4; yalnız risk faktörü ya da bulgu varsa araştırılır."
      ]},
      { h: "Kanada senkop risk skoru", items: [
        "Acildeki değerlendirme sonunda nedeni belirgin olmayan 16 yaş ve üstü hastada 30 günlük ciddi sonucu öngörür.",
        "Değişkenler: vazovagal yatkınlık, kalp hastalığı öyküsü, acilde SKB <90 veya >180, troponin >99. persentil, anormal QRS aksı, QTc >480 ms.",
        "Çok düşük ve düşük risk taburcu edilebilir; orta riskte ortak karar; yüksek ve çok yüksek riskte yatış.",
        "Monitör izlemi: düşük riskte 2 saat, düşük risk dışında 6 saat gözlem altta yatan aritmilerin yaklaşık yarısını yakalar."
      ]},
      { h: "Tedavi", items: [
        "Nedene yönelik. Beta bloker vazovagal atakları azaltmaz.",
        "Net vazovagal, ortostatik ya da ilaca bağlı senkopta eksiklik giderilince yatış gerekmez."
      ]}
    ]
  },
  sorular: [
    { id: "sk1", card: "senkop", stem: "60 yaşında hasta merdiven çıkarken bayılıyor; muayenede sistolik ejeksiyon üfürümü var. Öncelikli düşünülecek neden hangisidir?",
      opts: ["Vazovagal senkop", "Aort darlığı", "Ortostatik hipotansiyon", "Hiperventilasyon", "Karotis sinüs sendromu"], ans: 1,
      exp: "Eforla senkop yapısal kalp hastalığını düşündürür; göğüs ağrısı, eforla dispne ve senkop aort darlığının klasik üçlüsüdür. Üfürüm yatış ve ileri değerlendirme gerektirir." },
    { id: "sk2", card: "senkop", stem: "Ortostatik hipotansiyon tanımı hangisidir?",
      opts: ["Ayakta SKB'de >10 mmHg düşüş", "Ayakta SKB'de >20 veya DKB'de >10 mmHg düşüş", "Nabızda 10/dk artış", "SKB <100", "DKB'de >20 düşüş"], ans: 1,
      exp: "Postüral hipotansiyon, ayağa kalkınca sistolik basınçta 20 mmHg'den veya diyastolik basınçta 10 mmHg'den fazla düşüş olarak tanımlanır." },
    { id: "sk3", card: "senkop", stem: "Hangisi Kanada senkop risk skorunun değişkeni değildir?",
      opts: ["Vazovagal yatkınlık", "Kalp hastalığı öyküsü", "QTc >480 ms", "Troponin >99. persentil", "Hemoglobin <9 g/dL"], ans: 4,
      exp: "Kanada skoru vazovagal yatkınlık, kalp hastalığı, acilde SKB <90 veya >180, yüksek troponin, anormal QRS aksı ve QTc >480 ms değişkenlerini kullanır; hemoglobin değişken değildir." },
    { id: "sk4", card: "senkop", stem: "Senkopla gelen her hastaya yapılması gereken tek rutin test hangisidir?",
      opts: ["Beyin BT", "EKG", "D-dimer", "EEG", "Karotis doppler"], ans: 1,
      exp: "EKG dışında hiçbir test rutin olarak düşünülmemelidir; diğer laboratuvar ve görüntüleme öykü ve muayeneye göre istenir." },
    { id: "sk5", card: "senkop", stem: "Tam düzelmiş, nörolojik bulgusu olmayan, izole senkoplu genç hastada beyin BT için hangisi doğrudur?",
      opts: ["Rutin çekilir", "Nörolojik neden düşünülmüyorsa gerekmez", "MR tercih edilir", "Kontrastlı BT şart", "Yalnız 40 yaş üstünde"], ans: 1,
      exp: "Kısa sürede tam düzelen izole senkopta nörolojik bir neden düşünülmüyorsa BT veya MR gibi ileri görüntülemeye gerek yoktur." },
    { id: "sk6", card: "senkop", stem: "Tıraş olurken ya da başını çevirirken bayılan yaşlı erkekte düşünülecek tanı ve acil serviste yapılmaması gereken hangisidir?",
      opts: ["Vazovagal; tilt testi acilde yapılır", "Karotis sinüs sendromu; acilde karotis masajı yapılmaz", "Ortostatik; ayağa kaldırma testi yapılmaz", "Epilepsi; EEG yapılmaz", "AS; EKO yapılmaz"], ans: 1,
      exp: "Karotis sinüs aşırı duyarlılığında dış basınç vagal yanıtla bradikardi ve 3 saniyeden uzun asistoli yapar. Karotis masajı acil servis değerlendirmesinin parçası değildir." },
    { id: "sk7", card: "senkop", stem: "Kanada skoruna göre orta risk çıkan hasta için öneri hangisidir?",
      opts: ["Hemen taburcu", "Ortak karar", "Mutlaka yoğun bakım", "Tilt testi", "Pacemaker"], ans: 1,
      exp: "Çok düşük ve düşük riskliler taburcu edilebilir, yüksek ve çok yüksek riskliler yatırılabilir; orta riskte hasta ile ortak karar alınır." },
    { id: "sk8", card: "senkop", stem: "Kanada skoruna göre düşük riskli hastada acilde EKG monitör izlemi ne kadar önerilir?",
      opts: ["30 dakika", "2 saat", "6 saat", "24 saat", "Gerekmez"], ans: 1,
      exp: "Düşük risklilerde 2 saatlik, düşük risk dışındakilerde 6 saatlik gözlem altta yatan aritmilerin yaklaşık yarısını tespit eder." },
    { id: "sk9", card: "senkop", stem: "Hangi öykü kardiyak senkobu en çok düşündürür?",
      opts: ["Uzun süre ayakta kaldıktan sonra terleme ve bulantı ile bayılma", "Prodromsuz, ani bilinç kaybı ve yaralanma", "Kan görünce bayılma", "Yılda 6 kez tekrarlayan bayılma", "Ayağa kalkınca baş dönmesi"], ans: 1,
      exp: "Aritmiye bağlı senkop tipik olarak prodromsuz ve anidir; uyarısız düşmeye bağlı travma bulguları buna işaret edebilir." },
    { id: "sk10", card: "senkop", stem: "Yılda beşten fazla tekrarlayan senkop öyküsü neyi daha çok düşündürür?",
      opts: ["Aritmi", "Vazovagal veya psikiyatrik neden", "Aort darlığı", "PE", "SAK"], ans: 1,
      exp: "Bir yılda beşten fazla tekrarlayan senkopun nedeninin aritmiden çok vazovagal veya psikiyatrik olma olasılığı daha yüksektir." },
    { id: "sk11", card: "senkop", stem: "Bilinç kaybı sonrası kalıcı sağ hemiparezisi olan hasta için doğru ifade hangisidir?",
      opts: ["Vazovagal senkop", "Kalıcı defisit olduğu için gerçek senkop değildir; inme/kanama araştırılır", "Ortostatik senkop", "Karotis sinüs", "Senkop, taburcu"], ans: 1,
      exp: "Senkopta belirtiler geçici olmalıdır; kalıcı nörolojik defisit ya da değişmiş mental durum varsa gerçek senkop yoktur." },
    { id: "sk12", card: "senkop", stem: "Senkop sonrası 30 günlük kötü sonucu öngören laboratuvar bulgusu hangisidir?",
      opts: ["Düşük sodyum", "Yüksek BUN", "Düşük kalsiyum", "Yüksek ALT", "Yüksek amilaz"], ans: 1,
      exp: "Yüksek kan üre azotu senkop sonrası 30 günlük olumsuz sonuçları öngörür; troponin ve natriüretik peptitler de morbidite riskini belirler. Elektrolitler nedeni saptamada nadiren yararlıdır." },
    { id: "sk13", card: "senkop", stem: "Vazovagal senkop tedavisinde hangisi etkisizdir?",
      opts: ["Tetikleyiciden kaçınma", "Beta bloker", "Sıvı alımı", "Prodromda yatma", "Eğitim"], ans: 1,
      exp: "Beta blokerlerin kullanımı vazovagal senkop ataklarını azaltmaz; tedavi tanıya yöneliktir." },
    { id: "sk14", card: "senkop", stem: "Senkopla gelen hastada kısa süreli tonik-klonik kasılmalar oldu, postiktal dönem yok, hasta hemen kendine geldi. Yorum hangisidir?",
      opts: ["Kesin epileptik nöbet", "Senkoba eşlik eden kısa kasılmalar olabilir", "Status epileptikus", "Psikojenik nöbet kesin", "SAK"], ans: 1,
      exp: "Hafif, kısa tonik-klonik aktivite başka nedenli senkopa sıklıkla eşlik eder. Postiktal dönem, dil ısırma, idrar kaçırma ve aura nöbeti düşündürür." },
    { id: "sk15", card: "senkop", stem: "Aşağıdakilerden hangisi senkopta yatış önerilen bir durum değildir?",
      opts: ["Eforla senkop", "Ani çarpıntı sonrası senkop", "Ailede ani kardiyak ölüm", "Kan alma sırasında prodromla tipik vazovagal senkop, tam düzelme", "EKG'de ileti anormalliği"], ans: 3,
      exp: "Net vazovagal senkopta kardiyovasküler risk artışı yoktur ve yatış gerekmez. Eforla senkop, ani çarpıntı, ileti bozukluğu, yapısal kalp hastalığı ve ailede ani ölüm yatış için önerilir." },
    { id: "sk16", card: "senkop", stem: "Senkop nedenleri arasında en büyük grup hangisidir?",
      opts: ["Kardiyak", "Ortostatik", "Vazovagal", "Nedeni belirlenemeyen", "Nörolojik"], ans: 3,
      exp: "Dağılımda nedeni belirlenemeyen senkop yaklaşık %37 ile en büyük gruptur; vazovagal %21, kardiyak %10, ortostatik %9." },
    { id: "sk17", card: "senkop", stem: "Presenkop için hangisi doğrudur?",
      opts: ["Önemsizdir, değerlendirme gerekmez", "Senkopla aynı mekanizma ve riski taşır, aynı yönetilir", "Yalnız psikiyatrik nedenlidir", "Kanada skoru uygulanmaz", "Her zaman ortostatiktir"], ans: 1,
      exp: "Presenkop senkopla aynı patofizyolojik süreçleri paylaşır ve benzer riskleri taşır; senkop gibi yönetilir." },
    { id: "sk18", card: "senkop", stem: "Senkopla gelen 25 yaşında kadında rutin olarak bakılması gereken test hangisidir (EKG dışında)?",
      opts: ["Troponin", "Beta-hCG", "D-dimer", "TSH", "Beyin BT"], ans: 1,
      exp: "Doğurganlık çağındaki kadınlarda gebelik testi bakılır; ektopik gebelik senkopla başvurabilir." },
    { id: "sk19", card: "senkop", stem: "Senkop değerlendirmesinde iki koldan kan basıncı ölçmenin amacı hangisidir?",
      opts: ["Ortostazı göstermek", "Aort diseksiyonu ve subklavian çalma gibi damar nedenlerini yakalamak", "Hipertansiyonu tanımak", "Kanada skorunu hesaplamak", "Volüm durumunu ölçmek"], ans: 1,
      exp: "Her iki koldan tansiyon farkı diseksiyon ve subklavian çalma gibi damar kaynaklı nedenleri düşündürür; olmazsa olmaz muayene parçasıdır." },
    { id: "sk20", card: "senkop", stem: "Kanada skoru hangi hastaya ve ne zaman uygulanır?",
      opts: ["Tüm senkoplara triyajda", "Acil değerlendirmesi sonunda nedeni belirgin olmayan 16 yaş ve üstü hastaya", "Yalnız kardiyak senkopa", "Yalnız 65 yaş üstüne", "Çocuklara"], ans: 1,
      exp: "Kanada skoru acildeki değerlendirmenin sonunda nedeni belirgin olmayan 16 yaş ve üstü hastada disposition kararı için kullanılır." }
  ]
});

  // 18-hemoptizi.js
T({
  card: {
    id: "hemoptizi",
    title: "Hemoptizi, ampiyem ve akciğer absesi",
    cat: "pulmoner",
    src: "HEMOP",
    checked: "22 Aralık 2026",
    tags: "hemoptizi masif hemoptizi bronşiyal arter embolizasyonu selektif entübasyon bronkoskopi ampiyem plevral sıvı akciğer absesi anaerob",
    lead: "Hemoptizide hastayı kan kaybı değil boğulma öldürür. Havayolu, oksijenasyon, iki geniş damar yolu; entübasyonda en geniş tüp, kanayan taraf biliniyorsa sağlam tarafa selektif entübasyon.",
    sections: [
      { h: "Kaynak ve nedenler", items: [
        "Önce kanın kaynağı ayırt edilir: GİS, burun, orofarinks.",
        "Akciğer kanamalarının çoğu bronşiyal arter kaynaklıdır (yaklaşık %90).",
        "Nedenler: enfeksiyon (bronşit, tüberküloz, aspergilloma), bronşektazi, trakeoarteriyel fistül (trakeostomi), PE, kalp yetmezliği, mitral darlık, vaskülit, tümör, iyatrojenik, travma, kokain, katamenial.",
        "Risk sorgusu: sigara, tromboemboli, akciğer kanseri, koagülopati, bağ doku hastalığı, vaskülit, madde."
      ]},
      { h: "Minör ve masif", items: [
        "Minör hemoptizi tanımı tartışmalıdır; <100 mL, kendini sınırlayan, balgamda çizgi şeklinde, vitali normal, komorbiditesi olmayan olgular minör kabul edilebilir (yaklaşık %80).",
        "Masif hemoptizide hacimden çok klinik önemlidir: hipoksi, takipne, kardiyopulmoner rezerv. Kan çıkarmayan ama satürasyonu düşen hasta da tehlikededir.",
        "Masif hemoptizide akciğer grafisi nadiren normaldir; BT ve BT anjiyo kaynağı gösterir.",
        "Laboratuvar: hemogram, trombosit, koagülasyon, böbrek ve karaciğer testleri, kan grubu."
      ]},
      { h: "Masif hemoptizi yönetimi", items: [
        "ABC, oksijen, en az iki geniş damar yolu; sıvı/kan resüsitasyonu (1:1:1) ve koagülopatinin düzeltilmesi.",
        "Entübasyonda geniş aspiratör ve glottisten geçebilecek en geniş tüp (8-8,5).",
        "Kanayan taraf biliniyorsa sağlam akciğere selektif entübasyon; çift lümenli tüp seçenek. Bronkoskopla yönlendirme ya da tüp çevirme tekniği (sol için başarı daha düşük).",
        "Rijit bronkoskopi havayolu kontrolü ve lokal tedavi sağlar; fleksibl perifere ulaşır ama aspirasyon kapasitesi düşüktür.",
        "<b>Bronşiyal arter embolizasyonu:</b> başarı %70-90, tekrarlama yaklaşık %30. Komplikasyonlar: transvers miyelit, spinal iskemi. Bronşiyal arter kaynaklıysa önce embolizasyon, sonra bronkoskopik kontrol önerilir."
      ]},
      { h: "Ampiyem", items: [
        "Pnömonilerin %20-40'ında efüzyon, bunların %5-10'u ampiyeme ilerler.",
        "Risk: aspirasyon, kötü ağız hijyeni, immünsüpresyon, kanser, damar içi madde, alkol.",
        "Pnömoni tedavisine rağmen düzelmeyen, kilo kaybı ve gece terlemesi olan hastada düşünülür. USG'de ekojen sıvı ± septa.",
        "Örnekte pü, Gram/kültür pozitifliği, glukoz <40, LDH >1000, pH <7,2.",
        "Tedavi: drenaj + antibiyotik; lokülasyonda fibrinolitik veya VATS. Kültürlerin yaklaşık %40'ı negatif; anaerobları kapsa (piperasilin-tazobaktam, ampisilin-sulbaktam, karbapenem). Hastane kaynaklıda vankomisin ve psödomonas kapsamı."
      ]},
      { h: "Akciğer absesi", items: [
        "Oral içeriğin aspirasyonu ve kötü ağız hijyeniyle parankimde lokal nekroz; sinsi seyir (2-4 hafta öksürük, ateş, plöritik ağrı, hemoptizi, kilo kaybı).",
        "Sekonder abselerde (kanser, immünsüpresyon) mortalite %50'yi aşabilir.",
        "Ampirik tedavi: ampisilin-sulbaktam 3 g IV 6 saatte bir, ya da karbapenem, ya da klindamisin + sefalosporin.",
        "Çoğu spontan drene olur; %11-21'inde girişim gerekir."
      ]}
    ]
  },
  sorular: [
    { id: "hm1", card: "hemoptizi", stem: "Masif hemoptizili hastada mortalitenin en önemli nedeni hangisidir?",
      opts: ["Hemorajik şok", "Asfiksi (havayolunun kanla dolması)", "Anemi", "Sepsis", "Aritmi"], ans: 1,
      exp: "Masif hemoptizide hastayı genellikle kan kaybı değil havayolunun kanla dolması ve oksijenasyonun bozulması öldürür; yönetim ABC ile başlar." },
    { id: "hm2", card: "hemoptizi", stem: "Sağ akciğerden kanadığı bilinen masif hemoptizili hastada entübasyon stratejisi hangisidir?",
      opts: ["Sağ ana bronşa selektif entübasyon", "Sol (sağlam) ana bronşa selektif entübasyon veya çift lümenli tüp", "Küçük çaplı tüp", "Nazotrakeal entübasyon", "Entübasyondan kaçınılır"], ans: 1,
      exp: "Kanayan hemitoraks biliniyorsa sağlam akciğer selektif entübasyonla ya da çift lümenli tüple korunur; bronkoskop yönlendirmesi veya tüp çevirme tekniği kullanılabilir." },
    { id: "hm3", card: "hemoptizi", stem: "Masif hemoptizide entübasyon için tüp seçimi hangisidir?",
      opts: ["6,0 tüp", "Glottisten geçebilecek en geniş tüp (8-8,5)", "Kafsız tüp", "Nazotrakeal tüp", "Supraglottik cihaz yeterli"], ans: 1,
      exp: "Geniş tüp bronkoskopi ve kanın aspirasyonuna olanak verir; glottisten geçebilecek en geniş tüp (8-8,5) seçilir." },
    { id: "hm4", card: "hemoptizi", stem: "Akciğer kaynaklı hemoptizinin en sık kaynağı olan damar sistemi hangisidir?",
      opts: ["Pulmoner arter", "Bronşiyal arter", "Pulmoner ven", "İnterkostal arter", "Aort"], ans: 1,
      exp: "Arteriyel hemoptizinin yaklaşık %90'ı bronşiyal arter kaynaklıdır; bu nedenle bronşiyal arter embolizasyonu etkili bir tedavidir." },
    { id: "hm5", card: "hemoptizi", stem: "Bronşiyal arter embolizasyonunun korkulan komplikasyonu hangisidir?",
      opts: ["Pnömotoraks", "Transvers miyelit ve spinal iskemi", "Hiperkalemi", "Böbrek taşı", "Pankreatit"], ans: 1,
      exp: "Bronşiyal arter embolizasyonunda spinal arterlerin etkilenmesiyle transvers miyelit ve spinal iskemi gelişebilir; pulmoner emboli ve embolik materyalin dağılması da görülür." },
    { id: "hm6", card: "hemoptizi", stem: "Bronşiyal arter embolizasyonunun başarı ve tekrarlama oranları hangisidir?",
      opts: ["%30 başarı, %70 tekrar", "%70-90 başarı, yaklaşık %30 tekrar", "%100 başarı, tekrar yok", "%50 başarı, %5 tekrar", "%10 başarı"], ans: 1,
      exp: "Embolizasyon %70-90 başarı sağlar ama yaklaşık %30 tekrarlama riski vardır." },
    { id: "hm7", card: "hemoptizi", stem: "Trakeostomili hastada trakeostomiden parlak kırmızı kanama. Akla gelmesi gereken hayati tanı hangisidir?",
      opts: ["Trakeit", "Trakeoarteriyel (trakeoinnominat) fistül", "Pnömoni", "Bronşektazi", "Mukus tıkacı"], ans: 1,
      exp: "Trakeostomili hastada kanama trakeoarteriyel fistülün habercisi olabilir; yapısal hemoptizi nedenleri arasında yer alır ve hızla ölümcül seyredebilir." },
    { id: "hm8", card: "hemoptizi", stem: "Rijit bronkoskopinin fleksibl bronkoskopiye üstünlüğü hangisidir?",
      opts: ["Perifere ve üst loblara daha iyi ulaşır", "Daha iyi havayolu kontrolü ve lokal tedavi olanağı", "Sedasyon gerektirmez", "Yatak başında kolay", "Daha ucuz"], ans: 1,
      exp: "Rijit bronkoskopi gelişmiş havayolu kontrolü ve lokal tedavi sağlar ama genel anestezi/derin sedasyon gerektirir; fleksibl perifere ulaşır ama aspirasyon kapasitesi düşüktür." },
    { id: "hm9", card: "hemoptizi", stem: "Minör hemoptizi için hangisi uygun bir tanımdır?",
      opts: ["600 mL/24 saat", "Kendini sınırlayan, balgamda çizgi şeklinde, vitali normal, komorbiditesi olmayan", "Hipoksi ile birlikte", "Akciğer grafisinde konsolidasyon", "Entübasyon gerektiren"], ans: 1,
      exp: "Miktar tartışmalı olsa da 100 mL altı, kendini sınırlayan, balgamda çizgi şeklinde, vital bulguları normal ve komorbiditesi olmayan olgular minör kabul edilebilir." },
    { id: "hm10", card: "hemoptizi", stem: "Plevral sıvı örneğinde ampiyemi destekleyen bulgu hangisidir?",
      opts: ["pH 7,45", "Glukoz 90", "LDH >1000 ve pH <7,2", "Berrak sarı sıvı", "Protein 2 g/dL"], ans: 2,
      exp: "Pü görünümü, pozitif Gram/kültür, glukoz <40, LDH >1000 ve pH <7,2 ampiyemi destekler." },
    { id: "hm11", card: "hemoptizi", stem: "Ampiyemde ampirik antibiyotik seçerken hangisi özellikle kapsanmalıdır?",
      opts: ["Yalnız pnömokok", "Anaeroblar", "Yalnız atipikler", "Mantarlar", "Virüsler"], ans: 1,
      exp: "Ampiyem kültürlerinin yaklaşık %40'ı negatiftir ve anaeroblar sıktır; beta-laktam/beta-laktamaz inhibitörü, karbapenem veya klindamisin gibi anaerob kapsamlı rejim seçilir." },
    { id: "hm12", card: "hemoptizi", stem: "Lokülasyonlu ampiyemde drenaj ve antibiyotiğe ek seçenek hangisidir?",
      opts: ["Steroid", "İntraplevral fibrinolitik veya VATS", "Yalnız gözlem", "Antifungal", "Torasentez tekrarı yeterli"], ans: 1,
      exp: "Lokülasyon veya septa varlığında drenaj ve antibiyotiğe fibrinolitik ya da VATS eklenebilir." },
    { id: "hm13", card: "hemoptizi", stem: "Kötü ağız hijyeni olan alkolik hastada 3 haftalık öksürük, ateş ve kilo kaybı; grafide hava-sıvı seviyeli kavite. Ampirik tedavi hangisidir?",
      opts: ["Amoksisilin oral", "Ampisilin-sulbaktam IV", "Azitromisin", "Antitüberküloz dörtlü hemen", "Flukonazol"], ans: 1,
      exp: "Aspirasyona bağlı akciğer absesinde anaerob ve fakültatif streptokok kapsamı gerekir: ampisilin-sulbaktam 3 g IV 6 saatte bir, ya da karbapenem ya da klindamisin + sefalosporin." },
    { id: "hm14", card: "hemoptizi", stem: "Akciğer absesinde drenaj için hangisi doğrudur?",
      opts: ["Her hastaya perkütan drenaj", "Çoğu spontan drene olur; %11-21'inde girişim gerekir", "Her zaman cerrahi rezeksiyon", "Drenaj kontrendike", "Yalnız bronkoskopiyle"], ans: 1,
      exp: "Abselerin çoğu spontan drene olur; yaklaşık %11-21'inde girişim gerekir, başarı yaklaşık %84'tür." },
    { id: "hm15", card: "hemoptizi", stem: "Masif hemoptizide akciğer grafisi için hangisi doğrudur?",
      opts: ["Sıklıkla normaldir", "Nadiren normal çıkar", "Çekilmez", "Kaynağı her zaman gösterir", "BT'den üstündür"], ans: 1,
      exp: "Masif hemoptizide akciğer grafisi nadiren normaldir; kaynağı göstermek için BT ve BT anjiyografi kullanılır." },
    { id: "hm16", card: "hemoptizi", stem: "Hemoptiziyle gelen hastada ilk adım hangisidir?",
      opts: ["Bronkoskopi", "Kanın akciğer kaynaklı olduğunu doğrulamak (burun, orofarinks, GİS ayrımı)", "TXA", "BT anjiyo", "Antibiyotik"], ans: 1,
      exp: "Önce kanın kaynağı ayırt edilir: GİS, burun ve orofarinks kaynaklı kanama hemoptiziyi taklit eder. Öykü olguların yaklaşık yarısında doğru odağı gösterir." },
    { id: "hm17", card: "hemoptizi", stem: "Pnömoni tedavisi alan hastada ateş ve plevral efüzyon gerilemiyor. Sonraki adım hangisidir?",
      opts: ["Antibiyotiği değiştirip taburcu", "USG ve plevral sıvı örneklemesi", "Steroid", "Yalnız kontrol grafisi 2 hafta sonra", "Bronkoskopi"], ans: 1,
      exp: "Pnömoni tedavisine rağmen semptomları gerilemeyen hastada ampiyemden şüphelenilir; USG ile değerlendirilip sıvı örneklenir." },
    { id: "hm18", card: "hemoptizi", stem: "Sekonder akciğer absesinde mortalite için hangisi doğrudur?",
      opts: ["Primerle aynı", "Primerden belirgin yüksek (%50'yi aşabilir)", "Sıfıra yakın", "Yalnız çocukta yüksek", "Tedaviyle değişmez"], ans: 1,
      exp: "Primer abselerde mortalite %1-38 iken kanser, immünsüpresyon, sepsis gibi zeminde gelişen sekonder abselerde %50'yi aşabilir." },
    { id: "hm19", card: "hemoptizi", stem: "Masif hemoptizide destek tedavisinde hangisi yer almaz?",
      opts: ["En az iki geniş damar yolu", "Koagülopatinin düzeltilmesi", "Dengeli kan ürünü", "Kan grubu ve çapraz eşleştirme", "Rutin yüksek doz kristaloid ile KB'yi normale zorlamak"], ans: 4,
      exp: "Masif hemoptizide iki geniş damar yolu, 1:1:1 kan ürünü ve koagülopatinin düzeltilmesi yer alır; büyük hacim kristaloid önerilmez." },
    { id: "hm20", card: "hemoptizi", stem: "Bronşiyal arter kaynaklı masif hemoptizide önerilen sıra hangisidir?",
      opts: ["Önce cerrahi, sonra embolizasyon", "Önce bronşiyal arter embolizasyonu, sonra bronkoskopik kontrol", "Yalnız gözlem", "Önce fibrinolitik", "Önce torakotomi"], ans: 1,
      exp: "Kaynak bronşiyal arterse önce embolizasyon, ardından bronkoskopik kontrol önerilir; uygun hasta ve girişimsel olanak gerekir." }
  ]
});

  // 19-gis.js
T({
  cats: [{ id: "gis", name: "Gastroenteroloji", hint: "GİS kanama" }],
  card: {
    id: "gis-kanama",
    title: "Üst ve alt GİS kanaması",
    cat: "gis",
    src: "GISK",
    checked: "22 Aralık 2026",
    tags: "gis kanama üst gis alt gis hematemez melena hematokezya varis ppi pantoprazol omeprazol oktreotid seftriakson sengstaken endoskopi bun kreatinin divertikül anjiyodisplazi mezenter iskemi",
    lead: "Stabilizasyon ve tanı birlikte yürür. Restriktif transfüzyon (Hb 7, iskemik/yaşlıda 9), PPI, sirozda varis şüphesinde oktreotid ve profilaktik antibiyotik. TXA etkisiz.",
    sections: [
      { h: "Üst GİS kanaması", items: [
        "Treitz bağı üstü. Nedenler: peptik ülser, eroziv gastrit-özofajit, varis, Mallory-Weiss, Dieulafoy, malignite, aortoenterik fistül (aort grefti öyküsü).",
        "Melena için en az 50 mL kan gerekir. 50 yaş üstünde melena hematemez olmasa da üst kaynak düşündürür.",
        "Kusma ve öğürme sonrası parlak kan: Mallory-Weiss.",
        "Sirotik hastaların yaklaşık %60'ında kanama varis dışı kaynaklıdır.",
        "Rektal parlak/kahverengi kanamaların yaklaşık %16'sı üst kaynaklıdır.",
        "Demir ve bizmut melena, pancar hematokezya taklidi yapar."
      ]},
      { h: "Değerlendirme", items: [
        "Kan grubu ve çapraz eşleştirme, hemogram (ilk Hb akut kaybı yansıtmayabilir), BUN, kreatinin, koagülasyon, laktat.",
        "<b>BUN/kreatinin ≥30</b> üst kaynak lehine (sindirilen kan).",
        "Beta bloker taşikardiyi maskeler; gençler uzun süre kompanse kalır.",
        "Negatif nazogastrik aspirat üst kanamayı dışlamaz; aspiratın gözle incelenmesi en güvenilir yoldur. Varis varlığında sonda kanamaya neden olmaz.",
        "Baryumlu kontrast kontrendikedir. Endoskopi öncesi yüksek risk: ileri yaş, komorbidite, kırmızı hematemez, aspiratta kan, hemodinamik bozukluk."
      ]},
      { h: "Tedavi", items: [
        "İki geniş damar yolu; seçilmiş olguda erken havayolu (indüksiyon minimal dozda).",
        "<b>Transfüzyon eşiği</b> Hb 7 g/dL; anemiyi tolere edemeyen yaşlı/iskemik hastada 9.",
        "INR ≥1,5 veya trombosit <50.000 düzeltilir; endoskopi geciktirilmez. <b>TXA etkin değil.</b>",
        "<b>PPI:</b> omeprazol 80 mg IV bolus, sonra 8 mg/saat; ülser kanamasında cerrahi, yatış süresi ve tekrar kanamayı azaltır.",
        "<b>Oktreotid:</b> 50 mcg bolus, sonra 25-50 mcg/saat; erken endoskopiyle birlikte kanamayı azaltabilir.",
        "<b>Sirozda profilaktik antibiyotik</b> (seftriakson 1 g IV veya siprofloksasin 400 mg IV) en kısa sürede: enfeksiyon, tekrar kanama ve ölümü azaltır.",
        "Midede çok kan varsa endoskopi öncesi eritromisin ya da metoklopramid görüntüyü iyileştirir.",
        "Endoskopi: stabil olmayanda 6-24, stabilde 12-36 saat içinde. Varis: ligasyon/skleroterapi.",
        "Hayatı tehdit eden varis kanamasında balon tamponad (Sengstaken-Blakemore, Minnesota) geçici köprüdür."
      ]},
      { h: "Alt GİS kanaması", items: [
        "Treitz altı; en sık divertikül, kolit, hemoroid, polip/malignite. Yaklaşık %80'i kendiliğinden durur.",
        "Hematokezyanın en sık 'alt' görünümlü kaynağı aslında üst GİS kanaması olabilir; hematemez eşlik ediyorsa üst kaynak.",
        "Divertikül kanaması ağrısızdır; sağ taraftakiler daha çok kanar, yarısı tekrarlar.",
        "Kritik hasta: hemodinamik bozukluk, tekrarlayan hematokezya, ilk muayenede bol kan, Htc <%35, senkop, yüksek kreatinin, aspirin/NSAİİ, ikiden fazla komorbidite.",
        "Tanı: BT anjiyo yüksek duyarlılık (yaklaşık 0,4 mL/dk kanamayı gösterir); sintigrafi 0,1 mL/dk ile en duyarlı; anjiyografi en az 0,5 mL/dk gerektirir.",
        "Mezenter iskemi: 60 yaş üstü, AF, kalp yetmezliği, yemek sonrası ağrı; BT özgül ama duyarlılığı sınırlı, altın standart anjiyografi. Polipektomi sonrası kanama 3 haftaya kadar gecikebilir."
      ]}
    ]
  },
  sorular: [
    { id: "gk1", card: "gis-kanama", stem: "Hematemezle gelen sirotik hastada varis kanaması düşünülüyor. Endoskopi öncesi en kısa sürede başlanması gereken ve mortaliteyi azaltan tedavi hangisidir?",
      opts: ["TXA", "Profilaktik antibiyotik (seftriakson 1 g IV)", "Vitamin K", "Propranolol IV", "Laktuloz"], ans: 1,
      exp: "Sirozda akut kanama sırasında bakteriyel translokasyon riski artar; profilaktik antibiyotik enfeksiyon, tekrar kanama, yatış süresi ve enfeksiyona bağlı ölümleri azaltır, mümkün olan en kısa sürede başlanır." },
    { id: "gk2", card: "gis-kanama", stem: "Üst GİS kanamasında traneksamik asit için hangisi doğrudur?",
      opts: ["Rutin önerilir", "Etkin değil", "Yalnız varis kanamasında etkili", "Endoskopi yerine geçer", "Yüksek doz önerilir"], ans: 1,
      exp: "GİS kanamasında traneksamik asit etkin değildir; tedavinin temeli resüsitasyon, PPI, gerektiğinde oktreotid ve erken endoskopidir." },
    { id: "gk3", card: "gis-kanama", stem: "Hemodinamisi stabil, iskemik kalp hastalığı olmayan üst GİS kanamalı hastada transfüzyon eşiği hangisidir?",
      opts: ["Hb 10 g/dL", "Hb 9 g/dL", "Hb 7 g/dL", "Hb 5 g/dL", "Htc %35"], ans: 2,
      exp: "Restriktif strateji kullanılır: eşik Hb 7 g/dL; anemiyi tolere edemeyen yaşlı hastalarda 9 g/dL. Kararı hastanın durumu belirler." },
    { id: "gk4", card: "gis-kanama", stem: "Peptik ülser kanamasında PPI dozu hangisidir?",
      opts: ["Omeprazol 20 mg oral", "Omeprazol 80 mg IV bolus, ardından 8 mg/saat", "40 mg IV günde bir, bolus yok", "Ranitidin 50 mg IV", "PPI verilmez"], ans: 1,
      exp: "Pıhtı oluşumu pH >6'ya bağlıdır; omeprazol 80 mg IV bolus ve 8 mg/saat infüzyon önerilir. Ülser kanamasında cerrahi ihtiyacını, yatış süresini ve tekrar kanamayı azaltır." },
    { id: "gk5", card: "gis-kanama", stem: "Varis kanamasında oktreotid dozu hangisidir?",
      opts: ["50 mcg bolus, ardından 25-50 mcg/saat", "500 mcg bolus", "1 mg/saat", "100 mcg SC günde bir", "5 mcg/kg/dk"], ans: 0,
      exp: "Oktreotid 50 mcg bolus ve 25-50 mcg/saat infüzyonla verilir; splanknik vazokonstriksiyon yapar, erken endoskopiyle birlikte kanamayı azaltabilir." },
    { id: "gk6", card: "gis-kanama", stem: "Rektal kanamayla gelen hastada BUN 84, kreatinin 1,0 mg/dL. Yorum hangisidir?",
      opts: ["Alt GİS kaynağı kesin", "BUN/kreatinin ≥30; üst GİS kaynağı lehine", "Böbrek yetmezliği", "Dehidratasyon yok", "Hemoroid"], ans: 1,
      exp: "Sindirilen hemoglobin BUN'u yükseltir; BUN/kreatinin oranının ≥30 olması kanamanın üst GİS kaynaklı olduğunu düşündürür." },
    { id: "gk7", card: "gis-kanama", stem: "Nazogastrik aspiratta kan olmaması hakkında hangisi doğrudur?",
      opts: ["Üst GİS kanamasını dışlar", "Üst GİS kanamasını dışlamaz", "Varisli hastada sonda kontrendike", "Gizli kan testi en güvenilirdir", "Sıcak su ile yıkanmalı"], ans: 1,
      exp: "Aralıklı kanama, pilor spazmı veya duodenal reflüyü engelleyen ödem nedeniyle negatif aspirat üst kanamayı dışlamaz. Aspiratın gözle incelenmesi gizli kan testinden güvenilirdir." },
    { id: "gk8", card: "gis-kanama", stem: "Aort grefti öyküsü olan hastada masif üst GİS kanaması. Düşünülmesi gereken tanı hangisidir?",
      opts: ["Mallory-Weiss", "Aortoenterik fistül", "Dieulafoy", "Anjiyodisplazi", "Hemoroid"], ans: 1,
      exp: "Aort grefti olan hastada GİS kanaması nadir ama ölümcül aortoenterik fistülü düşündürmelidir." },
    { id: "gk9", card: "gis-kanama", stem: "Tekrarlayan kusma ve öğürme sonrası parlak kırmızı hematemez gelişen alkolik hastada en olası tanı hangisidir?",
      opts: ["Varis", "Mallory-Weiss yırtığı", "Peptik ülser perforasyonu", "Boerhaave", "Dieulafoy"], ans: 1,
      exp: "Mallory-Weiss sendromu gastroözofageal bileşkede kusmaya bağlı yırtıktır; tipik öykü tekrarlayan kusmanın ardından parlak hematemezdir." },
    { id: "gk10", card: "gis-kanama", stem: "Hemodinamisi bozuk üst GİS kanamalı hastada endoskopi zamanlaması hangisidir?",
      opts: ["72 saat içinde", "6-24 saat içinde", "Taburculuk sonrası", "1 hafta içinde", "Yalnız kanama durursa"], ans: 1,
      exp: "Erken endoskopi stabil olmayan hastada 6-24 saat, stabil hastada 12-36 saat içinde önerilir; mortaliteyi, yatış süresini ve maliyeti azaltır." },
    { id: "gk11", card: "gis-kanama", stem: "Hayatı tehdit eden varis kanamasında endoskopi yapılamıyorsa geçici köprü tedavisi hangisidir?",
      opts: ["Baryumlu grafi", "Balon tamponad (Sengstaken-Blakemore/Minnesota)", "TXA", "Yalnız PPI", "Laparotomi"], ans: 1,
      exp: "Balon tamponad hayatı tehdit eden varis kanamasında etkili, kısa vadeli geçici stabilizasyon sağlar." },
    { id: "gk12", card: "gis-kanama", stem: "Midede bol kan olduğu düşünülen hastada endoskopi görüntüsünü iyileştirmek için verilebilecek ajan hangisidir?",
      opts: ["Oktreotid", "Eritromisin", "Ondansetron", "Hiyosin", "Loperamid"], ans: 1,
      exp: "Eritromisin ve metoklopramid gibi promotilite ajanları üst GİS'teki kanı boşaltarak endoskopik görüntüyü iyileştirir." },
    { id: "gk13", card: "gis-kanama", stem: "Melenanın oluşması için gereken en az kan miktarı yaklaşık ne kadardır?",
      opts: ["5 mL", "50 mL", "500 mL", "1000 mL", "10 mL"], ans: 1,
      exp: "Melena en az yaklaşık 50 mL kanla oluşur; 50 yaş üstünde hematemez olmasa da üst kaynak düşündürür." },
    { id: "gk14", card: "gis-kanama", stem: "Alt GİS kanamasında kanama yerini en düşük akım hızında gösterebilen yöntem hangisidir?",
      opts: ["Konvansiyonel anjiyografi", "Teknesyum işaretli eritrosit sintigrafisi", "Düz grafi", "Baryumlu kolon grafisi", "USG"], ans: 1,
      exp: "Sintigrafi 0,1 mL/dk kadar düşük kanamayı lokalize edebilir; BT anjiyo yaklaşık 0,4, konvansiyonel anjiyografi en az 0,5 mL/dk gerektirir." },
    { id: "gk15", card: "gis-kanama", stem: "Alt GİS kanamalarının ne kadarı kendiliğinden durur?",
      opts: ["%10", "%30", "%50", "Yaklaşık %80", "%100"], ans: 3,
      exp: "Alt GİS kanamalarının yaklaşık %80'i kendiliğinden durur, ancak hangisinin duracağını öngörmek mümkün değildir." },
    { id: "gk16", card: "gis-kanama", stem: "Ağrısız, bol, parlak rektal kanamayla gelen 75 yaşında hastada en olası neden hangisidir?",
      opts: ["İskemik kolit", "Divertikül kanaması", "Anal fissür", "Crohn", "Meckel"], ans: 1,
      exp: "Divertikül kanaması ağrısızdır ve penetran arterin erozyonuna bağlıdır; çoğu kendiliğinden durur ama büyük olabilir ve yarısında tekrarlar." },
    { id: "gk17", card: "gis-kanama", stem: "AF'li 72 yaşında hastada şiddetli karın ağrısı, muayenesi görece normal ve kanlı dışkılama. Altın standart tanı yöntemi hangisidir?",
      opts: ["Düz grafi", "Anjiyografi", "Laktat", "Kolonoskopi", "USG"], ans: 1,
      exp: "Mezenter iskemide BT özgüllüğü %92 ama duyarlılığı %64'tür; altın standart anjiyografidir. 24 saat içinde tanı konsa bile sağkalım yaklaşık %50'dir." },
    { id: "gk18", card: "gis-kanama", stem: "Polipektomiden 2 hafta sonra rektal kanama. Yorum hangisidir?",
      opts: ["Polipektomiyle ilişkisiz", "Polipektomi sonrası gecikmiş kanama 3 haftaya kadar görülebilir", "Kesin malignite", "Hemoroid", "Divertikül"], ans: 1,
      exp: "Polipektomi sonrası gecikmiş kanama 3 haftaya kadar ortaya çıkabilir." },
    { id: "gk19", card: "gis-kanama", stem: "GİS kanamasında koagülopati için hangisi doğrudur?",
      opts: ["Endoskopi INR normale dönene kadar ertelenir", "INR ≥1,5 veya trombosit <50.000 düzeltilir ama endoskopi geciktirilmez", "Hiçbir zaman düzeltilmez", "Rutin TXA", "Vitamin K yeterli"], ans: 1,
      exp: "Hayati durumlarda kontrendikasyon yoksa koagülopati düzeltilir; INR ≥1,5 ve trombosit <50.000 hedeflenir. Endoskopi bunun için geciktirilmez." },
    { id: "gk20", card: "gis-kanama", stem: "Hangisi alt GİS kanamasında kritik hasta göstergesi değildir?",
      opts: ["İlk Htc <%35", "Senkop", "Aspirin kullanımı", "İkiden fazla komorbidite", "Tek seferlik az miktarda kanlı dışkı, vital normal"], ans: 4,
      exp: "Kritik hasta göstergeleri: hemodinamik bozukluk, tekrarlayan hematokezya, ilk muayenede bol kan, Htc <%35, senkop, yüksek kreatinin, aspirin/NSAİİ ve ikiden fazla komorbidite." }
  ]
});

  // 20-pnomotoraks.js
T({
  card: {
    id: "pnomotoraks",
    title: "Tansiyon ve travmatik pnömotoraks",
    cat: "pulmoner",
    src: "ATLS11",
    checked: "1 Ocak 2027",
    tags: "pnömotoraks ptx pnx tansiyon travmatik iyatrojenik iğne dekompresyonu göğüs tüpü pigtail derin sulkus usg akciğer kayması bül cilt kıvrımı reekspansiyon uçuş",
    lead: "Tansiyon pnömotoraks klinik tanıdır, grafiyi bekleme: iğne, ardından göğüs tüpü. Travma yoksa Spontan pnömotoraks kartına geç; orada karar boyuta değil hastaya göredir.",
    sections: [
      { h: "Tipler ve klinik", items: [
        "<b>Travmatik:</b> künt ya da delici yaralanma. <b>İyatrojenik:</b> santral kateter, torasentez, biyopsi ya da pozitif basınçlı ventilasyon sonrası.",
        "Travma ve girişim yoksa <b>spontandır</b>: primer, sekonder ya da katamenyal. Karar yolu Spontan pnömotoraks kartında.",
        "<b>Tansiyon:</b> tek yönlü kapak; trakeanın karşı tarafa kayması, hiperrezonans, hipotansiyon, ağır dispne. Tanı klinik; grafide şift olmasa da klinik belirleyicidir."
      ]},
      { h: "Görüntüleme", items: [
        "Ayakta PA grafi: periferde akciğer işaretlerinin kaybı ve göğüs duvarına paralel plevral çizgi.",
        "Sırtüstü grafide duyarlılık yaklaşık %75; <b>derin sulkus belirtisi</b> aranır.",
        "Taklitçiler: cilt kıvrımı (çizgi göğüs dışına taşar, ötesinde akciğer işareti vardır, çizgi kalındır) ve büller (medial konkav, tek lobu izler). Büle tüp takmak bronkoplevral fistül yapar; şüphede BT.",
        "<b>USG:</b> travmada duyarlılık yaklaşık %98, özgüllük %99; akciğer kayması ve kuyruklu yıldız artefaktı kaybolur. Adezyon ve bül yanıltabilir.",
        "BT grafide görülmeyen pnömotoraksların %25-40'ını ek olarak yakalar."
      ]},
      { h: "Tedavi seçenekleri", items: [
        "Oksijen (>%28) plevral hava emilimini 3-4 kat artırır; oksijensiz %25'lik pnömotoraks yaklaşık 20 günde emilir. KOAH'ta hiperkapniye dikkat.",
        "<b>Belirtili büyük ya da bilateral:</b> orta çaplı tüp (16-22F) ve yatış; sıvı veya hemotoraks varsa geniş tüp.",
        "<b>Tansiyon:</b> hemen iğne dekompresyonu, ardından göğüs tüpü ve yatış.",
        "Nontravmatik pnömotoraksta çoğu kılavuz 10-14F tüp önerir; mekanik ventilasyon veya büyük kaçakta daha geniş."
      ]},
      { h: "Stabil hasta ölçütleri", items: [
        "Solunum sayısı <24, istirahatte dispne yok ve tam cümle konuşabiliyor.",
        "Nabız 60-120, KB hastanın normali, oda havasında SpO2 >%90, hemotoraks yok."
      ]},
      { h: "İğne dekompresyonu ve komplikasyonlar", items: [
        "Erişkinde en az 5 cm uzunlukta 14G iğne; 51 mm iğneyle başarı yaklaşık %65. Kalın göğüs duvarında ya da yanıt yoksa daha uzun iğne ya da parmak torakostomi.",
        "Yer: ATLS 11'e göre 5. aralık ön aksiller hat (göğüs duvarı daha ince). Orta klavikula hattının medialine girilirse mediasten damarları yaralanabilir.",
        "Reekspansiyon ödemi: kollaps >72 saat, büyük pnömotoraks, hızlı açılma, >20 cmH2O negatif emme ile daha sık.",
        "İyatrojenik pnömotoraksta uzun dönem tekrarlama sorun değildir; çoğu gözlem veya aspirasyonla düzelir.",
        "Grafide tam düzelme görüldükten 7 gün sonra uçabilir; o zamana kadar uçmaz (BTS 2023)."
      ]}
    ]
  },
  sorular: [
    { id: "px1", card: "pnomotoraks", stem: "Mekanik ventilasyondaki travma hastasında ani hipotansiyon, sağda solunum sesi yok, trakea sola deviye. İlk adım hangisidir?",
      opts: ["Akciğer grafisi ile doğrulamak", "Hemen iğne dekompresyonu, ardından göğüs tüpü", "BT", "PEEP'i artırmak", "Sıvı bolusu ve gözlem"], ans: 1,
      exp: "Tansiyon pnömotoraks klinik tanıdır ve ideal olarak grafiden önce konur; hemen iğne dekompresyonu ve/veya tüp torakostomi yapılır." },
    { id: "px2", card: "pnomotoraks", stem: "22 yaşında sigara içen erkek, ilk primer spontan pnömotoraks; apeks-kubbe mesafesi 2 cm, vital bulgular normal, dispnesi yok. Uygun yaklaşım hangisidir?",
      opts: ["Geniş göğüs tüpü ve yatış", "Oksijenle en az 3-4 saat gözlem, kontrol grafi; değişmezse taburcu ve 2-4 haftada kontrol grafisi", "Hemen VATS", "Oksijensiz taburcu", "İğne dekompresyonu"], ans: 1,
      exp: "Belirtisi az primer pnömotoraksta boyuta bakılmadan gözlem düşünülebilir (BTS 2023); oksijenle gözlem ve kontrol grafi uygundur, alternatif olarak küçük kateterle aspirasyon yapılabilir." },
    { id: "px3", card: "pnomotoraks", stem: "KOAH'lı hastada küçük pnömotoraks. Önerilen tedavi hangisidir?",
      opts: ["Oksijen ve taburcu", "Küçük kateter veya küçük göğüs tüpü ve yatış", "Yalnız gözlem 1 saat", "Tek seferlik aspirasyon ve taburcu", "Plörodezis hemen"], ans: 1,
      exp: "Küçük sekonder pnömotoraksta küçük kateter veya küçük göğüs tüpü (Heimlich valf veya su altı drenaj) takılır ve hasta yatırılır; altta hastalık tekrarlama ve kötüleşme riskini artırır." },
    { id: "px4", card: "pnomotoraks", stem: "Sırtüstü çekilen grafide pnömotoraksı düşündüren bulgu hangisidir?",
      opts: ["Kerley B çizgisi", "Derin sulkus belirtisi", "Hava bronkogramı", "Kardiyomegali", "Westermark"], ans: 1,
      exp: "Ayağa kaldırılamayan kritik hastada etkilenen tarafta derin ve keskin lateral kostofrenik açı (derin sulkus belirtisi) aranır; sırtüstü AP grafinin duyarlılığı yaklaşık %75'tir." },
    { id: "px5", card: "pnomotoraks", stem: "Yaşlı hastanın portabl grafisinde göğüs duvarına paralel bir çizgi var; çizginin ötesinde akciğer işaretleri görülüyor ve çizgi karşı hemitoraksa uzanıyor. Yorum hangisidir?",
      opts: ["Pnömotoraks, tüp tak", "Cilt kıvrımı taklidi", "Tansiyon pnömotoraks", "Hemotoraks", "Pnömomediasten"], ans: 1,
      exp: "Pnömotoraks plevranın şeklini izler, göğüs dışına veya karşı tarafa taşmaz, çizginin ötesinde akciğer işareti olmaz ve plevral çizgi incedir. Bu bulgular cilt kıvrımını gösterir." },
    { id: "px6", card: "pnomotoraks", stem: "Büllöz amfizemli hastada grafide büyük lüsensi var; pnömotoraks mı bül mü ayırt edilemiyor. Doğru adım hangisidir?",
      opts: ["Hemen göğüs tüpü", "Toraks BT", "İğne dekompresyonu", "Taburcu", "Plörodezis"], ans: 1,
      exp: "Bül medial konkavdır ve tek lobu izler; ayırt edilemiyorsa BT çekilir. Büle tüp takmak büyük pnömotoraks ve bronkoplevral fistüle yol açar." },
    { id: "px7", card: "pnomotoraks", stem: "Pnömotoraksta oksijen tedavisinin etki mekanizması hangisidir?",
      opts: ["Plevrayı yapıştırır", "Alveol ile hapsolan hava arasında nitrojen gradyanı oluşturup emilimi 3-4 kat artırır", "Bronkodilatasyon", "Akciğeri pozitif basınçla açar", "Enfeksiyonu önler"], ans: 1,
      exp: "%28'in üzerinde oksijen nitrojen basınç gradyanı oluşturarak günlük %1,25'lik emilimi 3-4 kat artırır; oksijensiz %25'lik pnömotoraks yaklaşık 20 günde emilir." },
    { id: "px8", card: "pnomotoraks", stem: "Küçük kateterle aspirasyonda başarısızlığı ve süren hava kaçağını düşündüren miktar hangisidir?",
      opts: ["500 mL", "1 L", "2 L", ">4 L", "100 mL"], ans: 3,
      exp: "4 L'den fazla hava aspire edilmesi süren hava kaçağını ve basit aspirasyonun başarısızlığını gösterir; akciğer açılmazsa tüp torakostomi ve yatış gerekir." },
    { id: "px9", card: "pnomotoraks", stem: "Hangisi pnömotorakslı hastada stabil ölçütlerinden biri değildir?",
      opts: ["Solunum sayısı <24", "Nabız 60-120", "Oda havasında SpO2 >%90", "Tam cümle konuşabilme", "Grafide hemotoraks varlığı"], ans: 4,
      exp: "Stabil hasta: solunum sayısı <24, istirahatte dispne yok ve tam cümle konuşma, nabız 60-120, normal KB, oda havasında SpO2 >%90 ve hemotoraks olmaması." },
    { id: "px10", card: "pnomotoraks", stem: "Travmatik pnömotoraks tanısında yatak başı USG için hangisi doğrudur?",
      opts: ["Duyarlılığı düşük", "Duyarlılığı yaklaşık %98, özgüllüğü %99; akciğer kayması kaybolur", "Yalnız sıvıyı gösterir", "BT'den üstün değil, kullanılmaz", "Adezyonlar duyarlılığı artırır"], ans: 1,
      exp: "Travmatik pnömotoraksta USG duyarlılığı yaklaşık %98, özgüllüğü %99'dur; akciğer kayması ve kuyruklu yıldız artefaktı kaybolur. Adezyon ve bül özgüllüğü sınırlayabilir." },
    { id: "px11", card: "pnomotoraks", stem: "Reekspansiyon pulmoner ödemi riskini artıran durum hangisidir?",
      opts: ["Kollapsın 12 saatten kısa sürmesi", "Kollaps >72 saat, büyük pnömotoraks, hızlı açılma, >20 cmH2O negatif emme", "Küçük pnömotoraks", "Oksijen tedavisi", "İğne aspirasyonu"], ans: 1,
      exp: "Reekspansiyon hasarı nadirdir; kollaps 72 saatten uzun sürdüyse, pnömotoraks büyükse, akciğer hızla açılırsa ya da 20 cmH2O'dan fazla negatif emme uygulanırsa daha sık görülür." },
    { id: "px12", card: "pnomotoraks", stem: "Pnömotoraksı düzelen hastaya uçak yolculuğu için öneri hangisidir?",
      opts: ["Hemen uçabilir", "Grafide tam düzelme görüldükten 7 gün sonra uçabilir", "Ömür boyu uçamaz", "Yalnız oksijenle uçar", "24 saat sonra uçabilir"], ans: 1,
      exp: "Boyle yasasına göre irtifada gaz hacmi artar ve tansiyon riski doğar; grafide tam düzelme görüldükten 7 gün sonra uçabilir (BTS 2023)." },
    { id: "px13", card: "pnomotoraks", stem: "Spontan pnömotoraks öyküsü olan hasta tüplü dalış yapmak istiyor. Öneri hangisidir?",
      opts: ["Sakıncası yok", "Cerrahi plörektomi yapılmadıkça ve akciğer fonksiyonu normal değilse kontrendike", "6 ay sonra serbest", "Yalnız sığ dalış", "Oksijenli tüple serbest"], ans: 1,
      exp: "Derinde gelişen pnömotoraks çıkışta tansiyona dönebilir; spontan pnömotoraks öyküsü, cerrahi plörektomi ve normal akciğer fonksiyonu yoksa dalış için kontrendikasyondur." },
    { id: "px14", card: "pnomotoraks", stem: "BTS 2023'e göre pnömotoraksın boyutu tedavi kararında nasıl kullanılır?",
      opts: ["Tek başına girişim endikasyonu değildir", "2 cm ve üstünde her hastaya tüp", "3 cm altında her hasta taburcu", "Yalnız BT ile", "Büyükte gözlem hiç yapılmaz"], ans: 0,
      exp: "BTS 2023'te boyut girişim endikasyonu değildir, girişimin güvenliğini belirler; belirtisi az primer olguda boyuta bakılmadan gözlem düşünülebilir." },
    { id: "px15", card: "pnomotoraks", stem: "Erişkinde iğne dekompresyonu için hangisi doğrudur?",
      opts: ["20G, 2 cm iğne", "En az 5 cm uzunlukta 14G iğne; 51 mm ile başarı yaklaşık %65, daha uzunu gerekebilir", "Orta klavikula hattının medialinden", "Kaburganın alt kenarından", "Yalnız sırtüstü grafiden sonra"], ans: 1,
      exp: "Erişkinde en az 5 cm 14G iğne kullanılır; 51 mm iğneyle başarı yaklaşık %65'tir. Kaburganın üst kenarından girilir; orta klavikula hattının medialine girmek mediasten damarlarını yaralayabilir." },
    { id: "px16", card: "pnomotoraks", stem: "HIV ve pneumocystis pnömonisi olan hastada pnömotoraks için hangisi doğrudur?",
      opts: ["Basit aspirasyon yeterli", "Süren kaçak nedeniyle basit aspirasyon başarısız olur; tüp gerekir", "Gözlem yeterli", "Primer pnömotoraks gibi taburcu", "Oksijen kontrendike"], ans: 1,
      exp: "Subplevral nekroz nedeniyle hava kaçağı sürer ve basit aspirasyon başarısız olur; mortalite yüksektir." },
    { id: "px17", card: "pnomotoraks", stem: "Nontravmatik pnömotoraksta çoğu kılavuzun önerdiği tüp çapı hangisidir?",
      opts: ["28-36F", "10-14F", "6F", "40F", "Tüp gerekmez"], ans: 1,
      exp: "Nontravmatik pnömotoraksta çoğu kılavuz 10-14F tüp önerir; mekanik ventilasyon veya altta akciğer hastalığı gibi büyük kaçak beklenen durumlarda 14-22F seçilir." },
    { id: "px18", card: "pnomotoraks", stem: "Grafide görülmeyip BT'de saptanan pnömotoraks oranı yaklaşık ne kadardır?",
      opts: ["%1-2", "%5", "%25-40", "%80", "Hiç"], ans: 2,
      exp: "BT düz grafide görülmeyen pnömotoraksların %25-40'ını ek olarak saptar; klinik şüphe yüksek, altta akciğer hastalığı veya pozitif basınçlı ventilasyon varsa BT çekilir." },
    { id: "px19", card: "pnomotoraks", stem: "Gözlem veya aspirasyonla tedavi edilen primer spontan pnömotoraksta taburculuk koşulu hangisidir?",
      opts: ["Hemen", "3-6 saatte pnömotoraks büyümüyor ve semptomlar düzeliyor ya da kötüleşmiyorsa", "24 saat yatış zorunlu", "Pnömotoraks tamamen kaybolunca", "Yalnız BT normal ise"], ans: 1,
      exp: "Gözlem veya kateter aspirasyonu ile başarılı tedavi edilen primer spontan pnömotoraks, 3-6 saat içinde büyümüyor ve semptomlar düzeliyor ya da kötüleşmiyorsa taburcu edilebilir." },
    { id: "px20", card: "pnomotoraks", stem: "Plörodezis ile tekrarlamanın önlenmesi hangi durumda önerilir?",
      opts: ["İlk küçük primer pnömotoraks, kaçak yok", "İkinci spontan pnömotoraks veya ilk sekonder pnömotoraks", "İyatrojenik pnömotoraks", "Travmatik pnömotoraks", "Her hasta"], ans: 1,
      exp: "Plörodezis süren kaçaklı ilk atak, ikinci spontan pnömotoraks, bilateral olgu, ilk sekonder pnömotoraks ve uçuş/dalış gibi riskli etkinliği olanlarda tekrarlamayı önlemeye yardımcı olur." }
  ]
});

  // 21-psa.js
T({
  cats: [{ id: "analjezi", name: "Sedasyon ve analjezi", hint: "Prosedürel sedasyon" }],
  card: {
    id: "psa",
    title: "Prosedürel sedasyon ve analjezi",
    cat: "analjezi",
    src: "PSA",
    checked: "22 Aralık 2026",
    tags: "prosedürel sedasyon psa propofol ketamin ketofol etomidat midazolam fentanil alfentanil remifentanil deksmedetomidin nitröz oksit metoheksital asa kapnografi göğüs duvarı rijiditesi taburculuk",
    lead: "Hasta için plan, hazır havayolu ekipmanı, monitör ve kapnografi. Propofol hızlı ve kısa ama hipotansiyon ve apne yapar; ketamin analjezi de sağlar; ikisi birlikte (ketofol) daha dengeli.",
    sections: [
      { h: "Hazırlık", items: [
        "Sedasyon düzeyi işleme göre seçilir: minimal, orta, derin.",
        "ASA I-II'de ciddi komplikasyon riski genellikle %5'in altında; ASA sınıfı yükseldikçe risk artar.",
        "Oksijen, balon-maske, aspiratör, havayolu araçları, entübasyon seti, monitör ve defibrilatör hazır; hekim her an resüsitasyona hazır.",
        "Sık hatalar: yanlış ilaç veya doz, hazırlıksızlık, kapnograf kullanmamak, yetersiz sıvı, agresif balon-maske."
      ]},
      { h: "Ajanlar", items: [
        "<b>Propofol</b> 0,5-1 mg/kg IV, gerekirse 3 dakikada bir 0,5 mg/kg; etki 30-60 sn'de, 5-6 dk sürer. En ciddi yan etki solunum depresyonu ve apne; hipotansiyon (önce hipovolemiyi düzelt).",
        "<b>Ketamin</b> dissosiyasyon; analjezik ve anksiyolitik. 0,1-0,3 mg/kg analjezi; dissosiyasyon eşiği 1-1,5 mg/kg IV veya 3-4 mg/kg IM. IV ~10 dk, IM ~40 dk sedasyon. Hızlı IV geçici apne; KB ve kas tonusu artar.",
        "<b>Ketofol:</b> birlikte daha dengeli sedasyon, yan etkiler azalır, opioid ihtiyacı kalmaz, daha düşük doz yeter; başlangıç 0,5 mg/kg.",
        "<b>Etomidat</b> 0,2-0,3 mg/kg, ek 0,05 mg/kg; <1 dk başlar, 4-15 dk; miyoklonus, kusma, adrenal baskılanma.",
        "<b>Midazolam</b> 1-2,5 mg yavaş IV, 2-5 dk'da tekrar; analjezik değildir, fentanil veya ketaminle birleştirilir.",
        "<b>Fentanil</b> 0,5-1,5 mcg/kg, 1-3 dk'da tekrar; sedatifle birlikte solunum ve dolaşım depresyonu artar.",
        "<b>Göğüs duvarı rijiditesi:</b> yüksek ve hızlı opioid dozunda (fentanil 3-5 mcg/kg); ilaç durdurulur, propofol veya nalokson yardımcı olabilir.",
        "Nitröz oksit (%50 oksijenle) hafif ağrılı işlemler için; ortopedik işlemlerde yetersiz. Deksmedetomidinin acilde rutin kullanımı için veri yetersiz. Metoheksital 0,75-1,5 mg/kg, hemodinamisi bozukta kaçınılır."
      ]},
      { h: "Taburculuk", items: [
        "Vital bulgular en az 30 dakika stabil; uyanık, oryante, komutlara uyuyor; solunum sıkıntısı yok.",
        "Bulantı-baş dönmesi minimal, ağızdan alabiliyor, yürüyebiliyor; refakatçi var.",
        "24 saat araç ve dikkat gerektiren iş yok; çocuk 8 saat yakın izlenir."
      ]}
    ]
  },
  sorular: [
    { id: "ps1", card: "psa", stem: "Omuz çıkığı redüksiyonu için propofol başlangıç dozu ve tekrar dozu hangisidir?",
      opts: ["2,5 mg/kg tek doz", "0,5-1 mg/kg IV, gerekirse 3 dakikada bir 0,5 mg/kg", "0,1 mg/kg", "5 mg/kg IM", "1 mg/kg/saat infüzyon"], ans: 1,
      exp: "Propofol PSA'da 0,5-1 mg/kg IV başlanır, gerekirse 3 dakikada bir 0,5 mg/kg eklenir; etki 30-60 saniyede başlar, 5-6 dakika sürer." },
    { id: "ps2", card: "psa", stem: "Propofol öncesi düzeltilmesi gereken durum hangisidir?",
      opts: ["Hipertansiyon", "Hipovolemi", "Taşipne", "Hiperglisemi", "Ateş"], ans: 1,
      exp: "Propofol negatif inotropi ve vazodilatasyonla hipotansiyon yapar; uygulamadan önce hipovolemi kontrol edilip düzeltilmelidir." },
    { id: "ps3", card: "psa", stem: "Ketaminde dissosiyasyonun ortaya çıktığı yaklaşık IV doz eşiği hangisidir?",
      opts: ["0,1 mg/kg", "0,3 mg/kg", "1-1,5 mg/kg", "5 mg/kg", "10 mg/kg"], ans: 2,
      exp: "Ketaminin dissosiyasyon eşiği yaklaşık 1-1,5 mg/kg IV veya 3-4 mg/kg IM'dir; eşik aşıldığında dissosiyatif durum aniden başlar. 0,1-0,3 mg/kg analjezi ve minimal sedasyon sağlar." },
    { id: "ps4", card: "psa", stem: "Ketaminin PSA'daki diğer ajanlardan temel farkı hangisidir?",
      opts: ["Analjezik özelliği olmaması", "Hem analjezik hem anksiyolitik olması", "Hipotansiyon yapması", "Yalnız IM verilebilmesi", "Solunumu belirgin baskılaması"], ans: 1,
      exp: "Ketamin derin analjezi, sedasyon ve amnezi sağlayan dissosiyatif bir ajandır; diğer ajanların aksine hem analjezik hem anksiyolitik özelliktedir." },
    { id: "ps5", card: "psa", stem: "Ketofolün tek başına propofole göre avantajı hangisidir?",
      opts: ["Daha fazla hipotansiyon", "Daha dengeli sedasyon, opioid ihtiyacının ortadan kalkması ve daha düşük doz", "Daha kısa sedasyon", "Kusmayı artırması", "Kapnografi gerektirmemesi"], ans: 1,
      exp: "Ketofol daha iyi ve daha az dalgalı sedasyon sağlar; ketaminin analjezisi opioid ihtiyacını kaldırır, propofol ketamin kusması ve uyanma reaksiyonlarını azaltır, daha düşük dozlar yeterli olur." },
    { id: "ps6", card: "psa", stem: "Midazolam ile PSA'da hangisi doğrudur?",
      opts: ["Güçlü analjeziktir", "Analjezik değildir; fentanil veya ketaminle birleştirilir", "Yalnız oral verilir", "Etkisi 20 dakikada başlar", "Solunum depresyonu yapmaz"], ans: 1,
      exp: "Midazolam amnestik, anksiyolitik ve sedatiftir ama analjezik değildir; genellikle fentanil veya ketaminle birlikte kullanılır. 1-2,5 mg yavaş IV, 2-5 dakikada tekrarlanabilir." },
    { id: "ps7", card: "psa", stem: "Hızlı IV fentanil sonrası ventilasyon güçleşiyor, göğüs duvarı katı. Yaklaşım hangisidir?",
      opts: ["Fentanil dozunu artırmak", "İlacı durdurmak; propofol ve gerekirse nalokson", "Süksinilkolin rutin", "Fizostigmin", "Midazolam eklemek"], ans: 1,
      exp: "Göğüs duvarı rijiditesi yüksek ve hızlı opioid dozlarında (fentanil 3-5 mcg/kg) görülür; ilaç durdurulur, eş zamanlı propofol kas rijiditesini azaltabilir, nalokson da kullanılmıştır." },
    { id: "ps8", card: "psa", stem: "PSA'da fentanil başlangıç dozu hangisidir?",
      opts: ["0,5-1,5 mcg/kg", "5 mcg/kg", "10 mcg/kg", "0,05 mcg/kg", "100 mcg sabit her hastaya"], ans: 0,
      exp: "Fentanil 0,5-1,5 mcg/kg ile başlanır ve 1-3 dakikada bir tekrarlanabilir; etkisi 1-2 dakikada başlar, 30-60 dakika sürer." },
    { id: "ps9", card: "psa", stem: "Etomidatın PSA'daki yan etkisi olmayan hangisidir?",
      opts: ["Miyoklonus", "Bulantı-kusma", "Adrenokortikal baskılanma", "Belirgin hipotansiyon", "Hiçbiri"], ans: 3,
      exp: "Etomidat hemodinamik açıdan nötrdür; miyoklonus, bulantı-kusma ve adrenokortikal baskılanma yapabilir. Doz 0,2-0,3 mg/kg, ek 0,05 mg/kg." },
    { id: "ps10", card: "psa", stem: "PSA'da en sık yapılan hatalardan biri olmayan hangisidir?",
      opts: ["Kapnograf kullanmamak", "Yanlış doz", "Hazırlık yapmamak", "Agresif balon-maske kullanımı", "Hasta için sedasyon planı yapmak"], ans: 4,
      exp: "Sık hatalar yanlış ilaç ve doz, hazırlıksızlık, kapnograf kullanmamak, yetersiz sıvı ve agresif balon-maske kullanımıdır. Her hasta için plan yapmak doğru uygulamadır." },
    { id: "ps11", card: "psa", stem: "ASA I-II hastalarda PSA'da ciddi komplikasyon riski yaklaşık ne kadardır?",
      opts: ["%5'ten az", "%15", "%25", "%50", "Risk yoktur"], ans: 0,
      exp: "ASA I ve II'de önemli komplikasyon riski genellikle %5'ten azdır; ASA sınıfı yükseldikçe advers olay riski artar." },
    { id: "ps12", card: "psa", stem: "PSA sonrası taburculuk ölçütü olmayan hangisidir?",
      opts: ["Vitallerin en az 30 dakika stabil olması", "Uyanık ve oryante olması", "Ağızdan alabilmesi", "Refakatçi olması", "Aynı gün araç kullanabilecek olması"], ans: 4,
      exp: "Sedasyon sonrası 24 saat araç ve dikkat gerektiren işlerden kaçınılır. Diğerleri taburculuk ölçütleridir; ayrıca solunum sıkıntısı olmamalı ve yürüyebilmelidir." },
    { id: "ps13", card: "psa", stem: "IM ketamin ile beklenen sedasyon süresi yaklaşık ne kadardır?",
      opts: ["5 dakika", "10 dakika", "40 dakika", "3 saat", "6 saat"], ans: 2,
      exp: "IV ketamin yaklaşık 10, IM ketamin yaklaşık 40 dakikalık sedasyon sağlar." },
    { id: "ps14", card: "psa", stem: "Ketaminin psikoalgısal yan etkilerini azaltmak için hangisi yapılabilir?",
      opts: ["Dozu iki katına çıkarmak", "Midazolam veya propofolle birlikte vermek", "Hızlı IV puşe", "Atropin", "Nalokson"], ans: 1,
      exp: "Psikoalgısal bozuklukları en aza indirmek için ketamin midazolam veya propofolle birlikte verilebilir." },
    { id: "ps15", card: "psa", stem: "Nitröz oksit için hangisi doğrudur?",
      opts: ["Ortopedik redüksiyonlarda çok etkilidir", "Hafif ağrılı işlemlerde, %50 oksijenle maskeden; ortopedik işlemlerde yetersiz", "IV verilir", "Etkisi 10 dakikada başlar", "Derin sedasyon sağlar"], ans: 1,
      exp: "Nitröz oksit etkisi hemen başlayan, hafif anestezi sağlayan bir gazdır; %50 oksijenle maskeden verilir, hafif ağrılı işlemler için uygundur, ortopedik işlemlerde pek işe yaramaz." },
    { id: "ps16", card: "psa", stem: "Deksmedetomidinin acil serviste PSA'daki yeri hangisidir?",
      opts: ["İlk tercih", "Solunum depresyonu yapmadan sedasyon sağlar ama rutin kullanım için veri yetersiz", "Kontrendike", "Yalnız çocukta", "Analjezik olarak ilk seçenek"], ans: 1,
      exp: "Deksmedetomidin solunum depresyonu olmadan sedasyon sağlayabilir, ancak acilde PSA için rutin kullanımını destekleyecek yeterli veri yoktur." },
    { id: "ps17", card: "psa", stem: "Sedasyon alan çocuk taburculuk sonrası ne kadar süre yakın izlenmelidir?",
      opts: ["1 saat", "8 saat", "24 saat", "48 saat", "İzlem gerekmez"], ans: 1,
      exp: "Çocuklar taburculuk sonrası anne veya babaları tarafından 8 saat yakın takip edilmelidir; erişkinler 24 saat araç kullanmamalıdır." },
    { id: "ps18", card: "psa", stem: "Hemodinamisi bozuk hastada PSA için kaçınılması gereken ajan hangisidir?",
      opts: ["Ketamin", "Metoheksital", "Etomidat", "Düşük doz fentanil", "Nitröz oksit"], ans: 1,
      exp: "Metoheksital kan basıncını düşürür ve miyokard depresyonu yapar; hemodinamik olarak stabil olmayan hastalarda kaçınılmalıdır." },
    { id: "ps19", card: "psa", stem: "Propofolün en ciddi yan etkisi hangisidir?",
      opts: ["Hipertansiyon", "Solunum depresyonu ve apne", "Halüsinasyon", "Kusma", "Adrenal baskılanma"], ans: 1,
      exp: "Propofolün en ciddi yan etkisi solunum depresyonu ve apnedir; hipotansiyon da sıktır. Antiemetik özelliği vardır." },
    { id: "ps20", card: "psa", stem: "Opioid ve sedatif birlikte kullanıldığında hangisi beklenir?",
      opts: ["Yan etkiler azalır", "Solunum ve hemodinamik depresyon sıklığı artar", "Analjezi kaybolur", "Sedasyon süresi kısalır", "Kusma kaybolur"], ans: 1,
      exp: "Fentanilin sedatiflerle kombinasyonu hemodinamik ve solunum depresyonu insidansını artırır; dozlar azaltılarak ve monitör altında titre edilir." }
  ]
});

  // 22-elektrolit.js
T({
  card: {
    id: "elektrolit",
    title: "Potasyum, kalsiyum ve magnezyum bozuklukları",
    cat: "resus",
    src: "ELEK",
    checked: "22 Aralık 2026",
    tags: "elektrolit hiperkalemi hipokalemi hiperkalsemi hipokalsemi hipomagnezemi hipermagnezemi kalsiyum glukonat kalsiyum klorür insülin salbutamol bikarbonat kcl magnezyum sülfat torsades",
    lead: "Hiperkalemide üç adım peş peşe: membranı kalsiyumla koru, potasyumu hücreye sok (insülin-glukoz, salbutamol), vücuttan at. Hipokalemide magnezyumu unutma; KCl en çok 20 mEq/saat.",
    sections: [
      { h: "Hiperkalemi", items: [
        "Hafif 5,5-6,0, orta 6,1-6,9, ağır >7,0 mEq/L. Önce psödohiperkalemi (hemoliz, turnike, lökositoz, trombositoz) dışlanır.",
        "<b>Membran:</b> %10 kalsiyum klorür 5-10 mL veya %10 kalsiyum glukonat 10-20 mL IV; 1-3 dk başlar, 30-50 dk sürer.",
        "<b>Hücreye geçiş:</b> 5-10 Ü regüler insülin + 25 g glukoz IV (30 dk'da başlar, 4-6 saat); salbutamol 10-20 mg nebül (15-30 dk, 2-4 saat); metabolik asidozda NaHCO3 50-150 mEq.",
        "<b>Atılım:</b> furosemid 40-80 mg IV, sodyum polistiren sülfonat 25-50 g, hemodiyaliz (dakikalar içinde).",
        "Potasyum içeren ve atılımı bozan ilaçlar (ACE inhibitörü, ARB, K tutucu diüretik, NSAİİ) kesilir; sürekli EKG.",
        "Digoksin zehirlenmesine bağlı ağır hiperkalemide iletim bozukluğu varsa antidigoksin antikorla birlikte kalsiyum düşünülür.",
        "Arrestte (AHA 2025) kalsiyum ve bikarbonatın etkinliği iyi tanımlanmamıştır; insülin dozu erişkinde 10 Ü + 50 g dekstroz. İnhale beta agonist arrestte önerilmez."
      ]},
      { h: "Hipokalemi", items: [
        "<3,5 mEq/L. Nedenler: azalmış alım, hücre içine geçiş (alkaloz, insülin, beta agonist, periyodik paralizi), GİS veya böbrek kaybı.",
        ">3,0 ve stabil hastada oral; <2,5 ya da 2,5-3 ve semptomatikse IV.",
        "KCl kullanılır, glukozlu sıvıda verilmez (insülin potasyumu hücreye sokar).",
        "Periferik hatta 500 mL salinde en çok 40 mEq, 4-6 saatte; santral hatta daha yoğun ama <b>hız asla 20 mEq/saati geçmez</b>. EKG izlemi.",
        "Çoğu hipokalemik hasta hipomagnezemiktir; infüzyona magnezyum eklenir."
      ]},
      { h: "Magnezyum", items: [
        "Normal magnezyum 1,7-2,7 mg/dL. Hipomagnezemi: alkolizm, diüretik, PPI, ishal, yeniden beslenme, DKA tedavisi. Tetani, nöbet, aritmi; hipokalemi ve hipokalsemi eşlik eder.",
        "Torsades: magnezyum 8 mmol IV 10 dakikada, gerekirse bir kez tekrarlanır (ERC 2025; yaklaşık 2 g magnezyum sülfat, gram karşılığı hesaplandı). Eklampsi: 1-4 g MgSO4, en az 100 mL sıvıda, 10-60 dk'da. EKG, KB ve solunum izlenir.",
        "Hipermagnezemi: böbrek yetmezliğinde Mg'li antasit/laksatif, eklampsi tedavisi. 4-8 mEq/L'de refleks kaybı, 8-12'de solunum depresyonu, 12-15'te hipotansiyon ve kalp bloğu.",
        "Tedavi: magnezyumu kes, %10 kalsiyum klorür 10 mL 2-3 dk'da; sıvı + furosemid; böbrek yetmezliğinde diyaliz."
      ]},
      { h: "Kalsiyum", items: [
        "Hipokalsemi: iyonize Ca <1,1 mmol/L. Nedenler: hipoparatiroidi, hipomagnezemi, pankreatit, sepsis, masif transfüzyon, rabdomiyoliz.",
        "IV kalsiyum yalnız semptomatik ya da ağır (iyonize <0,95 mmol/L) olguda: 10 mL %10 CaCl2 veya 10-30 mL %10 Ca glukonat 10-20 dk'da. Digoksin alanlarda dikkat.",
        "Hiperkalsemi: hafif 10,5-11,9, orta 12-13,9, ağır >15 mg/dL. Akut ağır hiperkalsemi genellikle malignite kaynaklıdır, hiperparatiroidi değil.",
        "EKG: kısa QT ve ST, bradiaritmi, blok; çok ağırda MI taklidi ST yükselmesi.",
        "Tedavi (semptomatik veya >14 mg/dL): %0,9 NaCl 500-1000 mL/saat 2-4 saat, ilk 24 saatte 3-4 L; hacim yerine konduktan sonra furosemid; steroide yanıtlı malignite ve Addison'da kortikosteroid."
      ]}
    ]
  },
  sorular: [
    { id: "el1", card: "elektrolit", stem: "Diyaliz seansını kaçıran hastada K 7,4 mEq/L ve EKG'de geniş QRS. İlk ilaç hangisidir?",
      opts: ["Sodyum polistiren sülfonat", "%10 kalsiyum glukonat 10-20 mL IV", "Furosemid", "Salbutamol nebül", "Bikarbonat 50 mEq tek başına"], ans: 1,
      exp: "EKG değişikliği olan hiperkalemide ilk adım membran stabilizasyonudur: %10 kalsiyum glukonat 10-20 mL veya kalsiyum klorür 5-10 mL; 1-3 dakikada etki eder. Ardından hücreye geçiş ve atılım tedavileri sırayla eklenir." },
    { id: "el2", card: "elektrolit", stem: "Hiperkalemide kalsiyumun etki süresi yaklaşık ne kadardır?",
      opts: ["5 dakika", "30-50 dakika", "4-6 saat", "24 saat", "Kalıcı"], ans: 1,
      exp: "Kalsiyum 1-3 dakikada başlar ve 30-50 dakika sürer; potasyumu düşürmez, bu nedenle hücreye geçiş ve atılım tedavileri mutlaka eklenir, gerekirse kalsiyum tekrarlanır." },
    { id: "el3", card: "elektrolit", stem: "Hiperkalemide insülin ve glukoz dozu hangisidir?",
      opts: ["1 Ü insülin + 5 g glukoz", "5-10 Ü regüler insülin + 25 g glukoz IV", "50 Ü insülin", "Yalnız glukoz", "0,1 Ü/kg/saat infüzyon"], ans: 1,
      exp: "5-10 ünite regüler insülin ve 25 g glukoz IV verilir; etki 30 dakikada başlar ve 4-6 saat sürer. AHA 2025 arrest önerisi erişkinde 10 Ü + 50 g dekstrozdur." },
    { id: "el4", card: "elektrolit", stem: "Hiperkalemide nebül salbutamol dozu hangisidir?",
      opts: ["2,5 mg", "10-20 mg", "0,5 mg", "100 mcg inhaler 2 puf", "Kullanılmaz"], ans: 1,
      exp: "Hiperkalemide salbutamol astım dozunun çok üstünde, 10-20 mg nebül olarak 10 dakikada verilir; 15-30 dakikada başlar, 2-4 saat sürer." },
    { id: "el5", card: "elektrolit", stem: "Bikarbonatın hiperkalemide verilme koşulu hangisidir?",
      opts: ["Her hastada", "Metabolik asidoz eşlik ediyorsa", "Yalnız alkalozda", "Hipernatremide", "Kalsiyumla aynı hattan"], ans: 1,
      exp: "NaHCO3 50-150 mEq metabolik asidoz eşlik ediyorsa verilir; potasyumu hücreye geçirir." },
    { id: "el6", card: "elektrolit", stem: "Hemoliz gösteren örnekte K 6,8 mEq/L, hasta asemptomatik, EKG normal. Doğru adım hangisidir?",
      opts: ["Hemen kalsiyum", "Psödohiperkalemi olasılığı; örneği tekrarla", "Diyaliz", "İnsülin-glukoz", "Furosemid"], ans: 1,
      exp: "In vitro hemoliz, turnike kullanımı, lökositoz ve trombositoz psödohiperkalemi yapar; EKG normal ve asemptomatik hastada örnek tekrarlanır." },
    { id: "el7", card: "elektrolit", stem: "Santral hattan potasyum replasmanında hız sınırı hangisidir?",
      opts: ["10 mEq/saat", "20 mEq/saat", "40 mEq/saat", "60 mEq/saat", "Sınır yok"], ans: 1,
      exp: "Santral hattan daha yüksek konsantrasyon verilebilir ama infüzyon hızı asla 20 mEq/saati geçmemelidir; periferik hatta 500 mL salinde en çok 40 mEq, 4-6 saatte." },
    { id: "el8", card: "elektrolit", stem: "Hipokalemide potasyumun glukozlu sıvıda verilmemesinin nedeni hangisidir?",
      opts: ["Geçimsizlik", "Glukozun uyardığı insülin potasyumu hücreye sokar", "Flebit", "Hiperglisemi", "Hiponatremi"], ans: 1,
      exp: "Glukoz insülin salgısını uyararak potasyumun hücre içine geçişini artırır ve hipokalemiyi derinleştirir; KCl salin içinde verilir." },
    { id: "el9", card: "elektrolit", stem: "Dirençli hipokalemide akla gelmesi gereken eşlik eden bozukluk hangisidir?",
      opts: ["Hipernatremi", "Hipomagnezemi", "Hiperkalsemi", "Hipofosfatemi", "Hiperklorem"], ans: 1,
      exp: "Hipokalemik hastaların çoğu hipomagnezemiktir; magnezyum hem tübüler potasyum geri emilimini artırır hem proaritmik etkiyi azaltır, infüzyona eklenir." },
    { id: "el10", card: "elektrolit", stem: "K 2,4 mEq/L, kas güçsüzlüğü olan hastada yol hangisidir?",
      opts: ["Yalnız oral", "IV replasman", "Gözlem", "İnsülin", "Kalsiyum"], ans: 1,
      exp: "Ciddi (<2,5) hipokalemide ve semptomatik orta (2,5-3) hipokalemide IV replasman endikedir; >3,0 ve stabil hastada oral tercih edilir." },
    { id: "el11", card: "elektrolit", stem: "Torsades de pointes'te magnezyum sülfat uygulaması hangisidir?",
      opts: ["10 g IV bolus", "8 mmol (yaklaşık 2 g) IV, 10 dakikada; gerekirse bir kez tekrar, monitör altında", "Oral magnezyum", "IM 20 g", "Magnezyum kontrendike"], ans: 1,
      exp: "ERC 2025: torsadesta magnezyum 8 mmol IV 10 dakikada verilir, gerekirse bir kez tekrarlanır (yaklaşık 2 g magnezyum sülfat; gram karşılığı hesaplandı). EKG, KB ve solunum izlenir." },
    { id: "el12", card: "elektrolit", stem: "Eklampsi tedavisinde magnezyum alan hastada derin tendon refleksleri kayboldu. Serum Mg düzeyi yaklaşık hangi aralıktadır?",
      opts: ["2-3 mEq/L", "4-8 mEq/L", "12-15 mEq/L", "1-2 mEq/L", ">20 mEq/L"], ans: 1,
      exp: "Hipermagnezemide 2-3 mEq/L bulantı, 3-4 uyku hali, 4-8 refleks kaybı, 8-12 solunum depresyonu, 12-15 hipotansiyon ve kalp bloğu yapar." },
    { id: "el13", card: "elektrolit", stem: "Ağır semptomatik hipermagnezemide ilk antagonist tedavi hangisidir?",
      opts: ["Furosemid tek başına", "%10 kalsiyum klorür 10 mL IV, 2-3 dakikada", "Nalokson", "İnsülin", "Bikarbonat"], ans: 1,
      exp: "Kalsiyum magnezyumun kardiyak etkilerini doğrudan antagonize eder; 10 mL %10 kalsiyum klorür 2-3 dakikada verilir. Magnezyum kesilir, böbrek yetmezliğinde diyaliz." },
    { id: "el14", card: "elektrolit", stem: "Masif transfüzyon alan travma hastasında parestezi ve QT uzaması. Olası bozukluk hangisidir?",
      opts: ["Hiperkalsemi", "Hipokalsemi (sitrata bağlı)", "Hipernatremi", "Hipermagnezemi", "Hipofosfatemi"], ans: 1,
      exp: "Masif transfüzyon, kan ürünlerindeki sitratın kalsiyumu bağlaması nedeniyle hipokalsemi yapar; pankreatit, sepsis, rabdomiyoliz ve hipomagnezemi de nedenler arasındadır." },
    { id: "el15", card: "elektrolit", stem: "Ağır semptomatik hipokalsemide IV tedavi hangisidir?",
      opts: ["500 mg oral kalsiyum", "10 mL %10 CaCl2 veya 10-30 mL %10 Ca glukonat, 10-20 dakikada", "Magnezyum kontrendike", "D vitamini IV", "Kalsitonin"], ans: 1,
      exp: "Ağır akut hipokalsemide 10 mL %10 CaCl2 ya da 10-30 mL %10 Ca glukonat 10-20 dakikada verilir, gerekirse saatte bir tekrarlanır ya da infüzyonla sürdürülür." },
    { id: "el16", card: "elektrolit", stem: "Meme kanseri olan hastada Ca 15,2 mg/dL, konfüzyon ve dehidratasyon. İlk tedavi hangisidir?",
      opts: ["Furosemid 80 mg hemen", "%0,9 NaCl 500-1000 mL/saat, 2-4 saat", "Kalsiyum kanal blokeri", "Tiyazid", "Sıvı kısıtlaması"], ans: 1,
      exp: "Semptomatik veya Ca >14 mg/dL hastada önce serum fizyolojik 500-1000 mL/saat 2-4 saat, ilk 24 saatte 3-4 L verilir. Furosemid ancak hacim yerine konduktan sonra eklenir." },
    { id: "el17", card: "elektrolit", stem: "Akut ve ağır hiperkalseminin en sık nedeni hangisidir?",
      opts: ["Primer hiperparatiroidi", "Malignite", "Tiyazid", "Süt-alkali sendromu", "D vitamini eksikliği"], ans: 1,
      exp: "Akut ağır hiperkalsemi genellikle hiperparatiroididen değil maligniteden (lenfoma, lösemi, kemik metastazı) kaynaklanır." },
    { id: "el18", card: "elektrolit", stem: "Hiperkalsemide beklenen EKG bulgusu hangisidir?",
      opts: ["Uzun QT", "Kısa QT ve kısa ST segmenti", "Sivri T", "U dalgası", "Delta dalgası"], ans: 1,
      exp: "Hiperkalsemi kısa ST segmenti ve QT aralığıyla ilişkilidir; bradiaritmiler ve bloklar görülebilir, çok ağırda MI'ı taklit eden ST yükselmesi olabilir." },
    { id: "el19", card: "elektrolit", stem: "Digoksin kullanan hastaya IV kalsiyum verirken neden dikkatli olunur?",
      opts: ["Kalsiyum digoksin düzeyini düşürür", "Hiperkalsemi digoksin toksisitesini güçlendirebilir", "Kalsiyum etkisizdir", "Hipotansiyon yapar", "Allerji"], ans: 1,
      exp: "Hiperkalsemi digoksin toksisitesini güçlendirebilir; dijital alan hastada IV kalsiyum dikkatle kullanılır. Digoksin toksisitesine bağlı ağır hiperkalemide antidigoksin antikorla birlikte düşünülür." },
    { id: "el20", card: "elektrolit", stem: "Hiperkalemik arrestte AHA 2025'in önermediği tedavi hangisidir?",
      opts: ["IV kalsiyum (etkinliği belirsiz)", "İnsülin-glukoz (etkinliği belirsiz)", "İnhale beta-2 agonist", "Sodyum bikarbonat (etkinliği belirsiz)", "Standart KPR"], ans: 2,
      exp: "AHA 2025'te hiperkalemik arrestte kalsiyum, bikarbonat ve insülin-glukozun etkinliği iyi tanımlanmamıştır (2b); inhale beta-2 agonistler önerilmez." }
  ]
});

  // 23-gebe.js
T({
  card: {
    id: "gebe-resus",
    title: "Gebelikte resüsitasyon ve arrest",
    cat: "resus",
    src: "GEBE",
    checked: "22 Aralık 2026",
    tags: "gebe gebelik resüsitasyon arrest perimortem sezaryen resüsitatif doğum uterin deplasman aortokaval bası zor havayolu amniyotik sıvı embolisi magnezyum kalsiyum",
    lead: "Annenin en iyi bakımı fetüsün en iyi bakımıdır. Arrestte kompresyonla birlikte manuel sol uterin deplasman, erken havayolu, diyafram üstü damar yolu; fundus göbek hizası ya da üstündeyse 5. dakikada doğum hedefi.",
    sections: [
      { h: "Fizyoloji", items: [
        "Kalp debisi ve plazma hacmi %30-50 artar; periferik direnç azalır. Gebe hipotansiyon gelişmeden çok kan kaybedebilir.",
        "Uterin kan akımının otoregülasyonu yoktur; anne KB'sine bağlıdır. 20. haftadan sonra sırtüstü pozisyonda aortokaval bası venöz dönüşü ve debiyi düşürür.",
        "Tidal volüm ve dakika ventilasyonu artar, solunum sayısı değişmez: <b>taşipne normal kabul edilmez</b>.",
        "Diyafram yaklaşık 4 cm yükselir; göğüs tüpü daha yukarıdan takılır. FRC azalır, oksijen tüketimi artar: hızlı desatürasyon. Anne SpO2 >%95 tutulur.",
        "Alt özofagus tonusu azalır, mide boşalması gecikir: aspirasyon riski. Pıhtılaşma faktörleri artar: tromboemboli riski."
      ]},
      { h: "Gebe hastada resüsitasyon", items: [
        "Diyafram üstünde iki geniş damar yolu; 20. haftadan sonra femoral ve alt ekstremite venleri kullanılmaz.",
        "Vazopressörden önce yeterli volüm; gebe olmayana göre daha fazla hacim gerekebilir.",
        "Sepsiste bulgular silik olabilir; en sık nedenler piyelonefrit (septik şokun en sık nedeni) ve koryoamniyonit; antibiyotik hızlı başlanır.",
        "İnfluenzada morbidite ve mortalite yüksek; aşı ve antiviral gebelikte güvenli."
      ]},
      { h: "Havayolu", items: [
        "Zor entübasyon sıklığı %1-6 (genel nüfusta %0,1-0,6): ödem, kırılgan mukoza, yağ dokusu.",
        "En deneyimli kişi, videolaringoskop, ek ekipman; kör nazotrakeal entübasyondan kaçınılır.",
        "Preoksijenasyonla SpO2 %95 ve işlem sırasında nazal kanülle 15 L/dk apneik oksijen. İlaç dozları ve ventilatör ayarları değişmez.",
        "Ağır hipoksemide HFNC veya NIV pozitif basınç sağlar."
      ]},
      { h: "Gebelikte kardiyak arrest", items: [
        "Gebe arrestine hazır ekip; arrest tanınır tanınmaz resüsitatif doğum için kaynak ayrılır.",
        "Fundus göbek hizası ya da üstündeyse kompresyonla birlikte <b>manuel sol lateral uterin deplasman</b>. Eğik yatırmada kompresyon kalitesi düşer.",
        "Havayolu yönetimi önceliklidir (aspirasyon ve zor entübasyon).",
        "Damar yolu üst ekstremiteye. Defibrilasyon, ped yerleri ve ilaç dozları değişmez.",
        "<b>Resüsitatif doğum:</b> fundus göbek hizası/üstünde ve ROSC yoksa endike; hazırlık arrestle başlar, hedef <b>5. dakikada doğumun tamamlanması</b>; hastane içinde ameliyathaneye taşımadan arrest yerinde.",
        "Fetal monitörler çıkarılır, arrest sırasında fetal izlem yapılmaz.",
        "Magnezyum infüzyonu sırasında arrestte kalsiyum makul. Dirençli olguda ECPR makul.",
        "Amniyotik sıvı embolisi şüphesinde dengeli masif transfüzyon ve TXA; VA-ECMO ve inhale pulmoner vazodilatör makul; bradikardi yokken atropin önerilmez."
      ]}
    ]
  },
  sorular: [
    { id: "gb1", card: "gebe-resus", stem: "34 haftalık gebede arrest; standart KPR'ye rağmen 4 dakikadır ROSC yok. Doğru yaklaşım hangisidir?",
      opts: ["KPR'yi sürdürüp ameliyathaneye taşımak", "Arrest yerinde resüsitatif doğum; hedef 5. dakikada doğum", "Fetal kalp sesi izlenerek karar vermek", "Resüsitasyonu sonlandırmak", "Önce BT"], ans: 1,
      exp: "Fundus göbek hizası ya da üstündeyse ve ROSC yoksa resüsitatif doğum endikedir; hazırlık arrest tanınır tanınmaz başlar, hedef 5. dakikada doğumun tamamlanmasıdır ve hastane içinde arrest yerinde yapılır." },
    { id: "gb2", card: "gebe-resus", stem: "Fundusu göbek üstünde olan gebede arrest sırasında aortokaval basıyı azaltmak için AHA 2025 önerisi hangisidir?",
      opts: ["Hastayı 30° sola eğik yatırmak", "Kompresyonla birlikte manuel sol lateral uterin deplasman", "Trendelenburg", "Bacakları kaldırmak", "Yüzüstü KPR"], ans: 1,
      exp: "Kompresyonlarla birlikte manuel sol lateral uterin deplasman yapılır; hasta sırtüstü kalır. Sola eğik yatırmada göğüs basısı sırtüstündeki kadar etkili değildir." },
    { id: "gb3", card: "gebe-resus", stem: "Gebelikte arrestte damar yolu için hangisi makuldür?",
      opts: ["Femoral ven", "Safen ven", "Üst ekstremite (diyafram üstü)", "Tibial İO", "Fark etmez"], ans: 2,
      exp: "Aortokaval bası nedeniyle diyafram altı venlerden verilen ilaç ve sıvı dolaşıma ulaşmayabilir; üst ekstremite damar yolu makuldür." },
    { id: "gb4", card: "gebe-resus", stem: "Gebe arrestinde defibrilasyon ve ilaç dozları için hangisi doğrudur?",
      opts: ["Enerji yarıya indirilir", "Ped yerleri ve ilaç dozları değişmez", "Epinefrin kontrendike", "Amiodaron yasak", "Defibrilasyon yapılmaz"], ans: 1,
      exp: "Defibrilasyon uygulamaları, ped yerleri ve standart ilaç dozları gebe olmayanlarla aynıdır." },
    { id: "gb5", card: "gebe-resus", stem: "Gebe arrestinde fetal izlem için hangisi doğrudur?",
      opts: ["Sürekli fetal monitör takılır", "Fetal monitörler çıkarılır, fetal izlem yapılmaz", "Doğum kararı fetal kalp hızına göre verilir", "USG ile fetal izlem şart", "Yalnız ROSC sonrası çıkarılır"], ans: 1,
      exp: "Fetal monitörler çıkarılmalı, arrest sırasında fetal izlem yapılmamalıdır; dikkat dağıtır ve defibrilasyonu geciktirebilir." },
    { id: "gb6", card: "gebe-resus", stem: "Preeklampsi için magnezyum infüzyonu alan gebede arrest. Makul ek tedavi hangisidir?",
      opts: ["Ek magnezyum", "IV kalsiyum", "Nalokson", "Flumazenil", "Bikarbonat rutin"], ans: 1,
      exp: "Magnezyum sülfat infüzyonu sırasında arrest gelişirse magnezyum toksisitesine karşı kalsiyum uygulaması makuldür." },
    { id: "gb7", card: "gebe-resus", stem: "Doğum sırasında ani hipotansiyon, hipoksi ve DIC ile arrest gelişen hastada amniyotik sıvı embolisi düşünülüyor. Hangisi önerilmez?",
      opts: ["Dengeli masif transfüzyon", "Traneksamik asit", "VA-ECMO", "İnhale pulmoner vazodilatör", "Bradikardi yokken atropin"], ans: 4,
      exp: "AFE şüphesinde dengeli masif transfüzyon ve TXA verilir, VA-ECMO ve inhale pulmoner vazodilatör makuldür; bradikardi yokken atropin önerilmez." },
    { id: "gb8", card: "gebe-resus", stem: "Gebede solunum sayısı için hangisi doğrudur?",
      opts: ["Belirgin artar, taşipne normaldir", "Değişmez; taşipne normal kabul edilmez", "Azalır", "Yalnız 3. trimesterde artar", "Tidal volüm azalır"], ans: 1,
      exp: "Progesteron tidal volümü ve dakika ventilasyonunu artırır ama solunum sayısı değişmez; taşipne gebeliğin normal bir bileşeni sayılmamalıdır." },
    { id: "gb9", card: "gebe-resus", stem: "Gebede göğüs tüpü takılırken neden daha yukarıdan girilir?",
      opts: ["Kaburgalar incelir", "Diyafram yaklaşık 4 cm yükselir", "Akciğer hacmi artar", "Kalp aşağı iner", "Uterus göğse girer"], ans: 1,
      exp: "Gebelikte diyafram yükseldiği için torakostomi tüpü daha yukarıdan yerleştirilir; karın organlarının yaralanmasından kaçınılır." },
    { id: "gb10", card: "gebe-resus", stem: "Gebede zor entübasyon sıklığı genel nüfusla karşılaştırıldığında hangisidir?",
      opts: ["Aynı", "Yaklaşık 10 kat (%1-6'ya %0,1-0,6)", "Daha az", "2 kat", "100 kat"], ans: 1,
      exp: "Gebelerde zor entübasyon %1-6, genel nüfusta %0,1-0,6'dır; üst havayolu ödemi, mukoza kırılganlığı ve yağ birikimi sorumludur." },
    { id: "gb11", card: "gebe-resus", stem: "Gebe hastada entübasyonda kaçınılması gereken teknik hangisidir?",
      opts: ["Videolaringoskopi", "Kör nazotrakeal entübasyon", "Preoksijenasyon", "Apneik oksijenasyon", "Kapnografi ile doğrulama"], ans: 1,
      exp: "Mukozal ödem ve artmış kapiller kırılganlık nedeniyle kör nazotrakeal entübasyondan kaçınılır; en deneyimli kişi, videolaringoskop ve ek ekipman hazırdır." },
    { id: "gb12", card: "gebe-resus", stem: "Gebede entübasyonda ilaç dozları ve ventilatör ayarları için hangisi doğrudur?",
      opts: ["İlaç dozları yarıya indirilir", "Dozlar ve ventilatör ayarları gebe olmayanla aynıdır", "Süksinilkolin yasak", "Tidal volüm 4 mL/kg", "PEEP kullanılmaz"], ans: 1,
      exp: "Entübasyonda ilaç dozlarında değişiklik yoktur ve ventilatör ayarları gebe olmayanlarla aynıdır; supin pozisyonda uterus manuel olarak sola itilir." },
    { id: "gb13", card: "gebe-resus", stem: "Gebelikte septik şokun en sık nedeni hangisidir?",
      opts: ["Pnömoni", "Piyelonefrit", "Menenjit", "Selülit", "Endokardit"], ans: 1,
      exp: "Progesteronun üreter peristaltizmini azaltması ve büyüyen uterus nedeniyle piyelonefrit gebelikte septik şokun en sık nedenidir; koryoamniyonit de sık sepsis kaynağıdır." },
    { id: "gb14", card: "gebe-resus", stem: "Gebelikte uterin kan akımını belirleyen faktör hangisidir?",
      opts: ["Otoregülasyon", "Anne ortalama arter basıncı ve uterin damar direnci", "Fetal kalp hızı", "Anne solunum sayısı", "Plasental hormonlar"], ans: 1,
      exp: "Uterin kan akımının otoregülasyonu yoktur; anne ortalama arter basıncıyla doğru, uterin damar direnciyle ters orantılıdır. Maternal hipotansiyon doğrudan fetüsü etkiler." },
    { id: "gb15", card: "gebe-resus", stem: "Gebe hastada vazopressör başlamadan önce hangisi sağlanmalıdır?",
      opts: ["Fetal USG", "Yeterli volüm resüsitasyonu", "Steroid", "Tokoliz", "Sezaryen"], ans: 1,
      exp: "Vazopressör öncesi mutlak yeterli volüm sağlanır; gebe olmayana göre daha fazla hacim gerekebilir. Seçilen vazopressör anne için etkili, fetüs için en az zararlı olmalıdır." },
    { id: "gb16", card: "gebe-resus", stem: "Gebelikte arrestte havayolu yönetimi neden önceliklidir?",
      opts: ["Gebe arrest nedeni hep havayoludur", "Oksijen rezervi sınırlı, aspirasyon ve zor entübasyon riski yüksek", "Kompresyon gereksizdir", "Defibrilasyon yapılamaz", "İlaçlar etkisizdir"], ans: 1,
      exp: "FRC azalmış ve oksijen tüketimi artmıştır; aspirasyon ve zor entübasyon riski yüksektir. Bu nedenle gebe arrestinde havayolu yönetimi önceliklidir." },
    { id: "gb17", card: "gebe-resus", stem: "Resüsitatif doğumun endike olduğu fundus yüksekliği hangisidir?",
      opts: ["Simfiz hizası", "Göbek hizası ya da üstü", "Yalnız 37 hafta üstü", "Her gebelik haftası", "Ksifoid hizası"], ans: 1,
      exp: "Fundus göbek hizasında ya da üzerindeyse ve standart resüsitasyonla ROSC sağlanamıyorsa resüsitatif doğum endikedir; aortokaval basıyı ortadan kaldırarak anneye de fayda sağlar." },
    { id: "gb18", card: "gebe-resus", stem: "Gebe hastada oksijen satürasyon hedefi hangisidir?",
      opts: ["%88-92", "%92", ">%95", "%85", "Hedef yok"], ans: 2,
      exp: "Fetal oksijenlenme anneye bağlıdır; anne oksijen satürasyonu %95'in üzerinde tutulur." },
    { id: "gb19", card: "gebe-resus", stem: "Gebe arrestinde perimortem sezaryenin faydası hangisidir?",
      opts: ["Yalnız fetüse", "Hem anne hem fetüs sağkalımını artırır", "Yalnız anneye", "Fayda yok", "Yalnız prematürede"], ans: 1,
      exp: "Erken perimortem sezaryen aortokaval basıyı kaldırarak anne resüsitasyonunu kolaylaştırır; hem annenin hem fetüsün hayatta kalımını artırır." },
    { id: "gb20", card: "gebe-resus", stem: "20 haftalık gebede sırtüstü yatınca baş dönmesi, solukluk ve hipotansiyon. Neden hangisidir?",
      opts: ["Preeklampsi", "Aortokaval bası (supin hipotansiyon sendromu)", "PE", "Anemi", "Hipoglisemi"], ans: 1,
      exp: "Büyüyen uterus vena kavaya bası yapar; sırtüstü pozisyonda venöz dönüş ve kalp debisi %10-30 azalabilir. Sol yana çevirmek veya uterusu sola itmek düzeltir." }
  ]
});

  // 24-fast.js
T({
  card: {
    id: "fast",
    title: "FAST ve eFAST (klasör dışı kaynak)",
    cat: "travma",
    src: "FAST",
    checked: "22 Aralık 2026",
    tags: "fast efast usg ultrason travma morison hepatorenal splenorenal pelvis perikard pnömotoraks hemotoraks serbest sıvı akciğer kayması",
    lead: "eFAST tanıyı koymada güçlü, dışlamada zayıf: özgüllük yüksek, duyarlılık orta. Hipotansif travmada pozitif FAST kanamanın yerini gösterir; negatif FAST stabil hastada BT ihtiyacını ortadan kaldırmaz.",
    sections: [
      { h: "Pencereler", items: [
        "<b>FAST:</b> perikard (subksifoid), sağ üst kadran (Morison/hepatorenal, sağ parakolik oluk, subfrenik), sol üst kadran (splenorenal, subfrenik), suprapubik (pelvis).",
        "<b>eFAST:</b> buna iki taraflı ön göğüs (pnömotoraks) ve alt hemitoraks (hemotoraks) eklenir.",
        "Deneyimli uygulayıcıda 5 dakikadan kısa sürer; tekrarlanabilir, radyasyonsuz.",
        "Sağ üst kadranda en duyarlı bölge karaciğerin kaudal ucudur; tek başına hepatorenal aralığa bakmak sıvıyı kaçırabilir."
      ]},
      { h: "Tanısal değer", items: [
        "<b>Karın içi serbest sıvı:</b> meta-analizde duyarlılık yaklaşık %74, özgüllük %98; hipotansif hastada duyarlılık %100'e yaklaşır.",
        "Saptanması için yaklaşık 150-200 mL periton sıvısı gerekir; BT 100 mL'yi görebilir.",
        "<b>Perikard efüzyonu:</b> duyarlılık yaklaşık %91, özgüllük %94 (çok iyi çalışmalarda %98'in üzerinde). 20 mL bile görülebilir; travmada 50-100 mL tamponad yapabilir.",
        "<b>Pnömotoraks:</b> duyarlılık yaklaşık %69, özgüllük %99; akciğer kayması ve kuyruklu yıldız artefaktı kaybolur. Düz grafiden duyarlıdır.",
        "<b>Hemotoraks:</b> duyarlılık ve özgüllük %92-100.",
        "Sonuç: yüksek özgüllük nedeniyle tanıyı koymada (rule in) güçlü, dışlamada (rule out) yetersiz."
      ]},
      { h: "Sınırlılıklar", items: [
        "Retroperiton kanamasını değerlendiremez; içi boş organ ve mezenter yaralanmasını kaçırabilir (ATLS 11: emniyet kemeri izinde dikkat).",
        "Ağır pelvik travmada kan ile idrarı ayıramaz.",
        "Obezite, barsak gazı, cilt altı amfizem ve uygulayıcı deneyimi doğruluğu düşürür.",
        "<b>Yanlış negatif:</b> az sıvı, erken çekim, pıhtılaşmış (karışık ekojenite) kan.",
        "<b>Yanlış pozitif:</b> asit, periton diyaliz sıvısı, rüptüre over kisti, rüptüre ektopik gebelik.",
        "Seri FAST yanlış negatifliği azaltır."
      ]},
      { h: "Klinik kullanım", items: [
        "Hemodinamisi bozuk travmada pozitif FAST + karın kaynağı şüphesi acil laparotomi endikasyonudur (ATLS 11).",
        "Hemodinamisi stabil hastada negatif FAST'tan sonra kontrastlı BT tercih edilir.",
        "Yanıtsız hastada FAST resüsitasyonu geciktirmez; mutlak kontrendikasyonu yoktur.",
        "Açıklanamayan şokta (RUSH protokolünün parçası) da kullanılır."
      ]}
    ]
  },
  sorular: [
    { id: "fs1", card: "fast", stem: "eFAST'ın pnömotoraks, perikard efüzyonu ve serbest sıvıdaki tanısal özelliği için hangisi doğrudur?",
      opts: ["Yüksek duyarlılık, dışlamada güçlü", "Yüksek özgüllük, tanıyı koymada güçlü ama dışlamada yetersiz", "Düşük özgüllük", "Her ikisi de %100", "Yalnız pediatride geçerli"], ans: 1,
      exp: "Meta-analizde eFAST'ın özgüllüğü %94-99 iken duyarlılığı pnömotoraksta yaklaşık %69, serbest sıvıda %74'tür. Pozitif sonuç tanıyı destekler; negatif sonuç dışlamaz." },
    { id: "fs2", card: "fast", stem: "FAST'ta periton içi sıvının görülebilmesi için gereken yaklaşık en az hacim hangisidir?",
      opts: ["10 mL", "50 mL", "150-200 mL", "1000 mL", "2 L"], ans: 2,
      exp: "FAST'ın serbest sıvıyı göstermesi için yaklaşık 150-200 mL periton sıvısı gerekir; BT 100 mL kadar az sıvıyı saptayabilir." },
    { id: "fs3", card: "fast", stem: "Sağ üst kadran FAST görüntüsünde serbest sıvı için en duyarlı bölge hangisidir?",
      opts: ["Diyafram üstü", "Karaciğerin kaudal ucu", "Böbreğin üst kutbu", "Safra kesesi yatağı", "İnferior vena kava"], ans: 1,
      exp: "Karaciğerin kaudal ucu sağ üst kadranda serbest sıvı için en duyarlı bölgedir; yalnız hepatorenal aralığa bakmak sıvıyı kaçırabilir." },
    { id: "fs4", card: "fast", stem: "Hemodinamisi stabil künt karın travmalı hastada FAST negatif. Sonraki adım hangisidir?",
      opts: ["Taburcu", "Kontrastlı karın BT", "Acil laparotomi", "DPL zorunlu", "Yalnız 24 saat sonra FAST"], ans: 1,
      exp: "Negatif FAST retroperiton, içi boş organ ve az miktarda kanamayı dışlamaz; stabil hastada kontrastlı BT tercih edilir." },
    { id: "fs5", card: "fast", stem: "Hipotansif künt travma hastasında FAST'ta Morison poşunda sıvı var. En uygun karar hangisidir?",
      opts: ["BT'ye götürmek", "Acil laparotomi", "Gözlem", "DPL", "Tekrar FAST 6 saat sonra"], ans: 1,
      exp: "Hemodinamik bozukluk ve pozitif FAST ya da karın kaynağı şüphesi acil laparotomi endikasyonudur; hipotansif hastada FAST'ın duyarlılığı %100'e yaklaşır." },
    { id: "fs6", card: "fast", stem: "FAST'ın değerlendiremediği kanama bölgesi hangisidir?",
      opts: ["Hepatorenal aralık", "Pelvis", "Retroperiton", "Perikard", "Splenorenal aralık"], ans: 2,
      exp: "FAST retroperitoneal kanamayı değerlendiremez; böbrek, pelvik ve büyük damar kaynaklı retroperiton kanamalar kaçabilir." },
    { id: "fs7", card: "fast", stem: "Hangisi FAST'ta yanlış pozitifliğe yol açabilir?",
      opts: ["Pıhtılaşmış kan", "Asit veya periton diyaliz sıvısı", "Erken çekim", "Az miktarda kan", "Obezite"], ans: 1,
      exp: "Asit, periton diyaliz sıvısı, rüptüre over kisti ve ektopik gebelik yanlış pozitiflik yapabilir. Az sıvı, erken çekim ve pıhtılaşmış kan ise yanlış negatiflik nedenidir." },
    { id: "fs8", card: "fast", stem: "Penetran göğüs yaralanmasında FAST'ın en yüksek doğrulukla gösterdiği bulgu hangisidir?",
      opts: ["Retroperiton hematomu", "Perikard efüzyonu", "Mezenter yaralanması", "Pankreas yaralanması", "Diyafram yırtığı"], ans: 1,
      exp: "Perikard efüzyonunda FAST'ın duyarlılık ve özgüllüğü çok yüksektir (iyi çalışmalarda %98'in üzerinde); subksifoid pencere tamponad tanısında değerlidir." },
    { id: "fs9", card: "fast", stem: "eFAST'ta pnömotoraksı düşündüren bulgu hangisidir?",
      opts: ["B çizgileri", "Akciğer kaymasının ve kuyruklu yıldız artefaktının olmaması", "Plevral sıvı", "Kostofrenik açıda sıvı", "Seashore görüntüsü"], ans: 1,
      exp: "Pnömotoraksta akciğer kayması ve kuyruklu yıldız artefaktı kaybolur; M-modda kumsal (seashore) görüntüsü yerine barkod görüntüsü çıkar." },
    { id: "fs10", card: "fast", stem: "Travmatik perikard efüzyonunda tamponad için yeterli olabilecek hacim hangisidir?",
      opts: ["5 mL", "20 mL", "50-100 mL", "500 mL", "1 L"], ans: 2,
      exp: "Akut travmatik birikimde perikard gerilemediği için 50-100 mL tamponad yapabilir; USG 20 mL kadar az sıvıyı gösterebilir." },
    { id: "fs11", card: "fast", stem: "Seri FAST uygulamasının amacı hangisidir?",
      opts: ["Radyasyonu azaltmak", "Yanlış negatiflikleri azaltmak", "BT yerine geçmek", "Retroperitonu görmek", "Faydası yok"], ans: 1,
      exp: "Kanama zamanla biriktiği için erken FAST negatif olabilir; tekrar FAST yanlış negatiflikleri azaltır." },
    { id: "fs12", card: "fast", stem: "Ağır pelvis kırığında suprapubik pencerede sıvı görülüyor. Bu bulgunun sınırlılığı hangisidir?",
      opts: ["Kanı idrardan ayıramaz", "Retroperitonu gösterir", "Her zaman mesane rüptürüdür", "Sıvı yoktur", "Sınırlılık yok"], ans: 0,
      exp: "Ağır pelvik travmada FAST kan ile idrarı (mesane rüptürü) ayırt edemez." },
    { id: "fs13", card: "fast", stem: "eFAST'ta pnömotoraksın meta-analizdeki duyarlılığı yaklaşık ne kadardır?",
      opts: ["%30", "%69", "%95", "%100", "%50"], ans: 1,
      exp: "eFAST meta-analizinde pnömotoraks için duyarlılık %69, özgüllük %99 bulunmuştur." },
    { id: "fs14", card: "fast", stem: "eFAST'ı FAST'tan ayıran ek pencereler hangileridir?",
      opts: ["Böbrek ve mesane", "İki taraflı ön göğüs ve alt hemitoraks", "Aort ve IVC", "Göz ve beyin", "Karaciğer ve dalak"], ans: 1,
      exp: "eFAST standart dört pencereye pnömotoraks için iki taraflı ön göğüs ve hemotoraks için alt hemitoraks görüntülerini ekler." },
    { id: "fs15", card: "fast", stem: "FAST doğruluğunu düşüren faktör olmayan hangisidir?",
      opts: ["Obezite", "Barsak gazı", "Cilt altı amfizem", "Uygulayıcı deneyimsizliği", "Hipotansiyon"], ans: 4,
      exp: "Obezite, barsak gazı, cilt altı amfizem ve deneyimsizlik görüntü kalitesini ve doğruluğu düşürür. Hipotansif hastada ise FAST'ın duyarlılığı artar." },
    { id: "fs16", card: "fast", stem: "Emniyet kemeri izi olan stabil hastada FAST negatif. Hangi yaralanma özellikle kaçabilir?",
      opts: ["Dalak laserasyonu ile masif kanama", "İçi boş organ ve mezenter yaralanması", "Perikard tamponadı", "Hemotoraks", "Pnömotoraks"], ans: 1,
      exp: "Emniyet kemeri izi içi boş organ ve mezenter yaralanmasını düşündürür; FAST'ın bu yaralanmalarda duyarlılığı sınırlıdır." },
    { id: "fs17", card: "fast", stem: "FAST'ta pıhtılaşmış kan neden kaçabilir?",
      opts: ["Anekoik olduğu için", "Karışık ekojenitede göründüğü için çevre dokuya benzer", "Radyasyonu yansıttığı için", "Hep retroperitonda olduğu için", "Kaçmaz"], ans: 1,
      exp: "Taze kan anekoiktir; geç başvuruda pıhtılaşmış kan karışık ekojenitede görünür ve yanlış negatifliğe yol açabilir." },
    { id: "fs18", card: "fast", stem: "Yanıtsız, arrest yakın travma hastasında FAST için hangisi doğrudur?",
      opts: ["Resüsitasyondan önce tamamlanmalı", "Resüsitasyonu geciktirmemeli", "Kontrendikedir", "Yalnız BT sonrası", "Yalnız cerrah yapabilir"], ans: 1,
      exp: "FAST'ın mutlak kontrendikasyonu yoktur ama ağır hastada resüsitasyonu geciktirmemelidir." },
    { id: "fs19", card: "fast", stem: "Hemotoraks tanısında eFAST'ın performansı hangisidir?",
      opts: ["Duyarlılık %20", "Duyarlılık ve özgüllük %92-100", "Grafiden düşük", "Yalnız masif hemotoraksı gösterir", "Kullanılmaz"], ans: 1,
      exp: "Alt hemitoraks pencereleriyle hemotoraks tanısında duyarlılık ve özgüllük %92-100 bildirilmiştir." },
    { id: "fs20", card: "fast", stem: "Karın ağrısı ve hipotansiyonla gelen, travması olmayan doğurganlık çağındaki kadında Morison poşunda sıvı. Ayırıcı tanıda ilk düşünülmesi gerekenlerden biri hangisidir?",
      opts: ["Hepatit", "Rüptüre ektopik gebelik", "Pankreatit", "Kolesistit", "Böbrek taşı"], ans: 1,
      exp: "Travma dışı FAST'ta serbest sıvının nedenleri arasında rüptüre ektopik gebelik ve over kisti rüptürü vardır; gebelik testi bakılır." }
  ]
});

  // 25-akutkarin.js
T({
  card: {
    id: "akut-karin",
    title: "Akut karın ağrısına yaklaşım",
    cat: "gis",
    src: "AKARIN",
    checked: "22 Aralık 2026",
    tags: "akut karın karın ağrısı visseral paryetal yansıyan ağrı kehr peritonit rijidite apandisit mezenter iskemi aaa ektopik epiploik apandajit abdominal kompartman bariatrik dumping yaşlı",
    lead: "Önce iki soru: hasta resüsitasyon istiyor mu, tabloyu maskeleyen bir durum var mı? Ağrının şiddeti hastalığın ağırlığını göstermez; yaşlı, bağışıklığı baskılanmış ve doğurganlık çağındaki kadın en çok yanıltan gruptur.",
    sections: [
      { h: "Ağrının tipi", items: [
        "<b>Visseral:</b> gerilme, iskemi ya da inflamasyonla miyelinsiz lifler uyarılır; kramp tarzı, iyi lokalize edilemez. Çift taraflı innervasyon nedeniyle orta hatta hissedilir (apendiks: T10, başlangıçta göbek çevresi).",
        "<b>Paryetal (somatik):</b> paryetal periton tahrişi; miyelinli lifler, dermatomda lokalize. Hastalık ilerledikçe visseral ağrının yerini alır; defans, rijidite, rebound. Peritonitli hasta kıpırdamaz.",
        "<b>Yansıyan:</b> embriyolojik segment paylaşımı; aynı tarafta hissedilir. Üreter taşı ile aynı taraf testis ağrısı; diyafram tahrişi ile omuz ağrısı (Kehr bulgusu).",
        "Aniden en şiddetli düzeye çıkan ağrı damar patolojisi ya da obstrüksiyonu; zamanla artan ağrı inflamatuvar veya enfeksiyöz nedeni düşündürür."
      ]},
      { h: "Resüsitasyon ve risk", items: [
        "Resüsitasyon göstergeleri: ileri yaş, ani ve şiddetli ağrı, anormal vitaller, ağır dehidratasyon, solukluk-terleme-kusma, değişken mental durum, yaygın peritonit.",
        "Ağrıdan sonra hızla gelişen şok çoğunlukla karın içi kanamadır. Taşikardinin olmaması kan kaybını dışlamaz; ateş duyarlı ya da özgül değildir.",
        "Kritik hastada: monitör, oksijen, geniş damar yolu ve izotonik bolus; böbrek fonksiyonu, koagülasyon, hemogram, kan grubu ve çapraz eşleme; instabilse yatak başı USG (AAA, IVC, kalp).",
        "Tabloyu maskeleyenler: demans, zehirlenme, psikoz, iletişim engeli, omurilik yaralanması, asplenik, nötropenik, nakilli ya da bağışıklığı baskılanmış hasta."
      ]},
      { h: "Muayene ve tetkik", items: [
        "Ağrılı kadran en son palpe edilir; dizleri büktürmek istemli defansı kırar. İstemsiz defans (rijidite) periton tahrişidir; lokalize şiddetli ağrı + rijidite + öksürükle ağrı peritonit için yeterlidir, rebound ek bilgi vermez.",
        "Üreme çağı kadında alt karın ağrısında pelvik muayene; 50 yaş üstünde karın-bel-yan ağrısında AAA; erkekte fıtık, testis ve prostat muayenesi.",
        "Rektal tuşe ek tanı bilgisi vermez; melena-hematokezyayı göstermede yararlıdır.",
        "Yaşlıda ve üst karın ağrısında EKG. Yüksek lökosit önemlidir, normal lökosite güvenilmez. Mezenter iskemide laktat başta normal olabilir.",
        "Analjezi tanıyı beklemeden verilir; gerekirse metoklopramid ya da ondansetron."
      ]},
      { h: "Görüntüleme", items: [
        "Klinik açıkça ameliyatı gösteriyorsa görüntüleme beklenmeden cerrahi konsültasyon.",
        "Ayakta akciğer grafisi diyafram altı serbest havada ADBG'den iyidir ama duyarlılık düşüktür; ADBG obstrüksiyon, kabızlık, perforasyon ve sigmoid volvulusta sınırlı rol oynar. Grafi kasıkları içermelidir.",
        "Kontrastsız BT: üriner taşta tercih edilen yöntem. IV kontrastlı BT: AAA ve mezenter iskemi şüphesinde ilk test; obstrüksiyon ve geçiş zonunu gösterir.",
        "Oral kontrast acil süreyi uzatır; apse, perforasyon, fistül şüphesinde seçilebilir. Distal kolon obstrüksiyonunda rektal kontrast.",
        "Negatif görüntülemeye rağmen şüphe sürüyorsa en iyi yaklaşım acilde gözlemdir."
      ]},
      { h: "Özel gruplar", items: [
        "<b>Doğurganlık çağı kadın:</b> her karın ağrısında gebelik testi; pozitifse ilk soru gebeliğin uterin olup olmadığı. İnstabil hastada rüptüre ektopik.",
        "<b>Yaşlı:</b> geç ve atipik başvuru, yanlış tanıda yüksek mortalite; en sık cerrahi neden kolesistit. Görüntüleme ve yatış eşiği düşük tutulur.",
        "<b>Epiploik apandajit:</b> epiploik uzantının torsiyonu; divertikülit ya da apandisiti taklit eder. BT'de ince parlak kenarlı oval yağ dansitesi; tedavi analjezi, antibiyotik gerekmez, 2 haftada düzelir.",
        "<b>Abdominal kompartman:</b> karın içi basınç >20 mmHg ve organ işlev bozukluğu; agresif sıvı alan sepsis, travma, yanık, ameliyat sonrası hasta. Yanıtsızsa cerrahi dekompresyon.",
        "<b>Bariatrik cerrahi:</b> erken komplikasyonlar kaçak, kanama, darlık; Roux-en-Y'de kaçak en sık gastrojejunostomi anastomozunda, sepsis benzeri tablo. Safralı kusma ve ileus acil cerrahi ister. Erken dumping yemekten 30-60 dakika, geç dumping 1-3 saat sonra."
      ]}
    ]
  },
  sorular: [
    { id: "ak1", card: "akut-karin", stem: "Apandisitin erken döneminde ağrının göbek çevresinde hissedilmesinin nedeni hangisidir?",
      opts: ["Paryetal periton tahrişi", "Visseral liflerin çift taraflı ve segmental (T10) innervasyonu", "Yansıyan ağrının karşı tarafa geçmesi", "Psoas kası tahrişi", "Diyafram tahrişi"], ans: 1,
      exp: "Visseral ağrı miyelinsiz liflerle taşınır, çift taraflı innervasyon nedeniyle orta hatta hissedilir. Apendiks uyarıları omuriliğe T10'dan girer; distansiyon önce periumblikal ağrı yapar." },
    { id: "ak2", card: "akut-karin", stem: "Sol omuz ağrısı ve karın ağrısıyla gelen hastada omuz ağrısı en olası hangi mekanizmayla açıklanır?",
      opts: ["Visseral ağrı", "Diyafram tahrişine bağlı yansıyan ağrı (Kehr bulgusu)", "Paryetal ağrı", "Kas-iskelet ağrısı", "Nöropatik ağrı"], ans: 1,
      exp: "Diyafram tahrişinin omuzda hissedilmesi Kehr bulgusudur; yansıyan ağrı çift taraflı liflerle taşınmadığından organla aynı tarafta olur (ör. dalak kanaması, sol omuz)." },
    { id: "ak3", card: "akut-karin", stem: "Karın ağrısından birkaç dakika sonra hızla şoka giren hastada en olası mekanizma hangisidir?",
      opts: ["Sepsis", "Karın içi kanama", "Dehidratasyon", "Vazovagal", "Anafilaksi"], ans: 1,
      exp: "Akut karın ağrısından sonra hızla gelişen şok genellikle karın içi kanamaya bağlıdır (rüptüre AAA, ektopik, dalak)." },
    { id: "ak4", card: "akut-karin", stem: "Beta bloker kullanan 74 yaşında hasta karın ağrısıyla geliyor; nabız 78/dk. Hangisi doğrudur?",
      opts: ["Taşikardi olmadığından kanama dışlanır", "Taşikardinin yokluğu kan veya sıvı kaybını dışlamaz", "Ateş yoksa cerrahi neden yoktur", "Ağrı hafifse hastalık hafiftir", "Normal lökosit cerrahi nedeni dışlar"], ans: 1,
      exp: "Taşikardi volüm değerlendirmesinde yararlıdır ama yokluğu kaybı dışlamaz; ateş duyarlı-özgül değildir, ağrının şiddeti hastalığın ağırlığıyla ilişkili olmayabilir, normal lökosite güvenilmez." },
    { id: "ak5", card: "akut-karin", stem: "Peritonit düşünülen hastada hangi muayene yaklaşımı önerilir?",
      opts: ["Rebound mutlaka bakılmalı", "Lokalize şiddetli ağrı, rijidite ve öksürükle ağrı peritonit için yeterli; rebound ek bilgi sağlamaz", "Ağrılı kadrandan başlanır", "Rektal tuşe tanı koydurur", "Oskültasyon en değerli bulgudur"], ans: 1,
      exp: "Lokalize şiddetli ağrı + rijidite + öksürükle oluşan ağrı peritonit için yeterlidir; rebound gereksiz ağrı verir. Ağrılı kadran en son palpe edilir; oskültasyon özgül değildir." },
    { id: "ak6", card: "akut-karin", stem: "Karın muayenesinde istemli defansı ayırmaya yardımcı manevra hangisidir?",
      opts: ["Hastayı yüzüstü yatırmak", "Dizleri fleksiyona getirmek ve hastayla konuşarak dikkatini dağıtmak", "Derin palpasyonla başlamak", "Hastayı oturtmak", "Rektal tuşe"], ans: 1,
      exp: "Dizlerin bükülmesi ve sohbet istemli defansı kırar; istemsiz defans (rijidite) periton tahrişini gösterir." },
    { id: "ak7", card: "akut-karin", stem: "Tanısı netleşmemiş şiddetli karın ağrısında analjezi için doğru yaklaşım hangisidir?",
      opts: ["Cerrah görene kadar verilmez", "Tanı beklenmeden ağrı kesilir", "Yalnız NSAİİ verilir", "Yalnız gebelerde verilir", "Görüntülemeden sonra verilir"], ans: 1,
      exp: "Kesin tanısı olmayan akut karın ağrısında analjezi bekletilmez; ağrının kesilmesi önceliklidir." },
    { id: "ak8", card: "akut-karin", stem: "60 yaşında diyabetik hasta epigastrik ağrıyla geliyor. Hangi tetkik ilk dakikalarda mutlaka yapılmalıdır?",
      opts: ["Amilaz", "EKG", "ADBG", "Üst endoskopi", "Kontrastsız BT"], ans: 1,
      exp: "Yaşlı hastada ve üst karın ağrısında akut koroner sendromu dışlamak için EKG çekilir." },
    { id: "ak9", card: "akut-karin", stem: "Akut mezenter iskemi şüphesinde laktat için doğru ifade hangisidir?",
      opts: ["Normalse tanı dışlanır", "Başlangıçta normal olabilir", "Her zaman 10 mmol/L üzerindedir", "Tanı koydurur", "Bakılmaz"], ans: 1,
      exp: "Akut mezenter iskemide laktat erken dönemde normal olabilir; normal değer tanıyı dışlamaz." },
    { id: "ak10", card: "akut-karin", stem: "Mezenter iskemi ve AAA şüphesinde tercih edilen ilk görüntüleme hangisidir?",
      opts: ["ADBG", "Kontrastsız BT", "IV kontrastlı abdominopelvik BT", "Oral kontrastlı BT", "MR"], ans: 2,
      exp: "IV kontrastlı BT AAA ve mezenter iskemi şüphesinde ilk testtir; mukozayı, organları ve damar yapılarını en iyi gösterir." },
    { id: "ak11", card: "akut-karin", stem: "Böbrek-üreter taşı şüphesinde tercih edilen görüntüleme hangisidir?",
      opts: ["IV kontrastlı BT", "Kontrastsız BT", "ADBG", "Oral kontrastlı BT", "Rektal kontrastlı BT"], ans: 1,
      exp: "Kontrastsız abdominopelvik BT üriner taş tanısında tercih edilir." },
    { id: "ak12", card: "akut-karin", stem: "Diyafram altı serbest havayı göstermede direkt grafilerle ilgili hangisi doğrudur?",
      opts: ["ADBG ayakta akciğer grafisinden üstündür", "Ayakta akciğer grafisi ADBG'den etkilidir ama duyarlılık düşüktür", "Grafi duyarlılığı %100'dür", "Grafi kasıkları içermemelidir", "Grafinin hiçbir yeri yoktur"], ans: 1,
      exp: "Ayakta akciğer grafisi serbest havada ADBG'den daha etkilidir ama duyarlılığı düşüktür; grafi boğulmuş fıtık için kasıkları içermelidir." },
    { id: "ak13", card: "akut-karin", stem: "Klinik olarak acil ameliyat ihtiyacı açık olan hastada doğru sıra hangisidir?",
      opts: ["Önce BT, sonra konsültasyon", "Görüntüleme beklenmeden cerrahi konsültasyon", "Önce 6 saat gözlem", "Önce USG ve tekrar USG", "Önce endoskopi"], ans: 1,
      exp: "Klinik izlem açıkça operasyonu öngörüyorsa cerrahi konsültasyon hemen başlatılır; görüntüleme beklenmez." },
    { id: "ak14", card: "akut-karin", stem: "28 yaşında kadın alt karın ağrısı ve hipotansiyonla geliyor. İlk yapılması gereken tetkiklerden biri hangisidir?",
      opts: ["Amilaz", "Gebelik testi", "Kolonoskopi", "Kontrastsız BT", "Gaita kültürü"], ans: 1,
      exp: "Histerektomi geçmişi olmayan doğurganlık çağı kadında her karın ağrısında gebelik testi bakılır; instabil hastada rüptüre ektopik düşünülür." },
    { id: "ak15", card: "akut-karin", stem: "Yaşlı hastada cerrahi gerektiren en sık karın ağrısı nedeni hangisidir?",
      opts: ["Apandisit", "Kolesistit", "Divertikülit", "İnce barsak obstrüksiyonu", "Mezenter iskemi"], ans: 1,
      exp: "Sunumda kolesistit yaşlı hastada en sık cerrahi gerektiren durum olarak verilir; yaşlıda görüntüleme ve yatış eşiği düşük tutulur." },
    { id: "ak16", card: "akut-karin", stem: "Sol alt kadran ağrısı olan, ateşsiz hastada BT'de ince parlak kenarlı oval yağ dansitesi. Tedavi hangisidir?",
      opts: ["Acil kolektomi", "Analjezi ve destek; antibiyotik gerekmez", "IV geniş spektrumlu antibiyotik", "Perkütan drenaj", "Kolonoskopi"], ans: 1,
      exp: "Bu görünüm epiploik apandajittir; kendini sınırlar, tedavi destekleyicidir, antibiyotik gerekmez, 2 haftada düzelir." },
    { id: "ak17", card: "akut-karin", stem: "Masif sıvı resüsitasyonu yapılan yanık hastasında karın gergin, oligüri ve hipotansiyon. Mesane basıncı 26 mmHg. Tanı ve son basamak tedavi hangisidir?",
      opts: ["Prerenal ABH, sıvı artırma", "Abdominal kompartman sendromu, yanıtsızsa cerrahi dekompresyon", "Sepsis, antibiyotik", "Kardiyojenik şok, inotrop", "İleus, NG"], ans: 1,
      exp: "Karın içi basınç >20 mmHg ve organ işlev bozukluğu abdominal kompartman sendromudur; nedene yönelik tedavi, lümen boşaltma ve perfüzyonla düzelmezse cerrahi dekompresyon." },
    { id: "ak18", card: "akut-karin", stem: "Roux-en-Y gastrik bypass sonrası 5. günde taşikardi, ateş, karın ağrısı ve hipotansiyon. En olası tanı ve en sık yeri hangisidir?",
      opts: ["Dumping, ince barsak", "Anastomoz kaçağı, gastrojejunostomi", "Pankreatit, pankreas başı", "Kolesistit, safra kesesi", "İnternal herni, Petersen"], ans: 1,
      exp: "Enterik kaçak sepsis benzeri tabloyla gelir; Roux-en-Y'de en sık gastrojejunostomi anastomozunda olur, oral kontrastlı BT gösterir." },
    { id: "ak19", card: "akut-karin", stem: "Bariatrik cerrahi sonrası yemekten 30-60 dakika sonra bulantı, şişkinlik, ishal ve terleme. Tanı ve tedavi hangisidir?",
      opts: ["Geç dumping, glukoz", "Erken dumping; diyet değişikliği, gerekirse subkutan oktreotid", "Anastomoz kaçağı, cerrahi", "İnternal herni, cerrahi", "Gastroenterit, antibiyotik"], ans: 1,
      exp: "Erken dumping yemekten 30-60 dakika, geç dumping 1-3 saat sonra görülür; tedavide diyet değişikliği ve subkutan oktreotid." },
    { id: "ak20", card: "akut-karin", stem: "IV kontrastlı BT için dikkat eşiği hangisidir?",
      opts: ["Kreatinin >0,5", "Kreatinin >1,5 veya eGFR <60 mL/dk ise yaşamı tehdit eden tanılar dışında önerilmez", "eGFR <90", "Her hastada kontrendike", "Yalnız diyabetiklerde"], ans: 1,
      exp: "Kreatinin >1,5 ya da eGFR <60 mL/dk olduğunda IV kontrast yaşamı tehdit eden tanılar dışında önerilmez; iyot alerjisi kontrendikasyondur." }
  ]
});

  // 26-adrenal.js
T({
  card: {
    id: "adrenal",
    title: "Adrenal yetmezlik ve adrenal kriz",
    cat: "endokrin",
    src: "ADRENAL",
    checked: "22 Aralık 2026",
    tags: "adrenal yetmezlik adrenal kriz addison hidrokortizon deksametazon fludrokortizon hiponatremi hiperkalemi hipoglisemi hiperpigmentasyon waterhouse friderichsen sheehan etomidat stres dozu",
    lead: "Sıvıya ve vazopressöre yanıtsız açıklanamayan hipotansiyonda, özellikle steroid kullanan hastada adrenal kriz düşün. Tedavi beklemez: sıvı, gerekirse dekstroz, 100 mg IV hidrokortizon.",
    sections: [
      { h: "Nedenler", items: [
        "<b>Primer:</b> bezin %90'ı harap olmalıdır. En sık neden otoimmün adrenalit. Diğerleri: adrenal kanama veya tromboz (meningokoksemi, Waterhouse-Friderichsen), tüberküloz, fungal sepsis, HIV, infiltratif hastalık, metastaz, bilateral adrenalektomi, konjenital adrenal hiperplazi, ilaçlar (etomidat, ketokonazol, mitotan).",
        "Enfeksiyon ve metastazda bez büyüyebilir, enfeksiyona bağlı kalsifikasyon görülebilir; diğer nedenlerde bez küçülür.",
        "<b>Sekonder:</b> CRH/ACTH eksikliği; yalnız kortizol eksiktir. En sık neden uzun süreli glukokortikoid kullanımı. Diğerleri: Sheehan, hipofiz tümörü, ışınlama, cerrahi, kafa travması, infiltratif hastalık, SSS enfeksiyonu.",
        "Topikal, intranazal, inhaler ve rektal steroid HPA aksını baskılamaz; sistemik steroid kesildikten sonra aksın toparlanması yaklaşık bir ay sürer."
      ]},
      { h: "Klinik ve laboratuvar", items: [
        "Kortizol eksikliği: halsizlik, kilo kaybı, iştahsızlık, bulantı-kusma, akut karını taklit eden karın ağrısı, konfüzyon, hipoglisemi, katekolaminlere vasküler duyarsızlık.",
        "Aldosteron eksikliği (yalnız primerde): dehidratasyon, ortostatik hipotansiyon, tuz aşermesi, hiponatremi, hiperkalemi, asidoz, prerenal ABH.",
        "Yüksek ACTH ve MSH yalnız primerde hiperpigmentasyon yapar.",
        "Kan tablosu: eozinofili, lenfositoz; nötropeni, anemi.",
        "Sekonderde hiperkalemi ve hiperpigmentasyon yoktur; diğer hipofiz eksiklikleri ve cushingoid görünüm olabilir."
      ]},
      { h: "Adrenal kriz", items: [
        "Tetikleyiciler: en sık enfeksiyon (özellikle GİS), cerrahi, travma, yanık, aşırı efor, steroidin kesilmesi.",
        "Vazopressöre yanıtsız şiddetli hipotansiyon, karın ağrısı, kusma, bilinç değişikliği; ateş olmasa da sepsisle birlikte olabilir.",
        "<b>Tedavi:</b> IV sıvı; hipoglisemide dekstrozlu salin (D5/SF).",
        "<b>Hidrokortizon 100 mg IV bolus</b> (damar yolu yoksa IM), sonra 200 mg/24 saat infüzyon ya da 6 saatte bir 100 mg. Hem glukokortikoid hem mineralokortikoid etki sağlar; primer yetmezlikte tercih.",
        "Alternatif deksametazon 4 mg IV: hızlı ACTH uyarı testi planlanıyorsa tercih edilir; mineralokortikoid etkisi olmadığından fludrokortizon 100 mikrogram/gün eklenir.",
        "Vazopressör yalnız agresif sıvıya yanıtsız hastada ve steroidden sonra. Potasyum, sodyum, kalsiyum düzeltilir; neden araştırılır (sepsis, adrenal kanama, SSS).",
        "Krizdeki hasta yoğun bakıma yatırılır."
      ]},
      { h: "İdame ve özel durumlar", items: [
        "Günlük fizyolojik kortizol yaklaşık 20 mg hidrokortizon. Primer yetmezlikte glukokortikoid + fludrokortizon; sekonderde yalnız glukokortikoid. Deksametazon idamede kullanılmaz.",
        "Minör hastalık veya yaralanmada glukokortikoid dozu 24-48 saat boyunca 3 katına çıkarılır; mineralokortikoid dozu değişmez. 24 saat içinde kontrol; kusma, ateş veya ilacı alamama durumunda geri dönüş.",
        "Gebelik: üçüncü trimesterde doz ihtiyacı %50 artar; doğumda 100 mg hidrokortizon bolus; hiperemezis varsa parenterale geçilir.",
        "Septik şok: sıvı ve vazopressörle stabilite sağlanamıyorsa hidrokortizon 200 mg/gün.",
        "Etomidat 11-beta hidroksilazı inhibe eder; tek doz etomidat sepsisli hastada mortaliteyi artırmaz."
      ]}
    ]
  },
  sorular: [
    { id: "ad1", card: "adrenal", stem: "Romatoid artrit nedeniyle yıllardır prednizolon kullanan hasta pnömoniyle geliyor; 3 L sıvı ve norepinefrine rağmen KB 75/40. İlk eklenmesi gereken tedavi hangisidir?",
      opts: ["Dobutamin", "Hidrokortizon 100 mg IV", "Fludrokortizon oral", "Vazopressin artırımı tek başına", "Albumin"], ans: 1,
      exp: "Kronik steroid kullanan, sıvı ve vazopressöre yanıtsız hipotansif hastada adrenal kriz düşünülür; tedavi beklemeden 100 mg IV hidrokortizon verilir." },
    { id: "ad2", card: "adrenal", stem: "Primer adrenal yetmezliğin en sık nedeni hangisidir?",
      opts: ["Tüberküloz", "Otoimmün adrenalit", "Metastaz", "Adrenal kanama", "Konjenital adrenal hiperplazi"], ans: 1,
      exp: "Primer adrenal yetmezliğin en sık nedeni otoimmün adrenalittir; klinik yetmezlik için bezin %90'ı harap olmalıdır." },
    { id: "ad3", card: "adrenal", stem: "Sekonder adrenal yetmezliğin en sık nedeni hangisidir?",
      opts: ["Sheehan sendromu", "Uzun süreli glukokortikoid kullanımı", "Hipofiz adenomu", "Kafa travması", "Sarkoidoz"], ans: 1,
      exp: "Kronik steroid kullanımı CRH ve ACTH üretimini baskılar; sekonder yetmezliğin en sık nedenidir." },
    { id: "ad4", card: "adrenal", stem: "Primer ve sekonder adrenal yetmezliği ayırmada en yararlı klinik-laboratuvar ikilisi hangisidir?",
      opts: ["Hipoglisemi ve halsizlik", "Hiperpigmentasyon ve hiperkalemi", "Hiponatremi ve kusma", "Hipotansiyon ve taşikardi", "Eozinofili ve lenfositoz"], ans: 1,
      exp: "Yüksek ACTH/MSH hiperpigmentasyon, aldosteron eksikliği hiperkalemi yapar; ikisi yalnız primerde görülür. Hipoglisemi, hiponatremi ve halsizlik her ikisinde olabilir." },
    { id: "ad5", card: "adrenal", stem: "Ateş, peteşiyal döküntü ve dirençli şokla gelen gençte adrenal yetmezliğin olası mekanizması hangisidir?",
      opts: ["Sheehan sendromu", "Meningokoksemiye bağlı adrenal kanama (Waterhouse-Friderichsen)", "Otoimmün adrenalit", "Kafa travması", "Hipofiz apopleksisi"], ans: 1,
      exp: "Meningokokal sepsiste adrenal kanama ve nekroz (Waterhouse-Friderichsen) primer adrenal yetmezlik yapar." },
    { id: "ad6", card: "adrenal", stem: "Adrenal krizde hızlı ACTH uyarı testi planlanıyorsa tercih edilecek steroid ve ek ilaç hangisidir?",
      opts: ["Hidrokortizon tek başına", "Deksametazon 4 mg IV + fludrokortizon 100 mikrogram/gün", "Metilprednizolon 1 g", "Prednizolon oral", "Fludrokortizon tek başına"], ans: 1,
      exp: "Deksametazon kortizol ölçümünü bozmadığı için test planlanıyorsa tercih edilir; mineralokortikoid etkisi olmadığından fludrokortizon eklenir." },
    { id: "ad7", card: "adrenal", stem: "Adrenal krizde hidrokortizonun ilk bolustan sonraki dozu hangisidir?",
      opts: ["Günde 20 mg oral", "200 mg/24 saat infüzyon ya da 6 saatte bir 100 mg IV", "Tek doz yeterli", "Günde 1 g", "12 saatte bir 10 mg"], ans: 1,
      exp: "100 mg IV bolustan sonra 200 mg/24 saat infüzyon veya 6 saatte bir 100 mg IV uygulanır." },
    { id: "ad8", card: "adrenal", stem: "Adrenal krizde vazopressörün yeri için hangisi doğrudur?",
      opts: ["Sıvıdan önce başlanır", "Agresif sıvıya yanıtsız hastada ve steroidden sonra", "Hiç kullanılmaz", "Yalnız dopamin kullanılır", "Steroidin yerine geçer"], ans: 1,
      exp: "Vazopressörler yalnız agresif sıvı resüsitasyonuna yanıt vermeyen hastada steroid verildikten sonra kullanılır; kortizol eksikliğinde katekolamin yanıtı zayıftır." },
    { id: "ad9", card: "adrenal", stem: "Addison hastası, hidrokortizon 20 mg/gün alıyor; üst solunum yolu enfeksiyonuyla geldi, vitalleri normal, oral alabiliyor. Doğru öneri hangisidir?",
      opts: ["Doz değiştirilmez", "Glukokortikoid dozu 24-48 saat 3 katına çıkarılır, fludrokortizon aynı kalır", "Fludrokortizon dozu 3 katına çıkarılır", "Steroid kesilir", "IV hidrokortizon için yatış zorunlu"], ans: 1,
      exp: "Minör hastalıkta semptomlar düzelene kadar 24-48 saat glukokortikoid dozu üç katına çıkarılır; mineralokortikoid artırımı genellikle gereksizdir. 24 saatte kontrol; kusarsa geri dönmeli." },
    { id: "ad10", card: "adrenal", stem: "Hangi steroid kullanımı HPA aksı baskılanması açısından risk oluşturmaz?",
      opts: ["3 aydır oral prednizolon", "İnhaler steroid", "IV metilprednizolon kürü", "Oral deksametazon", "Oral hidrokortizon idamesi"], ans: 1,
      exp: "Topikal, intranazal, inhaler veya rektal steroid kullananlar HPA aks baskılanması için risk altında değildir." },
    { id: "ad11", card: "adrenal", stem: "Sistemik steroid kesildikten sonra HPA aksının toparlanması yaklaşık ne kadar sürer?",
      opts: ["24 saat", "1 hafta", "Yaklaşık 1 ay, bazen daha uzun", "1 yıl", "Hiç toparlanmaz"], ans: 2,
      exp: "Aksın toparlanması son dozdan yaklaşık bir ay sonra gerçekleşir; bazı vakalarda daha uzun sürer." },
    { id: "ad12", card: "adrenal", stem: "72 yaşında erkek, 3 gündür ishal; KB 70/40, Na 129, K 6,1, glukoz 59. En olası tanı hangisidir?",
      opts: ["Sekonder adrenal yetmezlik", "Primer adrenal yetmezlikte enfeksiyonla tetiklenen adrenal kriz", "SIADH", "Hipotiroidi", "DKA"], ans: 1,
      exp: "Hipotansiyon, hiponatremi, hiperkalemi ve hipoglisemi aldosteron ve kortizol eksikliğini birlikte gösterir; GİS enfeksiyonu en sık tetikleyicilerdendir." },
    { id: "ad13", card: "adrenal", stem: "Sekonder adrenal yetmezlikte serum sodyum ve potasyum için hangisi beklenir?",
      opts: ["Belirgin hiperkalemi", "Hiperkalemi olmaz; sodyum normal-yüksek ya da su tutulumuna bağlı düşük olabilir", "Her zaman hipernatremi ve hiperkalemi", "Hipokalsemi", "Hipermagnezemi"], ans: 1,
      exp: "Sekonderde aldosteron korunduğu için hiperkalemi olmaz; hiponatremi su tutulumuna bağlı görülebilir." },
    { id: "ad14", card: "adrenal", stem: "Adrenal yetmezlikte beklenen kan tablosu bulgusu hangisidir?",
      opts: ["Eozinopeni", "Eozinofili ve lenfositoz", "Polisitemi", "Trombositoz ve lökositoz", "Bazopeni"], ans: 1,
      exp: "Kortizol eksikliğinde eozinofili, lenfositoz; ayrıca nötropeni ve anemi görülebilir." },
    { id: "ad15", card: "adrenal", stem: "Primer adrenal yetmezliği olan gebede doğum sırasında önerilen yaklaşım hangisidir?",
      opts: ["Steroid kesilir", "100 mg hidrokortizon bolus", "Yalnız fludrokortizon", "Deksametazon 20 mg", "Yalnız sıvı"], ans: 1,
      exp: "Doğum sırasında 100 mg hidrokortizon bolus verilir; üçüncü trimesterde doz ihtiyacı %50 artar." },
    { id: "ad16", card: "adrenal", stem: "Septik şokta hidrokortizon endikasyonu ve dozu hangisidir?",
      opts: ["Tüm sepsis hastalarına 50 mg", "Sıvı ve vazopressörle stabilite sağlanamıyorsa 200 mg/gün IV", "Yalnız ateşli hastada", "Kortizol düzeyi düşükse 1 g", "Hiç önerilmez"], ans: 1,
      exp: "Yeterli sıvı ve vazopressörle stabilite sağlanıyorsa hidrokortizon gerekmez; sağlanamıyorsa 200 mg/gün IV önerilir." },
    { id: "ad17", card: "adrenal", stem: "Etomidatla ilgili doğru ifade hangisidir?",
      opts: ["21-hidroksilazı inhibe eder", "11-beta hidroksilazı inhibe eder; tek doz sepsiste mortaliteyi artırmaz", "Sepsiste kontrendikedir", "Aldosteronu artırır", "ACTH salınımını uyarır"], ans: 1,
      exp: "Etomidat 11-deoksikortizolden kortizole dönüşümü sağlayan 11-beta hidroksilazı inhibe eder; sepsisli hastada tek doz mortaliteyi artırmaz." },
    { id: "ad18", card: "adrenal", stem: "İdame tedavide deksametazon neden tercih edilmez?",
      opts: ["Mineralokortikoid etkisi çok güçlü", "Doz titrasyonu zor ve cushingoid etkiler belirgin", "Oral formu yok", "Hipoglisemi yapar", "Pahalıdır"], ans: 1,
      exp: "Deksametazonun dozunu ayarlamak zordur ve cushingoid etkileri belirgindir; idamede hidrokortizon veya prednizolon kullanılır." },
    { id: "ad19", card: "adrenal", stem: "Tüberküloz öyküsü olan hastada adrenal bezle ilgili hangi görüntüleme bulgusu beklenebilir?",
      opts: ["Her zaman atrofik bez", "Büyümüş bez ve kalsifikasyon", "Normal bez", "Adrenal kist", "Feokromositoma"], ans: 1,
      exp: "Çoğu nedende bez küçülürken enfeksiyon ve metastazda büyüyebilir; enfeksiyona sekonder kalsifikasyon görülebilir." },
    { id: "ad20", card: "adrenal", stem: "Adrenal krizde hipoglisemi saptanan hastada başlangıç sıvısı hangisidir?",
      opts: ["Ringer laktat", "%5 dekstrozlu serum fizyolojik (D5/SF)", "%3 NaCl", "Albumin", "Sıvı verilmez"], ans: 1,
      exp: "Hipoglisemisi olan adrenal krizde dekstroz içeren salinle (D5/SF) başlanır, ardından steroid verilir." }
  ]
});

  // 27-deliryum.js
T({
  card: {
    id: "deliryum",
    title: "Deliryum: tanı ve acil yönetim",
    cat: "noro",
    src: "DELIR",
    checked: "22 Aralık 2026",
    tags: "deliryum konfüzyon akut konfüzyonel durum hipoaktif hiperaktif CAM CAM-ICU RASS haloperidol antikolinerjik yaşlı ajitasyon",
    lead: "Bazale göre akut başlayan, gün içinde dalgalanan dikkat bozukluğu deliryum için neredeyse tanısaldır. Deliryum bir hastalığın belirtisidir: nedeni bul ve tedavi et. En sık kaçan tip sessiz (hipoaktif) deliryumdur.",
    sections: [
      { h: "Tanım ve tipler", items: [
        "Bilişte günler içinde gelişen, dalgalı, çoğunlukla geri döndürülebilir akut değişiklik; bilinç düzeyi, dikkat, düşünce ve algı bozulur.",
        "<b>Hipoaktif:</b> psikomotor aktivite azalmış, uykulu; en çok gözden kaçan tip, depresyonla karışır.",
        "<b>Hiperaktif:</b> ajite, endişeli, bazen saldırgan. <b>Karma:</b> ikisi arasında dalgalanır.",
        "Acile başvuran yaşlıların %7-10'unda vardır; acilde vakaların %57-83'ü kaçırılır. Uzun yatış, komplikasyon ve kalıcı bilişsel bozuklukla ilişkilidir.",
        "Uyku-uyanıklık döngüsü bozulur; halüsinasyonlar genellikle görseldir; tremor, asteriksis, taşikardi, terleme, hipertansiyon görülebilir."
      ]},
      { h: "Değerlendirme", items: [
        "Bazal fonksiyon ve zihinsel durum aile veya bakım verenden öğrenilir.",
        "Beta bloker yaşlıda stres yanıtındaki taşikardiyi maskeleyebilir; yaşlının bazal ısısı düşüktür (ortalama 36,2-36,5 °C), 'normal' ısı ateş olabilir.",
        "Gizli travma, dekübit ve ayak parmak arası enfeksiyonu, fokal nörolojik bulgu, üriner retansiyon ve fekal impaksiyon aranır.",
        "Geldiğinde en kısa sürede kapiller glukoz. Temel biyokimya, karaciğer testleri, tam idrar (İYE sık neden), kardiyak belirteçler; kronik akciğer hastasında kan gazı. Akciğer grafisi ve EKG.",
        "Beyin BT: travma, fokal defisit, bilinç bozukluğu ya da başka açıklaması olmayan tablo.",
        "<b>CAM</b> en yaygın doğrulanmış tarama aracı; konuşamayan veya ventilatördeki hastada <b>CAM-ICU</b>. <b>RASS</b> uyanıklık-ajitasyon düzeyini tanımlar."
      ]},
      { h: "Risk faktörleri ve önleme", items: [
        "Risk: bilişsel uyaran eksikliği, uykusuzluk, hareketsizlik, görme ve işitme bozukluğu, dehidratasyon.",
        "Antikolinerjik ve antihistaminiklerden kaçın; analjeziği titre et, sedasyondan kaçın.",
        "Gözlük ve işitme cihazı, yakınların yanında kalması, rahat tuvalet erişimi; gereksiz mesane kateterinden kaçın."
      ]},
      { h: "Tedavi", items: [
        "Altta yatan neden: enfeksiyon, dehidratasyon (IV sıvı), hipoglisemi ve metabolik bozukluk, ağrı.",
        "Ajitasyonda önce ilaç dışı yaklaşım.",
        "İlaç gerekirse <b>düşük doz haloperidol</b> birinci seçenek; yaşlıda 'düşük başla, yavaş git'.",
        "Alkol veya sedatif-hipnotik yoksunluğu değilse yaşlıda benzodiazepinden kaçın; tek başına benzodiazepin genel deliryumda etkili değildir, yoksunluk deliryumunda etkilidir.",
        "Atipik antipsikotikler (risperidon, olanzapin, ziprasidon) ajitasyon ve psikotik semptomlarda kullanılabilir."
      ]}
    ]
  },
  sorular: [
    { id: "de1", card: "deliryum", stem: "Deliryumu demanstan ayıran en önemli iki özellik hangisidir?",
      opts: ["Bellek kaybı ve afazi", "Akut başlangıç-dalgalı seyir ve dikkat bozukluğu", "Halüsinasyon ve sanrı", "Kişilik değişikliği ve apati", "Yürüme bozukluğu ve inkontinans"], ans: 1,
      exp: "Bazale göre akut başlayan, izlemde dalgalanan dikkat bozukluğu ve bilişsel anormallik deliryum için neredeyse tanısaldır." },
    { id: "de2", card: "deliryum", stem: "Acilde en sık gözden kaçan deliryum tipi ve karıştığı durum hangisidir?",
      opts: ["Hiperaktif, psikoz", "Hipoaktif, depresyon", "Karma, mani", "Hiperaktif, alkol yoksunluğu", "Hipoaktif, inme"], ans: 1,
      exp: "Hipoaktif (sessiz) deliryumda psikomotor aktivite azalır, hasta uykuludur; en çok kaçırılan tiptir ve sıklıkla depresyonla karışır." },
    { id: "de3", card: "deliryum", stem: "Acilde deliryum tanısının kaçırılma oranı yaklaşık ne kadardır?",
      opts: ["%5-10", "%20-30", "%57-83", "%95", "%1"], ans: 2,
      exp: "Acil serviste deliryum vakalarının %57-83'ünde tanı kaçırılmaktadır; yaşlıların %7-10'unda deliryum vardır." },
    { id: "de4", card: "deliryum", stem: "Konfüze 82 yaşında hasta geldiğinde ilk dakikalarda yapılması gereken tetkik hangisidir?",
      opts: ["Beyin MR", "Kapiller kan glukozu", "Lomber ponksiyon", "EEG", "Tiroid testleri"], ans: 1,
      exp: "Hasta gelir gelmez en kısa sürede yatak başı glukoz kontrol edilmelidir." },
    { id: "de5", card: "deliryum", stem: "Yaşlı deliryum hastasında ateş 37,3 °C. Yorum hangisidir?",
      opts: ["Ateş yok, enfeksiyon dışlanır", "Yaşlının bazal ısısı düşük olduğundan bu değer ateş yanıtı olabilir", "Hipotermidir", "Yalnız ilaç ateşidir", "Ölçüm hatasıdır"], ans: 1,
      exp: "Yaşlılarda bazal vücut ısısı düşüktür (ortalama 36,2-36,5 °C); 'normal' kabul edilen ısı enfeksiyon belirtisi olabilir." },
    { id: "de6", card: "deliryum", stem: "Beta bloker kullanan yaşlı deliryum hastasında nabız 72/dk. Hangisi doğrudur?",
      opts: ["Sepsis dışlanır", "Beta bloker fizyolojik stresteki taşikardiyi maskeleyebilir", "Hipovolemi yoktur", "Ağrı yoktur", "Tiroid fırtınası dışlanır"], ans: 1,
      exp: "Beta bloker kullanımı yaşlıda stres durumunda bile taşikardi yanıtını maskeleyebilir." },
    { id: "de7", card: "deliryum", stem: "Deliryumlu yaşlıda sık atlanan ve muayenede mutlaka aranması gereken bulgu hangisidir?",
      opts: ["Papil ödemi", "Mesane distansiyonu ve fekal impaksiyon", "Kernig bulgusu", "Splenomegali", "Tiroid nodülü"], ans: 1,
      exp: "Üriner retansiyon ve fekal impaksiyon, ayrıca gizli travma, dekübit ve ayak parmak arası enfeksiyonu aranmalıdır." },
    { id: "de8", card: "deliryum", stem: "Deliryumda idrar tetkiki neden rutindir?",
      opts: ["Böbrek taşını göstermek için", "İdrar yolu enfeksiyonu deliryumun sık nedenidir", "Gebelik için", "İlaç düzeyi için", "Gerekli değildir"], ans: 1,
      exp: "İdrar yolu enfeksiyonları deliryumun sık nedenlerindendir; tam idrar tahlili istenir." },
    { id: "de9", card: "deliryum", stem: "Deliryumda beyin BT endikasyonu olmayan hangisidir?",
      opts: ["Düşme öyküsü", "Fokal nörolojik defisit", "Bilinç düzeyi bozukluğu", "Açıklanamayan tablo", "İdrar tetkikiyle açıklanan, bilinci açık, travmasız hafif konfüzyon"], ans: 4,
      exp: "BT travma belirti veya öyküsü, fokal defisit, bilinç bozukluğu ya da başka şekilde açıklanamayan durumlarda önerilir." },
    { id: "de10", card: "deliryum", stem: "Ventilatöre bağlı veya konuşamayan hastada deliryum taramasında kullanılan araç hangisidir?",
      opts: ["MMSE", "CAM-ICU", "GKS", "NIHSS", "Mini-Cog"], ans: 1,
      exp: "CAM en yaygın doğrulanmış tarama aracıdır; CAM-ICU ventilatöre bağlı veya konuşamayan hastalar için geliştirilmiştir." },
    { id: "de11", card: "deliryum", stem: "RASS skalasının amacı hangisidir?",
      opts: ["Deliryum tanısı koymak", "Uyanıklık ve ajitasyon-sedasyon düzeyini tanımlamak", "Ağrı şiddetini ölçmek", "İnme şiddetini ölçmek", "Düşme riskini ölçmek"], ans: 1,
      exp: "RASS uyanıklık veya ajitasyon düzeyini tanımlar; acilde ajitasyonu belirlemek, yoğun bakımda aşırı/yetersiz sedasyondan kaçınmak için kullanılır." },
    { id: "de12", card: "deliryum", stem: "Deliryumlu yaşlı hastada uykusuzluk için hangi ilaçtan özellikle kaçınılmalıdır?",
      opts: ["Difenhidramin gibi antihistaminikler", "Parasetamol", "Ondansetron", "Pantoprazol", "Serum fizyolojik"], ans: 0,
      exp: "Antihistaminikler güçlü antikolinerjik etkili olduğundan yaşlıda deliryuma neden olabilir veya kötüleştirebilir." },
    { id: "de13", card: "deliryum", stem: "Ajite deliryumda ilk basamak yaklaşım hangisidir?",
      opts: ["IM benzodiazepin", "İlaç dışı yaklaşım: rahat ortam, yakınlar, ihtiyaçların karşılanması", "Fiziksel kısıtlama", "IV haloperidol yüksek doz", "Entübasyon"], ans: 1,
      exp: "Ajitasyonda önce ilaç dışı yaklaşımlar denenmelidir: ihtiyaçların karşılanması, rahat ortam, yakınların varlığı." },
    { id: "de14", card: "deliryum", stem: "İlaç gerekirse deliryumda birinci seçenek hangisidir?",
      opts: ["Lorazepam", "Düşük doz haloperidol", "Difenhidramin", "Ketamin", "Fenobarbital"], ans: 1,
      exp: "Haloperidol etkinliği, reseptör profili, güvenliği ve farklı uygulama yolları nedeniyle rehberlerde birinci seçenektir; düşük dozla başlanır." },
    { id: "de15", card: "deliryum", stem: "Benzodiazepinlerin deliryumda tek başına etkili olduğu durum hangisidir?",
      opts: ["Hipoaktif deliryum", "Alkol veya sedatif-hipnotik yoksunluğu deliryumu", "Demans hastasında deliryum", "Ameliyat sonrası deliryum", "Hiçbiri"], ans: 1,
      exp: "Tek başına benzodiazepin alkol ve sedatif-hipnotik yoksunluğu deliryumunda etkilidir; genel deliryumda etkili değildir ve yaşlıda kaçınılır." },
    { id: "de16", card: "deliryum", stem: "Yaşlı ajite hastada psikiyatrik ilaç kullanırken önerilen ilke hangisidir?",
      opts: ["Yüksek dozla hızlı kontrol", "Düşük başla, yavaş git", "İlk dozda maksimum", "İki ilacı birlikte başla", "Dozu kiloya göre iki katına çıkar"], ans: 1,
      exp: "Akut ajite yaşlıda psikiyatrik ilaçlar için 'düşük başla ve yavaş git' ilkesi önerilir." },
    { id: "de17", card: "deliryum", stem: "Deliryumda mesane kateteri için doğru yaklaşım hangisidir?",
      opts: ["Her hastaya takılır", "Çok gerekmedikçe kaçınılır", "Ajitasyonu azaltır", "Enfeksiyonu önler", "İdrar takibi için zorunludur"], ans: 1,
      exp: "Çok gerekmedikçe mesane kateterinden kaçınılmalıdır; hareketsizlik ve enfeksiyon riskini artırır." },
    { id: "de18", card: "deliryum", stem: "Deliryum riskini azaltmak için hangisi önerilir?",
      opts: ["Gözlük ve işitme cihazını almak", "Gözlük ve işitme cihazına erişim sağlamak", "Yakınları uzak tutmak", "Hastayı sürekli yatakta tutmak", "Rutin sedasyon"], ans: 1,
      exp: "Görme ve işitme bozukluğu risk faktörüdür; cihazlara erişim, yakınların yanında kalması ve rahat tuvalet erişimi önerilir." },
    { id: "de19", card: "deliryum", stem: "Deliryumda halüsinasyonların en sık tipi hangisidir?",
      opts: ["İşitsel", "Görsel", "Koku", "Tat", "Dokunma"], ans: 1,
      exp: "Deliryumda halüsinasyonlar genellikle görseldir; primer psikotik bozukluklarda işitsel daha tipiktir." },
    { id: "de20", card: "deliryum", stem: "Kronik akciğer hastası konfüze hastada tanıya en çok katkı verecek ek tetkik hangisidir?",
      opts: ["Tiroid testi", "Kan gazı", "EEG", "Lomber ponksiyon", "Vitamin B12"], ans: 1,
      exp: "Özellikle kronik akciğer hastalarında hiperkapniyi değerlendirmek için kan gazı düşünülmelidir." }
  ]
});

  // 28-pnomoni.js
T({
  card: {
    id: "pnomoni",
    title: "Toplum kökenli ve aspirasyon pnömonisi",
    cat: "pulmoner",
    src: "PNOM",
    checked: "22 Aralık 2026",
    tags: "pnömoni toplum kökenli TKP aspirasyon pnömokok legionella mycoplasma klebsiella stafilokok pseudomonas atipik makrolid florokinolon PSI prokalsitonin q ateşi",
    lead: "Tanı klinik: ateş, öksürük, balgam, ral ve grafide infiltrasyon. Antibiyotik tanıdan hemen sonra başlar ve hem pnömokoku hem Legionella'yı kapsar. Yatış kararında PSI en iyi çalışılmış araçtır.",
    sections: [
      { h: "Etken ve klinik", items: [
        "Olguların yarısında etken bulunmaz; en sık saptanan pnömokok, sonra virüsler ve atipikler. Sağlıklı erişkinde en ağır iki etken pnömokok ve Legionella.",
        "<b>Pnömokok:</b> lober pnömoni, %25 parapnömonik efüzyon; asplenik ve bağışıklığı baskılanmışta hızla septik şoka gidebilir.",
        "<b>S. aureus:</b> kronik akciğer hastalığı, evde bakım, aspirasyon riski; ampiyem, efüzyon, çok odaklı infiltrasyon. Sağlık bakımı ilişkili hastada MRSA riski.",
        "<b>Klebsiella:</b> alkolik, yaşlı, aspirasyon riski; ani, ağır başlangıç; apse olabilir. <b>Pseudomonas:</b> tipik TKP etkeni değildir; uzun yatış, geniş spektrum antibiyotik, yüksek doz steroid, yapısal akciğer hastalığı, huzurevi.",
        "<b>Atipikler</b> (Legionella, Chlamydophila, Mycoplasma, virüsler): hücre duvarı yok, beta-laktama yanıtsız; makrolid ya da florokinolon. Grafi ve muayene uyumsuz olabilir.",
        "<b>Legionella:</b> mevsimsellik yok (yazın öne çıkar), GİS semptomları sık; tanıda idrar antijeni. <b>Mycoplasma:</b> retrosternal ağrı, GİS semptomu yok; büllöz miringit, döküntü, hematolojik bulgular.",
        "<b>Q ateşi (Coxiella):</b> kurumuş hayvan idrarı veya pastörize edilmemiş süt; endokardit ve hepatit yapabilir; doksisiklin veya kinolon; izolasyon gerekmez."
      ]},
      { h: "Tanı", items: [
        "Dehidratasyon, HIV veya nötropenide grafi başlangıçta negatif olabilir; klinik ve radyolojik bulgular uyuşmayabilir.",
        "Ayaktan hastada ek tetkik gerekmeyebilir; kan kültürü ayaktan hastada nadiren pozitiftir ve tedaviyi değiştirmez.",
        "Kan kültürü önerilenler: yoğun bakım, lökopeni, kaviter lezyon, ağır karaciğer hastalığı, alkol kullanımı, aspleni. Legionella idrar antijeni: yoğun bakım, alkolik, son 2 haftada seyahat.",
        "Prokalsitonin antibiyotik başlama kararında klinik değerlendirmeye üstünlük göstermemiştir; kesme kararında yardımcı olabilir.",
        "BT: grafi negatifken klinik şüphe sürüyorsa, opasitenin nedenini ayırmak, komplikasyon (apse) ve fırsatçı enfeksiyonda."
      ]},
      { h: "Tedavi", items: [
        "<b>Ayaktan:</b> makrolid ya da solunum florokinolonu; doksisiklin de kullanılabilir. Komorbiditesi olana ek tedavi gerekebilir. Miyastenia graviste florokinolon verilmez.",
        "<b>Yatan:</b> aminopenisilin ya da sefalosporin + makrolid veya doksisiklin; ya da tek başına solunum florokinolonu. Makrolid veya doksisiklin monoterapisi yatan hastada kullanılmaz.",
        "Çoğu hasta 3-5 günde iyileşir, yatanların çoğu 3 günde orala geçer; hastaların yarısı 30. günde hâlâ semptomatiktir."
      ]},
      { h: "Aspirasyon ve diğerleri", items: [
        "Aspirasyon tek başına pnömoni değildir. Huzurevinde İYE'den sonra ikinci enfeksiyon nedeni; olay çoğunlukla görülmez.",
        "Belirtiler saatler içinde: dispne, bronkospazm, hipoksi, düşük ateş. Apse veya yabancı cisim için BT gerekebilir.",
        "Kan kültüründen sonra antibiyotik: klindamisin, karbapenem, ampisilin-sulbaktam veya moksifloksasin.",
        "Az miktarda toksik olmayan materyalin tanıklı aspirasyonu: 1-2 saat gözlem, stabilse taburcu; belirtiler 24-48 saatte düzeliyorsa antibiyotik gerekmez. Toplumdan aspirasyon pnömonisi olanların çoğu yatırılır.",
        "Enfeksiyöz olmayan infiltrasyon: antibiyotiğe yanıt yoksa düşün; ana belirti dispne; çoğu metilprednizolon 0,5-1 g IV ile akut tedavi edilir.",
        "Alkolikte en sık etken yine pnömokok, Klebsiella ve Haemophilus önemli; diyabetikte S. aureus, gram negatif, mukor ve tüberküloz."
      ]}
    ]
  },
  sorular: [
    { id: "pn1", card: "pnomoni", stem: "Sağlıklı erişkinde TKP'de ampirik tedavinin mutlaka kapsaması gereken iki ağır etken hangisidir?",
      opts: ["Pseudomonas ve MRSA", "Pnömokok ve Legionella", "Klebsiella ve Haemophilus", "Mycoplasma ve Chlamydophila", "Virüsler ve anaeroplar"], ans: 1,
      exp: "Sağlıklı erişkinde TKP'den sorumlu en ağır iki organizma pnömokok ve Legionella'dır; tedavinin amacı bu ikisini kapsamaktır." },
    { id: "pn2", card: "pnomoni", stem: "Atipik etkenlerin beta-laktamlara yanıt vermemesinin nedeni hangisidir?",
      opts: ["Beta-laktamaz üretmeleri", "Hücre duvarlarının olmaması veya hücre içi yerleşim", "Kapsülleri", "Biyofilm", "Efluks pompası"], ans: 1,
      exp: "Atipik ajanların (Mycoplasma, Chlamydophila, Legionella) hücre duvarı olmadığı için beta-laktamlara yanıt yoktur; makrolid veya florokinolon kullanılır." },
    { id: "pn3", card: "pnomoni", stem: "Yaz aylarında ishal, karın ağrısı ve yüksek ateşle gelen sigara içicisinde pnömoni. Tanıyı en hızlı destekleyen test hangisidir?",
      opts: ["Soğuk aglütinin", "İdrarda Legionella antijeni", "Balgam gram boyası", "Prokalsitonin", "ASO"], ans: 1,
      exp: "Legionella mevsimsellik göstermez, yazın öne çıkar ve GİS semptomları sıktır; tanıda üriner antijen testi kullanılır." },
    { id: "pn4", card: "pnomoni", stem: "Genç erişkinde kuru öksürük, retrosternal ağrı, kulakta büllöz miringit ve yamalı infiltrasyon. En olası etken hangisidir?",
      opts: ["Legionella", "Mycoplasma pneumoniae", "Pnömokok", "Klebsiella", "S. aureus"], ans: 1,
      exp: "Mycoplasma retrosternal ağrıyla ilişkilidir, Legionella'nın aksine GİS semptomu yapmaz; büllöz miringit, döküntü, hematolojik bulgular görülebilir." },
    { id: "pn5", card: "pnomoni", stem: "Yatan TKP hastasında kullanılmaması gereken rejim hangisidir?",
      opts: ["Seftriakson + azitromisin", "Ampisilin + klaritromisin", "Levofloksasin monoterapisi", "Azitromisin monoterapisi", "Seftriakson + doksisiklin"], ans: 3,
      exp: "Yatan hastada makrolid veya doksisiklin monoterapisi kullanılmaz; aminopenisilin/sefalosporin + makrolid/doksisiklin ya da solunum florokinolonu monoterapisi kullanılır." },
    { id: "pn6", card: "pnomoni", stem: "Miyastenia gravisli ayaktan TKP hastasında hangi antibiyotik grubundan kaçınılmalıdır?",
      opts: ["Makrolidler", "Florokinolonlar", "Tetrasiklinler", "Penisilinler", "Sefalosporinler"], ans: 1,
      exp: "Sunumda miyastenia graviste florokinolon verilmemesi vurgulanır (kas güçsüzlüğünü artırır)." },
    { id: "pn7", card: "pnomoni", stem: "Dehidrate yaşlı hastada ateş, ral ve öksürük var ama akciğer grafisi temiz. Doğru yorum hangisidir?",
      opts: ["Pnömoni dışlanır", "Dehidratasyonda grafi başlangıçta negatif olabilir; şüphe sürüyorsa BT veya tekrar grafi", "Yalnız bronşittir", "Antibiyotik verilmez", "Kalp yetmezliğidir"], ans: 1,
      exp: "Dehidratasyon, HIV veya nötropenide pnömoni radyografik bulgu vermeyebilir; klinik-radyolojik uyum şart değildir. Negatif grafiye rağmen şüphede BT tanıyı doğrular." },
    { id: "pn8", card: "pnomoni", stem: "Hangi TKP hastasında kan kültürü önerilmez?",
      opts: ["Yoğun bakıma yatan", "Lökopenik", "Kaviter lezyonu olan", "Aspleni", "Komorbiditesi olmayan, ayaktan tedavi edilecek genç hasta"], ans: 4,
      exp: "Ayaktan TKP'de kan kültürü pozitifliği düşüktür ve tedaviyi değiştirmez; yoğun bakım, lökopeni, kavite, ağır karaciğer hastalığı, alkol ve aspleni kültür endikasyonudur." },
    { id: "pn9", card: "pnomoni", stem: "Prokalsitoninin pnömonideki yeri için hangisi doğrudur?",
      opts: ["Antibiyotik başlama kararında klinik değerlendirmeden üstündür", "Başlama kararında fark göstermemiş, kesme kararında yardımcı olabilir", "Viral-bakteriyel ayrımında kesin tanı koydurur", "Her hastada zorunludur", "Mortaliteyi azaltır"], ans: 1,
      exp: "Acilde prokalsitoninin klinik değerlendirmeye eklenmesi antibiyotik kullanımını veya sonucu değiştirmemiştir; tedaviyi kesme kararında yardımcı olabilir." },
    { id: "pn10", card: "pnomoni", stem: "Alkolik hastada ani başlangıçlı ateş, titreme, göğüs ağrısı ve üst lobda lober infiltrasyon; apse gelişimi. Pnömokok dışında düşünülmesi gereken önemli etken hangisidir?",
      opts: ["Mycoplasma", "Klebsiella", "Chlamydophila", "Coxiella", "Influenza"], ans: 1,
      exp: "Klebsiella alkolik, yaşlı ve aspirasyon riskli hastada ani, ağır pnömoni yapar; apse gelişebilir. Alkolikte en sık etken yine pnömokoktur." },
    { id: "pn11", card: "pnomoni", stem: "Pseudomonas pnömonisi için hangisi doğrudur?",
      opts: ["Tipik TKP etkenidir", "Uzun yatış, geniş spektrum antibiyotik, yüksek doz steroid, yapısal akciğer hastalığı ve huzurevinde düşünülür", "Hafif seyirlidir", "Makrolidle tedavi edilir", "Yalnız çocuklarda görülür"], ans: 1,
      exp: "Pseudomonas tipik TKP nedeni değildir; risk faktörleri olan hastada siyanoz ve bilinç bulanıklığıyla ağır pnömoni yapar." },
    { id: "pn12", card: "pnomoni", stem: "Evde bakım alan, aspirasyon riskli hastada ampiyem, efüzyon ve çok odaklı infiltrasyon. Sağlık bakımı ilişkiliyse hangi etken mutlaka kapsanmalıdır?",
      opts: ["Mycoplasma", "MRSA", "Legionella", "Chlamydophila", "Q ateşi"], ans: 1,
      exp: "S. aureus kronik akciğer hastası, immünsüprese, evde bakım ve aspirasyon riskli hastada önemlidir; sağlık bakımı ilişkili pnömonide MRSA riski vardır." },
    { id: "pn13", card: "pnomoni", stem: "Çiftlik işçisinde pnömoni, hepatit ve sonradan endokardit gelişiyor; pastörize edilmemiş süt öyküsü. Tedavi hangisidir?",
      opts: ["Ampisilin", "Doksisiklin veya kinolon", "Seftriakson", "Vankomisin", "Oseltamivir"], ans: 1,
      exp: "Q ateşi (Coxiella burnetii) kurumuş hayvan idrarı veya pastörize edilmemiş sütle bulaşır; doksisiklin veya kinolon birinci basamaktır, izolasyon gerekmez." },
    { id: "pn14", card: "pnomoni", stem: "TKP hastasının yatış kararında en iyi çalışılmış ve önerilen skor hangisidir?",
      opts: ["CURB-65", "Pnömoni Şiddet İndeksi (PSI)", "qSOFA", "Wells", "NEWS"], ans: 1,
      exp: "Sunumda PSI en iyi çalışılmış ve önerilen sınıflama olarak verilir; en büyük yararı ayaktan tedavi edilebilecek hasta sayısını artırmaktır." },
    { id: "pn15", card: "pnomoni", stem: "Huzurevinde yaşayan hastalarda aspirasyon pnömonisi için hangisi doğrudur?",
      opts: ["Nadir bir enfeksiyondur", "İYE'den sonra ikinci sık enfeksiyondur; olay çoğu zaman görülmez", "Her zaman tanıklı aspirasyon vardır", "Antibiyotik gerekmez", "Grafi her zaman normaldir"], ans: 1,
      exp: "Huzurevinde aspirasyon pnömonisi İYE'den sonra ikinci enfeksiyon nedeni ve transfer-ölümün önde gelen nedenidir; aspirasyon olayına tanık olunmayabilir." },
    { id: "pn16", card: "pnomoni", stem: "Toplum kaynaklı aspirasyon pnömonisinde uygun antibiyotik hangisi değildir?",
      opts: ["Klindamisin", "Ampisilin-sulbaktam", "Moksifloksasin", "Karbapenem", "Azitromisin monoterapisi"], ans: 4,
      exp: "Klindamisin, karbapenem, ampisilin-sulbaktam ve moksifloksasin toplum kaynaklı aspirasyon pnömonisi için uygundur; antibiyotik kan kültüründen sonra başlanır." },
    { id: "pn17", card: "pnomoni", stem: "Sağlıklı kişi az miktarda su aspire etti, öksürük var, vitaller normal. Yaklaşım hangisidir?",
      opts: ["Yatış ve IV antibiyotik", "1-2 saat gözlem, stabilse uyarılarla taburcu; antibiyotik gerekmez", "Bronkoskopi", "Profilaktik steroid", "BT ve yatış"], ans: 1,
      exp: "Az miktarda toksik olmayan materyal aspire eden sağlıklı kişi 1-2 saat gözlenir; belirtiler 24-48 saatte düzeliyorsa antibiyotik gerekmez." },
    { id: "pn18", card: "pnomoni", stem: "Antibiyotiğe yanıtsız, enfeksiyon bulgusu olmayan dispneli hastada pulmoner infiltrasyon. Acil akut tedavide çoğu durumda kullanılan ilaç hangisidir?",
      opts: ["Geniş spektrumlu antibiyotik eklemek", "Metilprednizolon 0,5-1 g IV", "Furosemid", "Antifungal", "Trombolitik"], ans: 1,
      exp: "Enfeksiyöz olmayan infiltrasyonların çoğu metilprednizolon (0,5-1 g IV) gibi kortikosteroidlerle akut tedavi edilebilir; kesin tedavi nedene yöneliktir." },
    { id: "pn19", card: "pnomoni", stem: "Pnömokok pnömonisinin hızla septik şok ve çoklu organ yetmezliğine ilerleme riski en yüksek hasta hangisidir?",
      opts: ["Sağlıklı genç", "Asplenik hasta", "Hafif astımlı", "Sigara içmeyen yetişkin", "Gebe olmayan kadın"], ans: 1,
      exp: "Asplenik, İBH, bağ dokusu hastalığı veya nakil nedeniyle immünsüpresif alan hastalarda pnömokok pnömonisi hızla septik şoka ilerleyebilir." },
    { id: "pn20", card: "pnomoni", stem: "Pnömoni sonrası taburcu edilen hastaya iyileşme süreci için verilecek doğru bilgi hangisidir?",
      opts: ["3 günde tamamen iyileşirsin", "Yarısı 30. günde hâlâ semptomatiktir; bazılarında 2-3 ay halsizlik ve hafif dispne sürebilir", "Semptom sürerse antibiyotik başarısızdır", "Grip aşısı önerilmez", "Sigara etkisizdir"], ans: 1,
      exp: "Hastaların yaklaşık yarısı 30. günde hâlâ semptomatiktir; bir kısmında 2-3 ay göğüs ağrısı, halsizlik veya hafif dispne sürer. Sigara-alkol bırakma ve grip aşısı önerilir." }
  ]
});

  // 29-yde.js
T({
  card: {
    id: "yde",
    title: "Yumuşak doku enfeksiyonları ve nekrotizan fasiit",
    cat: "enf",
    src: "YDE",
    checked: "22 Aralık 2026",
    tags: "yumuşak doku enfeksiyonu selülit erizipel apse pürülan selülit impetigo follikülit fronkül karbonkül nekrotizan fasiit fournier gazlı gangren miyonekroz LRINEC MRSA klindamisin debridman",
    lead: "Ayrım üç soruda: püy var mı (MRSA ve drenaj), sınırlı mı yayılıyor mu, nekrotizan mı? Bulgularla orantısız ağrı nekrotizan enfeksiyonun erken işaretidir; tanı kliniktir, görüntüleme cerrahiyi geciktirmez.",
    sections: [
      { h: "Selülit ve erizipel", items: [
        "<b>Selülit:</b> derin dermis ve cilt altı yağ dokusu; en sık yumuşak doku enfeksiyonu, en sık alt ekstremite. Etken beta-hemolitik streptokok ve S. aureus.",
        "Sınırları belirsiz, tek taraflı, basmakla solmayan eritem, ısı, ödem, ağrı; ateş, lökositoz olabilir. <b>Fluktuasyon yoktur</b>; varsa pürülan selülittir.",
        "Tanı klinik. USG: kaldırım taşı görünümü; apse ve DVT ayrımı. BT/MR nekrotizan fasiiti dışlamak için.",
        "Sınır silinmez kalemle işaretlenir; sağlıklı hasta 2-3 gün sonra kontrole çağrılarak gönderilebilir. Türkiye'de dikloksasilin olmadığından amoksisilin-klavulanat.",
        "Ampirik tedavi başarısızlığı riski: ateş, lenfödem veya kronik ödem, kronik bacak ülseri, aynı bölgede önceki selülit.",
        "<b>Erizipel:</b> yüzeyel dermis ve lenfatikler; çoğunlukla streptokok. Ani üşüme-titreme-ateş; alt ekstremite ve yüz. Yaşlı, lenfödem, venöz yetmezlik, DM, alkol. Penisilin G veya amoksisilin genellikle yeterli."
      ]},
      { h: "Pürülan enfeksiyonlar", items: [
        "<b>Apse ve pürülan selülit:</b> en sık etken S. aureus (MRSA); tedavide MRSA kapsaması gerekir. Apse-selülit ayrımında en iyi yöntem POCUS: hipo-anekoik koleksiyon, arka akustik güçlenme.",
        "<b>İmpetigo:</b> epidermis, bal rengi kabuk, çok bulaşıcı, çocuklarda sık; en sık S. aureus, büllöz tip toksin aracılı S. aureus. Sınırlıda mupirosin veya fusidik asit; yaygında sefaleksin veya amoksisilin-klavulanat.",
        "<b>Follikülit:</b> en sık S. aureus; 'hot tub' follikülitinde Pseudomonas.",
        "<b>Fronkül:</b> küçükse sıcak kompres; büyük-fluktuan ise insizyon ve drenaj temel tedavi. Çevre selülit, sistemik bulgu, immünsüpresyon veya çoklu lezyonda MRSA'ya etkili oral ajan: TMP-SMX, doksisiklin, klindamisin.",
        "<b>Karbonkül:</b> birleşik fronküller, çok sinüs ağzı (aslan pençesi), ense-sırt; insizyon ve drenaj altın standart, drenajsız antibiyotik yetersiz. IV: vankomisin, linezolid, daptomisin."
      ]},
      { h: "Nekrotizan yumuşak doku enfeksiyonu", items: [
        "Risk: DM, immünsüpresyon, yaşlılık, böbrek yetmezliği, alkol, malignite, IV ilaç, cerrahi, küçük travma.",
        "<b>Tip I</b> polimikrobiyal (en sık; cerrahi, DM, periferik damar hastalığı). <b>Tip II</b> monomikrobiyal, grup A streptokok (bazen S. aureus, Vibrio vulnificus, Aeromonas). <b>Tip III</b> Clostridium perfringens, gazlı gangren.",
        "Mikrovasküler tromboz antibiyotiğin dokuya ulaşmasını engeller: tek başına antibiyotik yetersizdir.",
        "Erken: orantısız şiddetli ağrı, eritem, ödem; ateş olmayabilir. Geç: bül, morarma, krepitasyon, ciltte anestezi, kötü kokulu akıntı, sepsis.",
        "BT: fasya boyunca gaz, kalınlaşma, sıvı; MR en duyarlı. <b>Düşük LRINEC dışlamaz.</b>",
        "Tedavi: acil geniş debridman, gerekirse tekrar. Karbapenem veya piperasilin-tazobaktam + klindamisin (toksin baskılar) + vankomisin veya linezolid. Yoğun bakım, sıvı, vazopressör. HBOT tartışmalı.",
        "<b>Fournier:</b> erkek genitalin nekrotizan fasiiti; DM, lokal travma, perianal enfeksiyon; polimikrobiyal. <b>Gazlı gangren:</b> travmadan sonraki 24 saat içinde şiddetli ağrı, cilt soluk sonra bronz sonra mor; krepitasyon geç bulgu. Spontan formda C. septicum ve GİS malignitesi. Yüksek doz penisilin G + klindamisin."
      ]},
      { h: "Yatış ve parenteral tedavi", items: [
        "Sistemik toksisite (ateş >38 °C, hipotansiyon, süren taşikardi; dirençli hipotansiyonda toksik şok), eritemin 24 saatte iki katına çıkması, yaygın kızarıklık, yüksek riskli nötropeni, oral alamama.",
        "Saatler içinde şiddetli ağrıyla yayılan eritem nekrotizan fasiiti düşündürür.",
        "Acil yatış ve çoğu zaman cerrahi isteyenler: toksik şok, nekrotizan enfeksiyon, klostridial miyonekroz, piyomiyozit, kompartman sendromu; DVT ayrımda düşünülür."
      ]}
    ]
  },
  sorular: [
    { id: "yd1", card: "yde", stem: "Bacakta 3 gündür artan kızarıklık; muayenede fluktuasyon var, ortasından püy geliyor. Antibiyotik seçiminde kapsanması gereken öncelikli etken hangisidir?",
      opts: ["Pseudomonas", "MRSA dahil S. aureus", "Grup A streptokok tek başına", "Anaeroplar", "E. coli"], ans: 1,
      exp: "Pürülan selülitte en sık etken S. aureus'tur ve tedavide MRSA kapsaması gerekir; fluktuasyon apse varlığını gösterir." },
    { id: "yd2", card: "yde", stem: "Selülit ile apseyi ayırmada en iyi yöntem hangisidir?",
      opts: ["Lökosit sayısı", "Yatak başı USG (POCUS)", "CRP", "Düz grafi", "Kan kültürü"], ans: 1,
      exp: "Apse ve selülit ayrımında en iyi yöntem POCUS'tur: apsede hipo/anekoik koleksiyon ve arka akustik güçlenme, selülitte kaldırım taşı görünümü." },
    { id: "yd3", card: "yde", stem: "Diyabetik hastada küçük bir sıyrıktan sonra muayene bulgularıyla orantısız şiddetli bacak ağrısı ve taşikardi; cilt hafif eritemli. İlk düşünülmesi gereken tanı hangisidir?",
      opts: ["Basit selülit", "Nekrotizan yumuşak doku enfeksiyonu", "Erizipel", "Gut", "Kas zorlanması"], ans: 1,
      exp: "Bulgularla orantısız şiddetli ağrı nekrotizan enfeksiyonun erken bulgusudur; tablo masum görünüp hızla sepsise ilerleyebilir." },
    { id: "yd4", card: "yde", stem: "Nekrotizan fasiit şüphesinde LRINEC skoru düşük çıktı. Doğru yorum hangisidir?",
      opts: ["Tanı dışlanır", "Düşük skor nekrotizan enfeksiyonu dışlamaz; klinik şüphe sürüyorsa cerrahi konsültasyon", "Antibiyotik kesilir", "MR gereksizdir", "Taburcu edilir"], ans: 1,
      exp: "LRINEC tanıda yardımcı olabilir ama düşük skor dışlamaz; tanı kliniktir ve görüntüleme cerrahiyi geciktirmemelidir." },
    { id: "yd5", card: "yde", stem: "Nekrotizan fasiitte tek başına antibiyotiğin yetersiz olmasının nedeni hangisidir?",
      opts: ["Etkenlerin hepsi dirençli", "Mikrovasküler tromboz ve perfüzyon bozukluğu nedeniyle antibiyotiğin dokuya ulaşamaması", "Antibiyotiklerin yarı ömrü kısa", "Etkenler virüs", "Antibiyotik toksini artırır"], ans: 1,
      exp: "Toksin, mikrovasküler tromboz ve bozulmuş perfüzyon hızlı nekroz yapar, antibiyotik dokuya ulaşamaz; bu nedenle acil debridman şarttır." },
    { id: "yd6", card: "yde", stem: "Nekrotizan fasiit ampirik rejiminde klindamisinin eklenme amacı hangisidir?",
      opts: ["MRSA kapsamı", "Toksin sentezini baskılamak", "Pseudomonas kapsamı", "Nefrotoksisiteyi azaltmak", "Ateşi düşürmek"], ans: 1,
      exp: "Klindamisin toksin üretimini baskılar; rejim karbapenem veya piperasilin-tazobaktam + klindamisin + vankomisin veya linezoliddir." },
    { id: "yd7", card: "yde", stem: "Nekrotizan yumuşak doku enfeksiyonlarının en sık tipi hangisidir?",
      opts: ["Tip I polimikrobiyal", "Tip II grup A streptokok", "Tip III klostridial", "Fungal", "Viral"], ans: 0,
      exp: "Tip I polimikrobiyal (aerob + anaerob) en sık tiptir; cerrahi, diyabet ve periferik damar hastalığı predispozandır." },
    { id: "yd8", card: "yde", stem: "Sağlıklı gençte varisella sonrası ya da küçük kesikten sonra gelişen monomikrobiyal nekrotizan fasiitin en tipik etkeni hangisidir?",
      opts: ["Bacteroides", "Grup A streptokok (S. pyogenes)", "C. perfringens", "Pseudomonas", "Candida"], ans: 1,
      exp: "Tip II monomikrobiyal enfeksiyon tipik olarak grup A streptokoktur; künt travma, kesik, yanık, varisella ve IV ilaç kullanımı predispozandır." },
    { id: "yd9", card: "yde", stem: "Kirli yaralanmadan 18 saat sonra şiddetli ağrı, cildin soluk sonra bronz renge dönmesi ve kötü kokulu akıntı. Etken ve tedavi hangisidir?",
      opts: ["S. aureus; sefazolin", "C. perfringens; debridman + yüksek doz penisilin G + klindamisin", "Pseudomonas; siprofloksasin", "Streptokok; amoksisilin", "Candida; flukonazol"], ans: 1,
      exp: "Travmadan sonraki 24 saat içinde başlayan şiddetli ağrı ve bronz-mor cilt gazlı gangreni düşündürür; krepitasyon geç bulgudur. Cerrahi ile birlikte penisilin G + klindamisin." },
    { id: "yd10", card: "yde", stem: "Travma öyküsü olmayan hastada spontan klostridial miyonekroz saptandı. Etken ve araştırılması gereken durum hangisidir?",
      opts: ["C. perfringens; diyabet", "C. septicum; GİS malignitesi", "C. difficile; antibiyotik kullanımı", "C. tetani; aşı", "C. botulinum; konserve"], ans: 1,
      exp: "Nontravmatik spontan formda etken çoğunlukla C. septicum'dur ve GİS malignitesiyle ilişkilidir." },
    { id: "yd11", card: "yde", stem: "Diyabetik erkekte perianal apse sonrası skrotumda ödem, krepitasyon ve sepsis. Tanı ve öncelikli yaklaşım hangisidir?",
      opts: ["Epididimit; siprofloksasin", "Fournier gangreni; erken cerrahi ve geniş debridman + geniş spektrum antibiyotik", "Testis torsiyonu; detorsiyon", "Skrotal selülit; oral antibiyotik", "Hidrosel; aspirasyon"], ans: 1,
      exp: "Fournier gangreni erkek genitalinin nekrotizan fasiitidir; polimikrobiyaldir, erken cerrahi konsültasyon ve geniş debridman ile vankomisin/linezolid + piperasilin-tazobaktam/karbapenem." },
    { id: "yd12", card: "yde", stem: "Nekrotizan enfeksiyon için en duyarlı görüntüleme hangisidir?",
      opts: ["Düz grafi", "MR", "USG", "Kontrastsız BT", "Sintigrafi"], ans: 1,
      exp: "MR en duyarlı yöntemdir (fasyal tutulum, derin doku ödemi); BT fasya boyunca gaz ve sıvıyı gösterir. Görüntüleme cerrahiyi geciktirmemelidir." },
    { id: "yd13", card: "yde", stem: "Ense bölgesinde çok sayıda sinüs ağzı olan, ateşli hastada lezyon. Tedavinin temeli hangisidir?",
      opts: ["Oral antibiyotik tek başına", "İnsizyon ve drenaj", "Topikal mupirosin", "Sıcak kompres", "Steroid"], ans: 1,
      exp: "Karbonkülde insizyon ve drenaj altın standarttır; drenaj yapılmadan antibiyotik yetersizdir." },
    { id: "yd14", card: "yde", stem: "Fronkül drenajı sonrası çevre selülit ve ateş var; hasta stabil. Ayaktan MRSA'ya etkili seçenek olmayan hangisidir?",
      opts: ["TMP-SMX", "Doksisiklin", "Klindamisin", "Sefaleksin tek başına", "Hepsi etkili"], ans: 3,
      exp: "Ayaktan MRSA kapsamı için TMP-SMX, doksisiklin veya klindamisin önerilir; sefaleksin MRSA'yı kapsamaz." },
    { id: "yd15", card: "yde", stem: "Jakuzi kullanımından sonra gövdede yaygın püstüler follikülit. En olası etken hangisidir?",
      opts: ["S. aureus", "Pseudomonas aeruginosa", "Candida", "Streptokok", "Malassezia"], ans: 1,
      exp: "'Hot tub' follikülitinin etkeni Pseudomonas aeruginosa'dır; follikülitin genel olarak en sık etkeni S. aureus'tur." },
    { id: "yd16", card: "yde", stem: "Çocukta yüzde bal rengi kabuklu, ateşsiz, sınırlı lezyonlar. Tedavi hangisidir?",
      opts: ["IV vankomisin", "Topikal mupirosin veya fusidik asit", "Oral steroid", "Antifungal", "İnsizyon"], ans: 1,
      exp: "Sınırlı impetigoda topikal mupirosin veya fusidik asit; yaygın veya çok lezyonda sefaleksin ya da amoksisilin-klavulanat." },
    { id: "yd17", card: "yde", stem: "Lenfödemli yaşlı kadında ani üşüme-titreme ve ateşin ardından bacakta keskin sınırlı, kabarık parlak eritem. En olası tanı ve yeterli tedavi hangisidir?",
      opts: ["Nekrotizan fasiit; debridman", "Erizipel; penisilin G veya amoksisilin", "DVT; antikoagülan", "Kontakt dermatit; steroid", "Apse; drenaj"], ans: 1,
      exp: "Erizipel yüzeyel dermis ve lenfatiklerin çoğunlukla streptokokal enfeksiyonudur; lenfödem risk faktörüdür, penisilin G veya amoksisilin genellikle yeterlidir." },
    { id: "yd18", card: "yde", stem: "Selülitte ampirik tedavi başarısızlığı için risk faktörü olmayan hangisidir?",
      opts: ["Ateş", "Lenfödem", "Kronik bacak ülseri", "Aynı bölgede önceki selülit", "Genç yaş ve tek lezyon"], ans: 4,
      exp: "Ateş, lenfödem/kronik ödem, kronik bacak ülseri ve aynı bölgede önceki selülit ampirik tedavi başarısızlığı riskidir." },
    { id: "yd19", card: "yde", stem: "Selülit hastasında parenteral tedavi ve yatış gerektiren bulgu hangisidir?",
      opts: ["Eritem çapı 4 cm", "Eritemin 24 saatte iki katına çıkması", "Hafif ağrı", "Ateşsiz lokal ödem", "Tek taraflı tutulum"], ans: 1,
      exp: "Sistemik toksisite, eritemin 24 saatte iki katına çıkması, yaygın kızarıklık, yüksek riskli nötropeni ve oral alamama parenteral tedavi endikasyonlarıdır." },
    { id: "yd20", card: "yde", stem: "Ayaktan tedavi edilen selülit hastasında takip için önerilen uygulama hangisidir?",
      opts: ["Takip gerekmez", "Eritem sınırını silinmez kalemle işaretleyip 2-3 gün sonra kontrol", "Her gün kan kültürü", "Rutin MR", "Haftalık CRP"], ans: 1,
      exp: "Enfeksiyon sınırı silinmez kalemle işaretlenir; sağlıklı hasta 2-3 gün sonra kontrole çağrılarak gönderilebilir." }
  ]
});

  // 30-kostik.js
T({
  card: {
    id: "kostik",
    title: "Kostik madde alımı",
    cat: "toks",
    src: "KOSTIK",
    checked: "22 Aralık 2026",
    tags: "kostik koroziv alkali asit çamaşır suyu sodyum hipoklorit likefaksiyon koagülasyon nekrozu endoskopi zargar özofagus darlığı perforasyon kloramin",
    lead: "Önce havayolu. Ağızda yanık olmaması özofagus ve mide hasarını dışlamaz. Kusturma, aktif kömür, nötralizasyon ve seyreltme yok; istemli alımda belirti olmasa da erişkinde kontrastlı BT, çocukta endoskopi.",
    sections: [
      { h: "Patofizyoloji", items: [
        "Hasarı belirleyen: pH, konsantrasyon, temas süresi, hacim. Asitler pH <3, alkaliler pH >11'de ciddi hasar yapar.",
        "<b>Alkali:</b> tatsız-kokusuz, refleks uyarılmadan yutulur; hızlı penetrasyon, protein denatürasyonu ve yağ sabunlaşması, <b>likefaksiyon nekrozu</b>. Özofagusu mideden çok etkiler.",
        "<b>Asit:</b> ağrı yaptığı için çoğu zaman hemen tükürülür; <b>koagülasyon nekrozu</b>, skar penetrasyonu sınırlar. Ciddi mide nekrozu, perforasyon ve kanama; emilimle sistemik toksisite (anyon açıklı veya açıksız asidoz, hemoliz, koagülopati, böbrek yetmezliği).",
        "Çamaşır suyu: %3-6 sodyum hipoklorit, pH yaklaşık 11; ev tipinde genellikle hafif, endüstriyel güçte nekroz. Amonyaklı temizleyiciyle karışınca kloramin gazı.",
        "Maruziyetten sonraki 2-14. günler doku en kırılgan dönemdir: spontan ve iyatrojenik perforasyon riski artar."
      ]},
      { h: "Değerlendirme", items: [
        "Kasıtlı alım ciddi yaralanmaların çoğunu oluşturur; kazara alımların çoğu küçük çocuklardadır.",
        "Farinks: ağrı, odinofaji, salya, ses kısıklığı. Özofagus: disfaji, göğüs ağrısı. Dispne: üst havayolu ödemi, aspirasyon ya da asit buharı. Göz ve deri yanıkları aranır.",
        "Şok: kanama, perforasyon, toksisite. Perforasyon belirtileri: mediastinit, peritonit, cilt altı amfizem.",
        "Laboratuvar: kan gazı, elektrolit, karaciğer, hemogram, laktat, kan grubu. Laktat artışı ve anyon açıklı asidoz ağır hasarı düşündürür.",
        "Göğüs grafisi serbest hava için; IV kontrastlı toraks-batın BT nekroz derinliğini gösterir. BT 3. derece (kontrastlanmayan duvar) transmural nekrozdur.",
        "<b>Erişkinde ilk inceleme kontrastlı BT:</b> boyun, toraks ve batın, alımdan 3-6 saat sonra (WSES 2019). Acil endoskopi BT yoksa, kontrast verilemiyorsa, BT transmural nekrozu düşündürüp kesinleştiremiyorsa ya da hasta çocuksa yapılır. İnceleme istemli alımda belirtiden bağımsız; kazara alımda stridor, orofaringeal yanık + kusma, salya veya yemek reddi varsa. Endoskopiden 5-14. günler arasında perforasyon riski nedeniyle kaçınılır."
      ]},
      { h: "Tedavi", items: [
        "<b>Havayolu:</b> kesin havayolu entübasyondur, zor havayolu beklenir. Kör nazotrakeal entübasyon kontrendike; mümkünse laringeal maske, kombinasyon tüpleri, retrograd teknik ve bujiden kaçınılır. Entübasyon imkânsızsa krikotirotomi.",
        "Personel koruyucu ekipman giyer; giysiler çıkarılır, bol suyla yıkanır.",
        "<b>Kontrendike:</b> aktif kömür (bağlamaz, endoskopiyi bozar), ipeka, nötralizasyon (ekzotermik reaksiyon), su veya sütle seyreltme (kusma ve endoskopi güçlüğü). Beslenme tüpü yalnız endoskopi eşliğinde.",
        "Geniş damar yolu ve kristaloid.",
        "Steroid erişkinde önerilmez; geniş spektrum antibiyotik perforasyon şüphesine saklanır.",
        "<b>Acil cerrahi:</b> perforasyon, peritoneal bulgu, serbest hava, mediastinit; şok indeksi >1, pH <7, HCO3 <10 mEq/L. Büyük hacim (>150 mL), şok, solunum sıkıntısı, dirençli laktik asidoz, asit ve plevral sıvı cerrahi değerlendirme gerektirir."
      ]},
      { h: "Sonuç ve taburculuk", items: [
        "Komplikasyonlar: özofagus darlığı (%30), kanama (yaklaşık 3-4. hafta), fistül, özofagus skuamöz hücreli kanseri riskinde büyük artış.",
        "Belirtisiz, güvenilir öyküsü olan, kazara az miktar ve düşük konsantrasyon alımında, yiyip içebiliyorsa gözlem sonrası endoskopisiz taburcu.",
        "Belirtili her hasta yatırılır. Endoskopide 1. derece ve oral alabiliyorsa taburcu; 2A yatış; 2B ve 3 yoğun bakım, enteral veya parenteral beslenme."
      ]}
    ]
  },
  sorular: [
    { id: "kx1", card: "kostik", stem: "Alkali maddelerin asitlere göre daha derin hasar yapmasının nedeni hangisidir?",
      opts: ["Koagülasyon nekrozu", "Likefaksiyon nekrozu ve hızlı doku penetrasyonu", "Daha hızlı tükürülmeleri", "Mideyi daha çok etkilemeleri", "Sistemik emilim"], ans: 1,
      exp: "Alkaliler protein denatürasyonu ve yağ sabunlaşmasıyla likefaksiyon nekrozu yapar ve hızla penetre olur; asitlerin koagülasyon nekrozu ve skarı derin hasarı sınırlar." },
    { id: "kx2", card: "kostik", stem: "Asit alımında alkaliye göre daha belirgin olan organ hasarı ve komplikasyon hangisidir?",
      opts: ["Özofagus likefaksiyonu", "Mide nekrozu, perforasyon ve emilime bağlı sistemik toksisite", "Ses teli felci", "Pankreatit", "Kolon nekrozu"], ans: 1,
      exp: "Asitler mideye ulaştığında nekroz, perforasyon ve kanama yapabilir; emilimle asidoz, hemoliz, koagülopati ve böbrek yetmezliği gibi sistemik toksisite gelişebilir." },
    { id: "kx3", card: "kostik", stem: "İntihar amaçlı lavabo açıcı içen, ağız içi normal görünen, yakınması az hasta. Doğru yaklaşım hangisidir?",
      opts: ["Ağızda yanık yok, taburcu", "Belirtiden bağımsız kontrastlı BT", "Süt içirip gözlem", "Aktif kömür", "Yalnız göğüs grafisi"], ans: 1,
      exp: "Ağızda yanık olmaması özofagus veya midede ciddi hasar olmadığı anlamına gelmez; istemli alımda belirtiden bağımsız inceleme yapılır; erişkinde ilk inceleme alımdan 3-6 saat sonra kontrastlı BT'dir (WSES 2019)." },
    { id: "kx4", card: "kostik", stem: "Kostik madde içen erişkinde ilk inceleme ve zamanı hangisidir?",
      opts: ["İlk 1 saatte endoskopi", "3-6. saatte kontrastlı BT", "Yalnız akciğer grafisi", "5-14. günler arasında endoskopi", "İnceleme gerekmez"], ans: 1,
      exp: "Erişkinde ilk inceleme alımdan 3-6 saat sonra kontrastlı BT'dir (WSES 2019). Endoskopi BT yapılamıyorsa, kararsızsa ya da hasta çocuksa yapılır; 5-14. günler arasında kaçınılır." },
    { id: "kx5", card: "kostik", stem: "Kostik alımda hangisi önerilen bir uygulamadır?",
      opts: ["Aktif kömür", "İpeka şurubu", "Asit alımında alkali ile nötralizasyon", "Kontamine giysileri çıkarıp deriyi bol suyla yıkamak", "Bol süt içirmek"], ans: 3,
      exp: "Giysilerin çıkarılması ve bol suyla yıkama standart dekontaminasyondur. Aktif kömür, ipeka, nötralizasyon (ekzotermik) ve seyreltme önerilmez." },
    { id: "kx6", card: "kostik", stem: "Kostik alımda nötralizasyonun kontrendike olmasının nedeni hangisidir?",
      opts: ["Etkisiz olması", "Ekzotermik reaksiyonla termal yanık eklenmesi", "Pahalı olması", "Kusmayı azaltması", "Endoskopiyi kolaylaştırması"], ans: 1,
      exp: "Asit içene alkali (veya tersi) verilmesi ısı açığa çıkaran reaksiyon oluşturur ve termal yanık ekler." },
    { id: "kx7", card: "kostik", stem: "Stridorlu kostik alım hastasında havayolu yönetiminde kaçınılması gereken yöntem hangisidir?",
      opts: ["Videolaringoskopla oral entübasyon", "Kör nazotrakeal entübasyon", "Gerekirse krikotirotomi", "Zor havayolu hazırlığı", "Erken entübasyon kararı"], ans: 1,
      exp: "Kör nazotrakeal entübasyon kontrendikedir; laringeal maske, kombinasyon tüpleri, retrograd teknik ve bujiden de mümkünse kaçınılır. Entübasyon imkânsızsa krikotirotomi." },
    { id: "kx8", card: "kostik", stem: "3 yaşında çocuk kazara deterjan içmiş; salya akıyor, kusuyor ve yemek reddediyor, orofarinkste yanık var. Yaklaşım hangisidir?",
      opts: ["Gözlem ve taburcu", "Erken endoskopi", "Su içirme", "Aktif kömür", "Yalnız antiemetik"], ans: 1,
      exp: "Kazara alımda stridor ya da orofaringeal yanık + kusma, salya veya yemek reddi ciddi yaralanma bulgusudur; erken endoskopi yapılır." },
    { id: "kx9", card: "kostik", stem: "Kostik alımlı hastada BT'de özofagus duvarının kontrastlanmaması neyi gösterir?",
      opts: ["Normal bulgu", "Transmural nekroz (BT 3. derece)", "Yalnız ödem", "Yabancı cisim", "Varis"], ans: 1,
      exp: "Kontrast sonrası duvarın tutulmaması transmural nekrozdur ve genellikle endoskopide 3b dereceye karşılık gelir." },
    { id: "kx10", card: "kostik", stem: "Kostik alımda acil cerrahiye yönlendiren kan gazı değerleri hangisidir?",
      opts: ["pH 7,30, HCO3 20", "pH <7, HCO3 <10 mEq/L", "pH 7,45, HCO3 24", "Laktat 1,5", "pCO2 50"], ans: 1,
      exp: "Perforasyon, peritonit veya mediastinit, şok indeksi >1, pH <7 ya da HCO3 <10 mEq/L varsa hasta hemen cerrahiye verilir." },
    { id: "kx11", card: "kostik", stem: "Kostik özofagus yaralanmalı erişkinde kortikosteroid için doğru ifade hangisidir?",
      opts: ["Darlığı önler, rutin verilir", "Kanıtlanmış etkinlik olmadığından önerilmez", "Yalnız alkali alımında verilir", "Perforasyonda verilir", "Endoskopiden önce verilir"], ans: 1,
      exp: "Erişkinde kortikosteroid kullanımı kanıtlanabilir etkinlik olmadığından önerilmez." },
    { id: "kx12", card: "kostik", stem: "Kostik alımda geniş spektrumlu antibiyotik hangi durumda verilir?",
      opts: ["Her hastaya", "Perforasyon şüphesinde", "Yalnız çocuklarda", "Kusan hastada", "Hiç verilmez"], ans: 1,
      exp: "Geniş spektrumlu antibiyotikler perforasyon şüphesi olan hastalara saklanır." },
    { id: "kx13", card: "kostik", stem: "Kostik alımın en sık uzun dönem komplikasyonu hangisidir?",
      opts: ["Fistül", "Özofagus darlığı", "Akalazya", "Barrett", "Ses kısıklığı"], ans: 1,
      exp: "Özofagus darlığı yaklaşık %30 ile en sık uzun dönem komplikasyondur; kanama, fistül ve skuamöz hücreli kanser riski artışı diğerleridir." },
    { id: "kx14", card: "kostik", stem: "Ev temizliği yapan kişi çamaşır suyu ile amonyaklı temizleyiciyi karıştırınca öksürük ve dispne gelişiyor. Sorumlu madde hangisidir?",
      opts: ["Karbon monoksit", "Kloramin gazı", "Hidrojen sülfür", "Siyanür", "Fosgen"], ans: 1,
      exp: "Ağartıcı ile amonyaklı ev temizleyicisi birleştiğinde oldukça tahriş edici kloramin gazı oluşur." },
    { id: "kx15", card: "kostik", stem: "Sülfürik asit içen hastada beklenen asit-baz bozukluğu hangisidir?",
      opts: ["Metabolik alkaloz", "Şiddetli anyon açıklı metabolik asidoz", "Solunumsal alkaloz", "Normal kan gazı", "Solunumsal asidoz tek başına"], ans: 1,
      exp: "Güçlü asitler sülfürik asitte olduğu gibi şiddetli anyon açıklı, hidroklorik asitte olduğu gibi anyon açığı normal asidoz yapabilir." },
    { id: "kx16", card: "kostik", stem: "Kazara az miktarda düşük konsantrasyonlu kostik içen, belirtisiz, yiyip içebilen ve güvenilir öyküsü olan erişkin. Yaklaşım hangisidir?",
      opts: ["Acil endoskopi", "Gözlem sonrası endoskopisiz taburcu", "Yoğun bakım", "BT ve yatış", "Profilaktik antibiyotik"], ans: 1,
      exp: "Belirtisiz, detaylı öykü verebilen, kazara az miktarda düşük konsantrasyonlu alım yapan hastalar gözlem sonrası endoskopisiz taburcu edilebilir." },
    { id: "kx17", card: "kostik", stem: "Endoskopide 2B derece özofagus yanığı saptanan hastanın yeri neresidir?",
      opts: ["Taburcu", "Servis gözlemi", "Yoğun bakım; enteral veya parenteral beslenme", "Ayaktan kontrol", "Psikiyatri"], ans: 2,
      exp: "2B ve 3. derece yaralanmalar erken kanama ve perforasyon riski taşır; yoğun bakıma yatırılır, enteral veya parenteral beslenme gerekir. 2A yatış, 1. derece oral alabiliyorsa taburcu." },
    { id: "kx18", card: "kostik", stem: "Kostik alım sonrası 2-14. günlerin klinik önemi hangisidir?",
      opts: ["Darlık en sık bu dönemde gelişir", "Doku en kırılgandır; spontan ve iyatrojenik perforasyon riski artar", "Ağrı tamamen geçer", "Endoskopi için en uygun dönemdir", "Sistemik toksisite başlar"], ans: 1,
      exp: "Yeniden şekillenmenin erken evresi olan 2-14. günlerde doku kolay yırtılır, perforasyon riski artar." },
    { id: "kx19", card: "kostik", stem: "Kostik alım hastasında cerrahi değerlendirme gerektiren alım hacmi eşiği hangisidir?",
      opts: [">20 mL", ">50 mL", ">150 mL", ">500 mL", "Hacim önemsiz"], ans: 2,
      exp: "Büyük hacimli alım (>150 mL), şok, solunum sıkıntısı, dirençli laktik asidoz, asit ve plevral sıvı cerrahi inceleme endikasyonları arasındadır." },
    { id: "kx20", card: "kostik", stem: "Asit alımlarında hastanın maddeyi sıklıkla hemen tükürmesinin nedeni hangisidir?",
      opts: ["Kokusuz olmaları", "Yutma sırasında ağrı yapmaları", "Viskoz olmaları", "Tatlı olmaları", "Nötr pH"], ans: 1,
      exp: "Asitler ağrı yaptığı için intihar girişimleri dışında hemen tükürülür; alkaliler tatsız ve kokusuz olduğundan refleks uyarılmadan yutulur." }
  ]
});

  // 31-hbot.js
T({
  card: {
    id: "hbot",
    title: "Hiperbarik oksijen tedavisi: endikasyonlar",
    cat: "cevre",
    src: "HBOT",
    checked: "22 Aralık 2026",
    tags: "hiperbarik oksijen hbot hbo vurgun dekompresyon hastalığı hava embolisi gaz embolisi karbonmonoksit santral retinal arter gazlı gangren nekrotizan ani işitme kaybı barotravma boyle",
    lead: "HBOT iki yolla etki eder: basınç gaz kabarcıklarını küçültür (Boyle), yüksek parsiyel oksijen plazmada çözünmüş oksijeni dokuya yetecek düzeye çıkarır. Vurgun ve hava embolisinde kesin tedavi, nekrotizan enfeksiyonda cerrahiye ektir.",
    sections: [
      { h: "Mekanizma ve uygulama", items: [
        "Hasta deniz seviyesinden yüksek basınçta %100 oksijen solur; genellikle 2-3 ATA. 3 ATA üzerinde %100 oksijen uygulanmaz.",
        "<b>Boyle yasası:</b> hacim basınçla ters orantılı; vurgun ve hava embolisinde kabarcıklar küçülür.",
        "Çözünmüş oksijen 1 ATA'da yaklaşık %0,3, 3 ATA'da %6,8; %6'yı aşınca plazmadaki oksijen hemoglobine gerek kalmadan dokuya yeter.",
        "Tek kişilik oda: tamamı oksijen, yangın riski, klostrofobi, ucuz, taşınabilir. Çok kişilik oda: oksijen maskeyle, hastaya müdahale mümkün, yangın riski daha az, çapraz enfeksiyon riski."
      ]},
      { h: "Endikasyonlar", items: [
        "<b>Hava veya gaz embolisi:</b> dalış ya da hastane içi işlem (en sık intravasküler girişim, kılıf). Arteriyel embolide mortalite %20; venöz emboli sağdan sola şantta arteriyele dönüşebilir. Serebral hava embolisinde pozisyonun kanıtlanmış yararı yok. HBOT en kısa sürede; 60 saate kadar yarar bildirilmiş.",
        "<b>Dekompresyon hastalığı (vurgun):</b> nitrojen kabarcıkları; kesin tedavi HBOT. HBOT yoksa hafif semptomlu ya da 24 saatten uzun süredir belirtisiz olanlar yalnız oksijenle tedavi edilebilir.",
        "<b>Karbonmonoksit zehirlenmesi.</b>",
        "<b>Santral retinal arter tıkanıklığı:</b> tek taraflı ağrısız görme kaybı; ilk 24 saatte başlanırsa belirgin iyileşme; göz içi basıncını düşürme ve oksijenle birlikte.",
        "<b>Nekrotizan yumuşak doku enfeksiyonu:</b> debridman ve antibiyotiğe ek; anaerop üremeyi baskılar, lökosit öldürücü etkinliğini ve antibiyotik penetrasyonunu artırır.",
        "<b>Klostridial miyonekroz:</b> alfa toksin üretimini ve klostridial üremeyi baskılar; ek tedavi.",
        "<b>Kompartman sendromu:</b> asıl tedavi fasyotomi; ilerleme riskinde ödemi azaltıp fasyotomi gereksinimini azaltabilir. Tehlikedeki greft-flep, ezilme yaralanmaları.",
        "<b>Transfüzyon yapılamayan ağır anemi</b> (transfüzyon reddi, uygun kan yok).",
        "<b>Ani sensörinöral işitme kaybı:</b> 3 gün içinde, en az 3 ardışık frekansta ≥30 dB; steroidle birlikte kazanç sağlar."
      ]},
      { h: "Komplikasyonlar", items: [
        "Orta kulak barotravması, pulmoner barotravma, dental barotravma.",
        "Oksijen toksisitesi, klostrofobi, yangın."
      ]}
    ]
  },
  sorular: [
    { id: "hb1", card: "hbot", stem: "HBOT'un vurgun ve hava embolisinde etkili olmasını açıklayan fizik yasası hangisidir?",
      opts: ["Henry yasası", "Boyle yasası", "Dalton yasası", "Charles yasası", "Fick yasası"], ans: 1,
      exp: "Boyle yasasına göre sabit sıcaklıkta gaz hacmi basınçla ters orantılıdır; artan basınç kabarcıkları küçültür." },
    { id: "hb2", card: "hbot", stem: "3 ATA basınçta plazmada çözünmüş oksijen yaklaşık ne kadardır?",
      opts: ["%0,3", "%2", "%6,8", "%20", "%50"], ans: 2,
      exp: "Çözünmüş oksijen 1 ATA'da %0,3 iken 3 ATA'da %6,8'dir; %6'yı aşınca plazmadaki oksijen dokuların ihtiyacını karşılar." },
    { id: "hb3", card: "hbot", stem: "Dalgıç çıkıştan 2 saat sonra eklem ağrısı, ciltte döküntü ve bacaklarda uyuşma ile geliyor. Kesin tedavi hangisidir?",
      opts: ["NSAİİ ve istirahat", "Hiperbarik oksijen tedavisi", "Antikoagülan", "Steroid", "Yalnız sıvı"], ans: 1,
      exp: "Dekompresyon hastalığının kesin tedavisi HBOT'tur; HBOT yoksa yalnız hafif semptomlu veya 24 saatten uzun süredir belirtisiz olanlar oksijenle tedavi edilebilir." },
    { id: "hb4", card: "hbot", stem: "Santral venöz kateter çıkarılırken ani bilinç kaybı ve fokal defisit gelişiyor. Serebral hava embolisi düşünülüyor. Hangisi doğrudur?",
      opts: ["Trendelenburg pozisyonu kanıtlanmış tedavidir", "Pozisyonun kanıtlanmış yararı yoktur; en kısa sürede HBOT", "Tromboliz verilir", "HBOT ancak 72 saat sonra yapılır", "Yalnız gözlem"], ans: 1,
      exp: "Serebral hava embolisinde pozisyonun kanıtlanmış faydası yoktur; HBOT en kısa sürede başlanmalıdır, 60 saate kadar yarar bildirilmiştir." },
    { id: "hb5", card: "hbot", stem: "İyatrojenik gaz embolisinin en sık nedeni hangisidir?",
      opts: ["Laparoskopi", "İntravasküler girişim (kılıf, kateter)", "Mekanik ventilasyon", "Endoskopi", "Hemodiyaliz"], ans: 1,
      exp: "Sunumda iyatrojenik gaz embolisinin en sık nedeni intravasküler girişim (kılıf) olarak verilir." },
    { id: "hb6", card: "hbot", stem: "Arteriyel gaz embolisinin yaklaşık mortalitesi hangisidir?",
      opts: ["%1", "%5", "%20", "%60", "%90"], ans: 2,
      exp: "Arteriyel emboliler venözden daha ciddidir ve mortalite yaklaşık %20'dir; koroner ve kafa içi emboliler ağır klinik yapar." },
    { id: "hb7", card: "hbot", stem: "Venöz gaz embolisinin arteriyel embolize dönüşmesine yol açan durum hangisidir?",
      opts: ["Pulmoner hipertansiyon olmadan normal kalp", "Sağdan sola şant (ör. PFO)", "Sol ventrikül hipertrofisi", "Mitral darlığı", "Bradikardi"], ans: 1,
      exp: "Sağdan sola şantı olan hastalarda venöz emboli arteriyel dolaşıma geçebilir." },
    { id: "hb8", card: "hbot", stem: "Ani başlayan, tek taraflı ağrısız görme kaybı; fundusta kiraz kırmızısı makula. HBOT'tan en çok yarar için ne zaman başlanmalıdır?",
      opts: ["İlk 24 saat içinde", "İlk 72 saat", "1 hafta içinde", "Zamanlama önemsiz", "HBOT endike değil"], ans: 0,
      exp: "Santral retinal arter tıkanıklığında semptom başlangıcından sonraki 24 saat içinde başlanan HBOT belirgin iyileşme sağlar." },
    { id: "hb9", card: "hbot", stem: "Nekrotizan fasiitte HBOT'un yeri hangisidir?",
      opts: ["Cerrahinin yerine geçer", "Debridman ve antibiyotiğe ek tamamlayıcı tedavi", "Antibiyotiğin yerine geçer", "Kontrendikedir", "Yalnız taburculuk sonrası"], ans: 1,
      exp: "HBOT nekrotizan enfeksiyonlarda cerrahi debridman ve antibiyotiğe ek tamamlayıcı tedavidir; anaerop üremeyi baskılar, lökosit etkinliğini ve antibiyotik penetrasyonunu artırır." },
    { id: "hb10", card: "hbot", stem: "Gazlı gangrende HBOT'un etki mekanizması hangisidir?",
      opts: ["Bakterileri doğrudan lize eder", "Alfa toksin üretimini ve klostridial üremeyi inhibe eder", "Antitoksin yerine geçer", "Trombüs çözer", "Ödem artırır"], ans: 1,
      exp: "HBOT alfa toksin üretimini inhibe eder ve klostridial büyümeyi baskılar; cerrahi ihtiyacını azaltabilir, ek tedavidir." },
    { id: "hb11", card: "hbot", stem: "Kompartman sendromunda HBOT'un rolü hangisidir?",
      opts: ["Asıl tedavidir", "İlerleme riskinde ödemi azaltıp fasyotomi gereksinimini azaltabilir; asıl tedavi fasyotomidir", "Fasyotomiden sonra kontrendikedir", "Yalnız çocuklarda", "Rolü yoktur"], ans: 1,
      exp: "Kompartman sendromunun asıl tedavisi fasyotomidir; ilerleme riski olanlarda HBOT oksijenasyonu iyileştirip ödemi azaltarak fasyotomiye gidişi azaltabilir." },
    { id: "hb12", card: "hbot", stem: "Ani sensörinöral işitme kaybı tanımı hangisidir?",
      opts: ["1 haftada 10 dB", "3 gün içinde, en az 3 ardışık frekansta en az 30 dB kayıp", "Bir frekansta 20 dB", "Bilateral 60 dB", "1 ayda 50 dB"], ans: 1,
      exp: "3 gün içinde gelişen, en az 3 ardışık frekansta en az 30 dB işitme kaybıdır; HBOT steroidle kombine edildiğinde kazanç sağlar." },
    { id: "hb13", card: "hbot", stem: "HBOT komplikasyonu olarak sayılan barotravma tipi hangisidir?",
      opts: ["Orta kulak barotravması", "Göz barotravması", "Kolon barotravması", "Mesane barotravması", "Mide barotravması"], ans: 0,
      exp: "Sunumda sayılan komplikasyonlar orta kulak, pulmoner ve dental barotravma, oksijen toksisitesi, klostrofobi ve yangındır." },
    { id: "hb14", card: "hbot", stem: "Çok kişilik hiperbarik odanın tek kişilik odaya göre avantajı hangisidir?",
      opts: ["Daha ucuz ve taşınabilir", "Hastaya müdahale imkânı ve daha az yangın riski", "Oda tamamen oksijenle dolu", "Çapraz enfeksiyon riski yok", "Klostrofobi daha sık"], ans: 1,
      exp: "Çok kişilik odada oksijen maskeyle verilir, hastaya temas ve girişim mümkündür, yangın riski daha azdır; çapraz enfeksiyon riski vardır." },
    { id: "hb15", card: "hbot", stem: "Transfüzyonu kabul etmeyen, Hb 4 g/dL ve laktik asidozlu hastada HBOT'un yeri hangisidir?",
      opts: ["Kontrendikedir", "İstisnai kan kaybı anemisinde yaşamı sürdürmeye yardımcı olabilir", "Yalnız gebelerde", "Transfüzyonla birlikte zorunlu", "Etkisi yok"], ans: 1,
      exp: "Transfüzyonun kullanılamadığı durumlarda (hasta reddi, uyumsuzluk, reaksiyon) HBOT dokulara çözünmüş oksijen sağlayarak yaşamın sürdürülmesine yardımcı olabilir." },
    { id: "hb16", card: "hbot", stem: "HBOT'ta %100 oksijenin uygulanamadığı basınç eşiği hangisidir?",
      opts: ["1 ATA üzeri", "2 ATA üzeri", "3 ATA üzeri", "6 ATA üzeri", "Eşik yok"], ans: 2,
      exp: "HBOT genellikle 2-3 ATA'da uygulanır; 3 ATA'dan yüksek basınçlarda %100 oksijen uygulanamaz (oksijen toksisitesi)." },
    { id: "hb17", card: "hbot", stem: "HBOT erişimi olmayan bölgede, 30 saattir belirtisi olmayan ve yalnız hafif eklem ağrısı geçirmiş dalgıç için uygun yaklaşım hangisidir?",
      opts: ["Acil hava ambulansı ile HBOT merkezine sevk zorunlu", "Yüksek akım oksijenle tedavi edilebilir", "Hiçbir tedavi gerekmez", "Antikoagülan", "Steroid"], ans: 1,
      exp: "HBOT mevcut değilse hafif semptomlu ve 24 saatten uzun süredir asemptomatik olanlar tek başına oksijen ile tedavi edilebilir." },
    { id: "hb18", card: "hbot", stem: "Tek kişilik hiperbarik odanın dezavantajı hangisidir?",
      opts: ["Pahalı ve sabit", "Yangın riski ve klostrofobi, hastaya müdahale güçlüğü", "Oksijenin maskeyle verilmesi", "Çok kişiye aynı anda tedavi", "Çapraz enfeksiyon"], ans: 1,
      exp: "Tek kişilik oda tamamen oksijenle doludur, yangın riski ve klostrofobi daha belirgindir; ucuz ve taşınabilirdir." },
    { id: "hb19", card: "hbot", stem: "Hava embolisi şüphesinde HBOT için yarar bildirilen en geç süre yaklaşık ne kadardır?",
      opts: ["1 saat", "6 saat", "60 saat", "1 hafta", "1 ay"], ans: 2,
      exp: "HBOT mümkün olan en kısa sürede başlanmalıdır; 60 saate kadar başlanan tedavinin etkili olduğuna dair kanıt vardır." },
    { id: "hb20", card: "hbot", stem: "Aşağıdakilerden hangisi HBOT endikasyonu değildir?",
      opts: ["Karbonmonoksit zehirlenmesi", "Dekompresyon hastalığı", "Santral retinal arter tıkanıklığı", "Akut koroner sendrom rutin tedavisi", "Ani sensörinöral işitme kaybı"], ans: 3,
      exp: "CO zehirlenmesi, vurgun, hava embolisi, SRAT, nekrotizan enfeksiyon, gazlı gangren, kompartman sendromu, istisnai anemi ve ani işitme kaybı endikasyonlar arasındadır; AKS rutin tedavisi değildir." }
  ]
});

  // 32-hepatik.js
T({
  card: {
    id: "hepatik-ens",
    title: "Hepatik ensefalopati",
    cat: "gis",
    src: "HEPENS",
    checked: "22 Aralık 2026",
    tags: "hepatik ensefalopati siroz amonyak laktuloz rifaksimin west haven asteriksis gizli minimal LOLA TIPS spontan bakteriyel peritonit hayvan isimlendirme",
    lead: "Sirozlu konfüze hastada önce başka nedenleri dışla, sonra tetikleyiciyi bul ve tedavi et: atakların %90'a yakını tetikleyici düzelince geçer. En sık tetikleyici enfeksiyon, özellikle SBP. İlk açık atak nakil sevki demektir.",
    sections: [
      { h: "Patofizyoloji ve sınıflama", items: [
        "Hepatosit kapasitesinin azalması ve portosistemik şant hiperamonyemi yapar. Astrositler amonyağı glutamine çevirir; glutamin birikimi ozmotik şişme ve sitotoksik beyin ödemi yapar (Alzheimer tip 2 astrositozu).",
        "Barsak mikrobiyomu, sistemik inflamasyon ve enfeksiyon da itici güçtür.",
        "Şiddet <b>West Haven</b> ile derecelendirilir. Derece ≥2 açık HE: bilinç bozukluğu, GKS kullanılır. Gizli HE (derece I): oryantasyon ve asteriksis yok; uyku düzeni bozukluğu, dikkat ve kısa süreli bellek sorunları.",
        "Sirozluların %30-45'i seyirde açık HE geçirir; %80'e kadarında testle gizli HE vardır."
      ]},
      { h: "Değerlendirme", items: [
        "Karaciğer hastalığı kanıtı olmalı; bilinç değişikliğinin alternatif nedenleri önce dışlanır: alkol, kafa içi kanama, hiponatremi, psikiyatrik hastalık.",
        "Tanı belirsiz ya da tedaviye yanıt yavaşsa beyin görüntüleme.",
        "Amonyak düzeyi HE derecesiyle doğrudan korele değildir; ancak <b>normal amonyağın negatif öngörü değeri yüksektir</b>: normalse başka neden aranır.",
        "Hayvan isimlendirme testi: 60 saniyede 15 hayvandan azını sayamamak gizli HE'yi düşündürür. EEG gizli HE'ye duyarsızdır; ileri HE'de üç fazlı dalgalar."
      ]},
      { h: "Tedavi", items: [
        "Önce tetikleyici: enfeksiyon (ensefalopatilerin %49'una kadar; en sık SBP), kanama, alkol, hiponatremi, ilaçlar. Septik odak ciddiyetle aranır.",
        "<b>Laktuloz</b> birinci basamak: amonyağı lümende amonyum olarak hapseder. Doz günde 2-3 yumuşak dışkılamaya göre titre edilir. Atak ve tekrarı azaltır; varis kanaması, enfeksiyon, hepatorenal sendrom ve ölüm oranını da azaltır.",
        "<b>Rifaksimin</b> tekrarlayan HE'de laktuloza eklenir: 6 ayda tekrar %45,9'dan %22,1'e, yatış da azalır. TIPS'ten 14 gün önce başlanırsa TIPS sonrası açık HE %53'ten %34'e iner.",
        "IV LOLA derece 3-4 HE'de laktuloz + rifaksimine eklendiğinde derece düşüşü, daha hızlı iyileşme ve 28 gün mortalitede azalma gösterilmiştir.",
        "Beslenme: gündüz 3-6 saatten uzun açlıktan kaçın; yüksek enerjili, yüksek proteinli diyet. Protein kısıtlanmaz. BCAA rutin önerilmez. Diyabet kontrolü (bağımsız risk faktörü).",
        "Büyük (>8 mm) spontan şantta dirençli HE'de embolizasyon (MELD <11,6). TIPS sonrası açık HE %35-50, mortaliteyi iki katına çıkarır; tek HE atağı TIPS için kesin kontrendikasyon değildir."
      ]},
      { h: "Prognoz", items: [
        "İlk açık ataktan sonra nakilsiz sağkalım 1 yılda %42, 3 yılda %23.",
        "Yatış gerektiren atak ve MELD >15 olan hasta hemen nakil merkezine yönlendirilir; kesin tedavi karaciğer naklidir.",
        "Akut-on-kronik karaciğer yetmezliği zemininde HE (genç, aktif içici, enfeksiyon veya hiponatremi tetikli, yoğun inflamasyon) izole HE'den çok daha kötü seyreder."
      ]}
    ]
  },
  sorular: [
    { id: "he1", card: "hepatik-ens", stem: "Sirozlu hasta konfüzyonla geldi. Yönetimde ilk adım hangisidir?",
      opts: ["Hemen rifaksimin başlamak", "Alternatif nedenleri dışlayıp tetikleyiciyi (özellikle enfeksiyon) bulup tedavi etmek", "Protein kısıtlaması", "Amonyak düzeyine göre tanı koymak", "Acil TIPS"], ans: 1,
      exp: "HE yönetiminde birincil hedef tetikleyicinin tanınması ve tedavisidir; hastaların %90'a kadarı tetikleyici düzelince iyileşir. Önce kafa içi kanama, hiponatremi, alkol gibi alternatif nedenler dışlanır." },
    { id: "he2", card: "hepatik-ens", stem: "Sirozlu hastada akut HE'nin en sık tetikleyicisi olarak vurgulanan enfeksiyon hangisidir?",
      opts: ["Pnömoni", "Spontan bakteriyel peritonit", "İdrar yolu enfeksiyonu", "Selülit", "Menenjit"], ans: 1,
      exp: "Enfeksiyon akut HE'de baskın rol oynar ve en yaygını SBP'dir; bakteriyel enfeksiyon akut ensefalopati vakalarının %49'una kadarında saptanır." },
    { id: "he3", card: "hepatik-ens", stem: "Sirozlu deliryum hastasında plazma amonyak düzeyi normal. Doğru yorum hangisidir?",
      opts: ["HE tanısı kesinleşir", "Normal amonyağın negatif öngörü değeri yüksektir; alternatif neden araştırılmalı", "Amonyak bakılması anlamsız", "Rifaksimin başlanmalı", "Ağır HE'yi gösterir"], ans: 1,
      exp: "Amonyak HE derecesiyle korele olmasa da normal amonyak HE için yüksek negatif öngörü değerine sahiptir; başka nedenin araştırılmasını gerektirir." },
    { id: "he4", card: "hepatik-ens", stem: "Laktuloz dozunun titrasyon hedefi hangisidir?",
      opts: ["Günde 1 dışkılama", "Günde 2-3 yumuşak dışkılama", "Günde 6-8 sulu dışkılama", "Amonyağın normale inmesi", "Asteriksisin kaybolması"], ans: 1,
      exp: "Laktuloz dozu günde iki ila üç barsak hareketi elde edecek şekilde titre edilir." },
    { id: "he5", card: "hepatik-ens", stem: "Laktulozun etki mekanizması hangisidir?",
      opts: ["Amonyağı karaciğerde üreye çevirir", "Kolonda amonyak üretimini azaltır ve amonyağı lümende emilmeyen amonyum olarak hapseder", "Glutamin sentezini artırır", "Beyin ödemini azaltır", "Portal basıncı düşürür"], ans: 1,
      exp: "Laktuloz kolonda bakteriyel amonyak üretimini engeller ve amonyağı emilmeyen amonyum olarak lümende tutar." },
    { id: "he6", card: "hepatik-ens", stem: "Laktuloza rağmen HE atakları tekrarlayan hastada eklenecek ilaç ve beklenen etki hangisidir?",
      opts: ["Metronidazol; mortalite azalır", "Rifaksimin; 6 ayda tekrar yaklaşık yarıya iner ve yatış azalır", "BCAA; tekrar azalır", "Neomisin; ilk seçenek", "Steroid; ödem azalır"], ans: 1,
      exp: "Rifaksimin minimal emilen geniş spektrumlu antibiyotiktir; randomize çalışmada 6 ayda tekrar %45,9'dan %22,1'e indi, yatış da azaldı. Hastaların çoğu eş zamanlı laktuloz alıyordu." },
    { id: "he7", card: "hepatik-ens", stem: "Gizli (minimal) HE için hangisi doğrudur?",
      opts: ["Asteriksis vardır", "Oryantasyon bozuktur", "Dezoryantasyon ve asteriksis olmadan bilişsel işlev bozukluğu vardır", "GKS ile değerlendirilir", "Sirozluların %5'inde görülür"], ans: 2,
      exp: "Gizli HE'de hasta dezoryante değildir ve asteriksis göstermez; uyku düzeni bozukluğu, zayıf konsantrasyon ve kısa süreli bellek kaybı olabilir. Sirozluların %80'ine kadarında testle saptanır." },
    { id: "he8", card: "hepatik-ens", stem: "Yatak başında gizli HE taramasında kullanılabilecek basit test ve eşik hangisidir?",
      opts: ["Saat çizme testi; 3 rakam", "Hayvan isimlendirme testi; 60 saniyede 15'ten az hayvan", "MMSE; 24 altı", "Seri 7; 3 hata", "GKS; 14"], ans: 1,
      exp: "60 saniyede 15 hayvanı isimlendirememe I. derece (gizli) HE'yi gösterebilir; test PHES ve EEG ile korelasyon gösterir." },
    { id: "he9", card: "hepatik-ens", stem: "HE'de astrositlerde ozmotik şişmeye yol açan molekül hangisidir?",
      opts: ["Glutamat", "Glutamin", "GABA", "Üre", "Laktat"], ans: 1,
      exp: "Astrositler amonyağı glutamine çevirir; glutamin birikimi ozmotik stres, hücre şişmesi ve sitotoksik beyin ödemi yapar." },
    { id: "he10", card: "hepatik-ens", stem: "HE'li sirozlu hastaya beslenme önerisi hangisidir?",
      opts: ["Sıkı protein kısıtlaması", "Yüksek enerjili, yüksek proteinli diyet; gündüz 3-6 saatten uzun açlıktan kaçınma", "Yalnız BCAA", "Tam açlık", "Yalnız karbonhidrat"], ans: 1,
      exp: "Sarkopeni amonyak temizliğini bozar; hastalar yüksek enerjili, yüksek proteinli beslenmeli ve uzun açlıktan kaçınmalıdır. BCAA takviyesi tekrarı azaltmadığından rutin önerilmez." },
    { id: "he11", card: "hepatik-ens", stem: "İlk açık HE atağından sonra nakilsiz 1 yıllık sağkalım yaklaşık ne kadardır?",
      opts: ["%90", "%75", "%42", "%10", "%5"], ans: 2,
      exp: "İlk açık ataktan sonra nakilsiz sağkalım 1 yılda %42, 3 yılda %23'tür; rifaksimin döneminde de değişmemiştir." },
    { id: "he12", card: "hepatik-ens", stem: "Yatış gerektiren HE atağı geçiren sirozlu hastada nakil sevki için önerilen MELD eşiği hangisidir?",
      opts: ["MELD >5", "MELD >10", "MELD >15", "MELD >30", "MELD önemsiz"], ans: 2,
      exp: "MELD >15 olan bireylerde yatarak tedavi gerektiren atak olduğunda değerlendirme için hemen nakil merkezine sevk edilmelidir." },
    { id: "he13", card: "hepatik-ens", stem: "Elektif TIPS planlanan hastada TIPS sonrası HE'yi önlemek için ne önerilir?",
      opts: ["Protein kısıtlaması", "TIPS'ten 14 gün önce rifaksimin başlanıp sürdürülmesi", "Profilaktik steroid", "BCAA", "Hiçbir şey"], ans: 1,
      exp: "TIPS'ten 14 gün önce başlanan rifaksimin sonraki 168 günde açık HE sıklığını %53'ten %34'e düşürmüştür." },
    { id: "he14", card: "hepatik-ens", stem: "TIPS ve HE ilişkisi için hangisi doğrudur?",
      opts: ["TIPS HE riskini azaltır", "TIPS sonrası %35-50 açık HE; tek HE atağı TIPS için kesin kontrendikasyon değildir", "Herhangi bir HE öyküsü mutlak kontrendikasyondur", "TIPS sonrası HE mortaliteyi etkilemez", "HE yalnız ilk gün olur"], ans: 1,
      exp: "TIPS sonrası hastaların %35-50'sinde açık HE gelişir, erken atak mortaliteyi iki katına çıkarır; ancak düzeltilen tetikleyiciyle olmuş tek atak kesin kontrendikasyon değildir." },
    { id: "he15", card: "hepatik-ens", stem: "Derece 3-4 HE'de laktuloz ve rifaksimine IV LOLA eklenmesinin randomize çalışmadaki etkisi hangisidir?",
      opts: ["Etkisiz", "HE derecesinde düşüş, daha hızlı iyileşme ve 28 günlük mortalitede azalma", "Mortaliteyi artırdı", "Yalnız amonyağı düşürdü", "Böbrek yetmezliği yaptı"], ans: 1,
      exp: "IV LOLA eklenmesi 5. günde HE derecesinde düşüş, iyileşme süresinde kısalma ve 28 günlük ölüm oranında azalma sağlamıştır." },
    { id: "he16", card: "hepatik-ens", stem: "Tıbbi tedaviye dirençli HE'de büyük spontan portosistemik şantın embolizasyonu hangi hastada uygundur?",
      opts: ["MELD >25", "Yeterli karaciğer kütlesi olan, MELD <11,6 hasta", "Herkes", "Asitli tüm hastalar", "Varis kanaması olan"], ans: 1,
      exp: "Büyük (>8 mm) şantların embolizasyonu dirençli HE'de önerilir; yeniden yönlenen portal akışı karşılayacak karaciğer kütlesi gerektiğinden MELD <11,6 hastalara saklanır." },
    { id: "he17", card: "hepatik-ens", stem: "Sirozlu konfüze hastada HE'yi taklit edebilecek ve dışlanması gereken durum olmayan hangisidir?",
      opts: ["Kafa içi kanama", "Hiponatremi", "Alkol intoksikasyonu", "Psikiyatrik hastalık", "Hafif splenomegali"], ans: 4,
      exp: "Alkol, kafa içi kanama, hiponatremi ve eşlik eden psikiyatrik hastalık bilinç değişikliğine katkıda bulunur ve önce dışlanmalıdır." },
    { id: "he18", card: "hepatik-ens", stem: "Akut-on-kronik karaciğer yetmezliği zemininde gelişen HE için hangisi doğrudur?",
      opts: ["İzole HE'ye göre daha iyi prognoz", "Genç, aktif içicilerde; enfeksiyon veya hiponatremi tetikli; yoğun inflamasyon ve kötü prognoz", "Yalnız yaşlılarda", "Organ yetmezliği nadir", "Tetikleyici yok"], ans: 1,
      exp: "ACLF ile ilişkili HE daha genç sirozlularda, enfeksiyon, aktif alkol veya hiponatremi tetikli, abartılı inflamasyonla gelişir ve izole HE'den çok daha kötü seyreder." },
    { id: "he19", card: "hepatik-ens", stem: "Gizli HE tanısında EEG için hangisi doğrudur?",
      opts: ["Altın standarttır", "Nispeten duyarsızdır; ileri HE'de üç fazlı dalgalar görülebilir", "Her hastada zorunludur", "Amonyakla birebir korelasyon gösterir", "Normal EEG HE'yi dışlar"], ans: 1,
      exp: "EEG minimal/gizli HE için nispeten duyarsız bir testtir; ileri HE'de üç fazlı dalgalar görülebilir." },
    { id: "he20", card: "hepatik-ens", stem: "HE'nin kesin tedavisi hangisidir?",
      opts: ["Rifaksimin", "Laktuloz", "Karaciğer nakli", "TIPS", "LOLA"], ans: 2,
      exp: "Karaciğer nakli HE için nihai tedavidir; tek bir açık HE atağı bile nakil sevki gerektirir." }
  ]
});

  // 33-txa.js
T({
  card: {
    id: "txa",
    title: "Acil serviste traneksamik asit (TXA)",
    cat: "resus",
    src: "TXA",
    checked: "22 Aralık 2026",
    tags: "traneksamik asit txa antifibrinolitik crash-2 crash-3 halt-it travma kafa travması gis kanama hemoptizi epistaksis nebulize intraserebral kanama sak",
    lead: "TXA her kanamaya verilmez. Kanayan ya da kanama riski yüksek travmada erken verilir; GİS kanamada, nontravmatik intraserebral kanamada ve SAK'ta verilmez. Doz: 1 g IV bolus, ardından 8 saatte 1 g.",
    sections: [
      { h: "Doz ve mekanizma", items: [
        "Plazminojen aktivasyonunu inhibe eden antifibrinolitik; teorik olarak trombozu kolaylaştırır.",
        "<b>Doz:</b> 1 g IV bolus + 1 g/8 saat IV infüzyon."
      ]},
      { h: "Verilir", items: [
        "<b>Travma:</b> kanayan ya da kanama riski yüksek multitravmada erken dönemde (güçlü). CRASH-2: mortalite %14,5'e karşı %16, fark kanamaya bağlı ölümlerden; vasküler oklüzif olay artışı yok. Hedef tüm travmalılar değil, ölümün kanamadan olabileceği hastalar.",
        "<b>Travmatik beyin hasarı:</b> GKS 9-12 (orta) ve kafa içi kanaması olan GKS 13-15 (hafif) hastada önerilir.",
        "<b>Epistaksis:</b> lokal TXA önerilir; TXA'lı tampon 10 dakikada durma oranlarında anterior tampondan üstün bulunmuştur. En uygun lokal yöntem ve doz tartışmalıdır."
      ]},
      { h: "Düşünülebilir", items: [
        "<b>Ağır TBH (GKS <9):</b> düşünülebilir; CRASH-3'te 28 günlük mortalitede anlamlı fark yok.",
        "<b>Masif olmayan hemoptizi:</b> embolizasyon veya bronkoskopinin gecikeceği durumda. Nebulize ve IV yolun birbirine üstünlüğü yoktur (çalışmalar küçük, IV dozları standardın altında).",
        "<b>Masif hemoptizi:</b> yeterli kanıt yok."
      ]},
      { h: "Verilmez", items: [
        "<b>Akut üst ve alt GİS kanama:</b> HALT-IT (yaklaşık 12 bin hasta) kanamaya bağlı 5 günlük mortalitede fark yok (%4'e %4); venöz tromboemboli TXA grubunda arttı.",
        "<b>Kafa içi kanaması olmayan hafif TBH (GKS 13-15).</b>",
        "<b>Nontravmatik intraserebral kanama ve subaraknoid kanama.</b>"
      ]}
    ]
  },
  sorular: [
    { id: "tx1", card: "txa", stem: "Acil serviste TXA'nın önerilen standart dozu hangisidir?",
      opts: ["10 mg/kg tek doz", "1 g IV bolus, ardından 1 g/8 saat infüzyon", "2 g IV bolus tek doz", "500 mg oral", "1 g/24 saat infüzyon"], ans: 1,
      exp: "Rehberde önerilen doz 1 g IV bolus ve ardından 8 saatte 1 g IV infüzyondur." },
    { id: "tx2", card: "txa", stem: "Siroz zemininde varis kanaması düşünülen hipotansif hastada TXA için öneri hangisidir?",
      opts: ["Önerilir", "Akut üst ve alt GİS kanamada önerilmez", "Yalnız alt GİS'te önerilir", "Yüksek dozda önerilir", "Endoskopiden sonra önerilir"], ans: 1,
      exp: "HALT-IT'te TXA kanamaya bağlı mortaliteyi ve tekrar kanamayı azaltmadı, venöz tromboemboliyi artırdı; akut üst ve alt GİS kanamada önerilmez." },
    { id: "tx3", card: "txa", stem: "HALT-IT çalışmasında TXA grubunda plaseboya göre anlamlı artan olay hangisidir?",
      opts: ["Arteriyel tromboemboli", "Venöz tromboemboli", "Kanamaya bağlı ölüm", "Tekrar kanama", "Böbrek yetmezliği"], ans: 1,
      exp: "Arteriyel olaylar benzerken venöz tromboembolik olaylar TXA grubunda anlamlı yüksekti." },
    { id: "tx4", card: "txa", stem: "Motosiklet kazası, KB 80/50, pelvis kırığı ve aktif kanama. TXA için doğru yaklaşım hangisidir?",
      opts: ["Verilmez", "Erken dönemde verilir", "Yalnız kafa travması varsa", "24 saat sonra", "Yalnız cerrahiden sonra"], ans: 1,
      exp: "Kanamalı veya kanama riski yüksek multitravmada erken dönemde TXA önerilir; CRASH-2'de kanamaya bağlı ölümler azaldı." },
    { id: "tx5", card: "txa", stem: "CRASH-2'de 28 günlük mortalite TXA ve plasebo gruplarında ne bulunmuştur?",
      opts: ["%5 ve %10", "%14,5 ve %16", "%25 ve %25", "%30 ve %20", "Fark yok, %16 ve %16"], ans: 1,
      exp: "TXA grubunda %14,5, plasebo grubunda %16 ölüm görüldü; fark TXA lehine anlamlıydı ve kanamaya bağlı ölümlerdeki azalmadan kaynaklandı." },
    { id: "tx6", card: "txa", stem: "Düşme sonrası GKS 14, BT'de küçük subdural hematom. TXA için öneri hangisidir?",
      opts: ["Önerilmez", "Önerilir", "Yalnız GKS düşerse", "Kontrendikedir", "Yalnız antikoagülan kullanıyorsa"], ans: 1,
      exp: "Herhangi bir kafa içi kanaması olan hafif TBH (GKS 13-15) hastasında TXA önerilir (orta kanıt)." },
    { id: "tx7", card: "txa", stem: "Düşme sonrası GKS 15, BT normal. TXA için öneri hangisidir?",
      opts: ["Önerilir", "Önerilmez", "Düşünülebilir", "Yalnız yaşlıda", "Yalnız kusma varsa"], ans: 1,
      exp: "Kafa içi kanaması olmayan hafif TBH'de (GKS 13-15) TXA önerilmez." },
    { id: "tx8", card: "txa", stem: "Orta şiddette TBH'de (GKS 9-12) TXA için öneri hangisidir?",
      opts: ["Önerilmez", "Önerilir", "Kontrendikedir", "Yalnız BT'de kanama yoksa", "Yalnız 12 saat sonra"], ans: 1,
      exp: "GKS 9-12 olan orta TBH'de TXA önerilir (orta kanıt)." },
    { id: "tx9", card: "txa", stem: "Ağır TBH'de (GKS <9) CRASH-3 sonucu ve rehber önerisi hangisidir?",
      opts: ["Mortalite azaldı; güçlü öneri", "28 günlük mortalitede anlamlı fark yok; düşünülebilir", "Mortalite arttı; karşıt öneri", "Tromboz arttı; kontrendike", "Çalışılmadı"], ans: 1,
      exp: "CRASH-3'te birincil sonlanım olan 28 günlük mortalitede fark yoktu; rehber ağır TBH'de TXA'nın düşünülebileceğini söyler." },
    { id: "tx10", card: "txa", stem: "Ani baş ağrısı ve BT'de subaraknoid kanama; anevrizma tedavisi bekleniyor. TXA için öneri hangisidir?",
      opts: ["Önerilir", "Nontravmatik SAK'ta önerilmez", "Yalnız ilk 3 saatte", "Nebulize verilir", "Yüksek dozda önerilir"], ans: 1,
      exp: "Nontravmatik subaraknoid kanamada TXA önerilmez." },
    { id: "tx11", card: "txa", stem: "Hipertansif spontan intraserebral kanamada TXA için öneri hangisidir?",
      opts: ["Önerilir", "Önerilmez", "Düşünülebilir", "Yalnız antikoagülan kullanıyorsa", "Yalnız ventriküle açılmışsa"], ans: 1,
      exp: "Nontravmatik intraserebral hemorajide TXA önerilmez." },
    { id: "tx12", card: "txa", stem: "Masif olmayan hemoptizide bronşiyal arter embolizasyonu birkaç saat gecikecek. TXA için yaklaşım hangisidir?",
      opts: ["Kontrendikedir", "Düşünülebilir", "Güçlü öneri", "Yalnız masif hemoptizide", "Yalnız oral"], ans: 1,
      exp: "Non-masif hemoptizide embolizasyon veya bronkoskopi gibi girişimlerin gecikeceği vakalarda TXA düşünülebilir." },
    { id: "tx13", card: "txa", stem: "Masif hemoptizide TXA için rehber görüşü hangisidir?",
      opts: ["Güçlü öneri", "Yeterli kanıt yok", "Karşıt öneri", "Nebulize zorunlu", "IV zorunlu"], ans: 1,
      exp: "Masif hemoptizide TXA tedavisi için yeterli kanıt yoktur." },
    { id: "tx14", card: "txa", stem: "Hemoptizide nebulize ve IV TXA karşılaştırmasında rehberin tutumu hangisidir?",
      opts: ["Nebulize üstündür, tercih edilir", "Birbirine üstünlüğü yoktur; yol önerisi yapılmaz", "IV üstündür", "İkisi birlikte verilir", "Nebulize kontrendikedir"], ans: 1,
      exp: "Nebulize yol küçük çalışmalarda üstün görünse de örneklem küçük ve IV dozları standardın altında olduğundan panel yol önerisi yapmaz; birbirine üstünlükleri yoktur." },
    { id: "tx15", card: "txa", stem: "Anterior epistaksiste TXA için öneri hangisidir?",
      opts: ["IV TXA önerilir", "Lokal TXA önerilir", "TXA kontrendikedir", "Yalnız posterior kanamada", "Yalnız oral"], ans: 1,
      exp: "Epistakside lokal TXA önerilir; TXA'lı tamponla 10 dakikada kanamanın durma oranı anterior tampondan yüksek bulunmuştur." },
    { id: "tx16", card: "txa", stem: "TXA'nın travmada hedeflenmesi gereken hasta grubu için panelin vurgusu hangisidir?",
      opts: ["Tüm travma hastaları", "Ölümün kanamaya bağlı olabileceğinden endişe edilen, kanayan veya hemorajik şok riski olan hastalar", "Yalnız kafa travmalılar", "Yalnız çocuklar", "Yalnız penetran travma"], ans: 1,
      exp: "Çalışmaların popülasyonu hemorajik şokta veya şok riskinde olan hastalardır; TXA tüm multitravmalara değil, mortalitesi kanama kaynaklı olabilecek hastalara verilir." },
    { id: "tx17", card: "txa", stem: "TXA'nın etki mekanizması hangisidir?",
      opts: ["Trombin inhibisyonu", "Plazminojen aktivasyonunun inhibisyonu (antifibrinolitik)", "Faktör Xa inhibisyonu", "Trombosit aktivasyonu", "Vitamin K antagonizması"], ans: 1,
      exp: "TXA plazminojen inhibisyonu yapan antifibrinolitik bir ilaçtır." },
    { id: "tx18", card: "txa", stem: "Travma hastalarında CRASH-2 ve PATCH verileriyle yapılan meta-analizde vasküler oklüzif olaylar için sonuç hangisidir?",
      opts: ["Belirgin artış", "Artış yok", "Yalnız inme arttı", "Yalnız MI arttı", "Değerlendirilmedi"], ans: 1,
      exp: "PATCH ve CRASH-2 meta-analizinde TXA plaseboya göre vasküler oklüzif olay sıklığını artırmadı." },
    { id: "tx19", card: "txa", stem: "Aşağıdakilerden hangisinde TXA önerilir?",
      opts: ["Akut alt GİS kanama", "Spontan intraserebral kanama", "Kafa içi kanaması olmayan GKS 15 kafa travması", "Kanayan multitravma", "Anevrizmal SAK"], ans: 3,
      exp: "Kanamalı veya kanama riski yüksek multitravmada erken TXA önerilir; diğerlerinde önerilmez." },
    { id: "tx20", card: "txa", stem: "Yüksekten düşme; GKS 11, BT'de kontüzyon, ayrıca dalak laserasyonu ve hipotansiyon var. TXA için en doğru karar hangisidir?",
      opts: ["Verilmez, kafa içi kanama var", "Verilir; hem kanayan multitravma hem orta TBH endikasyonu var", "Yalnız cerrahiden sonra", "Yalnız nebulize", "Yalnız GKS 13 üzerindeyse"], ans: 1,
      exp: "Kanayan multitravma (erken TXA önerilir) ve GKS 9-12 orta TBH (önerilir) birlikte olduğundan 1 g bolus + 1 g/8 saat verilir." }
  ]
});

  // 34-oksijen.js
T({
  card: {
    id: "oksijen",
    title: "Oksijen tedavisi ve NIV",
    cat: "havayolu",
    src: "OKSIJEN",
    checked: "22 Aralık 2026",
    tags: "oksijen tedavisi hedef satürasyon nazal kanül venturi rezervuarlı maske NRB HFNC yüksek akım NIV CPAP BiPAP hiperoksemi haldane hiperkapni KOAH PIFR trakeostomi",
    lead: "Oksijen bir ilaçtır: endikasyonu, hedefi ve dozu olmalı. Çoğu akut hastada hedef SpO2 %94-98, hiperkapni riskinde %88-92. Normoksemik hastaya rutin oksijen yok; kötüleşen hastada yalnız akımı artırma, ventilasyon desteğini değerlendir.",
    sections: [
      { h: "Hedefler", items: [
        "<b>%94-98:</b> çoğu akut hipoksemik hasta.",
        "<b>%88-92:</b> KOAH, obezite hipoventilasyonu, nöromüsküler veya göğüs duvarı hastalığı; kan gazı beklenirken.",
        "<b>Yüksek konsantrasyon:</b> preoksijenizasyon, kardiyak arrest (ROSC sonrası hızla titre), CO zehirlenmesi (pulse oksimetri yanıltıcı normal).",
        "Normoksemik AKS veya inme hastasına alışkanlıkla oksijen verilmez; hipoksemisiz dispne oksijen endikasyonu değildir.",
        "Hiperoksemi: sistemik ve koroner vazokonstriksiyon, absorpsiyon atelektazisi, oksijen toksisitesi. SpO2 %100 iken PaO2 bilinemez; hedefe ulaşınca FiO2 azaltılır."
      ]},
      { h: "Oksijen kaynaklı hiperkapni", items: [
        "Mekanizma yalnız 'hipoksik dürtünün kaybı' değildir: yüksek FiO2 hipoksik pulmoner vazokonstriksiyonu kaldırır, V/Q uyumsuzluğu artar; <b>Haldane etkisi</b> ile oksijenlenmiş Hb'nin CO2 taşıma kapasitesi azalır.",
        "Yönetim: oksijeni ani kesme; %88-92'ye kontrollü titre et, kan gazı al. Asidozlu hiperkapnik yetmezlik sürüyorsa BiPAP."
      ]},
      { h: "Cihazlar", items: [
        "<b>Nazal kanül:</b> 1-6 L/dk, FiO2 yaklaşık %24-40, değişken; stabil, hafif hipoksemik hasta.",
        "<b>Basit maske:</b> 5-10 L/dk, FiO2 %35-60; 5 L/dk altında CO2 geri solunması.",
        "<b>Venturi:</b> sabit performanslı, adaptöre göre %24-60; gücü yüksek oksijen değil, öngörülebilir FiO2. Hiperkapni riskinde ideal.",
        "<b>Rezervuarlı maske (NRB):</b> 10-15 L/dk, balon inspiryumda çökmemeli; kritik hipoksemi ve preoksijenizasyonda ilk seçenek ama %100 garantisi yok.",
        "Düşük akımlı sistemlerde hastanın inspiratuvar akım hızı (PIFR) cihaz akımını aşarsa oda havası çekilir, gerçek FiO2 düşer.",
        "<b>HFNC:</b> ısıtılmış nemli gaz, 60 L/dk'ya kadar, FiO2 %21-100; PIFR'yi karşılar, ölü boşluğu yıkar, küçük PEEP. Konvansiyonel oksijenle hedefe ulaşamayan hipoksemik yetmezlikte; entübasyonu geciktirmemeli.",
        "Nebülizatör oksijen cihazı değildir (6-8 L/dk); hiperkapni riskinde hava ile nebül + ayrı kontrollü oksijen.",
        "Kısa süreli standart oksijende rutin nemlendirme gerekmez; HFNC ve yapay havayolunda gerekir.",
        "<b>Trakeostomi:</b> oksijen doğrudan stomaya; trakeostomi maskesi veya T-parça. Aspirasyon, kanül açıklığı ve stoma kontrolü oksijen kadar önemlidir."
      ]},
      { h: "NIV", items: [
        "<b>CPAP:</b> tek basınç; alveol açılımı ve oksijenasyon. Klasik kullanım kardiyojenik akciğer ödemi; hiperkapniyi BiPAP kadar düzeltmez.",
        "<b>BiPAP:</b> IPAP-EPAP farkı basınç desteğidir, tidal volüm ve alveoler ventilasyonu artırıp PaCO2'yi düşürür. En güçlü endikasyon KOAH alevlenmesi + akut respiratuvar asidoz (pH ≤7,35, PaCO2 >45).",
        "Pozitif intratorasik basınç venöz dönüşü ve LV ardyükünü azaltır: kardiyojenik ödemde CPAP veya BiPAP (şok yoksa).",
        "Astımda rutin değil; seçilmiş, yakın izlenen hastada deneme.",
        "<b>NIV yapılmaz:</b> arrest, havayolunu koruyamama, sekresyonu temizleyememe, aktif kusma, ağır bilinç bozukluğu veya kontrolsüz ajitasyon, yüz travması veya maske uyumsuzluğu, belirgin hemodinamik instabilite veya ciddi aritmi.",
        "Her başlangıçta başarısızlık kriteri ve entübasyon planı hazır olmalı; kötüleşen pH, solunum işi, mental durum veya hemodinami NIV başarısızlığıdır."
      ]},
      { h: "Uzun süreli oksijen", items: [
        "Akut hastalıkta tek düşük SpO2 ile ev oksijeni kararı verilmez; karar tedavi optimize edildikten sonra stabil kronik hipoksemiye göre.",
        "Klasik eşik: oda havasında PaO2 ≤55 mmHg veya SpO2 ≤%88."
      ]}
    ]
  },
  sorular: [
    { id: "ok1", card: "oksijen", stem: "KOAH öyküsü olan dispneik hastada kan gazı beklenirken hedef SpO2 hangisidir?",
      opts: ["%100", "%94-98", "%88-92", "%80-85", "%96 üzeri"], ans: 2,
      exp: "Hiperkapni riski olan hastalarda (KOAH, obezite hipoventilasyonu, nöromüsküler hastalık) hedef %88-92'dir ve kan gazı alınır." },
    { id: "ok2", card: "oksijen", stem: "KOAH hastasında yüksek oksijenle PaCO2 artışının ana mekanizmaları hangisidir?",
      opts: ["Yalnız hipoksik solunum dürtüsünün kaybı", "Hipoksik pulmoner vazokonstriksiyonun kalkmasıyla V/Q bozulması ve Haldane etkisi", "Bronkospazm", "Metabolik alkaloz", "Diyafram yorgunluğu"], ans: 1,
      exp: "Yüksek FiO2 hipoksik pulmoner vazokonstriksiyonu azaltıp V/Q uyumsuzluğunu artırır; Haldane etkisiyle oksijenlenmiş Hb daha az CO2 taşır. 'Hipoksik dürtü kaybı' aşırı basitleştirmedir." },
    { id: "ok3", card: "oksijen", stem: "Yüksek oksijen alan KOAH hastasında PaCO2 yükselmiş. İlk yapılması gereken hangisidir?",
      opts: ["Oksijeni hemen kesmek", "Oksijeni %88-92 hedefine kontrollü titre etmek ve kan gazı almak; asidoz sürerse BiPAP", "Bikarbonat vermek", "Akımı artırmak", "Sedasyon"], ans: 1,
      exp: "Oksijen ani kesilmez; %88-92'ye kontrollü titre edilir, kan gazı alınır. Asidozlu hiperkapnik yetmezlik sürerse BiPAP." },
    { id: "ok4", card: "oksijen", stem: "SpO2 %97 olan, göğüs ağrılı STEMI hastasına oksijen için doğru yaklaşım hangisidir?",
      opts: ["Rutin 4 L/dk nazal kanül", "Normoksemik hastada rutin oksijen verilmez", "Rezervuarlı maske", "HFNC", "CPAP"], ans: 1,
      exp: "Normoksemik AKS veya inme hastasına sadece alışkanlıkla oksijen verilmez; hiperoksemi koroner vazokonstriksiyon yapabilir." },
    { id: "ok5", card: "oksijen", stem: "Takipneik hastaya 6 L/dk nazal kanülle oksijen veriliyor ama satürasyon yükselmiyor. Açıklama hangisidir?",
      opts: ["Cihaz bozuk", "Hastanın inspiratuvar akım hızı cihaz akımını aşınca oda havası çekilir, gerçek FiO2 düşer", "Oksijen fazla", "Haldane etkisi", "Nemlendirme eksik"], ans: 1,
      exp: "Düşük akımlı sistemlerde FiO2 sabit değildir; PIFR toplam gaz akımını aşarsa oda havası karışır. İhtiyaç arttıkça Venturi, NRB, HFNC veya ventilasyon desteğine geçilir." },
    { id: "ok6", card: "oksijen", stem: "Hiperkapni riski olan hastada öngörülebilir, kontrollü FiO2 için en uygun cihaz hangisidir?",
      opts: ["Basit yüz maskesi", "Venturi maske", "Rezervuarlı maske", "Nazal kanül 6 L/dk", "Nebülizatör"], ans: 1,
      exp: "Venturi sabit performanslı bir sistemdir; gücü yüksek oksijen değil, öngörülebilir FiO2'dir. Hiperkapni riskinde en değerli kullanımıdır." },
    { id: "ok7", card: "oksijen", stem: "Basit yüz maskesinde akımın 5 L/dk altına düşürülmemesinin nedeni hangisidir?",
      opts: ["FiO2 %100 olur", "CO2 geri solunması riski", "Maske ısınır", "Nem azalır", "Gürültü"], ans: 1,
      exp: "Basit maske 5-10 L/dk ile kullanılır; 5 L/dk'nın altında maskede biriken CO2 geri solunur." },
    { id: "ok8", card: "oksijen", stem: "Rezervuarlı maskeyle 15 L/dk oksijene rağmen hedef satürasyona ulaşılamıyor. Sonraki adım hangisidir?",
      opts: ["Akımı 25 L/dk'ya çıkarmak", "HFNC, NIV veya entübasyonu değerlendirmek", "Nazal kanül eklemek", "Beklemek", "Nebülizatöre geçmek"], ans: 1,
      exp: "NRB ile hedefe ulaşılamıyorsa yalnız akımı artırmaya devam edilmez; HFNC, NIV veya entübasyon değerlendirilir." },
    { id: "ok9", card: "oksijen", stem: "HFNC'nin konvansiyonel oksijene üstünlüğünü açıklamayan hangisidir?",
      opts: ["Hastanın inspiratuvar akımını karşılayıp FiO2'yi stabilleştirmesi", "Nazofaringeal ölü boşluğu yıkaması", "Küçük PEEP etkisi", "Isıtılmış nemli gazla konfor", "Güvenilir yüksek tidal volüm ve CO2 temizliği sağlayan basınç desteği vermesi"], ans: 4,
      exp: "HFNC PIFR'yi karşılar, ölü boşluğu yıkar ve küçük PEEP sağlar; basınç desteğiyle tidal volümü artıran BiPAP'tır." },
    { id: "ok10", card: "oksijen", stem: "KOAH alevlenmesi; pH 7,28, PaCO2 68, bilinci açık ve koopere. Tercih edilecek destek hangisidir?",
      opts: ["CPAP", "BiPAP", "Rezervuarlı maske", "HFNC tek başına", "Hemen entübasyon"], ans: 1,
      exp: "KOAH alevlenmesi + akut respiratuvar asidoz (pH ≤7,35, PaCO2 >45) BiPAP'ın en güçlü endikasyonudur; IPAP-EPAP farkı ventilasyonu artırıp PaCO2'yi düşürür." },
    { id: "ok11", card: "oksijen", stem: "CPAP'ın hiperkapniyi BiPAP kadar düzeltememesinin nedeni hangisidir?",
      opts: ["PEEP sağlamaz", "İnspiratuvar basınç desteği sağlamaz", "Oksijen veremez", "Maske uyumsuz", "Venöz dönüşü artırır"], ans: 1,
      exp: "CPAP tek ve sürekli basınçtır; alveol açılımı ve oksijenasyon sağlar ama inspiratuvar basınç desteği vermez." },
    { id: "ok12", card: "oksijen", stem: "Akut kardiyojenik akciğer ödeminde pozitif basınçlı ventilasyonun hemodinamik yararı hangisidir?",
      opts: ["Venöz dönüşü ve sol ventrikül ardyükünü azaltması", "Kalp hızını artırması", "Sistemik direnci artırması", "Preload artırması", "Kontraktiliteyi doğrudan artırması"], ans: 0,
      exp: "Pozitif intratorasik basınç venöz dönüşü ve LV ardyükünü azaltır; şok yoksa CPAP veya BiPAP kullanılır." },
    { id: "ok13", card: "oksijen", stem: "NIV için kontrendikasyon olmayan hangisidir?",
      opts: ["Aktif kusma", "Havayolunu koruyamama", "Belirgin hemodinamik instabilite", "Yüz travması", "Bilinci açık, koopere KOAH hastasında hiperkapni"], ans: 4,
      exp: "Arrest, havayolunu koruyamama, sekresyon temizleyememe, kusma, ağır bilinç bozukluğu, yüz travması ve instabilite NIV'i engeller; koopere hiperkapnik KOAH klasik endikasyondur." },
    { id: "ok14", card: "oksijen", stem: "CO zehirlenmesinde oksijen tedavisiyle ilgili hangisi doğrudur?",
      opts: ["SpO2 normalse oksijen gerekmez", "Pulse oksimetri yanıltıcı normal görünebilir; yüksek konsantrasyon oksijen verilir", "Hedef %88-92", "Nazal kanül yeterli", "Oksijen kontrendike"], ans: 1,
      exp: "CO zehirlenmesinde pulse oksimetri normal görünebilir; SpO2'ye güvenilmez, yüksek konsantrasyonda oksijen verilir." },
    { id: "ok15", card: "oksijen", stem: "Hiperkapni riskli astım-KOAH hastasına salbutamol nebülü verilecek. Önerilen uygulama hangisidir?",
      opts: ["8 L/dk oksijenle nebül", "Mümkünse hava ile nebül ve ayrı kontrollü oksijen", "Nebül kontrendike", "Rezervuarlı maske ile nebül", "Oksijeni kesip nebül"], ans: 1,
      exp: "Nebülizatör güvenilir oksijen cihazı değildir ve oksijenle 6-8 L/dk kullanır; hiperkapni riskinde hava ile nebül + ayrı kontrollü oksijen tercih edilir." },
    { id: "ok16", card: "oksijen", stem: "Trakeostomili hipoksemik hastada oksijen nasıl verilir ve öncelikle ne kontrol edilir?",
      opts: ["Yüz maskesiyle; kanül önemsiz", "Doğrudan stomaya (trakeostomi maskesi veya T-parça); sekresyon, kanül açıklığı ve stoma değerlendirilir", "Nazal kanülle", "Yalnız NIV ile", "Transtrakeal kronik oksijenle"], ans: 1,
      exp: "Oksijen yüz veya nazal yoldan değil, doğrudan trakeostomi açıklığına verilir; aspirasyon ve kanül açıklığı oksijen kadar önemlidir. Transtrakeal oksijen akut cihaz değildir." },
    { id: "ok17", card: "oksijen", stem: "Acilde kısa süreli nazal kanül oksijeninde nemlendirme için doğru ifade hangisidir?",
      opts: ["Her zaman gereklidir", "Çoğu hastada rutin gerekmez; HFNC ve yapay havayolunda gerekir", "Hiçbir durumda gerekmez", "Yalnız çocuklarda", "Yalnız düşük akımda"], ans: 1,
      exp: "Kısa süreli düşük-orta akımda rutin nemlendirme gerekmez; HFNC'de her zaman ısıtılmış-nemli gaz, trakeostomi ve yapay havayolunda nemlendirme gerekir." },
    { id: "ok18", card: "oksijen", stem: "Pnömoniyle yatan hastada taburculukta SpO2 %89. Ev oksijeni kararı için doğru yaklaşım hangisidir?",
      opts: ["Kalıcı ev oksijeni reçete edilir", "Akut hastalıkta tek düşük değerle karar verilmez; tedavi sonrası stabil dönemde yeniden değerlendirilir", "Oksijen gerekmez, takip yok", "Noktürnal oksijen otomatik verilir", "HFNC evde başlanır"], ans: 1,
      exp: "Uzun süreli oksijen kararı stabil kronik hipoksemiye dayanır; akut dönemde tek düşük SpO2 ile verilmez. Klasik eşik oda havasında PaO2 ≤55 mmHg veya SpO2 ≤%88." },
    { id: "ok19", card: "oksijen", stem: "Akut hipoksemik solunum yetmezliğinde HFNC başlandı; 1 saat sonra solunum sayısı ve işi artıyor, bilinç bulanıklaşıyor. Doğru karar hangisidir?",
      opts: ["Akımı artırıp beklemek", "Entübasyonu geciktirmemek", "Nazal kanüle dönmek", "Sedasyon vermek", "Venturi eklemek"], ans: 1,
      exp: "HFNC başladıktan sonra erken yeniden değerlendirilir; kötüleşen hastada HFNC entübasyonu geciktirmemelidir." },
    { id: "ok20", card: "oksijen", stem: "SpO2 %100 olan hastada hiperoksemiyle ilgili hangisi doğrudur?",
      opts: ["PaO2 normaldir", "PaO2'nin ne kadar yüksek olduğu bilinemez; hedefe ulaşınca FiO2 azaltılır", "Ek FiO2 artışı fayda sağlar", "Absorpsiyon atelektazisi olmaz", "Koroner akımı artırır"], ans: 1,
      exp: "Pulse oksimetri üst sınırı göstermez; PaO2 için AKG gerekir. Hiperoksemi vazokonstriksiyon ve absorpsiyon atelektazisi yapar; hedefe ulaşınca FiO2 azaltılır." }
  ]
});

  // 35-aort-ek.js
T({
  extra: [
    { card: "aort", sections: [
      { h: "Arka plan ve kanıt", items: [
        "Akut aort sendromu: diseksiyon, intramural hematom, penetran aort ülseri, rüptür; IMH ve PAU diseksiyona ilerleyebilir.",
        "Tedavisiz çıkan aort diseksiyonunda mortalite saatte %1-2. Nadir: 100.000'de 2-4.",
        "'Yırtılır' ağrının negatif olabilirlik oranı 0,41-1,26: yokluğu dışlamaz. Kanada verisinde kaçırma oranı %12,5.",
        "Tanıda tercih BTA; yapılamıyorsa MR veya TEE. Akciğer grafisi yeterince duyarlı ve özgül değildir; POCUS grafiden özgüldür ama duyarlılığı yetersizdir.",
        "Acilde çekilen aort BTA'larının yalnız %2-3'ü pozitiftir: aşırı tetkik riski.",
        "ADD-RS'e göre prevalans: 0 puanda %2,7, 1 puanda %9, >1 puanda %39.",
        "ADD-RS ≤1 + D-dimer <500: başarısızlık oranı %0,3, negatif olabilirlik oranı 0,02; düşük riskli 6 hastadan 1'i görüntülemeden kurtulur.",
        "ADD-RS >1 iken D-dimer negatif olsa da başarısızlık %4,4: yüksek riskte D-dimer ile dışlama yapılmaz.",
        "ADD-RS ≤1 + FoCUS negatif + D-dimer negatif stratejide duyarlılık %100. Doğrudan bulguyu görmede kardiyolog %70, diğer hekimler %41: eğitim önemlidir.",
        "Rehber çocuk ve gebeleri kapsamaz; yaşa göre D-dimer eşiği henüz önerilmez."
      ]}
    ]}
  ],
  sorular: [
    { id: "ao8", card: "aort", stem: "Tedavi edilmeyen akut tip A (çıkan aort) diseksiyonunda tahmini mortalite artışı hangisidir?",
      opts: ["Günde %1", "Saatte %1-2", "Haftada %5", "Ayda %10", "Değişmez"], ans: 1,
      exp: "Uygun tedavi verilmezse çıkan aort diseksiyonunda mortalite saatte %1-2 olarak tahmin edilir." },
    { id: "ao9", card: "aort", stem: "'Yırtılır' tarzda ağrının olmaması aort diseksiyonu olasılığını nasıl etkiler?",
      opts: ["Tanıyı dışlar", "Anlamlı biçimde dışlamaz; negatif olabilirlik oranı 0,41-1,26", "Olasılığı sıfıra indirir", "Tip B'yi dışlar", "D-dimer gereksizleşir"], ans: 1,
      exp: "Yırtılır ağrı az görülür ve negatif olabilirlik oranı 0,41-1,26 arasındadır; yokluğu tanıyı dışlamaz." },
    { id: "ao10", card: "aort", stem: "Aort diseksiyonu tanısında tercih edilen görüntüleme ve BTA yapılamıyorsa alternatifler hangisidir?",
      opts: ["Akciğer grafisi; USG", "BT anjiyografi; MR veya TEE", "POCUS; akciğer grafisi", "Kontrastsız BT; EKG", "D-dimer; troponin"], ans: 1,
      exp: "Tanıda tercih BTA'dır; yapılamıyorsa MR ve TEE doğru ve makul alternatiflerdir. Akciğer grafisi yeterince duyarlı ve özgül değildir." },
    { id: "ao11", card: "aort", stem: "Aort diseksiyonunda yatak başı POCUS'un tanısal özelliği hangisidir?",
      opts: ["Duyarlılığı yüksek, dışlama için yeterli", "Grafiden daha özgül ama duyarlılığı yetersiz", "Hem duyarlı hem özgül, BTA'nın yerini alır", "Hiç yararlı değil", "Yalnız tip B'yi gösterir"], ans: 1,
      exp: "POCUS akciğer grafisinden daha özgüldür ama duyarlılığı diseksiyonu dışlamak için yetersizdir; doğrudan bulgu görülürse doğrudan ileri görüntülemeye gidilir." },
    { id: "ao12", card: "aort", stem: "ADD-RS 2 olan hastada D-dimer 380 ng/mL FEU. Doğru karar hangisidir?",
      opts: ["Diseksiyon dışlanır", "Yüksek riskte D-dimerle dışlama yapılmaz; BT anjiyografi", "6 saat sonra D-dimer tekrarı", "POCUS normalse taburcu", "Yalnız akciğer grafisi"], ans: 1,
      exp: "ADD-RS >1 iken D-dimer negatif olsa bile strateji başarısızlık oranı %4,4'tür; yüksek riskli hastaya doğrudan BTA yapılır." },
    { id: "ao13", card: "aort", stem: "ADD-RS ≤1 ve D-dimer <500 ng/mL FEU stratejisinin başarısızlık oranı ve negatif olabilirlik oranı hangisidir?",
      opts: ["%5 ve 0,5", "%0,3 ve 0,02", "%10 ve 0,2", "%0 ve 0", "%2 ve 0,1"], ans: 1,
      exp: "Sınıf II çok merkezli çalışmada ADD-RS ≤1 + negatif D-dimer stratejisinin başarısızlık oranı %0,3, negatif olabilirlik oranı 0,02 bulunmuştur." },
    { id: "ao14", card: "aort", stem: "ADD-RS 1 olan hastalarda akut aort sendromu prevalansı çalışmada yaklaşık ne kadardır?",
      opts: ["%0,1", "%2,7", "%9", "%39", "%60"], ans: 2,
      exp: "Prevalans ADD-RS 0'da %2,7, 1'de %9, >1'de %39'dur." },
    { id: "ao15", card: "aort", stem: "Acil serviste aort diseksiyonu için çekilen BT anjiyografilerin pozitiflik oranı yaklaşık ne kadardır ve bunun anlamı nedir?",
      opts: ["%50; yeterli tetkik", "%2-3; aşırı tetkik kaygısı ve risk sınıflamasına ihtiyaç", "%25; ideal", "%80; az tetkik", "%0,1; gereksiz"], ans: 1,
      exp: "Acil BTA'ların yalnız %2-3'ü pozitif çıkmaktadır; bu aşırı tetkik kaygısı doğurur ve ADD-RS + D-dimer gibi risk sınıflamasının gerekçesidir." },
    { id: "ao16", card: "aort", stem: "ADD-RS ≤1 + D-dimer negatif stratejisi düşük riskli hastaların ne kadarını ileri görüntülemeden kurtarır?",
      opts: ["Yarısını", "Yaklaşık 6'da 1'ini", "Hepsini", "100'de 1'ini", "Hiçbirini"], ans: 1,
      exp: "Düşük riskli hastalarda dışlama etkinliği %15,9'dur; yaklaşık 6 hastadan 1'i kesin görüntülemeden kurtulur." },
    { id: "ao17", card: "aort", stem: "Düşük riskli hastada FoCUS'ta doğrudan aort sendromu bulgusunu saptama duyarlılığı için hangisi doğrudur?",
      opts: ["Uygulayıcıdan bağımsızdır", "Kardiyologlarda yaklaşık %70, diğer hekimlerde %41; eğitim önemlidir", "Herkeste %100", "Acil hekimlerinde daha yüksektir", "Yalnız TEE ile yapılabilir"], ans: 1,
      exp: "Herhangi bir bulgu için duyarlılık benzerken doğrudan bulgularda kardiyologlarda %70, diğer hekimlerde %41,3 bulunmuştur; bu yüzden öneri eğitimli hekim için yapılmıştır." },
    { id: "ao18", card: "aort", stem: "ACEP 2025 aort diseksiyonu politikasının kapsamadığı hasta grubu hangisidir?",
      opts: ["65 yaş üstü", "Çocuklar ve gebeler", "Hipertansifler", "Marfan hastaları", "Kadınlar"], ans: 1,
      exp: "Politika acile başvuran erişkin, travma dışı torasik diseksiyon şüphesi için yazılmıştır; çocuk ve gebeler dışlanmıştır." },
    { id: "ao19", card: "aort", stem: "Akut aort sendromu spektrumunda diseksiyona ilerleyebilen lezyonlar hangileridir?",
      opts: ["Aort koarktasyonu ve anevrizma", "İntramural hematom ve penetran aort ülseri", "Aort stenozu ve yetmezliği", "Takayasu ve dev hücreli arterit", "Perikardit ve tamponad"], ans: 1,
      exp: "Akut aort sendromu diseksiyon, IMH, PAU ve rüptürü kapsar; IMH ve PAU diseksiyona ilerleyebilir." },
    { id: "ao20", card: "aort", stem: "ADD-RS ≤1 hastada FoCUS'ta hiçbir bulgu yok ve D-dimer negatif. Bu üçlü stratejinin çalışmadaki duyarlılığı hangisidir?",
      opts: ["%60", "%80", "%93,8", "%100", "Hesaplanmadı"], ans: 3,
      exp: "ADD-RS ≤1 + FoCUS negatif stratejisinin duyarlılığı %93,8 iken D-dimer eklenince %100'e ulaşmış, başarısızlık oranı 0 olmuştur." }
  ]
});

  // 36-gogus-ek.js
T({
  extra: [
    { card: "gogus-agrisi", sections: [
      { h: "Öykü ve klinik ipuçları", items: [
        "AMI hastalarının %22'sinde ağrı keskin-batıcı, %6'sında plöritiktir; düşük riskli ağrı özellikleri olanlarda bile %3-6 kısa dönem advers olay bildirilmiştir.",
        "Olabilirlik oranları (LR+): baskı hissi 1,3; önceki kardiyak ağrıya benzer 1,8; terleme 2,0; sol kola yayılım 2,3; eforla 2,4; iki kola yayılım 4,1; sağ kol-omuza yayılım 4,7.",
        "Nitrogliserine yanıt iskemi olasılığını artırır ama tanı kriteri olarak kullanılmaz; antiasitle geçen epigastrik ağrı 50 yaş üstünde MI olabilir.",
        "MI hastalarının yaklaşık üçte biri başvuruda ağrısızdır (kadınlarda daha sık) ve mortalitesi iki kat yüksektir. Atipik başvuru: kadın, diyabetik, yaşlı (>75 yaşta dispne, senkop, deliryum, açıklanamayan düşme), böbrek yetmezliği, psikiyatrik hastalık.",
        "Perikardit: oturup öne eğilmekle azalan, yatmakla artan ağrı; frotman en önemli bulgu; PR çökmesi özgül EKG bulgusu.",
        "Özofagus rüptürü: güçlü kusma sonrası ani keskin ağrı, toksik görünüm, pnömomediasten, cilt altı hava."
      ]},
      { h: "EKG, troponin ve skorlar", items: [
        "EKG ilk 10 dakikada; ilk EKG AMI'yi dışlamaz, ilk 2-3 saatteki seri EKG'ler duyarlılığı artırır. AMI'lerin yaklaşık yarısında ST yükselmesi, %20-30'unda ST çökmesi veya T negatifliği olur.",
        "Olası AKS hastalarının yalnız %5-15'i gerçek AKS çıkar.",
        "<b>HEART:</b> öykü, EKG, yaş (<45: 0, 45-64: 1, ≥65: 2), risk faktörü, troponin; 0-3 düşük (30 gün MACE %0,9-1,7), 4-6 orta (%12-16,6), 7-10 yüksek (%50-65).",
        "<b>EDACS:</b> yaş puanı (18-45 yaş +2 ...), erkek +6, bilinen KAH veya ≥3 risk faktörü +4 (yalnız 18-50 yaş), terleme +3, yayılım +5, inspirasyonla artan ağrı -4, palpasyonla ağrı -6. EDACS <16 + iskemik olmayan EKG + 0. ve 2. saat troponin negatif = EDACS-ADP ile erken taburculuk.",
        "Türkiye 2025 doğrulaması: EDACS tek başına NPV %95,8; EDACS-ADP NPV %99,0 ve hastaların yarısından fazlasını düşük riskli sınıflar.",
        "ESC 2023: hs-cTn 0/1 (tercih) veya 0/2 saat algoritması; troponin ve EKG negatif, ağrısı tekrarlamayan seçilmiş hastada BT koroner anjiyografi veya stres görüntüleme düşünülmelidir (IIa), rutin erken BT koroner anjiyografi önerilmez (III).",
        "Orta risk grubunda hs-cTn 3-6 saatte tekrarlanır; anlamlı artış yoksa ve yakın tarihli normal BT koroner anjiyografi, negatif stres testi veya düşük modifiye HEART varsa taburculuk.",
        "Düşük riskli hastaya acilden rutin ileri kardiyak test önerilmez. Takip: düşük risk 30 gün (mümkünse 14 gün) içinde, orta risk 7 gün içinde."
      ]},
      { h: "İleri testler", items: [
        "Egzersiz EKG: ≥1 mm yatay veya aşağı eğimli ST çökmesi pozitif; sol dal bloğu, pace ritmi, bazal ST-T değişikliği ve digoksinde yorumlanamaz.",
        "Egzersiz testinin kesin kontrendikasyonları: 2 gün içinde AMI, yüksek riskli kararsız angina, kontrolsüz aritmi, semptomatik ağır aort darlığı, kontrolsüz kalp yetmezliği, akut PE, miyokardit veya perikardit, aort diseksiyonu.",
        "BT koroner anjiyografinin NPV'si yaklaşık %99; AF ve ağır kalsifikasyon görüntüyü bozar."
      ]}
    ]}
  ],
  sorular: [
    { id: "ga8", card: "gogus-agrisi", stem: "Göğüs ağrısı özelliklerinden hangisi AKS için en yüksek pozitif olabilirlik oranına sahiptir?",
      opts: ["Baskı tarzı ağrı", "Terleme", "Sol kola yayılım", "Sağ kol ve omuza yayılım", "Eforla tetiklenme"], ans: 3,
      exp: "LR+ değerleri: baskı 1,3, terleme 2,0, sol kola yayılım 2,3, efor 2,4, iki kol 4,1, sağ kol-omuz 4,7." },
    { id: "ga9", card: "gogus-agrisi", stem: "Keskin, batıcı ve inspirasyonla artan ağrısı olan 58 yaşında diyabetik hasta. Hangisi doğrudur?",
      opts: ["Bu özellikler AKS'yi dışlar", "AMI'lerin %22'si keskin, %6'sı plöritik olabilir; tek başına dışlamaz", "Yalnız perikardittir", "Troponin gereksizdir", "Yalnız PE düşünülür"], ans: 1,
      exp: "AMI hastalarının %22'sinde ağrı keskin-batıcı, %6'sında plöritiktir; düşük riskli özellikler olsa da %3-6 advers olay bildirilmiştir." },
    { id: "ga10", card: "gogus-agrisi", stem: "Göğüs ağrısı dilaltı nitrogliserinle geçen hasta için doğru yorum hangisidir?",
      opts: ["İskemi kesinleşir", "İskemi olasılığını artırır ama tanı kriteri olarak kullanılmaz", "Özofagus spazmı kesinleşir", "Troponin gereksizdir", "Perikardit dışlanır"], ans: 1,
      exp: "Nitrogliserinle rahatlama iskemik olma ihtimalini artırır ancak zorunlu değildir ve tanısal kriter olarak kullanılmaz." },
    { id: "ga11", card: "gogus-agrisi", stem: "MI hastalarının başvuruda ağrısız olma oranı ve bu grubun özelliği hangisidir?",
      opts: ["%5; düşük mortalite", "Yaklaşık %33; kadınlarda daha sık ve mortalite iki kat", "%60; erkeklerde sık", "%1; önemsiz", "%15; gençlerde sık"], ans: 1,
      exp: "Büyük bir seride MI hastalarının %33'ünde başvuruda ağrı yoktu; ağrısız başvuru kadınlarda daha sık ve mortalite iki kat yüksek." },
    { id: "ga12", card: "gogus-agrisi", stem: "62 yaşında, ilk EKG'si normal, risk faktörü 2 olan, orta düzeyde şüpheli öyküsü ve normal troponini olan hastada HEART skoru ve risk sınıfı hangisidir?",
      opts: ["2, düşük", "3, düşük", "4, orta", "6, orta", "7, yüksek"], ans: 1,
      exp: "Öykü orta (1) + EKG normal (0) + yaş 45-64 (1) + 1-2 risk faktörü (1) + troponin normal (0) = 3; 0-3 düşük risk, 30 gün MACE yaklaşık %0,9-1,7." },
    { id: "ga13", card: "gogus-agrisi", stem: "HEART skoru 5 olan hastanın 30 günlük MACE riski yaklaşık ne kadardır?",
      opts: ["<%1", "%2-5", "%12-16,6", "%50-65", "%80"], ans: 2,
      exp: "HEART 4-6 orta risktir; 30 günlük MACE yaklaşık %12-16,6." },
    { id: "ga14", card: "gogus-agrisi", stem: "EDACS-ADP ile erken taburculuk için gereken koşullar hangisidir?",
      opts: ["EDACS <20 ve tek troponin", "EDACS <16, iskemik olmayan EKG, 0. ve 2. saat troponin negatif", "EDACS <10 ve stres testi", "EDACS ≥16 ve normal EKG", "Yalnız normal EKG"], ans: 1,
      exp: "EDACS <16 + iskemik olmayan EKG + 0. ve 2. saatte negatif seri troponin düşük risk sayılır ve erken taburculuğa uygundur." },
    { id: "ga15", card: "gogus-agrisi", stem: "EDACS hesaplamasında puanı düşüren bulgu hangisidir?",
      opts: ["Terleme", "Kola yayılım", "Palpasyonla oluşan ağrı", "Erkek cinsiyet", "Bilinen KAH"], ans: 2,
      exp: "Palpasyonla ağrı -6, inspirasyonla artan ağrı -4 puandır; terleme +3, yayılım +5, erkek +6, bilinen KAH veya ≥3 risk faktörü +4." },
    { id: "ga16", card: "gogus-agrisi", stem: "Türkiye 2025 çalışmasında EDACS-ADP'nin negatif öngörü değeri hangisidir?",
      opts: ["%85", "%95,8", "%99,0", "%100", "%90"], ans: 2,
      exp: "EDACS tek başına NPV %95,8, EDACS-ADP NPV %99,0 bulunmuş ve hastaların yarısından fazlası düşük riskli sınıflanmıştır." },
    { id: "ga17", card: "gogus-agrisi", stem: "ESC 2023 AKS kılavuzuna göre troponini ve EKG'si negatif, ağrısı tekrarlamayan seçilmiş hastada BT koroner anjiyografi için öneri hangisidir?",
      opts: ["Rutin ve erken yapılmalı (I)", "Başlangıç değerlendirmesinin parçası olarak düşünülmelidir (IIa); rutin erken yapılması önerilmez (III)", "Kontrendike", "Yalnız yüksek riskte", "Yalnız kadınlarda"], ans: 1,
      exp: "Seçilmiş hastada BT koroner anjiyografi veya stres görüntüleme IIa, rutin ve erken BT koroner anjiyografi III (önerilmez)." },
    { id: "ga18", card: "gogus-agrisi", stem: "Hangisi egzersiz stres testinin kesin kontrendikasyonudur?",
      opts: ["Hafif hipertansiyon", "Semptomatik ağır aort darlığı", "Sağ dal bloğu", "Diyabet", "Sigara"], ans: 1,
      exp: "Kesin kontrendikasyonlar: 2 gün içinde AMI, yüksek riskli kararsız angina, kontrolsüz aritmi, semptomatik ağır aort darlığı, kontrolsüz KY, akut PE, miyokardit-perikardit, aort diseksiyonu." },
    { id: "ga19", card: "gogus-agrisi", stem: "Egzersiz EKG testinin yorumlanamadığı durum hangisidir?",
      opts: ["Sinüs ritmi", "Sol dal bloğu veya ventriküler pace ritmi", "Hafif obezite", "Beta bloker kullanmayan genç", "Normal bazal EKG"], ans: 1,
      exp: "Sol dal bloğu, ventriküler pace ritmi ve bazal ST-T değişikliklerinde egzersiz EKG yorumlanamaz; digoksin yanlış pozitiflik yapar. Bu hastalarda stres eko veya nükleer görüntüleme seçilir." },
    { id: "ga20", card: "gogus-agrisi", stem: "Acilden düşük riskli olarak taburcu edilen ve orta riskli göğüs ağrısı hastalarının takip süreleri hangisidir?",
      opts: ["Her ikisi 24 saat", "Düşük risk 30 gün (mümkünse 14 gün), orta risk 7 gün içinde", "Düşük risk 7 gün, orta risk 30 gün", "Takip gerekmez", "Her ikisi 3 ay"], ans: 1,
      exp: "Düşük riskli hastalar 30 gün, mümkünse 14 gün içinde; orta riskliler 7 gün içinde ayaktan değerlendirilmelidir. Taburculuk öncesi non-invaziv test yapıldıysa takip ertelenebilir." }
  ]
});

  // 37-pk-sss-ek.js
T({
  sorular: [
    { id: "pk12", card: "perikardit", stem: "Kesin perikardit tanılı hastada troponin yüksek, ekoda yeni sol ventrikül disfonksiyonu yok. Tanı ve tedavi yaklaşımı hangisidir?",
      opts: ["Perimiyokardit; miyokardit gibi yönet", "Miyoperikardit; perikardit gibi tedavi et", "AKS; antikoagülan", "Tamponad; perikardiyosentez", "Konstriktif perikardit; cerrahi"], ans: 1,
      exp: "Kesin perikardit + troponin yüksekliği + yeni LV disfonksiyonu yok = miyoperikardit, perikardit gibi tedavi edilir. Yeni LV disfonksiyonu varsa perimiyokardittir." },
    { id: "pk13", card: "perikardit", stem: "Akut perikarditte 2025 ESC'ye göre majör kötü prognoz belirteci olmayan hangisidir?",
      opts: ["Ateş >38 °C", "Subakut başlangıç", "Büyük efüzyon", "En az 1 hafta aspirin/NSAİİ'ye yanıtsızlık", "Oral antikoagülan kullanımı"], ans: 4,
      exp: "Majör belirteçler: ateş >38 °C, subakut başlangıç, büyük efüzyon, tamponad, en az 1 hafta tedaviye yanıtsızlık. Oral antikoagülan, immünsüpresyon, travma ve miyokardit minör belirteçlerdir." },
    { id: "pk14", card: "perikardit", stem: "Perikardit ağrısını AKS ağrısından ayırmaya yardım eden tipik özellik hangisidir?",
      opts: ["Eforla artıp istirahatle geçmesi", "Oturup öne eğilince azalması, yatınca ve inspirasyonla artması, trapez sırtına yayılması", "Sol kola yayılması", "Nitrogliserinle geçmesi", "Terlemeyle birlikte olması"], ans: 1,
      exp: "Perikardit ağrısı keskin, plöritiktir; oturup öne eğilince azalır, yatınca ve inspirasyonla artar, trapez sırtına yayılır." },
    { id: "pk15", card: "perikardit", stem: "Akut perikardit şüphesinde ilk atakta transtorasik ekonun normal olması için doğru ifade hangisidir?",
      opts: ["Tanıyı dışlar", "İlk atak perikarditte %40-50 hastada eko normal olabilir", "KMR gereksizdir", "Steroid başlanır", "Tamponadı gösterir"], ans: 1,
      exp: "TTE ilk yöntemdir ancak ilk atakta %40-50 normal görünebilir; yeni veya artan efüzyon tanı kriteridir." },
    { id: "pk16", card: "perikardit", stem: "Miyokardit şüphesinde KMR için önerilen zamanlama hangisidir?",
      opts: ["Yalnız 6 ay sonra", "Tanı için önerilir, en iyi ilk 2 haftada", "Hiç önerilmez", "Yalnız EF <%30 ise", "Yalnız ölüm sonrası"], ans: 1,
      exp: "Miyokardit şüphesinde tanı için KMR önerilir (I/B) ve en iyi ilk 2 haftada yapılır." },
    { id: "pk17", card: "perikardit", stem: "EKG'de düşük QRS voltajı ve elektriksel alternans saptanan perikardit hastasında öncelikle ne düşünülmelidir?",
      opts: ["Miyokardit", "Büyük efüzyon ve tamponad", "Hiperkalemi", "Sağ dal bloğu", "Erken repolarizasyon"], ans: 1,
      exp: "Düşük QRS voltajı ± elektriksel alternans büyük efüzyon ve tamponad şüphesi doğurur; tamponad yüksek risk bulgusudur ve yatış gerektirir." },
    { id: "pk18", card: "perikardit", stem: "Kolşisin eklenmeyen ilk atak perikarditte nüks oranı yaklaşık ne kadardır?",
      opts: ["%1-2", "%5", "%20-30", "%60", "%90"], ans: 2,
      exp: "Kolşisinsiz ilk atakta nüks %20-30'dur; bu yüzden ilk atakta en az 3 ay kolşisin önerilir (I/A)." },
    { id: "pk19", card: "perikardit", stem: "Miyokardit tanılı, EF korunmuş ve hemodinamisi stabil hastada rutin immünsüpresif tedavi için öneri hangisidir?",
      opts: ["Yüksek doz steroid önerilir", "Rutin immünsüpresyon önerilmez", "IVIG zorunlu", "Kolşisin + steroid", "Siklosporin"], ans: 1,
      exp: "Korunmuş LV fonksiyonlu miyokarditte rutin immünsüpresyon önerilmez (III/C); hemodinamik bozulmada erken şok ekibi devreye girer." },
    { id: "pk20", card: "perikardit", stem: "Akut perikarditte hızla azaltılan yüksek doz steroid kullanmanın ve kolşisini atlamanın sonucu hangisidir?",
      opts: ["Daha hızlı iyileşme", "Nüks riskinde artış", "Tamponad riskinde azalma", "Miyokardit önlenir", "Etkisi yok"], ans: 1,
      exp: "Hızlı azaltılan yüksek doz steroid ve kolşisinin atlanması nüks riskidir; steroid ancak aspirin/NSAİİ kontrendike veya başarısızsa ya da özel endikasyonda düşük-orta dozda (0,2-0,5 mg/kg) ve yavaş azaltılarak kullanılır." },
    { id: "ss13", card: "sss-enf", stem: "Bakteriyel menenjit şüphesinde ampirik tedaviye ampisilin eklenmesini gerektiren durum olmayan hangisidir?",
      opts: ["65 yaş", "Gebelik", "Diyabet", "Siroz", "Sağlıklı 25 yaşında erkek"], ans: 4,
      exp: "Listeria risk faktörleri: >60 yaş, gebelik, immünsüpresif tedavi, organ nakli, malignite, ileri HIV, diyabet, son dönem böbrek hastalığı, siroz, alkol kullanım bozukluğu. Sağlıklı gençte gerekmez." },
    { id: "ss14", card: "sss-enf", stem: "Pnömokok menenjitinde WHO 2025'e göre tedavi süresi hangisidir?",
      opts: ["5-7 gün", "7-10 gün", "10-14 gün", "21 gün", "6 hafta"], ans: 2,
      exp: "S. pneumoniae için WHO 2025 10-14 gün, NICE 2024 10 gün önerir. Meningokok 5-7, H. influenzae 7-10, Listeria 21 gün." },
    { id: "ss15", card: "sss-enf", stem: "BOS'ta lenfosit hâkim pleositoz, normal glukoz oranı ve normal-hafif yüksek protein. En olası tanı hangisidir?",
      opts: ["Bakteriyel menenjit", "Viral menenjit", "Tüberküloz menenjiti", "Kriptokok menenjiti", "Beyin apsesi"], ans: 1,
      exp: "Viral menenjitte hücre artışı lenfosit hâkimdir, BOS/kan glukoz oranı normaldir, protein normal veya hafif yüksektir. TB'de glukoz düşer, protein belirgin artar." },
    { id: "ss16", card: "sss-enf", stem: "Meningokok menenjitli hastanın yakın teması için profilaksi ilacı ve dozu (erişkin, gebe değil) hangisidir?",
      opts: ["Amoksisilin 1 g 7 gün", "Siprofloksasin 500 mg PO tek doz veya seftriakson 250 mg IM tek doz", "Vankomisin IV", "Doksisiklin 14 gün", "Profilaksi gerekmez"], ans: 1,
      exp: "Siprofloksasin 500 mg PO tek doz ya da seftriakson 250 mg IM tek doz; ikisi kullanılamıyorsa rifampisin 600 mg 12 saatte bir 2 gün. Maruziyetten 14 gün sonra yararı azdır." },
    { id: "ss17", card: "sss-enf", stem: "Bakteriyel menenjitte deksametazon verilmemesi gereken durum hangisidir?",
      opts: ["Pnömokok şüphesi", "Serebral sıtma dışlanmamış ya da ileri HIV'de kriptokok menenjiti olası", "Erişkin hasta", "Kuvvetli bakteriyel menenjit şüphesi", "Hib şüphesi"], ans: 1,
      exp: "Serebral sıtma dışlanmadıysa ya da kriptokok menenjiti olasıysa (ileri HIV) steroid verilmez; meningokok hastalığında da rutin steroid yoktur." },
    { id: "ss18", card: "sss-enf", stem: "HSV ensefaliti kanıtlanmış immünsüprese hastada asiklovir süresi hangisidir?",
      opts: ["7 gün", "10 gün", "En az 21 gün IV", "3 gün", "Oral 6 ay"], ans: 2,
      exp: "Kanıtlanmış HSV ensefalitinde 14-21 gün IV tedavi, immünsüprese hastada en az 21 gün; sonunda LP ile PCR negatifliği gösterilir." },
    { id: "ss19", card: "sss-enf", stem: "Kontrastlı MR'da tek beyin apsesi saptanan, sepsisi ve herniasyon tehdidi olmayan hastada nöroşirürji 12 saat içinde aspirasyon yapabilecek. Antimikrobiyal için yaklaşım hangisidir?",
      opts: ["Hemen başlanmalı, aspirasyon iptal", "Aspirasyona kadar bekletilebilir (koşullu öneri)", "Hiç başlanmaz", "Yalnız oral başlanır", "Steroid başlanır"], ans: 1,
      exp: "Ağır hastalık yoksa ve cerrahi makul sürede, tercihen 24 saat içinde yapılabilecekse antimikrobiyal aspirasyon veya eksizyona kadar bekletilebilir; ağır hastada beklenmez." },
    { id: "ss20", card: "sss-enf", stem: "Nöroşirürji sonrası eksternal ventriküler dreni olan hastada ventrikülit şüphesi. Ampirik tedavi hangisidir?",
      opts: ["Seftriakson + ampisilin", "Vankomisin + antipsödomonal beta-laktam (sefepim, seftazidim veya meropenem)", "Metronidazol tek başına", "Asiklovir", "Amfoterisin B"], ans: 1,
      exp: "Sağlık bakımı ilişkili ventrikülit ve menenjitte ampirik tedavi vankomisin + antipsödomonal beta-laktamdır; enfekte dren çıkarılır." }
  ]
});

  // 38-kompartman.js
T({
  card: {
    id: "kompartman",
    title: "Akut kompartman sendromu",
    cat: "travma",
    src: "KOMP",
    checked: "22 Aralık 2026",
    tags: "kompartman sendromu fasyotomi tibia kırığı ön kol orantısız ağrı pasif germe delta p kompartman basıncı rabdomiyoliz volkmann 6P",
    lead: "Yaralanmayla orantısız, pasif germeyle artan ağrı en erken ve en güvenilir bulgudur; nabız varlığı dışlamaz. Ekstremiteyi kalp seviyesinde tut, sıkıştıranları çıkar, ortopediyi hemen çağır: hedef semptom başlangıcından 6 saat içinde fasyotomi.",
    sections: [
      { h: "Risk ve patofizyoloji", items: [
        "En sık uzun kemik kırıkları (tibia ve ön kol); bacakta en sık anterior kompartman.",
        "Risk: hipotansiyon (perfüzyon gradyanını düşürür), sıkı alçı-bandaj, şiddetli künt travma, uzun süreli bası (ilaç zehirlenmesinde yerde kalma), yanık, yılan ısırığı.",
        "Deplase kırık fasyayı yırtıp kompartmanı açabilir; nondeplase kırıkta fasya sağlam kalır ve risk sürer. Kırıksız hastada tanı 13 saate kadar gecikebilir.",
        "Bilinci bozuk, entübe, sedatize hasta ve küçük çocukta tanı gecikir: seri muayene ve basınç ölçümü."
      ]},
      { h: "Klinik: 6P", items: [
        "<b>Ağrı:</b> orantısız, pasif germeyle artar; en erken ve en güvenilir. Sürekli artan analjezik ihtiyacı ipucudur.",
        "<b>Parestezi:</b> sinir iskemisi; erken de görülebilir.",
        "<b>Paralizi:</b> geç bulgu. <b>Nabızsızlık:</b> çok geç ve güvenilmez; nabız olması dışlamaz.",
        "Solukluk ve soğukluk da eklenebilir; şişlik özgül değildir."
      ]},
      { h: "Basınç ölçümü", items: [
        "Arter hattı manometresine bağlı 18G iğne; hasta sırtüstü, ekstremite kalp seviyesinde.",
        "Kırık seviyesinde ve 5 cm proksimal-distalinde, dört kompartmanın hepsinde ölçülür (anterior, lateral, yüzeyel ve derin posterior).",
        "Mutlak basınç >30 mmHg şüpheli; <b>delta P (diyastolik KB − kompartman basıncı) ≤30 mmHg tanısal</b>.",
        "Endikasyon: bilinci kapalı veya küçük çocuk, şüpheli ama net olmayan tablo, seri muayenenin zor olduğu hasta."
      ]},
      { h: "Acil yönetim", items: [
        "Ekstremite kalp seviyesinde tutulur; yükseltme perfüzyonu azaltır.",
        "Alçı, bandaj ve sıkı giysiler çıkarılır; yeterli analjezi; hipotansiyon düzeltilir; oksijen ve monitör.",
        "CK, BUN-kreatinin, potasyum, miyoglobin (rabdomiyoliz).",
        "Acil ortopedi konsültasyonu; 6 saatlik pencere basınç ölçümünü beklemez. Gecikme kas nekrozu, rabdomiyoliz, Volkmann kontraktürü, amputasyon ve ölüme yol açar.",
        "Fasyotomi yarası sabit bir süreye göre değil yumuşak doku durumuna göre kapatılır; genellikle 3-5 günde gecikmiş primer kapama.",
        "Ayırıcı tanı: DVT, selülit, arter tıkanıklığı (nabızsız, soluk, soğuk), kas hematomu, nekrotizan fasiit."
      ]}
    ]
  },
  sorular: [
    { id: "km1", card: "kompartman", stem: "Akut kompartman sendromunun en erken ve en güvenilir bulgusu hangisidir?",
      opts: ["Nabız yokluğu", "Yaralanmayla orantısız, pasif germeyle artan ağrı", "Lokal şişlik", "Tam uyuşukluk", "Paralizi"], ans: 1,
      exp: "Orantısız ve pasif germeyle artan ağrı en erken ve en güvenilir bulgudur; nabız kaybı geç ve nadir, duyu kaybı ileri sinir iskemisinin göstergesidir." },
    { id: "km2", card: "kompartman", stem: "Tibia kırığı olan hastada distal nabızlar palpabl. Kompartman sendromu için doğru yorum hangisidir?",
      opts: ["Dışlanır", "Nabız varlığı dışlamaz; nabızsızlık çok geç bulgudur", "Yalnız Doppler normalse dışlanır", "Basınç ölçümü gereksizdir", "Yalnız ön kolda görülür"], ans: 1,
      exp: "Nabızsızlık çok geç ve güvenilmez bir bulgudur; nabız varlığı kompartman sendromunu dışlamaz." },
    { id: "km3", card: "kompartman", stem: "Kompartman sendromu riskini artıran sistemik durum hangisidir?",
      opts: ["Hipertansiyon", "Hipotansiyon", "Hiperglisemi", "Taşikardi", "Ateş"], ans: 1,
      exp: "Hipotansiyon kompartmandaki kapiller perfüzyon gradyanını düşürerek riski artırır; bu yüzden normotansiyon sağlanmalıdır." },
    { id: "km4", card: "kompartman", stem: "Kompartman sendromu tanısını koyduran basınç kriteri hangisidir?",
      opts: ["Mutlak basınç >10 mmHg", "Delta P (diyastolik KB − kompartman basıncı) ≤30 mmHg", "Delta P ≥50 mmHg", "Ortalama arter basıncı <65", "Kompartman basıncı <20 mmHg"], ans: 1,
      exp: "Delta P ≤30 mmHg tanısaldır; mutlak basınç >30 mmHg şüpheli kabul edilir." },
    { id: "km5", card: "kompartman", stem: "Diyastolik KB 70 mmHg, anterior kompartman basıncı 45 mmHg. Yorum hangisidir?",
      opts: ["Normal", "Delta P 25 mmHg; kompartman sendromu ile uyumlu, acil fasyotomi", "Delta P 115; normal", "Tekrar ölçüm 24 saat sonra", "Yalnız elevasyon"], ans: 1,
      exp: "Delta P = 70 − 45 = 25 mmHg; ≤30 mmHg olduğu için tanısaldır." },
    { id: "km6", card: "kompartman", stem: "Kompartman sendromu şüphesinde ekstremitenin pozisyonu nasıl olmalıdır?",
      opts: ["Kalbin üstüne yükseltilir", "Kalp seviyesinde tutulur", "Aşağı sarkıtılır", "Turnike uygulanır", "Sıkı bandajla sarılır"], ans: 1,
      exp: "Ekstremite kalp seviyesinde tutulur; yükseltmek perfüzyonu azaltır. Sıkıştıran alçı, bandaj ve giysiler çıkarılır." },
    { id: "km7", card: "kompartman", stem: "Kalıcı hasarı önlemek için semptom başlangıcından fasyotomiye önerilen en geç süre hangisidir?",
      opts: ["2 saat", "6 saat", "12 saat", "24 saat", "48 saat"], ans: 1,
      exp: "Semptom başlangıcından itibaren 6 saat içinde cerrahi dekompresyon önerilir; gecikme kas nekrozu, kronik sakatlık ve rabdomiyoliz riskini belirgin artırır." },
    { id: "km8", card: "kompartman", stem: "Klinik olarak açık kompartman sendromu olan hastada kompartman basıncı ölçülemiyor. Doğru yaklaşım hangisidir?",
      opts: ["Ölçüm yapılana kadar bekle", "Acil ortopedi konsültasyonu; 6 saatlik pencere basınç ölçümünü beklemez", "Elevasyon ve takip", "Sabaha kadar analjezi", "MR çek"], ans: 1,
      exp: "Tanı klinik olarak açıksa acil ortopedi çağrılır; basınç ölçümü şüpheli veya değerlendirilemeyen hastalarda yardımcıdır." },
    { id: "km9", card: "kompartman", stem: "Kompartman basıncı ölçümünün özellikle endike olduğu hasta hangisidir?",
      opts: ["Bilinci açık, belirgin pasif germe ağrısı olan hasta", "Entübe ve sedatize multitravma hastası", "Ayak bileği burkulması", "Sağlam deri ve normal muayene", "Yalnız şişlik olan koopere hasta"], ans: 1,
      exp: "Tanı büyük ölçüde hastanın bildirdiği semptomlara dayanır; bilinci kapalı, entübe, sedatize hastada ve küçük çocukta objektif ölçüm gerekir." },
    { id: "km10", card: "kompartman", stem: "Bacakta kompartman basıncı ölçülürken doğru teknik hangisidir?",
      opts: ["Yalnız anterior kompartman, kırığın 20 cm uzağından", "Dört kompartmanın hepsinde, kırık seviyesinde ve 5 cm proksimal-distalinde", "Yalnız ağrılı noktadan tek ölçüm", "Ekstremite yükseltilmiş pozisyonda", "Arteriyel ponksiyon"], ans: 1,
      exp: "Arter hattı manometresine bağlı 18G iğneyle, ekstremite kalp seviyesindeyken kırık seviyesinde ve 5 cm proksimal-distalinde, dört kompartmanda ölçüm yapılır." },
    { id: "km11", card: "kompartman", stem: "Tibia kırıklarında en sık tutulan kompartman hangisidir?",
      opts: ["Lateral", "Anterior", "Yüzeyel posterior", "Derin posterior", "Hepsi eşit"], ans: 1,
      exp: "Bacakta dört kompartman vardır; tibia kırıklarında en sık anterior kompartman tutulur." },
    { id: "km12", card: "kompartman", stem: "Nondeplase tibia kırığında kompartman sendromu riskinin deplase kırıktan farklı olmasının nedeni hangisidir?",
      opts: ["Kanama olmaması", "Fasyanın sağlam kalıp kompartmanın dekomprese olmaması", "Kasın etkilenmemesi", "Ağrının az olması", "Fark yoktur"], ans: 1,
      exp: "Deplase kırıklar fasyayı yırtarak kompartmanı dekomprese edebilir; nondeplase kırıklar fasyayı sağlam bırakarak riski artırabilir." },
    { id: "km13", card: "kompartman", stem: "Saatlerce yerde yatar halde bulunan opioid zehirlenmesi hastasında uyluk şiş ve sert. Bu tabloda kompartman sendromuna ek olarak bakılması gereken tetkikler hangisidir?",
      opts: ["Yalnız hemogram", "CK, BUN-kreatinin, potasyum ve miyoglobin", "Amilaz ve lipaz", "Tiroid testleri", "D-dimer tek başına"], ans: 1,
      exp: "Uzun süreli bası kompartman sendromu riskidir; rabdomiyoliz açısından CK, böbrek fonksiyonu, potasyum ve miyoglobin gönderilir." },
    { id: "km14", card: "kompartman", stem: "Kırık olmayan hastalarda kompartman sendromu tanısı ne kadar gecikebilir?",
      opts: ["30 dakika", "2 saat", "13 saate kadar", "3 gün", "Gecikmez"], ans: 2,
      exp: "Kırıksız hastalarda (bası, yanık, yılan ısırığı) şüphe düşük olduğundan tanı 13 saate kadar gecikebilir." },
    { id: "km15", card: "kompartman", stem: "Fasyotomi yarasının kapatılma zamanlaması için doğru yaklaşım hangisidir?",
      opts: ["12 saat içinde kapatılır", "Basınç normalleşir normalleşmez kapatılır", "Yumuşak doku durumuna göre; genellikle 3-5 günde gecikmiş primer kapama", "Taburculuğa kadar açık bırakılır", "Hiç kapatılmaz"], ans: 2,
      exp: "Şişlik azalıp doku uygun olunca kapatılır; çok erken kapama basıncı tekrar yükseltir, çok geç kapama enfeksiyon ve uzun yatış getirir." },
    { id: "km16", card: "kompartman", stem: "Ön kol kırığına alçı yapılan hastada saatler içinde artan, analjeziğe yanıtsız ağrı ve parmak ekstansiyonunda şiddetli ağrı. İlk yapılacak hangisidir?",
      opts: ["Analjezik dozunu artırıp taburcu etmek", "Alçıyı ve bandajı açmak, ekstremiteyi kalp seviyesinde tutmak ve acil ortopedi çağırmak", "Kolu yükseltip buz uygulamak", "Ertesi gün kontrol", "Yalnız grafi"], ans: 1,
      exp: "Sıkı alçı risk faktörüdür; artan analjezik ihtiyacı ve pasif germe ağrısı kompartman sendromunu düşündürür. Sıkıştıranlar çıkarılır, yükseltilmez, acil ortopedi çağrılır." },
    { id: "km17", card: "kompartman", stem: "Tedavi gecikirse gelişebilecek geç komplikasyon hangisidir?",
      opts: ["Dupuytren kontraktürü", "Volkmann iskemik kontraktürü", "Charcot eklemi", "Paget hastalığı", "De Quervain"], ans: 1,
      exp: "Gecikmiş tedavide Volkmann iskemik kontraktürü, kalıcı motor-duyu kaybı, rabdomiyoliz, ABY, hiperkalemi, sepsis, amputasyon ve ölüm görülebilir." },
    { id: "km18", card: "kompartman", stem: "Bacakta soluk, soğuk ve nabızsız ekstremiteyle gelen hastada öncelikli ayırıcı tanı hangisidir?",
      opts: ["Selülit", "Akut arter tıkanıklığı", "DVT", "Kas hematomu", "Gut"], ans: 1,
      exp: "Nabızsız, soluk ve soğuk ekstremite arter tıkanıklığını düşündürür; kompartman sendromunda nabız çoğunlukla korunur." },
    { id: "km19", card: "kompartman", stem: "Kompartman sendromunda mutlak kompartman basıncının hangi değerin üzerinde olması şüpheli kabul edilir?",
      opts: [">10 mmHg", ">20 mmHg", ">30 mmHg", ">60 mmHg", ">90 mmHg"], ans: 2,
      exp: "Mutlak basınç >30 mmHg şüphelidir; tanısal ölçüt delta P ≤30 mmHg'dir." },
    { id: "km20", card: "kompartman", stem: "Paralizi ve nabızsızlık bulgularının kompartman sendromundaki yeri hangisidir?",
      opts: ["Erken tanı bulguları", "Geç bulgular; bunları beklemek tanıyı geciktirir", "Tanı için zorunlu", "Yalnız çocuklarda görülür", "Fasyotomi kontrendikasyonu"], ans: 1,
      exp: "Paralizi geç, nabızsızlık çok geç bulgudur; bunların beklenmesi geri dönüşsüz hasara yol açar." }
  ]
});

  // 39-antikoag.js
T({
  card: {
    id: "antikoag",
    title: "Antikoagülanlar: kanama, antidot ve HİT",
    cat: "resus",
    src: "ANTIKOAG",
    checked: "29 Aralık 2026",
    tags: "antikoagülan yoak doak dabigatran rivaroksaban apiksaban edoksaban varfarin inr pcc k vitamini heparin dmah protamin hit idarusizumab andeksanet",
    lead: "Kanayan antikoagüle hastada önce ilacı ve son dozu öğren. Varfarinde K vitamini ve PCC, heparinde protamin, dabigatranda idarusizumab, Xa inhibitörlerinde 4 faktörlü PCC. Heparin altında yeni tromboz veya trombositte %50 düşüş HİT'tir.",
    sections: [
      { h: "YOAK (DOAK)", items: [
        "<b>Dabigatran:</b> oral direkt trombin inhibitörü (öncül ilaç); %80 böbrekle atılır, yarı ömür 12-17 saat. CrCl <30 mL/dk'da kontrendike. Antidot <b>idarusizumab</b>, 5 g IV (2 × 2,5 g); yoksa aPCC ya da PCC, ek olarak hemodiyaliz.",
        "<b>Rivaroksaban, apiksaban, edoksaban:</b> direkt Xa inhibitörleri. Rivaroksabanın %51'i karaciğerde metabolize, %36'sı böbrekle atılır; CrCl <15'te kontrendike, 15-50'de doz ayarı. Hayatı tehdit eden kanamada <b>4 faktörlü PCC</b>. Andeksanet alfa iskemik inmeyi artırdığı için Aralık 2025'te ABD pazarından çekildi; 2026 AHA/ASA intraserebral kanama önerilerinde yok.",
        "Endikasyon: nonvalvüler AF'de inme ve emboli önleme, DVT-PE tedavisi, kalça-diz protez cerrahisinde profilaksi.",
        "Aspirin, NSAİİ ve alkol kanama riskini artırır; gebelik ve emzirmede önerilmez. Rivaroksaban karbamazepin, fenitoin, rifampisin, klaritromisin, siprofloksasin, diltiazem, verapamil ile etkileşir. Dabigatran ketokonazol, itrakonazol, siklosporin, takrolimusla birlikte kullanılmaz."
      ]},
      { h: "Varfarin", items: [
        "K vitamini antagonisti: II, VII, IX, X, protein C ve S yapımını engeller. Etki en az 48 saatte başlar, yaklaşık 5. günde hedefe ulaşır; başlangıçta heparinle köprülenir.",
        "PT uzar, INR ile izlenir. DVT-PE ve inmede hedef INR 2-3.",
        "INR'yi yükselten ilaçlar: florokinolon, amoksisilin, sülfonamid, metronidazol, amiodaron, NSAİİ.",
        "Antidot K vitamini; hızlı geri döndürmede <b>PCC</b> (II, VII, IX, X): volüm yükü yok, kan grubu uyumu gerekmez, 10-15 dakikada etki; INR 30 dakika sonra kontrol. <b>İntraserebral kanamada:</b> INR ≥2 ise 25-50 IU/kg, INR 1,3-1,9 ise 10-20 IU/kg; ikisinde de K vitamini 5-10 mg IV."
      ]},
      { h: "Heparin ve DMAH", items: [
        "UFH antitrombin III'e bağlanarak trombin ve Xa'yı yaklaşık eşit inhibe eder; etkisi 3 saate kadar sürer. aPTT kontrolün 1,5-2,5 katı veya anti-Xa 0,3-0,7 U/mL hedeflenir. Plasentayı geçmez.",
        "DMAH Xa'yı daha güçlü inhibe eder, subkutan verilir, böbrekle atılır. CrCl <30'da yarım doz ya da UFH. İzlem: enjeksiyondan 3-4 saat sonra anti-Xa. HİT riski UFH'den düşüktür.",
        "<b>Protamin:</b> UFH'yi geri çevirir; DMAH'ın anti-trombin etkisini nötralize eder, anti-Xa etkisini tam geri çeviremez. En fazla 5 mg/dk yavaş IV (hipotansiyon, bradikardi, anafilaktoid reaksiyon); 5-15 dakika sonra aPTT.",
        "UFH alanların üçte birinde kanama, %2-6 ciddi kanama; eşlik eden risklerle %20'ye çıkar. Kanama her zaman supraterapötik aPTT ile olmaz: kanamada heparin durdurulur."
      ]},
      { h: "Heparinle indüklenen trombositopeni (HİT)", items: [
        "Heparin-trombosit faktör 4 kompleksine antikor; hem trombositopeni hem tromboz (venöz ve arteriyel).",
        "Genellikle tedavinin 5-10. gününde; yakın zamanda heparin almış hastada daha erken. IV bolus sonrası akut sistemik reaksiyon (ateş, hipertansiyon, taşikardi, dispne, göğüs ağrısı, anafilaksi) erken bulgu olabilir.",
        "Trombosit normal sınırda olsa bile başlangıca göre ≥%50 düşüş HİT kanıtıdır. Başlangıçta, 24. saatte ve 2-3 günde bir trombosit sayılır.",
        "Yeni venöz trombozda yakın zamanda heparin kullanımı sorgulanır.",
        "Tedavi: tüm heparinler kesilir; fondaparinuks veya bivalirudin gibi heparin dışı antikoagülan. Trombosit transfüzyonu (tromboz riski), DMAH (çapraz reaksiyon), protamin (etkisiz) ve trombositler düzelene kadar varfarin verilmez."
      ]}
    ]
  },
  sorular: [
    { id: "ak21", card: "antikoag", stem: "Dabigatran kullanan hastada kafa içi kanama. Spesifik antidot hangisidir?",
      opts: ["Protamin", "İdarusizumab", "Andeksanet alfa", "K vitamini", "Taze donmuş plazma tek başına"], ans: 1,
      exp: "Dabigatran direkt trombin inhibitörüdür; antidotu idarusizumabdır. Xa inhibitöründe 4 faktörlü PCC verilir; UFH'nin antidotu protamin, varfarinin K vitaminidir." },
    { id: "ak22", card: "antikoag", stem: "Dabigatranın kontrendike olduğu böbrek fonksiyonu eşiği hangisidir?",
      opts: ["CrCl <60", "CrCl <30 mL/dk", "CrCl <15", "CrCl <90", "Böbrek fonksiyonu önemsiz"], ans: 1,
      exp: "Dabigatranın %80'i böbrekle atılır; ağır böbrek yetmezliğinde (CrCl <30 mL/dk) kontrendikedir. Rivaroksabanda eşik CrCl <15'tir." },
    { id: "ak23", card: "antikoag", stem: "Varfarin başlanan hastada ilk günlerde heparinle köprüleme yapılmasının nedeni hangisidir?",
      opts: ["Varfarin hemen etki eder", "Varfarinin etkisi en az 48 saatte başlar, yaklaşık 5. günde hedefe ulaşır", "Heparin varfarinin emilimini artırır", "INR'yi düşürmek için", "Kanamayı önlemek için"], ans: 1,
      exp: "Varfarin K vitaminine bağımlı faktörlerin yapımını engeller; etkisi en az 48 saatte başlar ve yaklaşık 5. günde istenen düzeye gelir, bu sürede heparin gerekir." },
    { id: "ak24", card: "antikoag", stem: "Varfarin kullanan, INR 7 olan ve masif GİS kanaması olan hastada en hızlı geri döndürme yöntemi hangisidir?",
      opts: ["Yalnız oral K vitamini", "PCC + IV K vitamini", "Protamin", "İdarusizumab", "Yalnız gözlem"], ans: 1,
      exp: "PCC II, VII, IX, X faktörlerini içerir, volüm yükü oluşturmaz, kan grubu uyumu gerektirmez ve 10-15 dakikada etki eder; kalıcı etki için K vitamini eklenir." },
    { id: "ak25", card: "antikoag", stem: "PCC verildikten sonra INR ne zaman kontrol edilebilir?",
      opts: ["5 dakika", "30 dakika sonra", "6 saat", "24 saat", "3 gün"], ans: 1,
      exp: "PCC 10-15 dakikada etki eder; PT/INR 30 dakika sonra kontrol edilebilir." },
    { id: "ak26", card: "antikoag", stem: "Varfarin kullanan hastada INR'yi yükseltebilecek ilaç hangisidir?",
      opts: ["Rifampisin", "Metronidazol", "Karbamazepin", "K vitamini", "Fenobarbital"], ans: 1,
      exp: "Florokinolon, amoksisilin, sülfonamid, metronidazol, amiodaron ve NSAİİ INR'yi yükseltir." },
    { id: "ak27", card: "antikoag", stem: "UFH tedavisinde hedeflenen aPTT düzeyi hangisidir?",
      opts: ["Kontrolün 1-1,2 katı", "Kontrolün 1,5-2,5 katı", "Kontrolün 4 katı", "Normal aPTT", "aPTT izlenmez"], ans: 1,
      exp: "UFH izleminde aPTT kontrolün 1,5-2,5 katı ya da anti-Xa 0,3-0,7 U/mL hedeflenir." },
    { id: "ak28", card: "antikoag", stem: "Enoksaparin kullanan hastada kanama. Protaminin etkisi için hangisi doğrudur?",
      opts: ["Etkiyi tamamen geri çevirir", "Anti-trombin etkisini nötralize eder ama anti-Xa etkisini tam geri çeviremez", "Hiç etkisi yoktur", "HİT'i tedavi eder", "Yalnız oral verilir"], ans: 1,
      exp: "Protamin DMAH'ın trombin üzerindeki etkisini nötralize eder, Xa üzerindeki etkisini nötralize edemez; bu yüzden DMAH'ı tamamen geri çeviremez." },
    { id: "ak29", card: "antikoag", stem: "Protamin uygulamasında dikkat edilmesi gereken hangisidir?",
      opts: ["Hızlı IV bolus", "En fazla 5 mg/dk yavaş IV; hipotansiyon ve bradikardi açısından izlem", "Subkutan", "IM", "Oral"], ans: 1,
      exp: "Protamin hipotansiyon, bradikardi, dispne, ürtiker yapabilir; en fazla 5 mg/dk hızda yavaş IV verilir ve 5-15 dakika sonra aPTT izlenir." },
    { id: "ak30", card: "antikoag", stem: "Ağır böbrek yetmezliği (CrCl <30) olan hastada DMAH için öneri hangisidir?",
      opts: ["Doz iki katına çıkarılır", "Yarım doz DMAH ya da UFH", "DMAH değişmeden devam", "Varfarine geçilir", "Antikoagülan kesilir"], ans: 1,
      exp: "DMAH böbrekle atılır; CrCl <30'da kanama riski artar, normal dozun yarısı ya da UFH önerilir." },
    { id: "ak31", card: "antikoag", stem: "DMAH etkisini izlemek için altın standart test ve zamanlaması hangisidir?",
      opts: ["aPTT, 1 saat sonra", "Kromojenik anti-Xa, enjeksiyondan 3-4 saat sonra", "INR, 24 saat sonra", "PT, hemen", "Trombosit sayısı"], ans: 1,
      exp: "DMAH izlemi için altın standart subkutan enjeksiyondan 3-4 saat sonra çekilen kromojenik anti-Xa testidir." },
    { id: "ak32", card: "antikoag", stem: "UFH altında kanayan hastada aPTT terapötik aralıkta. Doğru yaklaşım hangisidir?",
      opts: ["aPTT normal olduğu için heparin sürdürülür", "Kanama her zaman supraterapötik aPTT ile olmaz; heparin durdurulur", "Doz artırılır", "Varfarine geçilir", "Trombosit verilir"], ans: 1,
      exp: "Heparinle ilişkili kanama her zaman supraterapötik aPTT'yi yansıtmaz; kanama gelişirse UFH durdurulur ve seri aPTT izlenir." },
    { id: "ak33", card: "antikoag", stem: "UFH başlanan hastada trombosit 320 binden 150 bine düştü, sol bacakta yeni DVT gelişti. En olası tanı hangisidir?",
      opts: ["Dilüsyonel trombositopeni", "Heparinle indüklenen trombositopeni (HİT)", "İTP", "DİK", "Laboratuvar hatası"], ans: 1,
      exp: "Trombosit normal aralıkta olsa bile başlangıca göre ≥%50 düşüş HİT kanıtıdır; HİT trombositopeniyle birlikte tromboz eğilimi yaratır." },
    { id: "ak34", card: "antikoag", stem: "HİT doğrulanan hastada tromboz tedavisi için uygun seçenek hangisidir?",
      opts: ["Enoksaparine geçmek", "Fondaparinuks veya bivalirudin", "Hemen varfarin", "Trombosit transfüzyonu", "Protamin"], ans: 1,
      exp: "Tüm heparinler kesilir ve heparin dışı antikoagülan (fondaparinuks, bivalirudin) verilir. DMAH çapraz reaksiyon, trombosit transfüzyonu tromboz riski nedeniyle önerilmez; protamin etkisizdir; varfarin trombositler düzelene kadar başlanmaz." },
    { id: "ak35", card: "antikoag", stem: "HİT'in tipik başlangıç zamanı hangisidir ve istisnası nedir?",
      opts: ["İlk saat; istisna yok", "Tedavinin 5-10. günü; yakın zamanda heparin almışsa daha erken", "1 ay sonra", "Yalnız tedavi kesilince", "İlk gün; tekrar maruziyette geç"], ans: 1,
      exp: "HİT genellikle 5-10. günde başlar; önceden maruz kalıp antikor gelişmiş hastada daha erken görülebilir." },
    { id: "ak36", card: "antikoag", stem: "Yakın zamanda heparin almış hastaya acilde IV UFH bolusu sonrası ateş, taşikardi, hipertansiyon ve dispne gelişti. Hangisi düşünülmelidir?",
      opts: ["Pulmoner ödem", "HİT'e bağlı akut sistemik reaksiyon", "İlaç ateşi", "Sepsis", "Panik atak"], ans: 1,
      exp: "IV bolus sonrası akut sistemik reaksiyon ve anafilaksi HİT'in en erken bulgularındandır; geçici trombosit düşüşü geç bakılırsa kaçabilir." },
    { id: "ak37", card: "antikoag", stem: "Gebe hastada venöz tromboemboli tedavisinde güvenli antikoagülan hangisidir?",
      opts: ["Rivaroksaban", "Varfarin", "DMAH veya UFH", "Apiksaban", "Dabigatran"], ans: 2,
      exp: "UFH ve DMAH plasentayı geçmez, gebelikte güvenlidir; YOAK'lar gebelik ve emzirmede önerilmez." },
    { id: "ak38", card: "antikoag", stem: "Rivaroksabanın kontrendike olduğu ve doz ayarı gereken böbrek fonksiyonu aralıkları hangisidir?",
      opts: ["CrCl <30 kontrendike; 30-60 doz ayarı", "CrCl <15 kontrendike; 15-50 doz ayarı", "CrCl <60 kontrendike", "Böbrekten bağımsız", "CrCl <90 doz ayarı"], ans: 1,
      exp: "Rivaroksaban CrCl <15 mL/dk'da kontrendikedir, 15-50 mL/dk'da doz ayarı gerekir." },
    { id: "ak39", card: "antikoag", stem: "Rivaroksaban kullanan hastaya eklenmesi etkileşim açısından dikkat gerektiren ilaç hangisidir?",
      opts: ["Parasetamol", "Klaritromisin", "Pantoprazol", "Metoklopramid", "Ondansetron"], ans: 1,
      exp: "Rivaroksaban karbamazepin, fenitoin, rifampisin, klaritromisin, siprofloksasin, diltiazem ve verapamil ile etkileşir." },
    { id: "ak40", card: "antikoag", stem: "UFH'nin etki mekanizması hangisidir?",
      opts: ["Doğrudan Xa'yı inhibe eder", "Antitrombin III'e bağlanarak trombin ve Xa inhibisyonunu hızlandırır", "K vitamini antagonistidir", "Plazminojeni inhibe eder", "Trombosit ADP reseptörünü bloke eder"], ans: 1,
      exp: "Heparin ATIII'e bağlanarak trombin, faktör X ve diğer aktive faktörlerin inhibisyonunu hızlandırır; trombin ve Xa'yı yaklaşık eşit oranda inhibe eder." }
  ]
});

  // 40-hhs.js
T({
  card: {
    id: "hhs",
    title: "Hiperozmolar hiperglisemik durum (HHD)",
    cat: "endokrin",
    src: "HHS",
    checked: "22 Aralık 2026",
    tags: "hhs hhd hiperozmolar hiperglisemik durum ozmolarite düzeltilmiş sodyum katz sıvı açığı dekstroz serebral ödem dka farkı",
    lead: "HHD yaşlı tip 2 diyabetlide günler-haftalar içinde gelişir: glukoz >600, etkin ozmolarite >320, pH >7,30, keton yok veya az. Mortalite DKA'dan yüksektir (%5-20). Önce sıvı; sıvı açığı 100-200 mL/kg.",
    sections: [
      { h: "Tanı", items: [
        "Glukoz >600 mg/dL, arteriyel pH >7,30, HCO3 >15 mEq/L, keton negatif veya hafif, <b>etkin ozmolarite >320 mOsm/kg</b>.",
        "Etkin ozmolarite = 2 × Na + glukoz/18 (normal 275-295).",
        "<b>Düzeltilmiş Na (Katz)</b> = ölçülen Na + 1,6 × (glukoz − 100)/100; glukoz düştükçe su hücreye döner, sodyum yükselir.",
        "İnsülin lipolizi baskılayacak kadar vardır, bu yüzden ketogenez minimaldir. Kussmaul solunum ve karın ağrısı genellikle yoktur.",
        "Nörolojik bulgular DKA'dan sık: letarji, konfüzyon, koma, fokal defisit, nöbet. Ağır dehidratasyon, hipovolemik şok."
      ]},
      { h: "Tetikleyiciler (5 I)", items: [
        "İnfeksiyon (en sık, %30-50), insülin ihmali, iskemi-infarkt (MI, inme, mezenter), iyatrojenik (steroid, tiyazid, sempatomimetik, antipsikotik, SGLT2 inhibitörü), intoksikasyon (alkol, kokain). Pankreatit, travma, gebelik."
      ]},
      { h: "Tedavi", items: [
        "İlk saat %0,9 NaCl 1000-1500 mL (15-20 mL/kg). Sonra düzeltilmiş Na ≥135 ise %0,45 NaCl, <135 ise %0,9 NaCl, 250-500 mL/saat.",
        "Potasyum <3,3 mEq/L ise insülin başlanmaz; önce 20-30 mEq/saat K. 3,3-5,2 arası her litreye 20-30 mEq K. >5,2 ise eklenmez, 2 saatte bir kontrol.",
        "İnsülin 0,1 U/kg bolus + 0,1 U/kg/saat ya da bolussuz 0,14 U/kg/saat; glukoz saatte 50-75 mg/dL düşmeli, düşmezse hız iki katına.",
        "<b>HHD'de glukoz 300 mg/dL altına inince %5 dekstroz</b> eklenir, glukoz 200-300 arasında tutulur (DKA'da eşik 250).",
        "İyileşme: ozmolarite <310 ve bilincin tamamen düzelmesi. IV insülin kesilmeden 2-4 saat önce subkutan bazal insülin.",
        "Ozmolariteyi hızla düşürmek serebral ödem riskidir (baş ağrısı, bilinç bozulması, nöbet, Cushing triadı): mannitol 0,5-1 g/kg veya %3 NaCl 5-10 mL/kg, sıvıyı yavaşlat."
      ]}
    ]
  },
  sorular: [
    { id: "hh1", card: "hhs", stem: "HHD tanı kriterlerine uyan tablo hangisidir?",
      opts: ["Glukoz 350, pH 7,10, keton +++", "Glukoz 850, pH 7,35, HCO3 22, keton eser, etkin ozmolarite 345", "Glukoz 180, pH 7,20, keton ++", "Glukoz 650, pH 7,05, HCO3 6", "Glukoz 400, ozmolarite 290"], ans: 1,
      exp: "HHD: glukoz >600, pH >7,30, HCO3 >15, keton negatif veya hafif, etkin ozmolarite >320 mOsm/kg." },
    { id: "hh2", card: "hhs", stem: "Na 140 mEq/L ve glukoz 900 mg/dL olan hastanın etkin ozmolaritesi yaklaşık kaçtır?",
      opts: ["290", "305", "330", "380", "420"], ans: 2,
      exp: "Etkin ozmolarite = 2 × 140 + 900/18 = 280 + 50 = 330 mOsm/kg; >320 HHD ile uyumludur." },
    { id: "hh3", card: "hhs", stem: "Ölçülen Na 130 mEq/L, glukoz 1100 mg/dL. Katz formülüyle düzeltilmiş sodyum yaklaşık kaçtır?",
      opts: ["130", "136", "146", "156", "120"], ans: 2,
      exp: "Düzeltilmiş Na = 130 + 1,6 × (1100 − 100)/100 = 130 + 16 = 146 mEq/L. Hipernatremik olduğundan ilk saatten sonra %0,45 NaCl seçilir." },
    { id: "hh4", card: "hhs", stem: "HHD'de ilk saatten sonra düzeltilmiş Na 148 mEq/L. Verilecek sıvı hangisidir?",
      opts: ["%0,9 NaCl 1000 mL/saat", "%0,45 NaCl 250-500 mL/saat", "%3 NaCl", "%5 dekstroz tek başına", "Sıvı kesilir"], ans: 1,
      exp: "Düzeltilmiş Na ≥135 ise %0,45 NaCl, <135 ise %0,9 NaCl 250-500 mL/saat verilir." },
    { id: "hh5", card: "hhs", stem: "HHD tedavisinde dekstroz hangi glukoz düzeyinde eklenir?",
      opts: ["<150 mg/dL", "<200 mg/dL", "<250 mg/dL", "<300 mg/dL", "<400 mg/dL"], ans: 3,
      exp: "HHD'de glukoz 300 mg/dL altına inince %5 dekstroz eklenir ve 200-300 arasında tutulur; DKA'da eşik 250 mg/dL'dir." },
    { id: "hh6", card: "hhs", stem: "HHD'li hastada K 3,0 mEq/L. Doğru yaklaşım hangisidir?",
      opts: ["İnsülin 0,1 U/kg/saat başla", "İnsülini başlatma; önce 20-30 mEq/saat potasyum ile K ≥3,3'e getir", "Bikarbonat ver", "Yalnız %0,45 NaCl", "Potasyum verme"], ans: 1,
      exp: "K <3,3 iken insülin potasyumu hücre içine çekerek aritmi ve arrest yapabilir; önce potasyum replasmanı yapılır." },
    { id: "hh7", card: "hhs", stem: "HHD'de ketogenezin minimal olmasının nedeni hangisidir?",
      opts: ["Glukagonun olmaması", "İnsülinin lipolizi baskılamaya yetecek düzeyde bulunması", "Kortizol eksikliği", "Yaşlılarda karaciğer yetmezliği", "Hiperozmolaritenin keton yapımını durdurması"], ans: 1,
      exp: "HHD'de insülin azalmıştır ama lipolizi ve hepatik keton yapımını baskılayacak kadar vardır; DKA'da mutlak eksiklik vardır." },
    { id: "hh8", card: "hhs", stem: "HHD ile DKA karşılaştırmasında doğru olan hangisidir?",
      opts: ["HHD'de mortalite daha düşüktür", "HHD'de sıvı açığı daha büyüktür (100-200 mL/kg) ve nörolojik bulgular daha sıktır", "HHD saatler içinde gelişir", "HHD'de Kussmaul solunum tipiktir", "HHD'de glukoz genellikle 250-600 arasıdır"], ans: 1,
      exp: "HHD'de sıvı açığı 100-200 mL/kg (DKA 100 mL/kg), başlangıç günler-haftalar, glukoz genellikle >600, nörolojik bulgular sık, mortalite %5-20." },
    { id: "hh9", card: "hhs", stem: "HHD'de tetikleyicilerin en sık olanı hangisidir?",
      opts: ["İnsülin ihmali", "İnfeksiyon", "Miyokard infarktüsü", "Alkol", "Travma"], ans: 1,
      exp: "İnfeksiyonlar (pnömoni, idrar yolu enfeksiyonu, sepsis) %30-50 ile en sık tetikleyicidir." },
    { id: "hh10", card: "hhs", stem: "HHD'de insülin infüzyonu başlandı; ilk saatte glukoz yalnız 20 mg/dL düştü. Doğru adım hangisidir?",
      opts: ["İnsülini kesmek", "İnfüzyon hızını iki katına çıkarmak", "Bikarbonat vermek", "Dekstroz eklemek", "Hiçbir şey yapmamak"], ans: 1,
      exp: "Hedef düşüş saatte 50-75 mg/dL'dir; ilk saatte sağlanamazsa insülin hızı iki katına çıkarılabilir." },
    { id: "hh11", card: "hhs", stem: "HHD'nin düzeldiğini gösteren kriterler hangisidir?",
      opts: ["Glukozun 250 altına inmesi", "Ozmolaritenin <310 mOsm/kg'a inmesi ve bilincin tamamen düzelmesi", "pH >7,30", "Anyon açığının kapanması tek başına", "İdrar ketonunun negatifleşmesi"], ans: 1,
      exp: "HHD iyileşme kriterleri serum ozmolaritesinin <310 mOsm/kg'a inmesi ve bilinç durumunun tam olarak normale gelmesidir." },
    { id: "hh12", card: "hhs", stem: "IV insülinden subkutan insüline geçişte doğru zamanlama hangisidir?",
      opts: ["IV kesildikten 2 saat sonra SC başla", "SC bazal insülini IV insülin kesilmeden 2-4 saat önce ver", "Aynı anda kes ve başla", "Ertesi gün", "SC insülin gerekmez"], ans: 1,
      exp: "IV insülinin yarı ömrü kısa olduğundan rebound ketoasidoz ve hiperglisemiyi önlemek için SC bazal doz IV kesilmeden 2-4 saat önce verilir." },
    { id: "hh13", card: "hhs", stem: "HHD tedavisi sırasında hastada baş ağrısı, bilinç bozulması, bradikardi ve hipertansiyon gelişti. Olası tanı ve tedavi hangisidir?",
      opts: ["Hipoglisemi; dekstroz", "Serebral ödem; mannitol 0,5-1 g/kg veya %3 NaCl, sıvıyı yavaşlat", "Hipokalemi; potasyum", "İnme; tromboliz", "Sepsis; antibiyotik"], ans: 1,
      exp: "Ozmolaritenin hızlı düşmesi serebral ödem yapar; Cushing triadı görülebilir. Mannitol 0,5-1 g/kg IV 20 dakikada ya da %3 NaCl 5-10 mL/kg verilir, sıvı hızı azaltılır." },
    { id: "hh14", card: "hhs", stem: "HHD'de ilk saatte önerilen sıvı ve miktarı hangisidir?",
      opts: ["%0,45 NaCl 500 mL", "%0,9 NaCl 1000-1500 mL (15-20 mL/kg)", "%5 dekstroz 1 L", "%3 NaCl 250 mL", "Albumin 500 mL"], ans: 1,
      exp: "İlk saatte izotonik %0,9 NaCl 1000-1500 mL veya 15-20 mL/kg hızla verilir." },
    { id: "hh15", card: "hhs", stem: "HHD'de K 5,6 mEq/L. Potasyum yönetimi hangisidir?",
      opts: ["Her litreye 40 mEq K ekle", "Potasyum ekleme, 2 saatte bir kontrol et; insülin devam", "İnsülini kes", "Kalsiyum glukonat ver", "Diyaliz"], ans: 1,
      exp: "K >5,2 ise potasyum eklenmez, 2 saatte bir kontrol edilir ve insülin sürer; insülin ve sıvıyla potasyum hızla düşebilir." },
    { id: "hh16", card: "hhs", stem: "HHD'de klinik tablonun DKA'dan farkı olarak beklenmeyen hangisidir?",
      opts: ["Konfüzyon ve koma", "Fokal nörolojik defisit", "Nöbet", "Belirgin Kussmaul solunum ve aseton kokusu", "Ağır dehidratasyon"], ans: 3,
      exp: "HHD'de ketotik solunum ve karın ağrısı genellikle yoktur; nörolojik bulgular ve ağır dehidratasyon belirgindir." },
    { id: "hh17", card: "hhs", stem: "SGLT2 inhibitörü kullanan diyabetikte hangi tablo özellikle akılda tutulmalıdır?",
      opts: ["Hipoglisemi", "Normoglisemik (öglisemik) DKA", "Laktik asidoz", "Hiperkalemi", "Hipernatremi"], ans: 1,
      exp: "SGLT2 inhibitörleri glukozüriyi artırarak kan şekeri normal veya hafif yüksekken ağır DKA'ya yol açabilir; anyon açığı yine artmıştır." },
    { id: "hh18", card: "hhs", stem: "Hiperglisemik krizde serum fosfat replasmanı için endikasyon hangisidir?",
      opts: ["Her hastada rutin", "Fosfat <1,0 mg/dL ya da kardiyak disfonksiyon, anemi, solunum depresyonu", "Fosfat <3", "Hiçbir zaman", "Yalnız çocuklarda"], ans: 1,
      exp: "Rutin fosfat replasmanı sonucu değiştirmez; fosfat <1,0 mg/dL veya kardiyak disfonksiyon, anemi, solunum depresyonunda 20-30 mmol potasyum fosfat verilebilir." },
    { id: "hh19", card: "hhs", stem: "Hiperglisemik krizde bikarbonat hangi durumda verilebilir?",
      opts: ["pH <7,30", "pH <7,10", "pH <6,9", "Her DKA'da", "HHD'de rutin"], ans: 2,
      exp: "Bikarbonat rutin önerilmez; pH <6,9 olan hayatı tehdit eden asidozda 100 mmol bikarbonat 400 mL steril suda 2 saatte verilebilir." },
    { id: "hh20", card: "hhs", stem: "Hiperglisemik krizde magnezyum replasmanı eşiği hangisidir?",
      opts: ["Mg <2,5 mg/dL", "Mg <1,2 mg/dL", "Mg <0,5 mg/dL", "Rutin verilmez", "Yalnız aritmide"], ans: 1,
      exp: "Hipomagnezemi aritmiye zemin hazırlar; serum Mg <1,2 mg/dL olduğunda magnezyum sülfat verilir." }
  ]
});

  // 41-trsok.js
T({
  card: {
    id: "travmatik-sok",
    title: "Travmatik şok ve masif transfüzyon",
    cat: "travma",
    src: "TRSOK",
    checked: "22 Aralık 2026",
    tags: "travmatik şok hemorajik şok masif transfüzyon MTP ABC skoru hasar kontrol resüsitasyonu hipotansif resüsitasyon kalsiyum txa koagülopati laktat baz açığı TDP trombosit",
    lead: "Kanayan travma hastasında kristaloidi kısıtla, kanı erken ve dengeli ver, hipotermiyi önle, kanamayı durdur. ABC skoru ≥2 ise masif transfüzyonu başlat; ilk 3 saatte TXA, iyonize kalsiyum ≥0,9 mmol/L.",
    sections: [
      { h: "Patofizyoloji", items: [
        "Şiddetli hemoraji %30-40 mortalite, ilk 24 saatteki ölümlerin yarısı.",
        "Travmaya bağlı koagülopati: doku hipoksisi, faktör kaybı, kristaloide bağlı hemodilüsyon, asidoz, hipotermi; erken dönemde protein C aracılı antikoagülasyon ve hiperfibrinoliz. Asidoz pH 7,0'ın altına inene kadar tek başına önemli etki yapmaz.",
        "Oda sıcaklığında kristaloid hipotermi, hemodilüsyon ve asidozu artırır."
      ]},
      { h: "Klinik ve tanı", items: [
        "Kan kaybını vital bulgu ve GKS ile yüzdeye çevirmek güvenilir değildir; resüsitasyona rehber olarak kullanılmaz.",
        "Genç sporcuda kompansasyon, yaşlıda beta bloker veya kalp hastalığı taşikardiyi gizler; karın içi kanamada %30'a yakın hastada vagal bradikardi olabilir. Gebede VCİ basısı hipotansiyonu kötüleştirir.",
        "Laktat ve baz açığı gizli şoku gösterir, klirensi sağkalımla ilişkilidir ama geç bulgudur; erken bulgu santral/miks venöz satürasyonda düşüş (artan oksijen ekstraksiyonu).",
        "Yatak başı USG çok önemlidir; tansiyon pnömotoraks, hemotoraks ve havayolu tıkanıklığı aranır."
      ]},
      { h: "Resüsitasyon", items: [
        "SpO2 >%94; spontan solunum yetersizse entübasyon. İki geniş damar yolu (14-16G), olmazsa intraosseöz. EKG, SpO2, ETCO2 izlemi.",
        "<b>Hipotansif-hemostatik resüsitasyon:</b> kan basıncını normale çekmeden hacmi sınırla; miyokard hastalığı, serebral iskemi ve travmatik beyin hasarında kullanılmaz.",
        "Kristaloid izotonik ama hipoonkotiktir; kaybedilen kanın yerine 3 katı gerekir. Dengeli kristaloid serum fizyolojikten daha iyi sonuç verir (SF hiperkloremik asidoz). Kolloid mortaliteyi azaltmaz.",
        "Devam eden kanama veya gecikecek cerrahide kristaloid kısıtlanır, kan ürünleri erken verilir. Başlangıç bolusu ısıtılmış 1 L (çocukta 20 mL/kg).",
        "Kan: crossmatch yapılmış > tipe özgü > düşük titreli 0 grubu (çocuk doğurma potansiyeli olan hastada Rh negatif, diğerlerinde Rh pozitif). Kanama kontrol edildiyse Hb >7 (kalp, beyin veya damar hastalığında >10) ise transfüzyon yapılmaz.",
        "TDP tüm faktörleri içerir, ABO uyumu gerekir, Rh daha az önemli; acilde evrensel verici AB. Trombosit buzdolabına konmaz; 6 ünite havuz veya 1 aferez trombositi sayıyı yaklaşık 50.000 artırır."
      ]},
      { h: "Masif transfüzyon", items: [
        "Tanım: 24 saatte >10 ünite ya da 1 saatte >4 ünite eritrosit.",
        "<b>ABC skoru</b> (her biri 1): SKB ≤90, nabız ≥120, penetran mekanizma, FAST pozitif. ≥2 ise MTP; duyarlılık %76-90, özgüllük %67-87.",
        "Yüksek TDP/eritrosit ve trombosit/eritrosit oranları sağkalımı olumlu etkiler (hasar kontrol resüsitasyonu); evrensel tek oran yok, her hastanede MTP olmalı.",
        "TXA ilk 3 saatte: 1 g IV 10 dakikada, ardından 1 g/8 saat.",
        "Sitrat kalsiyumu bağlar: iyonize kalsiyum ≥0,9 mmol/L tutulur; kalsiyum klorür glukonattan tercih edilir (glukonat iyi perfüze karaciğer ister)."
      ]}
    ]
  },
  sorular: [
    { id: "ts1", card: "travmatik-sok", stem: "Penetran karın yaralanması, SKB 85 mmHg, nabız 125/dk, FAST pozitif. ABC skoru ve karar hangisidir?",
      opts: ["2; gözlem", "4; masif transfüzyon protokolünü başlat", "3; yalnız kristaloid", "1; MTP gerekmez", "4; önce 3 L kristaloid"], ans: 1,
      exp: "SKB ≤90, nabız ≥120, penetran mekanizma ve FAST pozitif her biri 1 puan; skor 4 (yaklaşık %100 MT tahmini). ≥2 ise MTP aktivasyonu gerekir." },
    { id: "ts2", card: "travmatik-sok", stem: "Masif transfüzyonun tanımı hangisidir?",
      opts: ["24 saatte >4 ünite", "24 saatte >10 ünite ya da 1 saatte >4 ünite eritrosit", "1 saatte >1 ünite", "Toplam >20 ünite", "Tek seferde 2 ünite"], ans: 1,
      exp: "Masif transfüzyon 24 saatte 10 üniteden fazla ya da 1 saatte 4 üniteden fazla eritrosit transfüzyonudur." },
    { id: "ts3", card: "travmatik-sok", stem: "Kanayan travma hastasında hipotansif resüsitasyonun kontrendike olduğu durum hangisidir?",
      opts: ["Penetran gövde yaralanması", "Travmatik beyin hasarı", "Genç hasta", "Pelvis kırığı", "Uzun kemik kırığı"], ans: 1,
      exp: "Hipotansif-hemostatik resüsitasyon miyokard hastalığı, serebral iskemi ve travmatik beyin hasarında kullanılmamalıdır; beyin perfüzyonu korunmalıdır." },
    { id: "ts4", card: "travmatik-sok", stem: "Masif transfüzyon sırasında hastada QT uzaması ve hipotansiyon. İyonize kalsiyum 0,7 mmol/L. Tercih edilecek ilaç ve nedeni hangisidir?",
      opts: ["Kalsiyum glukonat; daha hızlı", "Kalsiyum klorür; glukonattan kalsiyum serbestleşmesi iyi perfüze karaciğer gerektirir", "Magnezyum", "Bikarbonat", "Kalsiyum gerekmez"], ans: 1,
      exp: "Kan ürünlerindeki sitrat kalsiyumu bağlar; iyonize kalsiyum ≥0,9 mmol/L tutulur ve kalsiyum klorür tercih edilir." },
    { id: "ts5", card: "travmatik-sok", stem: "Travmaya bağlı koagülopatiye katkıda bulunmayan faktör hangisidir?",
      opts: ["Hipotermi", "Kristaloide bağlı hemodilüsyon", "Doku hipoksisi", "Asidoz", "Erken dengeli kan ürünü verilmesi"], ans: 4,
      exp: "Koagülopati doku hipoksisi, faktör kaybı, kristaloid hemodilüsyonu, asidoz ve hipoterminin birleşimidir; erken dengeli kan ürünü koagülopatiyi önlemeye yöneliktir." },
    { id: "ts6", card: "travmatik-sok", stem: "Kan kaybının vital bulgular ve GKS ile yüzde olarak sınıflandırılması için hangisi doğrudur?",
      opts: ["Resüsitasyon için en güvenilir rehberdir", "Güvenilir değildir; acil resüsitasyonda rehber olarak kullanılmamalı", "Yalnız çocuklarda doğrudur", "Kan ihtiyacını tam öngörür", "Laktattan üstündür"], ans: 1,
      exp: "SKB, nabız ve GKS'ye dayalı kayıp yüzdesi sınıflaması güvenilir değildir ve acil resüsitasyonda rehber olarak kullanılmamalıdır." },
    { id: "ts7", card: "travmatik-sok", stem: "Karın içi kanaması olan hastada nabız 62/dk. Açıklama hangisidir?",
      opts: ["Kanama yoktur", "Hemoperitona bağlı vagal tonus artışıyla bradikardi; hastaların yaklaşık %30'unda taşikardi olmayabilir", "Hipotermi", "Hipokalsemi", "Ölçüm hatası"], ans: 1,
      exp: "İntraabdominal hemorajili hastaların yaklaşık %30'unda artan vagal tonus nedeniyle bradikardi gelişebilir veya taşikardi olmaz." },
    { id: "ts8", card: "travmatik-sok", stem: "Hemorajik şokta erken bulgu olarak laktattan önce değişen parametre hangisidir?",
      opts: ["Baz açığı", "Santral veya miks venöz oksijen satürasyonunda düşüş", "Hemoglobin", "Trombosit", "Kreatinin"], ans: 1,
      exp: "Laktat ve baz açığı geç bulgudur; erken bulgu oksijen ekstraksiyonundaki artışı gösteren santral/miks venöz satürasyon düşüşüdür." },
    { id: "ts9", card: "travmatik-sok", stem: "Kristaloid ile kan kaybını yerine koyarken neden 3:1 oranı kullanılır?",
      opts: ["Kristaloidin hipertonik olması", "Kristaloidin hipoonkotik olup büyük kısmının damar dışına geçmesi", "Böbrek atılımı", "Kristaloidin oksijen taşıması", "Pıhtılaşmayı artırması"], ans: 1,
      exp: "Kristaloidler izotonik ama hipoonkotiktir; düşük onkotik basınç sıvının ekstravasküler alana kaymasına yol açar, kaybedilen kan için 3 katı gerekir." },
    { id: "ts10", card: "travmatik-sok", stem: "Travmatik şokta dengeli kristaloidin serum fizyolojiğe üstünlüğü hangisidir?",
      opts: ["Daha yüksek klor", "Tamponlu ve daha düşük klor içermesi; hiperkloremik asidozdan kaçınma", "Onkotik basıncı yüksek", "Pıhtılaşma faktörü içerir", "Hipertonik olması"], ans: 1,
      exp: "Laktat veya asetat içeren dengeli kristaloidler tamponludur ve daha az klor içerir; SF hiperkloremik asidoz yapabilir." },
    { id: "ts11", card: "travmatik-sok", stem: "Kanaması devam eden, cerrahisi gecikecek travma hastasında sıvı stratejisi hangisidir?",
      opts: ["Liberal kristaloid", "Kristaloidi ciddi şekilde kısıtla, kan ürünlerini erken kullan", "Yalnız kolloid", "Yalnız eritrosit", "Sıvı verme"], ans: 1,
      exp: "Devam eden hemoraji bekleniyorsa veya onarım gecikecekse kristaloid kısıtlanır, kan ürünleri erken verilir." },
    { id: "ts12", card: "travmatik-sok", stem: "Crossmatch için zaman olmayan kanayan hastada verilecek kan sırası hangisidir?",
      opts: ["Yalnız tam kan", "Tipe özgü kan, yoksa düşük titreli 0 grubu", "AB pozitif eritrosit", "Kan vermeden kristaloid", "Otolog kan"], ans: 1,
      exp: "Tercih crossmatch yapılmış kandır; zaman yoksa tipe özgü kan, sonra düşük titreli 0 grubu kan verilir. 0 grubu kan çocuk doğurma potansiyeli olan hastada Rh negatif, diğerlerinde Rh pozitif seçilir." },
    { id: "ts13", card: "travmatik-sok", stem: "Acil durumda kan grubu bilinmeyen hastaya verilecek evrensel verici TDP hangisidir?",
      opts: ["0 negatif", "AB", "A pozitif", "B negatif", "0 pozitif"], ans: 1,
      exp: "TDP'de ABO uyumu gerekir, eritrosit içermediğinden Rh daha az önemlidir; evrensel verici AB plazmadır." },
    { id: "ts14", card: "travmatik-sok", stem: "Trombosit süspansiyonunun saklanması için doğru ifade hangisidir?",
      opts: ["Buzdolabında 21 gün", "Asla buzdolabına konmaz; 5-7 güne kadar saklanır", "Dondurularak 1 yıl", "4 °C'de 1 hafta", "Oda ısısında 1 ay"], ans: 1,
      exp: "Trombositler buzdolabına konmaz ve 5-7 güne kadar saklanır; eritrositin ortalama raf ömrü 21 gün, TDP dondurulmuş olarak 1 yıl." },
    { id: "ts15", card: "travmatik-sok", stem: "Kanaması kontrol altına alınmış, eşlik eden kalp hastalığı olmayan travma hastasında transfüzyon eşiği hangisidir?",
      opts: ["Hb <10", "Hb >7 ise transfüzyon yapılmaz", "Hb <12", "Hb <5", "Her hastaya 2 ünite"], ans: 1,
      exp: "Kanama kontrol edildiyse kardiyopulmoner, serebral veya periferik damar hastalığı olmayanlarda Hb >7, olanlarda >10 g/dL ise transfüzyon yapılmaz." },
    { id: "ts16", card: "travmatik-sok", stem: "Masif transfüzyonda sağkalımı olumlu etkileyen yaklaşım hangisidir?",
      opts: ["Yalnız eritrosit", "Yüksek TDP/eritrosit ve trombosit/eritrosit oranlarıyla dengeli hemostatik resüsitasyon", "Yalnız kristaloid", "Yalnız kolloid", "Önce 4 L kristaloid"], ans: 1,
      exp: "Eritrosit, plazma ve trombositin dengeli oranda verilmesi (hasar kontrol resüsitasyonu) sağkalımı artırabilir; evrensel tek bir oran yoktur." },
    { id: "ts17", card: "travmatik-sok", stem: "Travmada TXA'nın zamanlaması ve dozu hangisidir?",
      opts: ["24 saat içinde 2 g bolus", "İlk 3 saatte 1 g IV 10 dakikada, ardından 1 g/8 saat", "Yalnız cerrahi sonrası", "6 saat sonra", "Oral 1 g"], ans: 1,
      exp: "TXA yaralanmadan sonraki ilk 3 saatte uygulandığında sağkalımı artırır; 1 g IV 10 dakikada, ardından 8 saatte 1 g." },
    { id: "ts18", card: "travmatik-sok", stem: "Beta bloker kullanan yaşlı travma hastasında nabız 80/dk ve SKB 105 mmHg. Hangisi doğrudur?",
      opts: ["Şok yoktur", "Beta bloker taşikardiyi gizleyebilir; laktat, baz açığı ve USG ile gizli şok aranmalı", "Yalnız gözlem", "Taburcu", "Kan gereksiz"], ans: 1,
      exp: "Yaşlılarda kalp hastalığı veya beta bloker nedeniyle taşikardi gelişmeyebilir; vital bulgular yanıltıcıdır, metabolik parametreler gizli şoku gösterir." },
    { id: "ts19", card: "travmatik-sok", stem: "Hemorajik şokta asidozun koagülopatiye etkisi için doğru ifade hangisidir?",
      opts: ["Hafif asidoz bile pıhtılaşmayı tamamen durdurur", "Asidoz pH 7,0'ın altına inene kadar tek başına önemli etki yapmaz", "Asidoz pıhtılaşmayı artırır", "Asidoz önemsizdir", "Yalnız alkaloz etkilidir"], ans: 1,
      exp: "Asidoz pH 7,0'ın altına düşene kadar tek başına koagülopatide önemli bir etkiye sahip değildir; diğer faktörlerle birlikte etkilidir." },
    { id: "ts20", card: "travmatik-sok", stem: "Kanayan travma hastasına hipotermiyi önlemek için doğru uygulama hangisidir?",
      opts: ["Oda sıcaklığında kristaloid", "Isıtılmış sıvı ve kan, eksojen ısı kaybını önleme", "Soğuk SF", "Buz uygulaması", "Hipotermi önemsizdir"], ans: 1,
      exp: "Oda sıcaklığında kristaloid hipotermi, hemodilüsyon ve asidoza katkıda bulunur; başlangıç bolusu ısıtılmış verilir ve hipotermi önlenir." }
  ]
});

  // 42-yasli-travma.js
T({
  card: {
    id: "yasli-travma",
    title: "Yaşlılarda travma",
    cat: "travma",
    src: "YTRAVMA",
    checked: "22 Aralık 2026",
    tags: "yaşlı travma geriatrik travma kırılganlık fried düşme antikoagülan şok indeksi laktat baz açığı kaburga kırığı odontoid kafa travması pelvis kırığı istismar",
    lead: "Yaşlıda normal vital bulgular güvence değildir: 65 yaş üstünde SKB <110 hipotansiyon kabul edilebilir, şok indeksi >1 transfüzyon ihtiyacını öngörür. Basit düşme bile antikoagülanla ölümcül olabilir; görüntüleme ve yatış eşiği düşük tutulur.",
    sections: [
      { h: "Fizyoloji ve kırılganlık", items: [
        "Kalp rezervi, akciğer elastisitesi ve FRC azalır; hipoksiye yanıt %50, hiperkarbiye yanıt %40 azalır. GFR düşer, osteoporoz artar.",
        "Mortalite artışı 45 yaştan itibaren başlar.",
        "<b>Fried kırılganlığı:</b> 1 yılda istemsiz >%5 kilo kaybı, tükenmişlik, kavrama gücünde azalma, yavaş yürüme, düşük fiziksel aktivite; ≥3 kriter kırılganlıktır."
      ]},
      { h: "Mekanizma", items: [
        "Düşmeler ölümcül yaralanmaların en sık nedenidir; motorlu taşıt kazası ikinci, gençlere göre ölüm oranı 2 kat.",
        "Yanık dördüncü sık neden; yanıklar daha sık tam kattır, Baux skoru yükseldikçe mortalite artar. Penetran yaralanmaların çoğu kendine zarar verme ile ilişkilidir.",
        "İstismar ölüm riskini 3 kat artırır: kötü hijyen, tedavisiz dekübit, mekanizmaya uymayan ya da farklı evrelerde yaralar."
      ]},
      { h: "Birincil bakı", items: [
        "Antikoagülan ve antiplatelet kullanımı kanamayı ve hematom büyümesini artırır.",
        "Havayolu refleksleri azalır; servikal yaka aspirasyon riskini artırır. RSI'da sedatif dozları %20-40 azaltılır.",
        "Ağrı ve ilaçlar hipoksiye taşikardi yanıtını baskılar; solunum yetmezliği sinsi gelişir.",
        "Hipertansif zeminde 'normal' kan basıncı hipotansiyon olabilir; <b>65 yaş üstünde SKB 110 hipotansiyon sınırı</b> sayılabilir.",
        "Baz açığı >6 veya laktat >2,4 hipovolemi göstergesi; <b>şok indeksi >1</b> olan yaşlıların %83'ünde transfüzyon gerekmiştir.",
        "Beyin atrofisi kafa içi kanama bulgularını geciktirir; işitme, görme ve bilişsel bozukluk GKS'yi yanıltır.",
        "Termoregülasyon bozuk: hipotermi önlenir. Gizli yaralanmalar sık: tüm vücut BT yararlıdır."
      ]},
      { h: "Özel yaralanmalar", items: [
        "<b>Kaburga kırığı:</b> en sık düşük seviyeden düşme; en sık komplikasyon pnömoni. Hedef ağrı kontrolü ve yeterli ventilasyon.",
        "<b>Kafa travması:</b> düşük seviyeli düşme sık neden; antikoagülan ve demans-deliryum tanıyı zorlaştırır; mortalite yüksek.",
        "<b>Servikal omurga:</b> hiperekstansiyon mekanizması, odontoid kırıkları sık. Kifozda boyun altına yastık hizalamayı iyileştirir.",
        "<b>Pelvis:</b> düşük enerjiyle bile kırılır; mortalite gençlere göre 4 kat.",
        "Kalça kırığı ve 75 yaş üstü kadınlarda Colles kırığı sıktır. Antibiyotik ve tetanoz profilaksisi unutulmaz."
      ]}
    ]
  },
  sorular: [
    { id: "yt1", card: "yasli-travma", stem: "Hipertansif 78 yaşında hasta düşme sonrası SKB 112 mmHg, nabız 88/dk. Hangisi doğrudur?",
      opts: ["Hemodinami normal, şok yok", "65 yaş üstünde SKB 110 hipotansiyon sınırı sayılabilir; laktat, baz açığı ve şok indeksi bakılmalı", "Yalnız gözlem", "Taburcu", "Kan gereksiz"], ans: 1,
      exp: "Yaşlılarda hipertansiyon yaygın olduğundan normal görünen basınç hipotansiyon olabilir; SKB 110 sınır kabul edilebilir ve doku hipoperfüzyonu göstergelerine bakılır." },
    { id: "yt2", card: "yasli-travma", stem: "65 yaş üstü travma hastasında şok indeksi >1,0 neyi öngörür?",
      opts: ["Taburculuk güvenliği", "Yaklaşık %83 transfüzyon ihtiyacı", "Kafa travması", "Pnömoni", "Sepsis"], ans: 1,
      exp: "65 yaş üstünde şok indeksi >1,0 olan hastaların %83'ünde transfüzyon ihtiyacı gelişmiştir." },
    { id: "yt3", card: "yasli-travma", stem: "Yaşlı travmada hipovolemiyi gösteren laboratuvar eşikleri hangisidir?",
      opts: ["Laktat >1, baz açığı >2", "Baz açığı >6 veya laktat >2,4", "Laktat >10", "Hb <12", "Trombosit <150"], ans: 1,
      exp: "Baz açığı >6 ya da laktat >2,4 hipovolemi göstergesidir." },
    { id: "yt4", card: "yasli-travma", stem: "Yaşlı travma hastasında RSI sırasında sedatif dozları için öneri hangisidir?",
      opts: ["Doz %50 artırılır", "Kardiyovasküler depresyonu azaltmak için %20-40 azaltılır", "Değişmez", "Sedatif verilmez", "Yalnız ketamin kullanılır"], ans: 1,
      exp: "Yaşlılarda barbitürat, benzodiazepin ve diğer sedatiflerin dozlarının %20-40 azaltılması önerilir." },
    { id: "yt5", card: "yasli-travma", stem: "Fried fiziksel kırılganlık tanısı için kaç kriter gerekir?",
      opts: ["1", "2", "En az 3", "Tümü (5)", "4"], ans: 2,
      exp: "Kilo kaybı, tükenmişlik, kavrama gücünde azalma, yavaş yürüme ve düşük fiziksel aktiviteden en az 3'ü kırılganlığı tanımlar." },
    { id: "yt6", card: "yasli-travma", stem: "Yaşlılarda ölümcül yaralanmaların en sık nedeni hangisidir?",
      opts: ["Motorlu taşıt kazası", "Düşme", "Yanık", "Penetran yaralanma", "İstismar"], ans: 1,
      exp: "Düşmeler yaşlılarda ölümcül yaralanmaların en yaygın nedenidir; motorlu taşıt kazaları ikinci, yanıklar dördüncü sıradadır." },
    { id: "yt7", card: "yasli-travma", stem: "Kaburga kırığı olan yaşlı hastada en sık komplikasyon ve temel tedavi hedefi hangisidir?",
      opts: ["Pnömotoraks; tüp torakostomi", "Pnömoni; ağrı kontrolü ve yeterli ventilasyon", "Hemotoraks; transfüzyon", "Flail göğüs; cerrahi", "Ampiyem; antibiyotik"], ans: 1,
      exp: "Yaşlılarda kaburga kırığının en yaygın komplikasyonu pnömonidir; temel hedef ağrı kontrolü ve yeterli ventilasyondur." },
    { id: "yt8", card: "yasli-travma", stem: "Yaşlıda boyun hiperekstansiyonu ile düşme sonrası en sık görülen servikal kırık hangisidir?",
      opts: ["C7 spinöz çıkıntı", "Odontoid (dens) kırığı", "Jefferson kırığı", "Clay-shoveler", "C5 kompresyon"], ans: 1,
      exp: "Yaşlılarda hiperekstansiyon yaralanmaları klasiktir ve odontoid kırıkları oldukça yaygındır." },
    { id: "yt9", card: "yasli-travma", stem: "Belirgin kifozu olan yaşlı hastada servikal immobilizasyonda doğru uygulama hangisidir?",
      opts: ["Baş düz zemine bastırılır", "Boyun altına yastık yerleştirilerek mevcut hizalama korunur", "Sert yaka zorla takılır", "İmmobilizasyon yapılmaz", "Prone pozisyon"], ans: 1,
      exp: "Kifozu ve servikal kırığı olan hastada boyun altına yastık konarak yapılan pozisyonlama hizalamayı iyileştirir." },
    { id: "yt10", card: "yasli-travma", stem: "Yaşlıda pelvis kırığına bağlı mortalite gençlere göre nasıldır?",
      opts: ["Aynı", "2 kat", "4 kat fazla", "Daha düşük", "10 kat"], ans: 2,
      exp: "Pelvik kırıklara bağlı ölüm oranı yaşlılarda gençlere göre 4 kat fazladır; düşük enerjili düşmelerde bile kırık sık görülür." },
    { id: "yt11", card: "yasli-travma", stem: "Varfarin kullanan 82 yaşında hasta ev içinde basit düşme sonrası hafif baş ağrısıyla geliyor, GKS 15. Yaklaşım hangisidir?",
      opts: ["Muayene normalse taburcu", "Düşük eşikle beyin BT; antikoagülan kanamayı ağırlaştırır", "Yalnız analjezi", "Ertesi gün kontrol", "Yalnız INR"], ans: 1,
      exp: "Antikoagülan ve kırılganlık basit düşmelerde bile ciddi sonuç doğurur; beyin atrofisi bulguları geciktirir, görüntüleme ve yatış eşiği düşük tutulur." },
    { id: "yt12", card: "yasli-travma", stem: "Yaşlı hastada kafa içi kanama bulgularının geç ortaya çıkmasının nedeni hangisidir?",
      opts: ["Kan basıncının yüksekliği", "Beyin atrofisi nedeniyle kafa içinde boş alanın fazla olması", "Daha kalın kafatası", "Antikoagülan kullanımı tek başına", "Daha yüksek GKS"], ans: 1,
      exp: "Orta dereceli beyin atrofisi nedeniyle kafa içi yaralanma belirtileri nörolojik muayenede hemen fark edilmeyebilir." },
    { id: "yt13", card: "yasli-travma", stem: "Yaşlı travmada servikal yakanın olası olumsuz etkisi hangisidir?",
      opts: ["Kanamayı artırır", "Aspirasyon riskini artırır", "Hipotermi yapar", "Hipertansiyon yapar", "Etkisi yok"], ans: 1,
      exp: "Yaşla havayolu refleksleri azalır; servikal sabitleyici aspirasyon riskini artırır." },
    { id: "yt14", card: "yasli-travma", stem: "Yaşlı hastada istismarı düşündüren bulgu hangisidir?",
      opts: ["Tek yerde yeni ekimoz ve uyumlu düşme öyküsü", "Farklı iyileşme evrelerinde yaralar, tedavisiz dekübit ve kötü hijyen", "Kalça kırığı", "Colles kırığı", "Hafif hipotermi"], ans: 1,
      exp: "Kötü hijyen, tedavisiz dekübit, şüpheli mekanizmalı ve farklı iyileşme aşamasındaki yaralar istismar şüphesi uyandırmalıdır; istismar ölüm riskini 3 kat artırır." },
    { id: "yt15", card: "yasli-travma", stem: "Yaşlı yanık hastasında yanığın derinliği için hangisi doğrudur?",
      opts: ["Daha yüzeyel kalır", "Epitel yenilenmesi az olduğundan tam kat olma olasılığı yüksektir", "Derinlik yaşla değişmez", "Yalnız elektrik yanıklarında derin", "Hiç tam kat olmaz"], ans: 1,
      exp: "Yaşlılarda epitel yenilenmesi azaldığından yanıkların tam kat olma ihtimali yüksektir; Baux skoru yükseldikçe mortalite artar." },
    { id: "yt16", card: "yasli-travma", stem: "Yaşlı travmada gizli yaralanmaları saptamak için önerilen yaklaşım hangisidir?",
      opts: ["Yalnız düz grafiler", "Tüm vücut BT taraması", "Yalnız FAST", "Görüntülemeden kaçınma", "MR"], ans: 1,
      exp: "Gizli yaralanmalar bu grupta yaygındır; tüm vücut BT aksi halde kaçabilecek yaralanmaları saptamada yararlıdır." },
    { id: "yt17", card: "yasli-travma", stem: "Yaşlıda hipoksiye ve hiperkarbiye solunum yanıtındaki azalma oranları hangisidir?",
      opts: ["%10 ve %10", "Hipoksiye %50, hiperkarbiye %40", "%90 ve %90", "Değişmez", "Hipoksiye %20, hiperkarbiye %80"], ans: 1,
      exp: "Yaşlanmayla hipoksiye yanıt yaklaşık %50, hiperkarbiye yanıt %40 azalır; solunum yetmezliği sinsi gelişir." },
    { id: "yt18", card: "yasli-travma", stem: "Travmaya bağlı mortalite artışının başladığı yaş için doğru ifade hangisidir?",
      opts: ["85", "75", "65 tanım yaşı olsa da 45 yaştan itibaren artış görülür", "30", "55"], ans: 2,
      exp: "Yaşlı travma tanımı 65 yaş üstü olsa da mortalitede artış 45 yaştan itibaren izlenir." },
    { id: "yt19", card: "yasli-travma", stem: "Yaşlı travma hastasında GKS değerlendirmesini yanıltabilecek faktör olmayan hangisidir?",
      opts: ["İşitme bozukluğu", "Görme bozukluğu", "Demans", "Dil uyumsuzluğu", "Normal bilişsel işlev ve iyi işitme"], ans: 4,
      exp: "Bilişsel, işitsel ve görsel bozukluklar ile dil uyumsuzluğu GKS puanlarını yanıltabilir." },
    { id: "yt20", card: "yasli-travma", stem: "Yaşlı travmada yatış kararı için genel ilke hangisidir?",
      opts: ["Yatış eşiği yüksek tutulur", "Yatış eşiği düşük tutulur; normal vital bulgulara güvenilmez", "Yalnız kırık varsa yatış", "Yalnız GKS <13 ise", "Hepsi taburcu"], ans: 1,
      exp: "Normal vital bulgularla güvende hissedilmemeli; geriatrik travmada yatış endikasyonu düşük tutulmalıdır." }
  ]
});

  // 43-gebe-travma.js
T({
  card: {
    id: "gebe-travma",
    title: "Gebede travma",
    cat: "travma",
    src: "GTRAVMA",
    checked: "22 Aralık 2026",
    tags: "gebe travma gebelik plasenta dekolmanı sol uterin deplasman rh immünglobulin anti-d kleihauer-betke fetal fast nst kardiyotokografi resüsitatif histerotomi emniyet kemeri partner şiddeti eklampsi",
    lead: "Fetüsü kurtarmanın en iyi yolu anneyi resüsite etmektir. 20. haftadan sonra sol uterin deplasman; gebe 1200-1500 mL kaybedene kadar normal görünebilir. Hafif travmada bile dekolman için kasılma izlemi; Rh negatif her gebeye anti-D.",
    sections: [
      { h: "Fizyoloji", items: [
        "Uterus 12. haftaya kadar pelvik; 20. haftada göbek, 34-36. haftada kaburga sınırı.",
        "Tidal volüm %30-40 artar, FRC %25 azalır: hipokapni normaldir, normal PaCO2 solunum yetmezliği olabilir; hızlı desatürasyon. Diyafram 4 cm yükselir: göğüs tüpü daha yukarıdan.",
        "Plazma hacmi artar, fizyolojik anemi (Hct %31-35); lökosit 12-18 bin normal. Fibrinojen yükselir; <200 mg/dL dekolmana bağlı DİK'i düşündürür.",
        "Kalp hızı %20 artar, debi %40-50 artar; supin pozisyonda aortokaval bası debiyi %30 düşürür. 2. trimesterde KB 5-15 mmHg düşer. Sol aks sapması ve düz-ters T dalgası normal olabilir.",
        "Mide boşalması gecikir: her gebe tok kabul edilir. Simfiz pubis 7. ayda 4-8 mm genişler; pelvik damarlar masif retroperiton kanama yapabilir. Peritonit bulguları daha silik."
      ]},
      { h: "Birincil bakı", items: [
        "Üreme çağındaki her kadın aksi kanıtlanana kadar gebe kabul edilir.",
        "Tüm gebe entübasyonları zor havayolu: en deneyimli kişi, daha küçük tüp (6-7), RSI. SpO2 >%95.",
        "Damar yolu diyafram üstünden; intraosseözde humerus.",
        "Sol uterin deplasman: manuel itme ya da spinal kısıtlamada 15-30° sola eğim.",
        "Hemorajik şokta vazopressör ilk seçenek değildir (uterin akımı azaltır); erken kristaloid ve kan, MTP aktive edilir. Rh negatifte 0 negatif kan; yoksa ABO uyumlu Rh pozitif verilir.",
        "Travma sonrası nöbette ilk ilaç magnezyum sülfat; eklampside kan basıncı agresif düşürülür.",
        "FAST birincil bakının parçasıdır; anne instabilse fetal FAST ertelenir. Fetal kalp hızı normali 120-160; femur >4 cm yaşayabilirlik göstergesi."
      ]},
      { h: "Plasenta dekolmanı ve Rh", items: [
        "Ağır gebe travmasının %40'ında görülür; travmada fetal ölümün ikinci sık nedeni. Çoğu ilk 6 saatte, 24 saate kadar bildirilmiştir.",
        "Vajinal kanama olmayabilir. En duyarlı belirteç <b>uterus kasılmaları</b>; klasik üçlü kasılma, kanama, karın ağrısı. Açıklanamayan hipotansiyonda dekolman düşün.",
        "USG ve Kleihauer-Betke dekolmanda güvenilir değildir; BT en üstün tetkiktir. İlk 4 saatte <6 kasılma olanlarda dekolman bildirilmemiştir.",
        "NST ikincil bakıda başlatılır ama anneye yönelik tetkikleri geciktirmez; hafif yaralı gebe bile izlem için yatırılabilir.",
        "<b>Rh negatif her travmalı gebeye</b>, test negatif ya da yapılmamış olsa da, ilk 72 saatte en az 300 mikrogram anti-D (<30 mL fetal kan için yeterli)."
      ]},
      { h: "Görüntüleme, arrest, iletişim", items: [
        "Endikeyse radyasyonlu görüntüleme yapılır; 5 rad altında teratojenite ve kayıp riski çok düşük, BT dahil travma görüntülemeleri bunun çok altında.",
        "Emniyet kemerinin kucak kısmı uterusun üstünden takılırsa dekolman ve rüptür riski artar; hiç takmamak en kötüsü. Düşme sonrası yatan gebelerin %80'i 3. trimesterde.",
        "Penetran yaralanmada uterus büyüdükçe diğer organlar korunur, annenin prognozu iyi, fetüsünki kötü.",
        "Maternal arrest: supin kompresyon + manuel sol uterin deplasman; fundus göbek hizası veya üstündeyse ve 5 dakikada ROSC yoksa resüsitatif histerotomi (4. dakikada başla, 5. dakikada doğurt).",
        "Fetüs >22 hafta ise yenidoğan yoğun bakımı haberdar edilir. 'Anne ve bebek' terimleri kullanılır; tüm gebeler partner şiddeti için taranır."
      ]}
    ]
  },
  sorular: [
    { id: "gt1", card: "gebe-travma", stem: "28 haftalık gebe travma hastası sırtüstü sedyede hipotansif. İlk yapılması gereken basit müdahale hangisidir?",
      opts: ["Vazopressör", "Sol uterin deplasman (manuel ya da 15-30° sola eğim)", "Trendelenburg", "Acil sezaryen", "Albumin"], ans: 1,
      exp: "20. haftadan sonra supin pozisyonda aortokaval bası debiyi %30 düşürür; sol uterin deplasman venöz dönüşü ve fetal akımı artırır." },
    { id: "gt2", card: "gebe-travma", stem: "Gebe travma hastasında plasenta dekolmanının en duyarlı belirteci hangisidir?",
      opts: ["Vajinal kanama", "Uterus kasılmaları", "Karın ağrısı", "Kleihauer-Betke pozitifliği", "USG'de retroplasental hematom"], ans: 1,
      exp: "Uterus kasılmaları dekolmanın en duyarlı belirleyicisidir; vajinal kanama olmayabilir, USG ve Kleihauer-Betke güvenilir değildir." },
    { id: "gt3", card: "gebe-travma", stem: "Rh negatif, hafif travmalı, Kleihauer-Betke testi negatif 30 haftalık gebe. Anti-D için doğru karar hangisidir?",
      opts: ["Test negatif, verilmez", "Test sonucundan bağımsız en az 1 doz (300 mikrogram) ilk 72 saatte verilir", "Yalnız vajinal kanama varsa", "Doğumdan sonra", "Yalnız penetran travmada"], ans: 1,
      exp: "Rh negatif tüm travmalı gebelere testler negatif olsa veya yapılmamış olsa bile en az 1 doz Rh immünglobulin verilir; 300 mikrogram <30 mL fetal kanamaya yeterlidir." },
    { id: "gt4", card: "gebe-travma", stem: "Gebede kan basıncı ve nabız normalken kayda değer kanama olabilmesinin nedeni hangisidir?",
      opts: ["Kan hacminin azalması", "Artmış plazma hacmi; 1200-1500 mL kayba kadar bulgu vermeyebilir, uterin akım ise erken azalır", "Bradikardi", "Hiperkoagülabilite", "Böbrek kan akımı"], ans: 1,
      exp: "Sağlıklı gebe 1200-1500 mL kaybedene kadar hipovolemi bulgusu göstermeyebilir; bu sırada uterusa giden kan azalır ve fetal distres gelişir." },
    { id: "gt5", card: "gebe-travma", stem: "Hemorajik şoktaki gebede vazopressörün ilk seçenek olmamasının nedeni hangisidir?",
      opts: ["Etkisiz olması", "Uterin kan akımını azaltıp fetal hipoksiye yol açabilmesi", "Teratojen olması", "Aritmi yapması", "Pahalı olması"], ans: 1,
      exp: "Vazopressörler uterin kan akımını azaltarak fetal hipoksiye neden olabilir; erken kristaloid ve kan ürünü verilir, MTP aktive edilir." },
    { id: "gt6", card: "gebe-travma", stem: "Gebede plasenta dekolmanı için en üstün tanı yöntemi hangisidir?",
      opts: ["USG", "Kleihauer-Betke", "BT", "Fizik muayene", "Amniyosentez"], ans: 2,
      exp: "Dekolmanda USG ve Kleihauer-Betke güvenilir değildir; BT en üstün tetkiktir. NST anlık ve duyarlı izlem aracıdır." },
    { id: "gt7", card: "gebe-travma", stem: "Gebe travma hastasında damar yolu tercihi hangisidir?",
      opts: ["Femoral ven", "Diyafram üstü damar yolu; intraosseözde humerus", "Safen ven", "Tibia intraosseöz", "Fark etmez"], ans: 1,
      exp: "Gebe uterus VCİ basısı yapacağından diyafram altı yollar resüsitasyonda etkin değildir; IO için humerus tercih edilir." },
    { id: "gt8", card: "gebe-travma", stem: "34 haftalık gebede PaCO2 40 mmHg. Yorum hangisidir?",
      opts: ["Normal", "Gebelikte normal hipokapni olduğundan solunumsal asidoz ve yetmezliğe işaret edebilir", "Metabolik alkaloz", "Hiperventilasyon", "Ölçüm hatası"], ans: 1,
      exp: "Gebelikte artan dakika ventilasyonu hipokapni yapar; gebe olmayan için normal PaCO2 gebede solunumsal asidoz ve yetmezliği gösterebilir." },
    { id: "gt9", card: "gebe-travma", stem: "Gebe travma hastasında fibrinojen 150 mg/dL. Ne düşünülmelidir?",
      opts: ["Normal gebelik değeri", "Plasenta dekolmanına bağlı DİK", "Dehidratasyon", "Laboratuvar hatası", "Preeklampsi tek başına"], ans: 1,
      exp: "Gebelikte fibrinojen yükselir; <200 mg/dL dekolmanın sık komplikasyonu olan DİK göstergesi olabilir." },
    { id: "gt10", card: "gebe-travma", stem: "Gebe travma hastasında başka nedeni olmayan yeni nöbet. İlk ilaç hangisidir?",
      opts: ["Levetirasetam", "Magnezyum sülfat", "Fenitoin", "Diazepam tek başına", "Valproat"], ans: 1,
      exp: "Yeni başlayan nöbet eklampsi olabilir; gebe travmasında nöbette ilk tercih MgSO4'tür ve eklampside kan basıncı agresif düşürülür." },
    { id: "gt11", card: "gebe-travma", stem: "Gebe travmada BT gerektiğinde radyasyon için doğru ifade hangisidir?",
      opts: ["Gebede BT kontrendike", "Endikeyse yapılır; 5 rad altında risk çok düşük ve travma BT'leri bunun çok altında", "Yalnız 3. trimesterde", "Yalnız MR", "Kurşun önlükle bile yapılmaz"], ans: 1,
      exp: "Klinik endikasyon varsa görüntüleme yapılır; 5 rad altında teratojenite ve fetal kayıp riski çok azdır, tekrarlayan çekimlerden kaçınılır." },
    { id: "gt12", card: "gebe-travma", stem: "Hafif araç kazası geçiren 32 haftalık gebede ilk 4 saatlik NST'de 4 kasılma oldu, bulgular normal. Yorum hangisidir?",
      opts: ["Dekolman olasılığı yüksek", "İlk 4 saatte <6 kasılma olanlarda dekolman bildirilmemiştir", "Acil sezaryen", "Anti-D gerekmez", "Hemen taburcu"], ans: 1,
      exp: "Literatürde ilk 4 saatte 6'dan az kasılma olan hastalarda dekolman bildirilmemiştir; ancak Rh negatifse anti-D ve obstetrik değerlendirme yine gereklidir." },
    { id: "gt13", card: "gebe-travma", stem: "Gebede travma sonrası plasenta dekolmanı çoğunlukla ne zaman ortaya çıkar?",
      opts: ["İlk 30 dakikada", "İlk 6 saatte; 24 saate kadar bildirilmiştir", "1 hafta sonra", "Yalnız doğumda", "48. saatten sonra"], ans: 1,
      exp: "Dekolmanların çoğu ilk 6 saatte görülür, 24 saat sonra ortaya çıkan vakalar da vardır." },
    { id: "gt14", card: "gebe-travma", stem: "Gebede travmatik maternal arrestte resüsitatif histerotomi endikasyonu hangisidir?",
      opts: ["Her gebelik haftasında", "Fundus göbek hizası veya üstündeyse ve uygun resüsitasyona rağmen 5 dakikada ROSC yoksa", "Yalnız fetal kalp atımı varsa", "30 dakika sonra", "Yalnız ameliyathanede"], ans: 1,
      exp: "Uterus göbek seviyesinde veya üstündeyse ve ilk 5 dakikada ROSC sağlanamamışsa fetal kalp aktivitesinden bağımsız düşünülür; 4. dakikada başlanıp 5. dakikada doğum en iyi sonuç verir." },
    { id: "gt15", card: "gebe-travma", stem: "Maternal arrestte uterusun erken boşaltılmasının anneye etkisi hangisidir?",
      opts: ["Etkisi yoktur", "Aortokaval basıyı kaldırarak ROSC olasılığını belirgin artırır (>%50)", "Kanamayı artırıp ROSC'u azaltır", "Yalnız fetüse yararlı", "Kompresyonu engeller"], ans: 1,
      exp: "Uterusun erken boşaltılması fetüsün yaşama şansı olmasa bile aortokaval basıyı kaldırıp venöz dönüşü artırarak annede ROSC olasılığını artırır." },
    { id: "gt16", card: "gebe-travma", stem: "Rh negatif gebe masif kanamada; 0 negatif kan yok. Doğru yaklaşım hangisidir?",
      opts: ["Kan verme, kristaloide devam", "ABO uyumlu Rh pozitif kan ver; annenin resüsitasyonu önceliklidir", "Yalnız TDP", "Önce anti-D ver, kan bekle", "Albumin"], ans: 1,
      exp: "Rh negatif kan yoksa ABO uyumlu Rh pozitif kan verilebilir; hemorajik şokta yararı Rh duyarlanma riskinden ağır basar." },
    { id: "gt17", card: "gebe-travma", stem: "Gebede entübasyon için hangisi doğrudur?",
      opts: ["Daha büyük tüp (8-8,5) tercih edilir", "Zor havayolu kabul edilir; daha küçük tüp (6-7) ve RSI, en deneyimli kişi", "RSI gerekmez", "Mide boş kabul edilir", "Preoksijenizasyon gerekmez"], ans: 1,
      exp: "Havayolu ödemi ve hiperemisi, artmış aspirasyon riski ve azalmış FRC nedeniyle tüm gebe entübasyonları zor kabul edilir; küçük tüp ve RSI kullanılır." },
    { id: "gt18", card: "gebe-travma", stem: "Gebede araç kazasında emniyet kemeriyle ilgili olumsuz sonuçla ilişkili durum hangisidir?",
      opts: ["Omuz kemerinin göğüs ortasından geçmesi", "Kucak kemerinin uterusun üstünden takılması", "Üç noktalı kemer kullanımı", "Kucak kemerinin kalçadan geçmesi", "Hava yastığı"], ans: 1,
      exp: "Kucak kemerinin uterusun çok yukarısına takılması uterusa doğrudan kuvvet uygulayıp erken membran rüptürü ve dekolman riskini artırır; hiç takmamak en kötü sonuçla ilişkilidir." },
    { id: "gt19", card: "gebe-travma", stem: "Fetal FAST ile değerlendirilen ve fetüsün yaşayabilir olduğunu tahmin ettiren ölçüm hangisidir?",
      opts: ["Baş çevresi >10 cm", "Femur uzunluğu >4 cm", "Fetal kalp hızı >100", "Amniyon indeksi >5", "Plasenta kalınlığı"], ans: 1,
      exp: "Fetal femur uzunluğu >4 cm ise fetüs yaşayabilir olarak tahmin edilir; normal fetal kalp hızı 120-160/dk'dır." },
    { id: "gt20", card: "gebe-travma", stem: "Gebede penetran karın yaralanmasının seyri için hangisi doğrudur?",
      opts: ["Anne ve fetüs prognozu kötü", "Büyüyen uterus diğer organları korur; anne prognozu iyi, fetal sonuçlar kötü", "Uterus yaralanması nadir", "Fetal prognoz iyi", "Penetran travma gebede görülmez"], ans: 1,
      exp: "Uterus büyüdükçe diğer karın içi organların yaralanma sıklığı azalır, uterus yaralanması artar; annenin prognozu iyi, fetüsünki genellikle kötüdür." }
  ]
});

  // 44-pelvis.js
T({
  card: {
    id: "pelvis",
    title: "Pelvis yaralanmaları",
    cat: "travma",
    src: "PELVIS",
    checked: "22 Aralık 2026",
    tags: "pelvis kırığı pelvik halka open book açık kitap lateral kompresyon vertikal yırtılma pelvik binder sargı anjiyoembolizasyon preperitoneal tampon reboa asetabulum judet üretra retrograd üretrografi destot l5 transvers çıkıntı",
    lead: "Açıklanamayan hipotansiyon tek bulgu olabilir. Pelvisi bir kez ve nazikçe muayene et, şokta hiç zorlama. Büyük trokanter hizasından bağla, hemostatik resüsitasyon ve 3 saat içinde TXA. Arteriyel kanama azdır ama öldüren odur: anjiyoembolizasyon.",
    sections: [
      { h: "Mekanizma ve anatomi", items: [
        "Yüksek enerji: araç içi ve motosiklet kazası, yaya çarpması, yüksekten düşme, ezilme. Yaşlıda osteopeni nedeniyle sandalyeden düşme bile izole pubik ramus kırığı yapar.",
        "Halkada tek kırık çoğunlukla stabildir; iki noktadan kırık instabildir.",
        "İliak arter ve venler sakroiliak eklemlere yakın seyreder; kanamanın çoğu venöz pleksus ve kırık kemik yüzeylerinden.",
        "Şokla gelen pelvis kırığında mortalite yaklaşık %30."
      ]},
      { h: "Muayene", items: [
        "Pelvik ağrı, yük verememe, açıklanamayan şok; skrotal veya perineal hematom (Destot), kırık ya da çıkık olmadan bacak boyu farkı veya rotasyon.",
        "İliak kanatlara kompresyon yalnız bir kez ve hafifçe; şokta ya da gözle görülür kırıkta yapılmaz. Tekrarlayan manipülasyon kanamayı artırır.",
        "Meatusta kan üretra yaralanmasını düşündürür; rektal tuşede sfinkter tonusu, ekstremitede nabız, motor ve duyu.",
        "Karın, retroperiton, jinekolojik ve ürolojik yaralanma aksi kanıtlanana kadar düşünülür."
      ]},
      { h: "Görüntüleme", items: [
        "AP pelvis grafisi ilk adım; normal grafiye rağmen şüphe sürüyorsa BT.",
        "Grafide kırık görülürse eşlik eden kırık ve instabilite için BT. Kontrastlı BT ekstravazasyon, hematom ve bağ yaralanmasını gösterir.",
        "Sakral hassasiyet posterior halka hasarını düşündürür: BT.",
        "Asetabulum şüphesinde BT eşiği düşük; düz grafide AP ile iliak oblik ve obturator oblik (Judet) görünümleri.",
        "L5 transvers çıkıntı kırığı iliolumbar bağın zayıfladığını gösterir ve instabil pelvis kırığı olasılığını belirgin artırır.",
        "Pelvis kırığında FAST yanlış pozitif olabilir (hematom, mesane rüptüründen idrar): yanlış pozitiflik %30'a kadar."
      ]},
      { h: "Kırık tipleri", items: [
        "Lateral kompresyon: en sık (%60-70), mortalite yaklaşık %8. En az bir ramus kırığı; ilerledikçe sakral ezilme, iliak kanat (hilal) kırığı ve karşı tarafta açık kitap.",
        "Ön-arka kompresyon (açık kitap): simfizi açar, sakroiliak bağları yırtar; pelvik hacim artar, retroperiton kanama ağır olabilir.",
        "Vertikal yırtılma: en nadir (yaklaşık %5); yüksekten düşme ve atlama.",
        "Kanama kontrolü gerektirme olasılığı en yüksek olanlar: ağır ön-arka kompresyon ve vertikal yırtılma. Açık pelvis kırığı ve 64 yaş üstü de kanama girişimi gereksinimini öngörür.",
        "Avülsiyon kırıkları 14-17 yaş sporcularda ani kas kasılmasıyla; halkayı bozmaz, genellikle cerrahi gerekmez.",
        "Asetabulum kırığı: kuvvet kalçadan ya da femur boyunca geriye iletilir; siyatik sinir hasarı sık. Ortopedi ve yatış gerekir."
      ]},
      { h: "Tedavi ve kanama kontrolü", items: [
        "Pelvik binder ya da sıkıca katlanmış çarşaf büyük trokanterler hizasından; ayak bilekleri birbirine bağlanabilir.",
        "Hemostatik resüsitasyon: kristaloidi sınırla, kan ürünleri dengeli, ilk 3 saatte TXA.",
        "Pelvis 4 litreden fazla kan alabilir; izole pelvis kırığı da şok yapabilir.",
        "Transfüzyon ya da girişim ihtiyacını düşündürenler: başvuru hematokriti <%30, BT'de pelvik hematom, gelişte sistolik <90 mmHg. Biri varsa yoğun bakım.",
        "Arteriyel kanama olguların %10-15'inde, çoğu süperior gluteal ve obturator arterden; şok ve ölümden sorumlu olan budur.",
        "Diğer kanama odakları dışlanmış instabil hastada: eksternal fiksasyonla birlikte ya da değil, anjiyoembolizasyon. Eksternal fiksasyon venöz kanamada etkilidir.",
        "Anjiyografi hemen yapılamıyorsa ya da önce laparotomi gerekiyorsa preperitoneal tamponlama; REBOA köprü seçenektir."
      ]},
      { h: "Komplikasyonlar", items: [
        "Üretra yaralanması şüphesinde sonda takmadan önce retrograd üretrografi.",
        "Ön halka kırıklarında vajinal laserasyon; rektal yaralanma iskium kırığı ve üriner yaralanmayla birlikte görülür, saptanınca gram negatiflere etkili antibiyotik.",
        "Sinir kökü yaralanması olguların %10-15'inde; sakrumun en iç bölgesini tutan kırıklarda %50'ye kadar.",
        "Uzun dönem: kronik ağrı, cinsel işlev bozukluğu, kalıcı fonksiyon kaybı."
      ]}
    ]
  },
  sorular: [
    { id: "pv1", card: "pelvis", stem: "Araç dışı yaya çarpması sonrası gelen hastada TA 78/40, FAST negatif, akciğer grafisi normal, pelvis grafisinde simfiz ayrışması ve sağ sakroiliak açılma var. Acil serviste ilk yapılması gereken hangisidir?",
      opts: ["Pelvik kompresyon testini tekrarlayıp instabiliteyi doğrulamak", "Büyük trokanter hizasından pelvik binder uygulamak ve kan ürünüyle resüsitasyona başlamak", "Hemen kontrastlı tüm vücut BT'ye götürmek", "Üretral sonda takıp idrar çıkışını izlemek", "2 litre kristaloid yükleyip yanıtı beklemek"], ans: 1,
      exp: "Açık kitap tipi yaralanmada şok varsa önce pelvik hacmi küçültüp kırık uçlarını sabitlemek ve hemostatik resüsitasyon gerekir. Muayene tekrarlanmaz; instabil hasta BT'ye gönderilmez." },
    { id: "pv2", card: "pelvis", stem: "Pelvik binder ya da çarşaf nereye yerleştirilmelidir?",
      opts: ["İliak krestlerin üstüne", "Göbek hizasına", "Büyük trokanterlerin hizasına", "Uyluk ortasına", "Spina iliaka anterior superiorların üstüne"], ans: 2,
      exp: "Sargı büyük trokanterler hizasında sıkıca uygulanır; ayak bileklerinin birbirine bağlanması pelvik hacmi daha da azaltabilir." },
    { id: "pv3", card: "pelvis", stem: "Pelvis kırığında hemodinamik bozulmadan en çok sorumlu tutulan ama olguların küçük bir kısmında bulunan kanama kaynağı hangisidir ve hangi tedaviye yanıt verir?",
      opts: ["Venöz pleksus, anjiyoembolizasyon", "Arteriyel dallar, anjiyoembolizasyon", "Kırık kemik yüzeyi, embolizasyon", "Venöz pleksus, REBOA", "İnternal iliak ven, preperitoneal tampon"], ans: 1,
      exp: "Kanamanın çoğu venöz ve kemik kaynaklıdır, ancak şok ve ölüm daha çok olguların %10-15'inde görülen arteriyel kanamaya bağlıdır; arteriyel kanama anjiyoembolizasyonla kontrol edilir." },
    { id: "pv4", card: "pelvis", stem: "Pelvis kırığına eşlik eden arteriyel kanamada en sık sorumlu damarlar hangileridir?",
      opts: ["Eksternal iliak ve femoral arter", "Süperior gluteal ve obturator arter", "İnferior epigastrik ve sirkumfleks iliak arter", "Ortak iliak arter ve aort", "Pudendal ve uterin arter"], ans: 1,
      exp: "İnternal iliak arterin dallarından en sık süperior gluteal ve obturator arter etkilenir." },
    { id: "pv5", card: "pelvis", stem: "En sık görülen pelvis kırığı tipi ve tipik bulgusu hangisidir?",
      opts: ["Açık kitap; simfiz ayrışması", "Lateral kompresyon; en az bir pubik ramus kırığı", "Vertikal yırtılma; hemipelvisin yukarı yer değiştirmesi", "Avülsiyon; iskial tüberozite", "Asetabulum arka duvar kırığı"], ans: 1,
      exp: "Lateral kompresyon pelvis kırıklarının %60-70'ini oluşturur; en az bir pubik ramus kırığı vardır, ilerledikçe sakral ezilme ve karşı tarafta rotasyon eklenir." },
    { id: "pv6", card: "pelvis", stem: "Kanama kontrolü girişimi gerektirme olasılığı en yüksek pelvis kırığı tipleri hangileridir?",
      opts: ["Lateral kompresyon tip I ve avülsiyon", "Ağır ön-arka kompresyon ve vertikal yırtılma", "İzole ramus ve koksiks kırığı", "İliak kanat ve sakrum kompresyon kırığı", "Asetabulum ön duvar ve iskium gövde kırığı"], ans: 1,
      exp: "Ağır ön-arka kompresyon (açık kitap) ve vertikal yırtılma tipleri kanama kontrolü girişimine en çok gereksinim duyulanlardır; açık kırık ve ileri yaş da öngörücüdür." },
    { id: "pv7", card: "pelvis", stem: "Pelvis kırığı olan hastada aşağıdakilerden hangisi transfüzyon ya da kanama girişimi gereksinimini ve yoğun bakım ihtiyacını düşündüren ölçütlerden biri DEĞİLDİR?",
      opts: ["Başvuru hematokriti <%30", "BT'de pelvik hematom", "Gelişte sistolik kan basıncı <90 mmHg", "Lateral kompresyon tip I kırık", "Bu üç bulgudan herhangi birinin varlığı"], ans: 3,
      exp: "Hematokrit <%30, BT'de pelvik hematom ve sistolik <90 mmHg; herhangi biri varsa yoğun bakım gerekir. Kırık tipi tek başına bu listede değildir." },
    { id: "pv8", card: "pelvis", stem: "Pelvis kırığı ve şokla gelen hastada FAST'te pelviste serbest sıvı görüldü. Bu bulgunun yorumunda hangisi doğrudur?",
      opts: ["Her zaman intraperitoneal kanamayı gösterir ve laparotomi gerekir", "Retroperiton hematom, idrar sızıntısı veya pelvik hematom sıvıyı taklit edebilir; yanlış pozitiflik %30'a kadar çıkar", "Pelvis kırığında FAST hiç yapılmamalıdır", "Sıvı varsa pelvik kaynak dışlanmış olur", "FAST negatifse pelvik kanama yoktur"], ans: 1,
      exp: "Pelvik halka yaralanmasında FAST'in intraperitoneal kanama için yanlış pozitifliği %30'a kadar ulaşabilir; karar klinik tablo ve diğer bulgularla verilir." },
    { id: "pv9", card: "pelvis", stem: "Pelvis kırığı ve süregelen şoku olan hastada diğer kanama odakları dışlandı. Önerilen tedavi hangisidir?",
      opts: ["Yalnız ek kristaloid ve izlem", "Eksternal fiksasyonla birlikte ya da değil, anjiyografi ve embolizasyon", "Elektif açık redüksiyon ve internal fiksasyon", "Yalnız TXA tekrarı", "Pelvik binderı çıkarıp yeniden muayene"], ans: 1,
      exp: "Diğer odaklar BT ya da laparotomiyle dışlanmışsa seçenek anjiyoembolizasyondur; eksternal fiksasyon venöz kanamanın kontrolüne katkı sağlar." },
    { id: "pv10", card: "pelvis", stem: "Pelvis kırığı ve şoku olan hastada anjiyografi hemen yapılamıyor. Hangisi uygun bir köprü ya da alternatif girişimdir?",
      opts: ["Preperitoneal tamponlama", "Erken açık redüksiyon ve internal fiksasyon", "Suprapubik kateter", "Kolostomi", "İliak kanat grefti"], ans: 0,
      exp: "Preperitoneal tamponlama hızla uygulanabilir; anjiyografi yapılamıyorsa ya da önce laparotomi gerekiyorsa düşünülür. REBOA da geçici köprüdür." },
    { id: "pv11", card: "pelvis", stem: "Motosiklet kazası sonrası erkek hastada meatusta kan ve perineal ekimoz var. Sonraki adım hangisidir?",
      opts: ["Foley sonda takıp hematüriyi değerlendirmek", "Sonda takmadan önce retrograd üretrografi", "Suprapubik ponksiyonla idrar örneği", "Sistoskopi", "Hemen ürolojiye sevk edip görüntüleme yapmamak"], ans: 1,
      exp: "Üretra yaralanması şüphesinde sonda takmadan önce retrograd üretrografi yapılır; körlemesine sonda kısmi yırtığı tama çevirebilir." },
    { id: "pv12", card: "pelvis", stem: "Pelvis grafisi normal, ancak sakral palpasyonla belirgin ağrısı olan yüksek enerjili travma hastasında doğru yaklaşım hangisidir?",
      opts: ["Grafi normal olduğu için taburcu", "Posterior halka hasarı düşünülerek BT", "Tekrarlayan pelvik kompresyon testi", "Yalnız lateral pelvis grafisi", "MR'ı elektif planlamak"], ans: 1,
      exp: "Sakral hassasiyet posterior halka ayrılmasını düşündürür; BT halka instabilitesini göstermede grafiden üstündür ve negatif grafiye rağmen şüphede istenir." },
    { id: "pv13", card: "pelvis", stem: "BT'de L5 transvers çıkıntı kırığı saptanan travma hastasında bu bulgunun anlamı hangisidir?",
      opts: ["Önemsiz, izole omurga yaralanmasıdır", "İliolumbar bağın zayıfladığını gösterir; instabil pelvis kırığı olasılığı belirgin artar", "Böbrek yaralanmasının kesin işaretidir", "Spinal kord yaralanmasını gösterir", "Yalnız yaşlılarda anlamlıdır"], ans: 1,
      exp: "L5 transvers çıkıntısı iliolumbar bağlarla iliak kreste bağlanır; kırığı yüksek enerjili pelvis travmasını düşündürür ve bir seride instabil pelvis kırığı olasılığı yaklaşık dokuz kat yüksek bulunmuştur." },
    { id: "pv14", card: "pelvis", stem: "Asetabulum kırığından şüphelenilen hastada düz grafide hangi görünümler birlikte değerlendirilir?",
      opts: ["AP ve lateral kalça", "AP, 45 derece iliak oblik ve 45 derece obturator oblik", "Inlet ve outlet", "Frog-leg ve AP", "Yalnız AP pelvis"], ans: 1,
      exp: "AP ile 45 derece iliak oblik ve obturator oblik görünümler Judet grafileridir. Arka asetabulum kırıkları düz grafide gözden kaçabilir; BT eşiği düşük tutulur." },
    { id: "pv15", card: "pelvis", stem: "Asetabulum kırığının en sık nörolojik komplikasyonu hangisidir?",
      opts: ["Femoral sinir hasarı", "Siyatik sinir hasarı", "Obturator sinir hasarı", "Pudendal sinir hasarı", "Lateral femoral kutanöz sinir hasarı"], ans: 1,
      exp: "Asetabulum kırıklarında siyatik sinir hasarı sık görülen bir komplikasyondur; bu hastalar ortopedi konsültasyonu ve yatış gerektirir." },
    { id: "pv16", card: "pelvis", stem: "16 yaşında sprinter, depar sırasında kasık önünde ani ağrı tarifliyor; grafide spina iliaka anterior inferiorda küçük kemik parçası var. En olası tanı ve yaklaşım hangisidir?",
      opts: ["Pelvik halka kırığı, acil cerrahi", "Avülsiyon kırığı; halkayı bozmaz, genellikle cerrahi gerekmez", "Asetabulum kırığı, Judet grafileri ve yatış", "Stres kırığı, BT anjiyografi", "Femur boyun kırığı, acil ortopedi"], ans: 1,
      exp: "Avülsiyon kırıkları iskelet gelişimi tamamlanmamış 14-17 yaş sporcularda ani güçlü kas kasılmasıyla oluşur; pelvik halkayı bozmaz ve tipik olarak cerrahi gerektirmez." },
    { id: "pv17", card: "pelvis", stem: "Pelvis kırığına eşlik eden rektal yaralanma saptandığında yapılması gereken hangisidir?",
      opts: ["Antibiyotik gerekmez", "Gram negatiflere etkili antibiyotiği saptanır saptanmaz başlamak", "Yalnız tetanoz profilaksisi", "Antibiyotiği cerrahi sonrasına bırakmak", "Yalnız gram pozitif kapsayan antibiyotik"], ans: 1,
      exp: "Rektal yaralanma nadirdir ve çoğunlukla üriner yaralanma ve iskium kırıklarıyla birliktedir; gram negatif organizmalara etkili antibiyotik hemen verilir." },
    { id: "pv18", card: "pelvis", stem: "Pelvis kırıklarına eşlik eden sinir kökü yaralanmasıyla ilgili hangisi doğrudur?",
      opts: ["Çok nadirdir (<%1)", "Olguların %10-15'inde görülür; sakrumun en iç (orta hatta uzanan) bölgesini tutan kırıklarda %50'ye kadar çıkar", "Yalnız asetabulum kırığında olur", "Yalnız gecikmiş kallusla oluşur", "Alt ekstremite muayenesi gerekmez"], ans: 1,
      exp: "Sinir kökü ya da periferik sinir yaralanması traksiyon, kanama basısı, kallus veya kemik parçasıyla oluşur; %10-15 sıklıkta, en iç sakral bölge kırıklarında daha sıktır." },
    { id: "pv19", card: "pelvis", stem: "Pelvis kırığı olan bir hastada hemostatik resüsitasyonun bileşenleri için hangisi doğrudur?",
      opts: ["Bol kristaloid, kan ürünü yalnız Hb <7 ise", "Kristaloidi sınırlamak, dengeli kan ürünleri ve ilk 3 saat içinde TXA", "Erken vazopressör, kristaloid kısıtlaması", "Yalnız taze donmuş plazma", "TXA 6. saatten sonra başlanır"], ans: 1,
      exp: "Kristaloid kullanımını sınırlayan, kan ve kan ürünlerini düşük oranlarla dengeli kullanan ve yaralanmadan sonraki 3 saat içinde TXA veren yaklaşım kan kaybını sınırlar." },
    { id: "pv20", card: "pelvis", stem: "Yüksek enerjili travmada pelvis muayenesi için hangisi doğrudur?",
      opts: ["İnstabiliteyi doğrulamak için birkaç kez kompresyon uygulanır", "Kompresyon yalnız bir kez ve hafifçe yapılır; şokta veya belirgin kırıkta yapılmaz", "Muayene yalnız grafi sonrası yapılır", "Kanamayı durdurmak için pelvis zorla kapatılır", "Bacak boyu farkı pelvis kırığını dışlar"], ans: 1,
      exp: "Tekrarlayan manipülasyon kanamayı artırır. Şokta ya da gözle görülür kırıkta kompresif manevra yapılmaz; gerekirse hafif ön ve yan bası bir kez uygulanır." }
  ]
});

  // 45-akut-agri.js
T({
  card: {
    id: "akut-agri",
    title: "Akut ağrı yönetimi",
    cat: "analjezi",
    src: "AAGRI",
    checked: "22 Aralık 2026",
    tags: "akut ağrı analjezi opioid morfin fentanil kodein tramadol meperidin petidin parasetamol asetaminofen nsaid ketamin subdissosiyatif nitröz oksit topikal lidokain kapsaisin ağrı ölçeği titrasyon karın ağrısı nöropatik ağrı",
    lead: "Ağrı en sık başvuru yakınmasıdır ve ölçütü hastanın kendi bildirimidir. Şiddete uygun ilacı ilk seferde seç ve titre et: hafif-orta ağrıda parasetamol ve NSAİİ, şiddetli ağrıda opioid. Karın ağrısında erken IV opioid tanıyı bozmaz.",
    sections: [
      { h: "Temel ilkeler", items: [
        "Acil başvuruların %70-80'inde ağrı vardır; etnik gruplar, yaşlılar, çocuklar ve bilinci değişik hastalar yetersiz tedavi riski taşır.",
        "Ağrı ve bağımlılık birbirini dışlamaz; gerektiğinde opioid kullanılır, altta yatan neden (AKS, travma) ayrıca tedavi edilir.",
        "Korku ve kaygı ağrıyı artırır; ağrı şiddetinin altın standardı hastanın öznel bildirimidir. Ölçek seçimi dil, kültür, görme-işitme ve bilişe göre uyarlanır.",
        "Yaşlıda, travmada ve intoksikasyonda sayısal ölçek yanıltıcı olabilir; davranış ve sıkıntı belirtileri de dikkate alınır."
      ]},
      { h: "Opioid reseptörleri", items: [
        "Mu-1: supraspinal analjezi. Mu-2: öfori, miyozis, solunum depresyonu, barsak hareketlerinde azalma.",
        "Delta: mu-1'den zayıf analjezi, antidepresan etki. Kappa: ADH baskılanmasıyla diürez, dissosiyasyon, deliryum, disfori.",
        "Endojen ligandlar: endorfin, enkefalin, dinorfin, endomorfin; reseptörler beyin, omurilik ve sindirim kanalında."
      ]},
      { h: "Opioidler", items: [
        "Şiddetli akut ağrının temel tedavisi; tek ajanla başla ve titre et. Fenilpiperidinler (fentanil, alfentanil, sufentanil) aynı sınıftadır.",
        "Kodein bir ön ilaçtır, analjezi morfine dönüşümüyle olur. Dönüştüren enzim bazı toplumlarda belirgin oranda eksiktir; aşırı hızlı metabolize eden emziren annede yenidoğan ölümü bildirilmiştir. Standart oral dozu tek başına parasetamol ya da NSAİİ'den daha az analjezik.",
        "Tramadol mu reseptörüne bağlanır, noradrenalin ve serotonin geri alımını zayıf baskılar; etkisi CYP450 aktivitesine göre değişir. Serotonin sendromu, ajitasyon ve nöbet yapabilir.",
        "Meperidin (petidin): öfori ve bağımlılık, yaşlıda deliryum, serotonin sendromu; 2003'te temel ilaçlar listesinden çıkarılmıştır.",
        "Yan etkiler: bulantı, kusma, kabızlık, kaşıntı, idrar retansiyonu, konfüzyon, solunum depresyonu. Hipotansiyon genellikle kısa sürelidir.",
        "Transdermal fentanil ve buprenorfin malign ağrı içindir; akut ağrıda doz titrasyonuna uygun değildir."
      ]},
      { h: "Opioid dışı ajanlar", items: [
        "Parasetamol: hafif-orta ağrı; trombosit işlevini etkilemez, antiinflamatuar değildir. Böbrek yetmezliğinde ve hafif karaciğer yetmezliğinde doz değişikliği gerekmez. Kombine reçetesiz ürünlerde toplam doz izlenir.",
        "NSAİİ: antiinflamatuar ve analjezik; sedasyon, solunum depresyonu, barsak etkisi yok. Akut kas-iskelet ağrısında tercih.",
        "NSAİİ yan etkileri: trombosit işlev bozukluğu, mide tahrişi ve kanama, nefropati. Tüm NSAİİ'ler iskemik kalp hastalığında kardiyak ölüm riskini artırır; böbrek hasarı yaşlıda, hipovolemide ve kıvrım diüretiği kullananda sık.",
        "Birkaç gün süren akut ağrıda standart dozda parasetamol ve NSAİİ'nin 3-4 saatte bir dönüşümlü verilmesi toksisiteyi azaltır."
      ]},
      { h: "Ketamin, nitröz oksit, diğerleri", items: [
        "Düşük doz (subdissosiyatif) ketamin şiddetli ağrıda opioide eklenince opioid gereksinimini azaltır; orak hücre krizinde de kullanılır. Disfori, halüsinasyon, dissosiyasyon yapabilir; solunumu az baskılar.",
        "IV lidokainin diğer analjeziklere üstünlüğü gösterilmemiştir.",
        "Nitröz oksit: kısa işlem ve hastane öncesi için hızlı başlayıp kısa süren inhalasyon ajanı; %50 ya da 70/30 karışım. Bilinç değişikliği, kafa travması, şüpheli pnömotoraks ve içi boş organ perforasyonunda kontrendike; bulantı-kusma yapar.",
        "Nöropatik ağrı (postherpetik, trigeminal) kısa etkili opioidlere zor yanıt verir; trisiklik, SSRI ya da antikonvülzan."
      ]},
      { h: "Topikal ve ilaç dışı", items: [
        "Topikal NSAİİ: burkulma, yumuşak doku travması, osteoartrit. Topikal lidokain: postherpetik nevralji, diyabetik nöropati. Kapsaisin: postherpetik nevralji.",
        "Yüksek konsantrasyonda mentol ve metil salisilatlı ürünler lokal yanık yapabilir.",
        "Soğuk uygulama, immobilizasyon, güven verme, açıklama, nefes egzersizi, müzik; TENS ve akupunktur yardımcıdır."
      ]},
      { h: "Özel durumlar", items: [
        "Bilinç değişikliği, hemodinamik instabilite, solunum yetmezliği ve çoklu travmada doz azaltılır.",
        "Yaşlıda birden fazla ağrı kaynağı, ilaç etkileşimi ve deliryum riski: yarım dozla başla.",
        "Düzenli kullanımın 4-6. haftasından sonra opioid bağımlılığı gelişebilir; reçete öncesi madde ve alkol öyküsü sorulur.",
        "Hafif böbrek yetmezliğinde birçok opioidin metabolitleri birikir; hidromorfon ve fentanil tercih edilir. Hafif karaciğer işlev bozukluğu opioid metabolizmasını az etkiler.",
        "Karın ağrısında erken IV opioid güvenlidir, değerlendirme ve tanı doğruluğunu bozmaz. Ağrının azalması hastalığın düzeldiğini göstermez: değerlendirmesiz analjezi de, analjezisiz değerlendirme de yanlıştır."
      ]}
    ]
  },
  sorular: [
    { id: "aa1", card: "akut-agri", stem: "Sağ alt kadran ağrısıyla gelen, cerrahi değerlendirmesi beklenen hastada şiddetli ağrı var. Analjezi için en uygun yaklaşım hangisidir?",
      opts: ["Cerrah görene kadar analjezik verilmez", "Erken IV opioid titrasyonu; tanı doğruluğunu bozmaz", "Yalnız oral parasetamol", "Yalnız spazmolitik", "Kas içi meperidin"], ans: 1,
      exp: "Akut karın ağrısında erken IV opioid güvenlidir ve değerlendirme, tanı ya da yönetimin doğruluğunu etkilemez. Ağrının azalması hastalığın düzeldiğini göstermez; izlem sürer." },
    { id: "aa2", card: "akut-agri", stem: "Opioid reseptörü uyarılmasıyla oluşan etkilerin eşleşmesinde hangisi doğrudur?",
      opts: ["Mu-1: solunum depresyonu", "Mu-2: supraspinal analjezi", "Kappa: ADH baskılanmasıyla diürez, disfori, dissosiyasyon", "Delta: miyozis ve kabızlık", "Kappa: öfori"], ans: 2,
      exp: "Mu-1 supraspinal analjezi; mu-2 öfori, miyozis, solunum depresyonu ve barsak hareketlerinde azalma; kappa diürez, dissosiyasyon, deliryum ve disfori; delta zayıf analjezi ve antidepresan etki." },
    { id: "aa3", card: "akut-agri", stem: "Emziren bir anneye doğum sonrası ağrı için kodein önerilmesiyle ilgili temel güvenlik kaygısı hangisidir?",
      opts: ["Kodein anne sütüne geçmez", "Aşırı hızlı metabolize eden annede morfine fazla dönüşüm nedeniyle bebekte solunum depresyonu ve ölüm bildirilmiştir", "Kodein trombosit işlevini bozar", "Kodein serotonin sendromunun en sık nedenidir", "Kodein böbrek yetmezliği yapar"], ans: 1,
      exp: "Kodein ön ilaçtır; analjezi morfine dönüşümüyle olur. Hipermetabolize eden emziren annenin bebeğinde ölüm bildirilmiştir. Ayrıca standart dozu tek başına parasetamol ya da NSAİİ'den daha zayıftır." },
    { id: "aa4", card: "akut-agri", stem: "Kodeinin analjezik etkisinin bireyler arasında büyük farklılık göstermesinin nedeni hangisidir?",
      opts: ["Doğrudan mu reseptör agonisti olması", "Analjezinin karaciğer enzimiyle morfine dönüşüme bağlı olması ve bu enzimin bazı toplumlarda belirgin oranda eksik olması", "Böbrekten değişmeden atılması", "Kan-beyin bariyerini geçmemesi", "Yalnız periferik etkili olması"], ans: 1,
      exp: "Kodein, analjezik etkisi için morfine metabolik dönüşüme gerek duyan bir ön ilaçtır; dönüştüren enzim eksikliği toplumlar arasında farklı oranlarda görülür." },
    { id: "aa5", card: "akut-agri", stem: "SSRI kullanan hastaya tramadol reçetesi düşünülüyor. Bu kombinasyonda en çok akılda tutulması gereken risk hangisidir?",
      opts: ["Hipoglisemi", "Serotonin sendromu ve nöbet", "Trombositopeni", "Hiperkalemi", "Malign hipertermi"], ans: 1,
      exp: "Tramadol mu reseptörüne bağlanmasının yanında serotonin ve noradrenalin geri alımını zayıf baskılar; serotonin sendromu, ajitasyon ve nöbet yapabilir." },
    { id: "aa6", card: "akut-agri", stem: "Tramadolün analjezik gücünün hastadan hastaya değişmesinin başlıca nedeni hangisidir?",
      opts: ["Böbrek kan akımı", "Sitokrom P450 aktivitesindeki bireysel farklar", "Mide pH'sı", "Albümin düzeyi", "Kas kitlesi"], ans: 1,
      exp: "Tramadolün opioid etkili metaboliti sitokrom P450 ile oluşur; bu nedenle analjezik güç hastanın enzim aktivitesine göre değişir." },
    { id: "aa7", card: "akut-agri", stem: "78 yaşında kalça kırığı olan hastada meperidin (petidin) kullanımından kaçınılmasının başlıca nedeni hangisidir?",
      opts: ["Etkisinin çok uzun sürmesi", "Yaşlıda deliryum ve serotonin sendromu riski, öfori ve bağımlılık eğilimi", "Trombosit işlevini bozması", "Böbrek taşı yapması", "Hipertansiyon yapması"], ans: 1,
      exp: "Meperidin öfori ve bağımlılık, yaşlıda deliryum ve serotonin sendromuyla ilişkilidir; 2003'te temel ilaçlar listesinden çıkarılmıştır." },
    { id: "aa8", card: "akut-agri", stem: "Hafif böbrek yetmezliği olan hastada şiddetli ağrı için hangi opioidler tercih edilir?",
      opts: ["Morfin ve kodein", "Hidromorfon ve fentanil", "Meperidin ve tramadol", "Kodein ve meperidin", "Böbrek yetmezliğinde opioid verilmez"], ans: 1,
      exp: "Hafif böbrek yetmezliği bile birçok opioidin metabolitlerinin atılımını bozabilir; hidromorfon ve fentanil tercih edilir. Hafif karaciğer işlev bozukluğu opioid metabolizmasını az etkiler." },
    { id: "aa9", card: "akut-agri", stem: "Parasetamol ile ilgili hangisi doğrudur?",
      opts: ["Antiinflamatuar etkisi güçlüdür", "Trombosit agregasyonunu baskılar", "Böbrek yetmezliğinde ve hafif karaciğer yetmezliğinde doz değişikliği gerekmez", "Şiddetli ağrıda opioidin yerini tutar", "İskemik kalp hastalığında kardiyak ölümü artırır"], ans: 2,
      exp: "Parasetamol hafif-orta ağrıda kullanılır, trombosit işlevini etkilemez ve antiinflamatuar değildir. Böbrek ve hafif karaciğer yetmezliğinde doz değişikliği gerekmez; kombine ürünlerde toplam doz izlenmelidir." },
    { id: "aa10", card: "akut-agri", stem: "Furosemid kullanan, ishal nedeniyle hipovolemik 82 yaşında hastaya bel ağrısı için NSAİİ düşünülüyor. En önemli risk hangisidir?",
      opts: ["Solunum depresyonu", "Akut böbrek hasarı", "Serotonin sendromu", "Miyozis", "Sedasyon"], ans: 1,
      exp: "NSAİİ ilişkili akut böbrek hasarı yaşlılarda, hipovolemide ve kıvrım diüretiği kullananlarda daha sıktır." },
    { id: "aa11", card: "akut-agri", stem: "Koroner arter hastalığı olan hastada NSAİİ kullanımıyla ilgili hangisi doğrudur?",
      opts: ["Selektif olanlar kardiyak açıdan tamamen güvenlidir", "Tüm NSAİİ'ler iskemik kalp hastalığında kardiyak ölüm riskini artırır", "NSAİİ'ler kardiyak riski azaltır", "Yalnız topikal formları risklidir", "Risk yalnız 6 ay üzeri kullanımda ortaya çıkar"], ans: 1,
      exp: "Tüm NSAİİ'ler iskemik kalp hastalığı olan hastalarda kardiyak ölüm riskini artırır; bu hastalarda seçim dikkatle yapılır." },
    { id: "aa12", card: "akut-agri", stem: "Ayak bileği burkulmasıyla taburcu edilecek hastada birkaç gün sürecek ağrı için, yan etkiyi azaltırken etkili analjezi sağlayan yaklaşım hangisidir?",
      opts: ["Oral kodein", "Standart dozda parasetamol ve NSAİİ'nin 3-4 saatte bir dönüşümlü kullanımı", "Transdermal fentanil", "Meperidin tablet", "Yalnız istirahat"], ans: 1,
      exp: "Birkaç gün süren akut ağrıda parasetamol ve NSAİİ'nin standart dozda dönüşümlü verilmesi toksik yan etkileri azaltır. Burkulmada topikal NSAİİ de etkilidir." },
    { id: "aa13", card: "akut-agri", stem: "Akut kırık ağrısı için transdermal fentanil bandı neden uygun değildir?",
      opts: ["Etkisiz olduğu için", "Malign ağrı için tasarlanmıştır ve akut ağrıda doz titrasyonuna uygun değildir", "Yalnız çocuklarda kullanıldığı için", "Antiinflamatuar etkisi olmadığı için", "Ağızdan alındığı için"], ans: 1,
      exp: "Transdermal fentanil ve buprenorfin özellikle malign ağrıda kullanılır; akut ağrıda titrasyon gerekir ve yan etki gelişirse bant çıkarılmalıdır." },
    { id: "aa14", card: "akut-agri", stem: "Orak hücre vazo-oklüzif krizinde yüksek doz opioide rağmen ağrısı süren hastaya eklenebilecek ve opioid gereksinimini azaltan ajan hangisidir?",
      opts: ["Meperidin", "Düşük doz (subdissosiyatif) IV ketamin", "Kodein", "IV lidokain bolus", "Diazepam"], ans: 1,
      exp: "Düşük doz ketamin şiddetli ağrıda opioidlerle birlikte etkilidir ve opioid miktarını azaltır; orak hücre krizinde de kullanılır. Disfori ve dissosiyatif belirtiler görülebilir." },
    { id: "aa15", card: "akut-agri", stem: "Düşük doz ketaminle ilgili hangisi doğrudur?",
      opts: ["Belirgin solunum depresyonu yapar", "Analjezik dozda disfori, halüsinasyon ve dissosiyatif belirtiler görülebilir", "Hiçbir zaman tek başına etkili değildir", "Fenilpiperidin türevidir", "Yalnız kas içi verilir"], ans: 1,
      exp: "Ketamin fensiklidin türevidir; solunumu az baskılar. Düşük dozda bile disfori, halüsinasyon ve dissosiyasyon görülebilir; bazen akut şiddetli ağrıda tek başına etkilidir." },
    { id: "aa16", card: "akut-agri", stem: "Motosiklet kazası sonrası GKS 13, sol hemitoraksta hassasiyet olan hastada analjezi için nitröz oksit düşünülüyor. Doğru yaklaşım hangisidir?",
      opts: ["%50 karışım güvenle uygulanır", "Bilinç değişikliği, kafa travması ve şüpheli pnömotoraks nedeniyle kontrendikedir", "70/30 karışım tercih edilir", "Yalnız maskeyle verilirse güvenlidir", "Önce akciğer grafisi normal ise verilir, kafa travması önemsizdir"], ans: 1,
      exp: "Nitröz oksit bilinç değişikliği, kafa travması, şüpheli pnömotoraks ve içi boş organ perforasyonunda kontrendikedir. Kapalı gaz boşluklarını genişletir." },
    { id: "aa17", card: "akut-agri", stem: "Zona sonrası gelişen ve kısa etkili opioide yanıt vermeyen yanıcı ağrıda acil serviste başlanabilecek uygun seçenek hangisidir?",
      opts: ["Meperidin", "Trisiklik antidepresan, SSRI ya da antikonvülzan; topikal lidokain veya kapsaisin", "Yalnız NSAİİ", "Nitröz oksit", "Transdermal fentanil"], ans: 1,
      exp: "Postherpetik nevralji gibi nöropatik ağrılar kısa etkili opioidlerle zor kontrol edilir; şüphede trisiklik, SSRI ya da antikonvülzan, ayrıca topikal lidokain ve kapsaisin etkilidir." },
    { id: "aa18", card: "akut-agri", stem: "Yaşlı hastada akut ağrının opioidle tedavisinde hangisi doğrudur?",
      opts: ["Erişkin tam dozla başlanır", "Birden fazla ağrı kaynağı, ilaç etkileşimi ve deliryum riski nedeniyle yarım dozla başlanıp titre edilir", "Opioid hiç verilmez", "Sayısal ağrı ölçeği her zaman güvenilirdir", "Meperidin tercih edilir"], ans: 1,
      exp: "Yaşlıda birden çok ağrı kaynağı, ilaç etkileşimi ve deliryum riski vardır; yarım dozla başlanır. Görme, işitme ve bilişsel bozukluk ölçek kullanımını zorlaştırabilir." },
    { id: "aa19", card: "akut-agri", stem: "Akut ağrı şiddetinin değerlendirilmesinde altın standart hangisidir?",
      opts: ["Kalp hızı ve kan basıncı", "Hastanın kendi öznel bildirimi", "Hekimin gözlemi", "Yüz ifadesi", "Laboratuvar değerleri"], ans: 1,
      exp: "Ağrı biliş, davranış ve sosyokültürel etkenlerden etkilenir; yönetimin temeli hastanın öznel bildirimidir. Ölçekler tedaviyi yönlendirmek ve izlemek için kullanılır." },
    { id: "aa20", card: "akut-agri", stem: "Şiddetli travma ağrısında IV opioid verildikten sonra kan basıncı hafif düştü. Hangisi doğrudur?",
      opts: ["Opioid ilişkili hipotansiyon genellikle kalıcıdır, opioid kesilir", "Opioid hipotansiyonu genellikle kısa sürelidir; çoklu travma ve instabilitede düşük dozla titre edilir", "Hemen nalokson verilir", "Opioid yerine meperidine geçilir", "Hipotansiyon hiçbir zaman opioid kaynaklı değildir"], ans: 1,
      exp: "Opioid ilişkili hipotansiyon genellikle kısa süreli ve geçicidir. Bilinç değişikliği, hemodinamik instabilite, solunum yetmezliği ve çoklu travmada doz azaltılıp titre edilir; kanama ayrıca dışlanır." }
  ]
});

  // 46-ekstremite.js
T({
  card: {
    id: "ekstremite",
    title: "Ekstremite travmaları: genel yaklaşım, el, el bileği, dirsek ve önkol",
    cat: "travma",
    src: "EKSTR",
    checked: "22 Aralık 2026",
    tags: "kırık çıkık açık kırık gustilo sefazolin salter harris skafoid enfiye çukuru perilunat lunat çay fincanı colles smith barton mallet jersey boutonniere zon 2 suprakondiller yağ yastıkçığı radius başı monteggia galeazzi terrible triad volkmann nöropraksi",
    lead: "Önce nörovasküler muayene ve belgeleme, sonra manipülasyon. Kırık kemiğin bir üst ve bir alt eklemi de görüntülenir. Açık kırıkta erken parenteral antibiyotik ve bol irrigasyon-debridman; dolaşım bozukluğunda deformite hemen düzeltilir.",
    sections: [
      { h: "Genel yaklaşım", items: [
        "Muayene: inspeksiyon, yaralanmaya yakın ve uzak eklemlerin hareket açıklığı, palpasyon (yalnız ağrıyan yer değil), nörovasküler durum. Defisit redüksiyondan önce belgelenir.",
        "Ağrı başka yere yansıyabilir: sternoklaviküler çıkık ya da humerus şaft kırığı omuz ağrısıyla gelebilir. Omuz travması ve yutma güçlüğü: arka sternoklaviküler çıkık (BT ile gösterilir).",
        "İlk gün görüntülemede saklanabilen kırıklar: skafoid, deplase olmayan radius başı, metatars stres kırığı; tanı 7-10. günde kemik rezorpsiyonuyla netleşir.",
        "Çocukta büyüme plağını kırıktan ayırmak için karşı taraf grafisi gerekebilir. Salter-Harris 5 başlangıçta görünmeyebilir: plak hassasiyeti ve aksiyel yüklenme öyküsü uyarıcıdır.",
        "Konsültana kırığı tarif et: açık/kapalı, yer, eklem içi uzanım, hat yönü, yer değiştirme, kısalma, açılanma."
      ]},
      { h: "Açık kırık ve acil durumlar", items: [
        "Açık kırığın başlıca komplikasyonu osteomiyelittir; parenteral antibiyotik hemen başlanır, ancak tek başına yetmez: bol irrigasyon ve debridman şarttır.",
        "Antibiyotik ideal olarak ilk saatte (ATLS 11): tip 1 ve 2'de <b>sefazolin</b>; tip 3'te sefazolin ya da seftriaksona <b>gentamisin</b> eklenir. Toprak, dışkı, çiftlik kirlenmesinde ayrıca yüksek doz penisilin G ya da metronidazol. MRSA'da vankomisin eklenebilir.",
        "Çıkık ne kadar uzun kalırsa ödem ve spazm nedeniyle redüksiyon o kadar zorlaşır; kalça çıkığı femur başı avasküler nekrozu yapabilir.",
        "Dolaşım bozukluğu yoksa redüksiyondan önce grafi; redüksiyon öncesi ve sonrası nörovasküler muayene ve grafi.",
        "Acil ortopedi: kompartman sendromu, redükte edilemeyen çıkık, dolaşım bozukluğu, açık kırık, cerrahi gerektiren yaralanma.",
        "Nabız olsa da mekanizma damar yaralanmasını düşündürüyorsa (diz çıkığı gibi) arteriyografi. Damar hasarı redüksiyondan sonra bile geç ortaya çıkabilir."
      ]},
      { h: "El yaralanmaları", items: [
        "Yüzükler çıkarılır; karşı el ile karşılaştırılır. Anestezi öncesi motor ve duyu muayenesi; turnike 20 dakikayı geçmez.",
        "Tendonun %90'ı kesik olsa bile hareket korunabilir: dirence karşı test, dirençte ağrı kısmi kesiyi düşündürür. PIP ve MCP ekstansiyondayken DIP fleksiyonu FDP'yi test eder.",
        "Fleksör zon 1 yalnız FDP; jersey parmağı (aktif fleksiyonda zorla hiperekstansiyon) FDP avülsiyonudur, cerrahi sevk. Zon 2 kötü sonuçlu bölgedir.",
        "Ekstansör zon 1 mallet parmak: izole tendon hasarında 6-8 hafta DIP ekstansiyonda atel; kronikte kuğu boynu. Zon 3 boutonniere. Zon 5 açık yara aksi kanıtlanana kadar insan ısırığı: geniş spektrumlu antibiyotik ve tetanoz.",
        "PIP çıkığında radyal kollateral bağ daha sık koptuğu için parmak ulnara sapar."
      ]},
      { h: "El bileği yaralanmaları", items: [
        "Anatomik enfiye çukurunda hassasiyet skafoid kırığını düşündürür; skafoid en sık kırılan karpal kemiktir ve proksimal parçada avasküler nekroz gelişebilir.",
        "Skafolunat bağ el bileğinin en sık yaralanan bağıdır.",
        "Lateral grafide radius, lunatum ve kapitatum aynı eksende olmalıdır. Kapitatum lunatumun dorsaline kaymışsa perilunat çıkık; lunatum volare dönmüşse lunat çıkık (dökülmüş çay fincanı). İkisi de acil ortopedi/el cerrahisi.",
        "Colles: dorsal açılanmalı distal radius, çatal sırtı deformitesi; en sık komplikasyon karpal tünel sendromu. Smith: volar açılanma, daha instabil. Barton: eklem içi kenar kırığı ve karpal subluksasyon, cerrahi. Radial stiloid kırığı lunat çıkıkla birlikte olabilir."
      ]},
      { h: "Dirsek ve önkol", items: [
        "Belirgin ön ya da herhangi bir arka yağ yastıkçığı her zaman anormaldir (efüzyon). Radius şaft çizgisi kapitellumu ikiye bölmelidir.",
        "Radius başı kırığı erişkinde en sık dirsek kırığıdır: pronasyon-supinasyonda lateral ağrı.",
        "Dirsek çıkıklarının %90'ı posterolateraldir. Terrible triad: çıkık, radius başı ve koronoid kırığı.",
        "Suprakondiller kırık 5-10 yaş çocukta en sık dirsek kırığı, çoğu ekstansiyon tipi. Ön interosseöz sinir (OK işareti), brakiyal arter (radyal nabız), median ve radyal sinir; en ağır komplikasyon önkol kompartman sendromu (Volkmann iskemik kontraktürü).",
        "Olekranon kırığında ulnar sinir hasarı sık; koronoid kırığı arka çıkıkla ilişkilidir ve çoğunlukla BT gerekir. Tam triseps yırtığında dirsek ekstansiyona getirilemez.",
        "Monteggia: ulna proksimal üçte bir kırığı ve radius başı çıkığı. Galeazzi: radius distal üçte bir kırığı ve distal radioulnar eklem çıkığı. Önkolda kırık nadiren deplase değildir; bilek de görüntülenir."
      ]},
      { h: "Sinir yaralanması ve geç komplikasyonlar", items: [
        "Nöropraksi basit kontüzyon, aksonotmezis ağır ezilme, nörotmezis sinirin kopması (cerrahi onarım).",
        "Geç: yağ embolisi (uzun kemik), kaynamama, yanlış kaynama, travmatik artrit, avasküler nekroz, osteomiyelit, eklem katılığı, immobilizasyona bağlı DVT ve PE."
      ]}
    ]
  },
  sorular: [
    { id: "ex1", card: "ekstremite", stem: "Tibia açık kırığı olan hastada acil serviste enfeksiyonu önlemek için en doğru yaklaşım hangisidir?",
      opts: ["Yalnız oral antibiyotik", "Hemen parenteral antibiyotik ve bol irrigasyon ile debridman", "Antibiyotiği ameliyat sonrasına bırakmak", "Yalnız steril pansuman", "Yalnız tetanoz aşısı"], ans: 1,
      exp: "Açık kırıkta başlıca komplikasyon osteomiyelittir. Parenteral antibiyotik hemen başlanır; ancak tek başına yetersizdir, kontaminasyonu azaltmak için bol irrigasyon ve yeterli debridman gerekir." },
    { id: "ex2", card: "ekstremite", stem: "Tarlada traktör kazasıyla oluşan, toprak bulaşı olan açık kırıkta temel antibiyotiğe hangisinin eklenmesi düşünülür?",
      opts: ["Klindamisin tek başına", "Penisilin ya da metronidazol", "Florokinolon", "Azitromisin", "Antifungal"], ans: 1,
      exp: "Birinci kuşak sefalosporin (sefazolin) temeldir; aminoglikozit (gentamisin) tip 3'te eklenir. Toprakla kontamine yaralarda anaerop ve klostridyum için penisilin ya da metronidazol, MRSA şüphesinde vankomisin düşünülür." },
    { id: "ex3", card: "ekstremite", stem: "Düşme sonrası bilek ağrısı olan hastada anatomik enfiye çukurunda hassasiyet var, grafiler normal. Doğru yaklaşım hangisidir?",
      opts: ["Kırık yok, bandajla taburcu", "Skafoid kırığı varsayılarak immobilizasyon ve 7-10 gün sonra yeniden değerlendirme ya da ileri görüntüleme", "Hemen cerrahi", "Steroid enjeksiyonu", "Yalnız NSAİİ"], ans: 1,
      exp: "Skafoid kırığı ilk gün hiçbir yöntemle görünmeyebilir; kemik rezorpsiyonu sonrası 7-10. günde belirginleşir. Proksimal parçada avasküler nekroz riski nedeniyle şüphede immobilize edilir; BT-MR erken tanı sağlayabilir." },
    { id: "ex4", card: "ekstremite", stem: "Lateral bilek grafisinde lunatum radiusla eklemleşiyor, kapitatum lunatumun dorsaline kaymış. Tanı hangisidir?",
      opts: ["Lunat çıkık", "Perilunat çıkık", "Skafolunat ayrışma", "Smith kırığı", "Normal varyant"], ans: 1,
      exp: "Normalde radius, lunatum ve kapitatum aynı eksendedir. Kapitatumun lunatumun dorsaline yer değiştirmesi perilunat çıkıktır; lunatumun volare itilip dönmesi (dökülmüş çay fincanı) lunat çıkıktır. İkisi de acil konsültasyon ister." },
    { id: "ex5", card: "ekstremite", stem: "Lateral bilek grafisinde 'dökülmüş çay fincanı' görünümü neyi gösterir?",
      opts: ["Colles kırığı", "Lunat çıkık", "Hamatum kancası kırığı", "Skafoid bel kırığı", "Distal radioulnar eklem çıkığı"], ans: 1,
      exp: "Lunat çıkıkta lunatum radiustan avuç içine itilir ve dönerek çay fincanı görünümü verir; PA grafide lunatum üçgen şeklinde görünür." },
    { id: "ex6", card: "ekstremite", stem: "Açık el üzerine düşen yaşlı kadında çatal sırtı deformitesi ve avuç içinde uyuşma var. Bu kırığın en sık komplikasyonu hangisidir?",
      opts: ["Ulnar sinir felci", "Karpal tünel sendromu", "Avasküler nekroz", "Kompartman sendromu", "Yağ embolisi"], ans: 1,
      exp: "Colles kırığı dorsal açılanmalı distal radius kırığıdır; median sinir basısıyla palmar parestezi olur ve en sık komplikasyon karpal tünel sendromudur." },
    { id: "ex7", card: "ekstremite", stem: "Distal radiusun volar açılanmalı kırığının Colles kırığından yönetim farkı nedir?",
      opts: ["Hiç tedavi gerekmez", "Daha yüksek instabilite nedeniyle acil ortopedi izlemi gerekir", "Her zaman açık kırıktır", "Median sinir hiç etkilenmez", "Çocuklarda görülmez"], ans: 1,
      exp: "Smith (ters Colles) kırığında tedavi ve komplikasyonlar benzer, ancak instabilite sıklığı yüksek olduğu için acil ortopedik izlem gerekir." },
    { id: "ex8", card: "ekstremite", stem: "Futbol maçında rakibin formasını tutarken yüzük parmağı zorla ekstansiyona gelen oyuncu DIP'i bükemiyor. Tanı ve yaklaşım hangisidir?",
      opts: ["Mallet parmak; 6-8 hafta atel", "Jersey parmağı (FDP avülsiyonu); cerrahi sevk", "Boutonniere; konservatif", "Kollateral bağ yırtığı; buddy bandaj", "PIP çıkığı; kapalı redüksiyon"], ans: 1,
      exp: "Aktif fleksiyon sırasında DIP'in zorla hiperekstansiyonu FDP tendonunu koparır (jersey parmağı); DIP fleksiyonu kaybolur ve cerrahi sevk gerekir." },
    { id: "ex9", card: "ekstremite", stem: "Parmak ucu fleksiyondayken topun çarpmasıyla DIP aktif ekstansiyonu kaybolan hastada grafide kırık yok. Tedavi hangisidir?",
      opts: ["Acil cerrahi", "DIP'i 6-8 hafta kesintisiz ekstansiyonda tutan atel", "PIP'i fleksiyonda atel", "Yalnız buz", "3 gün atel"], ans: 1,
      exp: "Mallet parmak (ekstansör zon 1) izole tendon hasarındaysa DIP ekstansiyonda 6-8 hafta atelle tedavi edilir; tedavi edilmezse kuğu boynu deformitesi gelişebilir." },
    { id: "ex10", card: "ekstremite", stem: "Kavgadan sonra gelen hastada üçüncü MCP ekleminin dorsalinde küçük kesi var. Yaklaşım hangisidir?",
      opts: ["Basit dikiş ve taburcu", "İnsan ısırığı kabul edilip geniş spektrumlu antibiyotik, tetanoz profilaksisi ve eklem-tendon değerlendirmesi", "Yalnız pansuman", "Primer kapatma ve antibiyotiksiz izlem", "Yalnız topikal antibiyotik"], ans: 1,
      exp: "Ekstansör zon 5 (MCP üstü) açık yaralanmalar aksi kanıtlanana kadar insan ısırığıdır; geniş spektrumlu antibiyotik ve tetanoz gerekir." },
    { id: "ex11", card: "ekstremite", stem: "Elde cam kesisi olan hastada parmak hareketleri tam, ancak dirence karşı fleksiyonda ağrı var. Bu bulgunun yorumu hangisidir?",
      opts: ["Tendon sağlam, taburcu", "Kısmi tendon kesisi olabilir; tendonun büyük kısmı kesikken bile hareket korunabilir", "Yalnız cilt yaralanması", "Sinir hasarı", "Yalnız kas kontüzyonu"], ans: 1,
      exp: "Tendonun %90'ı kesik olduğunda bile dirençsiz hareket korunabilir; güç yeterli görünse de direnç testinde ağrı kısmi laserasyonu düşündürür." },
    { id: "ex12", card: "ekstremite", stem: "7 yaşında çocuk gergin kol üzerine düştü; dirsekte belirgin şişlik ve olekranon çıkıntısı var, radyal nabız zayıf. En olası tanı ve en ağır komplikasyon hangisidir?",
      opts: ["Radius başı kırığı; travmatik artrit", "Ekstansiyon tipi suprakondiller kırık; önkol kompartman sendromu (Volkmann kontraktürü)", "Monteggia; ulnar sinir felci", "Olekranon kırığı; kaynamama", "Pulled elbow; tekrarlama"], ans: 1,
      exp: "Suprakondiller kırık 5-10 yaşta en sık dirsek kırığıdır ve çoğu ekstansiyon tipidir. Brakiyal arter ve ön interosseöz sinir risk altındadır; en ciddi komplikasyon önkol kompartman sendromudur." },
    { id: "ex13", card: "ekstremite", stem: "Suprakondiller humerus kırığında 'OK' işareti yapamayan çocukta hangi sinir yaralanmıştır?",
      opts: ["Ulnar sinir", "Ön interosseöz sinir", "Aksiller sinir", "Muskulokutanöz sinir", "Radyal sinirin yüzeyel dalı"], ans: 1,
      exp: "Suprakondiller kırıklarda ön interosseöz sinir yaralanması çok sıktır; başparmak IP ve işaret parmağı DIP fleksiyonu bozulduğu için OK işareti yapılamaz." },
    { id: "ex14", card: "ekstremite", stem: "Dirsek travması sonrası lateral grafide kırık hattı görülmüyor, ancak arka yağ yastıkçığı belirgin. Yorum hangisidir?",
      opts: ["Normal bulgudur", "Eklem efüzyonunu gösterir; gizli kırık (erişkinde çoğunlukla radius başı) düşünülür", "Yalnız bursit", "Yumuşak doku ödemi, önemsiz", "Yalnız çocuklarda anlamlı"], ans: 1,
      exp: "Geniş ön ya da herhangi bir arka yağ yastıkçığı her zaman anormaldir ve efüzyonu gösterir. Erişkinde en sık dirsek kırığı radius başı kırığıdır." },
    { id: "ex15", card: "ekstremite", stem: "Önkol grafisinde ulna proksimal üçte bir kırığı görülen hastada mutlaka değerlendirilmesi gereken eşlik eden yaralanma hangisidir?",
      opts: ["Distal radioulnar eklem çıkığı", "Radius başı çıkığı", "Skafoid kırığı", "Humerus şaft kırığı", "Lunat çıkık"], ans: 1,
      exp: "Monteggia kırıklı çıkığı ulna proksimal üçte bir kırığı ile radius başı çıkığıdır. Radius distal üçte bir kırığı ile distal radioulnar çıkık ise Galeazzi'dir." },
    { id: "ex16", card: "ekstremite", stem: "Uzanmış el üzerine düşme sonrası dirsek çıkığı, radius başı kırığı ve koronoid kırığı birlikte saptanıyor. Bu tablonun adı ve önemi hangisidir?",
      opts: ["Galeazzi; konservatif", "Terrible triad; çıkığın tedavisini belirgin zorlaştırır", "Monteggia; çocukta sık", "Nursemaid dirseği; basit redüksiyon", "Essex-Lopresti; önemsiz"], ans: 1,
      exp: "Terrible triad dirsek çıkığına radius başı ve koronoid kırığının eşlik etmesidir; tedaviyi büyük ölçüde zorlaştırır. Dirsek çıkıklarının %90'ı posterolateraldir." },
    { id: "ex17", card: "ekstremite", stem: "Diz çıkığı redükte edilen hastada distal nabızlar palpe ediliyor. Sonraki doğru adım hangisidir?",
      opts: ["Nabız var, damar değerlendirmesi gerekmez", "Mekanizma damar yaralanmasını düşündürdüğü için arteriyografi ya da damar görüntülemesi", "Yalnız elastik bandaj", "Hemen yük verdirmek", "Yalnız 1 hafta sonra kontrol"], ans: 1,
      exp: "Nabızlar olsa da mekanizma damar yaralanmasını düşündürüyorsa (tibiofemoral çıkık gibi) arteriyografi yapılır; damar hasarı redüksiyondan sonra bile geç ortaya çıkabilir." },
    { id: "ex18", card: "ekstremite", stem: "Omuz travması sonrası yutma güçlüğü tarifleyen hastada akla gelmesi gereken ve en iyi hangi yöntemle gösterilen yaralanma hangisidir?",
      opts: ["Akromiyoklaviküler ayrışma; direkt grafi", "Arka sternoklaviküler çıkık; BT", "Ön omuz çıkığı; ultrason", "Klavikula orta üçte bir kırığı; grafi", "Skapula kırığı; grafi"], ans: 1,
      exp: "Arka sternoklaviküler çıkık mediasten yapılarına bası yapar; disfaji ile omuz travması birlikteliği uyarıcıdır ve yaralanma güvenilir şekilde BT ile gösterilir." },
    { id: "ex19", card: "ekstremite", stem: "Uzun kemik kırığı olan hastada aşağıdakilerden hangisi doğrudur?",
      opts: ["Yalnız kırık bölgesi görüntülenir", "Kırık kemiğin proksimal ve distal eklemleri de görüntülemeye dahil edilir", "Nörovasküler muayene redüksiyondan sonra yapılır", "Çocukta karşı taraf grafisi hiçbir zaman gerekmez", "Açılanma tarif edilmez"], ans: 1,
      exp: "Uzun kemik kırıklarına proksimal ve distal eklem yaralanmaları eşlik edebileceğinden her iki eklem de görüntülenir; nörolojik defisit manipülasyondan önce belgelenir." },
    { id: "ex20", card: "ekstremite", stem: "Kesici aletle yaralanmada sinir sürekliliği tamamen kopmuşsa bu yaralanmanın sınıfı ve tedavisi hangisidir?",
      opts: ["Nöropraksi; kendiliğinden düzelir", "Aksonotmezis; izlem", "Nörotmezis; cerrahi onarım", "Nöropraksi; steroid", "Aksonotmezis; atel"], ans: 2,
      exp: "Nöropraksi basit kontüzyon, aksonotmezis ciddi ezilme hasarı, nörotmezis kopmuş sinirdir ve cerrahi onarım gerektirir. Parmak sinirlerinde duyu iki nokta ayrımıyla değerlendirilir." }
  ]
});

  // 47-cocuk-resus.js
T({
  card: {
    id: "cocuk-resus",
    title: "Çocuk resüsitasyonu",
    cat: "resus",
    src: "CRESUS",
    checked: "22 Aralık 2026",
    tags: "pediatrik arrest çocuk kpr infant iki başparmak 15:2 yabancı cisim heimlich sırta vurma broselow ağırlık tahmini intraosseöz epinefrin amiodaron atropin bikarbonat kalsiyum defibrilasyon 2 j/kg 4 j/kg kardiyoversiyon 0.5 j/kg svt ped boyutu oed pacing",
    lead: "Çocukta arrest çoğunlukla solunum yetmezliği ve şokun sonucudur: önce havayolu, oksijen ve ventilasyon. Kalp hızı 60'ın altında ve perfüzyon kötüyse kompresyon ve epinefrin. Defibrilasyon 2 J/kg, sonra 4 J/kg; kardiyoversiyon 0,5-1 J/kg senkronize.",
    sections: [
      { h: "Genel ilkeler", items: [
        "Yenidoğan doğum-1 ay, infant 1 ay-1 yaş, çocuk 1 yaş-ergenlik başlangıcı; ergenlik sonrası erişkin gibi.",
        "Hipoksemi, hiperkapni ve asidoz bradikardi, hipotansiyon ve ikincil arreste yol açar. İnfantlarda, tanıksız arrestte ve başlangıç asistolide sağkalım kötü.",
        "Asıl hedef yaklaşan solunum yetmezliğini ve şoku tanıyıp arresti önlemek. Ağırlık tahmini ve doz hesabında zaman kaybedilmez.",
        "AHA C-A-B sırasını önerir; Avrupa kılavuzu A-B-C sırasını, nabız yoksa kompresyonla başlamayı önerir."
      ]},
      { h: "Yabancı cisim", items: [
        "Öksürebilen ve ses çıkarabilen çocuk kendi öksürüğüyle temizlemeye bırakılır.",
        "1 yaş altı: beşer sırta vurma ve göğse bası dönüşümlü; Heimlich önerilmez. Daha büyük çocukta 5 sırt vurusu ve 5 karın itişi dönüşümlü.",
        "Bilinç kaybolursa hemen kompresyon; 30 basıdan sonra ağza bakılır, görünen cisim alınır, iki soluk verilir. Körlemesine parmakla temizleme yapılmaz.",
        "Acil serviste laringoskopi ve Magill forsepsi denenebilir; ekipman hazırlanana kadar temel yaşam desteği sürer."
      ]},
      { h: "Solunum ve dolaşım", items: [
        "Balon-valf-maske: infant ve çocukta en az 450 mL, büyük çocuk ve ergende en az 1000 mL. Göğsü kaldıran en küçük hacim, her soluk yaklaşık 1 saniyede; hiperventilasyondan kaçın (pnömotoraks basınçtan çok hacimle oluşur).",
        "KPR'de %100 oksijen; dolaşım dönünce SpO2 en az %94 olacak şekilde azalt, normokapni hedefle. End-tidal CO2 kompresyon kalitesini ve aşırı ventilasyonu izler.",
        "Nabız yoksa ya da yeterli oksijen ve ventilasyona rağmen kalp hızı 60'ın altında ve perfüzyon kötüyse kompresyon; sert zemin, sternumun alt yarısı.",
        "İnfantta elleri göğse dolayan iki başparmak tekniği ya da tek el; iki parmak tekniği artık önerilmiyor. Kompresyon dakikada 100-120; tek kurtarıcı 30:2, iki kurtarıcı 15:2. İleri havayolunda senkronizasyon gerekmez, dakikada 20-30 soluk."
      ]},
      { h: "Damar yolu, sıvı, ağırlık", items: [
        "Havayolu ve ventilasyon damar yolundan önce gelir; çoğu çocuk havayolu yönetimine yanıt verir.",
        "İntraosseöz yol hızlı ve güvenlidir; endotrakeal yola göre IV/IO tercih edilir. Endotrakeal dozlar IV dozun 2-3 katı önerilir.",
        "Hipovolemik hipotansiyonda 20 mL/kg bolus 20 dakikadan kısa sürede; pediatrik mikro set ile toplam hacim izlenir.",
        "Görsel tahmine güvenilmez, bir yöntem kullanılır. Boya dayalı bant bazı çocuklarda yanılır; ebeveyn tahmini obez çocukların yarısından fazlasında ağırlığı düşük tahmin edebilir."
      ]},
      { h: "İlaçlar", items: [
        "<b>Epinefrin 0,01 mg/kg IV/IO</b> (en çok 1 mg), 3-5 dakikada bir (AHA 2025): asistoli, NEA ve VF'de; ikinci doz da standart doz. Yüksek doz sağkalımı artırmaz; katekolamine dirençli durumlarda (anafilaksi, beta/alfa bloker zehirlenmesi, ağır sepsis) yararlı olabilir. Vazopressör gereksiniminde dopamin yerine epinefrin (arrestte noradrenalin depoları boşalmış olabilir).",
        "Amiodaron: şoka dirençli VF/nabızsız VT; 5 mg/kg, günlük en fazla 15 mg/kg. Lidokain alternatif. Uzun QT olasılığında amiodarondan kaçın.",
        "Atropin: vagal kaynaklı ya da birinci derece blokla ilişkili semptomatik bradikardi; 0,02 mg/kg, tek doz çocukta en fazla 0,5 mg, ergende 1 mg. Oksijen ve ventilasyondan sonra ilk seçenek epinefrindir. Entübasyon premedikasyonunda 0,1 mg alt sınır artık önerilmez.",
        "Sodyum bikarbonat: rutin değil; sodyum kanal blokeri (TSA, prokainamid, flekainid) zehirlenmesinde temel: 1-3 mEq/kg (AHA 2025). Öteki durumlarda 1 mEq/kg. Yeterli ventilasyon sağlandıktan sonra verilir; yenidoğanda steril suyla 1:1 seyreltilir.",
        "Kalsiyum: rutin değil; belgelenmiş hiperkalemi, hipokalsemi, hipermagnezemi, kalsiyum kanal blokeri zehirlenmesi. Glukonat 60-100 mg/kg ya da klorür 20 mg/kg; ekstravazasyonda glukonat daha az zararlı."
      ]},
      { h: "Ritimler ve elektrik", items: [
        "Pediatrik arrestte en sık ritim bradikardidir; VF alışılmadık. Ritim bozuklukları çoğunlukla hipoksiye ikincildir.",
        "Bebekte >220/dk, çocukta >180/dk büyük olasılıkla SVT; küçük bebekte 200-220/dk sinüs taşikardisi görülebilir.",
        "Defibrilasyon 2 J/kg, sonra 4 J/kg; dirençli VF'de 10 J/kg ya da erişkin dozuna kadar. Şok sonrası ritme bakmadan 2 dakika KPR; şarj sırasında kompresyon durmaz.",
        "Kardiyoversiyon senkronize 0,5-1 J/kg, başarısızsa 2 J/kg.",
        "Ped: <10 kg bebekte 4,5 cm, çocukta 8 cm; büyük ped bebekte ön-arka konumda kullanılabilir. Sternum sağı 2. aralık ve sol orta klavikula hattında ksifoid hizası.",
        "OED 8 yaş üstü ve 25 kg üzerinde erişkin gibi; 8 yaş altında pediatrik doz azaltıcı ideal, yoksa standart OED.",
        "Transkütan pacing doğuştan kalp hastalığı ya da intrinsik blokta; hipoksik ya da iskemik bradikardide endike değildir. Yakalayana kadar en yüksek çıkış, sonra en düşük etkili düzeye, hız yaşa göre normalin biraz üstünde."
      ]},
      { h: "Sonlandırma ve aile", items: [
        "20 dakikayı aşan arrest kötü sonuçla ilişkilidir, ancak kesin bir sonlandırma süresi yoktur.",
        "Hipotermide elektriksel aktivite varsa kor ısısı 30 °C'ye ulaşana kadar resüsitasyon sürer.",
        "Resüsitasyonda ailenin bulunması AHA 2020'de sınıf 1 öneridir; bir sosyal hizmet uzmanı, din görevlisi ya da hemşire aileye eşlik edebilir."
      ]}
    ]
  },
  sorular: [
    { id: "cr1", card: "cocuk-resus", stem: "8 aylık bebek ebeveyni tarafından yüzü morarmış, ses çıkaramıyor halde getiriliyor; bilinci açık. İlk müdahale hangisidir?",
      opts: ["Heimlich manevrası", "Beşer kez sırta vurma ve göğse bası dönüşümlü", "Parmakla körlemesine ağız temizliği", "Hemen iki kurtarıcı soluk", "Öksürmesini beklemek"], ans: 1,
      exp: "1 yaş altında Heimlich önerilmez; bebek baş aşağı yüzüstüyken interskapular bölgeye 5 vuruş, sonra sırtüstü 5 göğüs basısı dönüşümlü uygulanır. Körlemesine parmak süpürmesi cismi daha derine itebilir." },
    { id: "cr2", card: "cocuk-resus", stem: "Yabancı cisim aspirasyonu olan 4 yaşındaki çocuğun bilinci kayboldu. Sonraki adım hangisidir?",
      opts: ["Heimlich'e devam", "Hemen göğüs kompresyonu; 30 basıdan sonra ağza bakıp görünen cismi almak ve iki soluk vermek", "Körlemesine parmak süpürmesi", "Yalnız sırta vurma", "Nabız gelene kadar yalnız ventilasyon"], ans: 1,
      exp: "Bilinç kaybolursa hemen kompresyona başlanır; kompresyonlar tıkanıklığı da giderebilir. Her döngüden sonra solutmadan önce ağza bakılır, yalnız görünen cisim çıkarılır." },
    { id: "cr3", card: "cocuk-resus", stem: "Solunum yetmezliği olan 6 aylık bebekte oksijen ve etkin ventilasyona rağmen kalp hızı 52/dk, perfüzyon kötü. Doğru yaklaşım hangisidir?",
      opts: ["Atropin ve izlem", "Göğüs kompresyonu başlamak ve epinefrin vermek", "Hemen transkütan pacing", "Yalnız sıvı bolusu", "Adenozin"], ans: 1,
      exp: "Kalp hızı 60'ın altında ve perfüzyon kötüyse kompresyon başlanır ve epinefrin verilir. Hipoksik bradikardide pacing endike değildir; atropin vagal nedenli bradikardi içindir." },
    { id: "cr4", card: "cocuk-resus", stem: "Hastanede iki sağlık çalışanının 5 aylık bebeğe KPR uygulamasında doğru teknik ve oran hangisidir?",
      opts: ["İki parmak, 30:2", "İki başparmakla göğsü çevreleyerek, 15:2", "Tek el topuğu, 30:2", "İki el, 15:2", "Yalnız ventilasyon"], ans: 1,
      exp: "İnfantta iki kurtarıcıyla iki başparmak tekniği ve 15:2 oranı kullanılır; sternum başparmaklarla bastırılır, göğüs elle sıkıştırılmaz. İleri havayolu varsa senkronizasyon gerekmez." },
    { id: "cr5", card: "cocuk-resus", stem: "Pediatrik arrestte VF saptandı, ilk şok verildi. Sonraki doğru adım ve ikinci şok enerjisi hangisidir?",
      opts: ["Hemen nabız kontrolü; ikinci şok 2 J/kg", "Ritme bakmadan 2 dakika KPR; ritim şoklanabilirse 4 J/kg", "Üç ardışık şok; 2-4-6 J/kg", "Amiodaron sonra 1 J/kg", "Senkronize 0,5 J/kg"], ans: 1,
      exp: "İlk şok 2 J/kg; ardından ritme bakılmaksızın 2 dakika kesintisiz KPR. Şoklanabilir ritim sürerse 4 J/kg ve sonraki şoklarda bu düzey; dirençli VF'de 10 J/kg ya da erişkin dozuna kadar çıkılabilir." },
    { id: "cr6", card: "cocuk-resus", stem: "Taşikardisi 260/dk olan, letarjik ve soluk 3 aylık bebekte damar yolu yok. Yapılacak elektriksel tedavi ve başlangıç enerjisi hangisidir?",
      opts: ["Asenkron defibrilasyon 2 J/kg", "Senkronize kardiyoversiyon 0,5 J/kg; başarısızsa iki katı", "Senkronize kardiyoversiyon 4 J/kg", "Transkütan pacing", "Asenkron 10 J/kg"], ans: 1,
      exp: "Bebekte >220/dk büyük olasılıkla SVT'dir; kötü perfüzyonda senkronize kardiyoversiyon 0,5 J/kg ile başlanır, başarısızsa enerji iki katına çıkarılır. Senkronize mod yoksa senkronize olmayan mod kullanılır." },
    { id: "cr7", card: "cocuk-resus", stem: "Sinüs taşikardisini SVT'den ayırmada hangi eşikler SVT lehinedir?",
      opts: ["Bebekte >160, çocukta >140", "Bebekte >220, çocukta >180", "Bebekte >180, çocukta >150", "Her yaşta >200", "Bebekte >250, çocukta >220"], ans: 1,
      exp: "Küçük bebeklerde 200-220/dk'ya varan kompanse sinüs taşikardisi görülebilir; bebekte >220/dk ya da çocukta >180/dk hız büyük olasılıkla SVT'dir." },
    { id: "cr8", card: "cocuk-resus", stem: "Pediatrik arrestte ikinci epinefrin dozu için hangisi doğrudur?",
      opts: ["İkinci doz 10 kat (yüksek doz) verilir", "İlk doz etkisizse sonraki doz da standart dozdur; yüksek doz sağkalımı artırmaz", "İkinci doz verilmez, vazopressine geçilir", "Dopamin infüzyonuna geçilir", "Yalnız endotrakeal verilir"], ans: 1,
      exp: "Yüksek doz epinefrin sağkalımı artırmaz; sonraki dozlar standart dozdadır. Yüksek doz yalnız katekolamine dirençli durumlarda yararlı olabilir; kafa içi basınç artışı ve miyokard hasarı gibi yan etkileri vardır." },
    { id: "cr9", card: "cocuk-resus", stem: "Resüsitasyon sonrası vazopressör gereken çocukta neden dopamin yerine epinefrin tercih edilir?",
      opts: ["Dopamin daha pahalıdır", "Dopamin etkisi için endojen noradrenalin salınımı gerekir ve arrest sonrası depolar boşalmış olabilir", "Epinefrin taşikardi yapmaz", "Dopamin IO verilemez", "Epinefrin böbrek dostudur"], ans: 1,
      exp: "Dopamin endojen noradrenalin salınımına bağımlıdır; kardiyak arrest geçiren çocukta noradrenalin depoları düşük olabilir. Epinefrin yerine vazopressini destekleyen kanıt yoktur." },
    { id: "cr10", card: "cocuk-resus", stem: "Şoka dirençli VF'de 20 kg çocuğa amiodaron dozu ve dikkat edilmesi gereken durum hangisidir?",
      opts: ["1 mg/kg; hipotermi", "5 mg/kg; uzun QT olasılığında kaçınılır", "10 mg/kg; astım", "15 mg/kg tek doz; hipokalemi", "0,5 mg/kg; hiperkalemi"], ans: 1,
      exp: "Amiodaron 5 mg/kg, günde en fazla 15 mg/kg. QT'yi uzattığı için uzun QT olasılığında (primer ritim bozukluğu, ilaç ya da doz aşımı) kaçınılır; lidokain alternatiftir." },
    { id: "cr11", card: "cocuk-resus", stem: "Semptomatik vagal bradikardisi olan 30 kg çocukta atropin dozu ve tek doz üst sınırı hangisidir?",
      opts: ["0,01 mg/kg; 1 mg", "0,02 mg/kg; çocukta tek doz en fazla 0,5 mg", "0,1 mg/kg; 2 mg", "0,02 mg/kg; alt sınır 0,1 mg ve üst sınır yok", "0,05 mg/kg; 3 mg"], ans: 1,
      exp: "Atropin 0,02 mg/kg; tek doz çocukta en fazla 0,5 mg, ergende 1 mg; bir kez tekrarlanabilir (toplam çocukta 1 mg, ergende 2 mg). 0,6 mg hesaplanan dozda 0,5 mg verilir." },
    { id: "cr12", card: "cocuk-resus", stem: "Pediatrik acil entübasyon premedikasyonunda atropin için hangisi doğrudur?",
      opts: ["0,1 mg alt sınır zorunludur", "Entübasyon premedikasyonunda 0,1 mg alt sınır artık önerilmez", "Her çocuğa rutin verilir", "Yalnız endotrakeal verilir", "Yüksek doz tercih edilir"], ans: 1,
      exp: "Acil entübasyon premedikasyonunda 0,1 mg minimum atropin dozu artık önerilmemektedir; semptomatik bradikardi tedavisinde atropin kullanımı sürer." },
    { id: "cr13", card: "cocuk-resus", stem: "Trisiklik antidepresan alımına bağlı geniş QRS'li taşikardi ve hipotansiyonu olan çocukta hangi ilaç temel tedavidir ve ne zaman verilir?",
      opts: ["Kalsiyum klorür, hemen", "Sodyum bikarbonat 1-3 mEq/kg, yeterli ventilasyon sağlandıktan sonra", "Amiodaron", "Adenozin", "Atropin"], ans: 1,
      exp: "Sodyum bikarbonat sodyum kanal blokeri zehirlenmesinde temel tedavidir. Arrestte rutin kullanılmaz; ventilasyon yetersizken verilirse oluşan CO2 hücre içi asidozu kötüleştirir." },
    { id: "cr14", card: "cocuk-resus", stem: "Uzamış pediatrik resüsitasyonda sodyum bikarbonatın olumsuz etkilerinden biri DEĞİLDİR?",
      opts: ["Sistemik vasküler direnci ve koroner perfüzyon basıncını düşürmesi", "Oksijen-hemoglobin eğrisini kaydırıp doku oksijen salınımını azaltması", "Hipernatremi ve hiperosmolalite", "Birlikte verilen katekolaminleri inaktive etmesi", "Hücre içi asidozu düzeltip miyokard kasılmasını kesin artırması"], ans: 4,
      exp: "Bikarbonat hücre zarından hızla geçen CO2 üreterek hücre içi asidozu paradoksal olarak kötüleştirebilir. Diğer seçenekler bilinen olumsuz etkilerdir." },
    { id: "cr15", card: "cocuk-resus", stem: "Arrestteki çocukta kalsiyum verilmesi hangi durumda endikedir?",
      opts: ["Her asistolide rutin", "Belgelenmiş hiperkalemi, hipokalsemi, hipermagnezemi ya da kalsiyum kanal blokeri doz aşımı", "VF'de ilk ilaç olarak", "Tüm bradikardilerde", "Bikarbonattan önce rutin"], ans: 1,
      exp: "Kalsiyumun rutin kullanımı kanıt eksikliği ve olası zararlar nedeniyle önerilmez. Bu endikasyonlarda glukonat 60-100 mg/kg ya da klorür 20 mg/kg verilir; iyonize kalsiyum yol gösterir." },
    { id: "cr16", card: "cocuk-resus", stem: "Arrestteki çocukta damar yolu açılamadı. İlaç uygulaması için tercih sırası hangisidir?",
      opts: ["Endotrakeal yol IO'dan önce gelir", "İntraosseöz yol tercih edilir; endotrakeal yol IV/IO'dan sonra gelir", "Santral ven kateteri ilk seçenek", "İntramüsküler epinefrin", "Damar yolu açılana kadar ilaç verilmez"], ans: 1,
      exp: "IO yol hızlı ve güvenlidir; IV/IO endotrakeal yola tercih edilir. Endotrakeal verilecek ilaçlar için IV dozun 2-3 katı önerilir. Havayolu ve ventilasyon damar yolundan önce gelir." },
    { id: "cr17", card: "cocuk-resus", stem: "6 kg bebekte defibrilasyon pedi seçimi ve yerleşimi için hangisi doğrudur?",
      opts: ["Erişkin pedi ön-yan konumda üst üste binerek", "4,5 cm ped; büyük ped kullanılacaksa ön-arka konum", "Alkollü pedler tercih edilir", "Tek ped yeterlidir", "Ped göğsün yarısına temas etse yeter"], ans: 1,
      exp: "10 kg altı bebekte 4,5 cm, çocukta 8 cm ped; büyük pedler bebekte ön-arka konumda kullanılabilir. Ped tüm yüzeyiyle temas etmeli; alkollü pedler yanık yapabilir." },
    { id: "cr18", card: "cocuk-resus", stem: "Okulda ani kollaps geçiren 6 yaşındaki çocuk için yalnız standart erişkin OED var. Doğru yaklaşım hangisidir?",
      opts: ["OED kullanılmaz, yalnız KPR", "Pediatrik doz azaltıcı yoksa standart OED kullanılır", "OED yalnız 12 yaş üstünde", "Önce 10 dakika KPR sonra OED", "Pedler tek tarafa konur"], ans: 1,
      exp: "8 yaş altında pediatrik doz azaltıcılı OED idealdir; yoksa standart OED kullanılır. 8 yaş ve 25 kg üzerinde OED erişkin gibi en kısa sürede uygulanır." },
    { id: "cr19", card: "cocuk-resus", stem: "Boğulma sonrası hipoksik bradikardi ve kötü perfüzyonu olan çocukta transkütan pacing hakkında hangisi doğrudur?",
      opts: ["İlk tedavi pacingdir", "Hipoksik veya iskemik bradikardide pacing endike değildir; oksijen, ventilasyon, kompresyon ve epinefrin önce gelir", "Pacing hızı yaşa göre normalin altında ayarlanır", "En düşük enerjiyle başlanır", "Atropin verilmeden pacing yapılamaz"], ans: 1,
      exp: "Pacing intrinsik blok ya da doğuştan kalp hastalığına bağlı bradikardide yararlıdır; hipoksik, iskemik ya da solunum yetmezliğine bağlı bradikardide endike değildir. Pacingde yakalayana kadar en yüksek çıkış kullanılır, hız normalin biraz üstüne ayarlanır." },
    { id: "cr20", card: "cocuk-resus", stem: "Buzlu suya düşen ve kor ısısı 26 °C olan arrestteki çocukta monitörde elektriksel aktivite var. Resüsitasyon süresiyle ilgili hangisi doğrudur?",
      opts: ["20 dakikada sonlandırılır", "Kor ısısı 30 °C'ye ulaşana kadar resüsitasyon sürdürülür", "Isıtma yapılmaz", "Aile odadan çıkarılmalıdır", "Hemen sonlandırılır"], ans: 1,
      exp: "20 dakikayı aşan arrest genelde kötü sonuçlu olsa da kesin sonlandırma süresi yoktur. Hipotermi arrest nedeni olarak düşünülüyor ve elektriksel aktivite varsa 30 °C kor ısısına ulaşılana kadar devam edilir. Ailenin bulunması sınıf 1 öneridir." }
  ]
});

  // 48-omuz.js
T({
  card: {
    id: "omuz",
    title: "Omuz ve humerus yaralanmaları",
    cat: "travma",
    src: "OMUZ",
    checked: "22 Aralık 2026",
    tags: "omuz çıkığı glenohumeral anterior posterior inferior luxatio erecta aksiller sinir skapular y kocher stimson fares milch cunningham klavikula kırığı sternoklaviküler akromiyoklaviküler skapula kırığı skapulotorasik ayrışma proksimal humerus neer humerus şaft radyal sinir",
    lead: "Arka sternoklaviküler çıkık ve arkaya kaymış proksimal klavikula kırığı mediasteni tehdit eder: BT ve acil ortopedi. Ön omuz çıkığında redüksiyon öncesi ve sonrası aksiller sinir muayenesi; ağrıyı en iyi hızlı redüksiyon geçirir. Humerus şaft kırığında radyal sinir.",
    sections: [
      { h: "Sternoklaviküler eklem", items: [
        "Arka çıkıkta omuz kısalmış ve öne gelmiş görünebilir; üst mediasten basısıyla stridor, disfaji, dispne. Mediasten yaralanması şüphesinde BT önerilir; pnömotoraks, trakea ya da özofagus yaralanması olabilir, ortopedi konsültasyonu gerekir.",
        "Ön çıkıkta medial klavikula ele gelir. Komplike değilse redüksiyonsuz sekiz bandaj ya da askı, soğuk, analjezi ve poliklinik; kapalı redüksiyon ilk 10 günde yapılabilir ve redüksiyon sonrası yarı yarıya yeniden çıkar.",
        "Rutin grafinin duyarlılığı düşük, ancak pnömotoraks, hemotoraks ve pnömomediastini dışlamak için akciğer grafisi çekilir."
      ]},
      { h: "Klavikula ve skapula", items: [
        "Klavikula orta üçte bir kırığı en sık tiptir: askı ya da sekiz bandaj, ağrı geçene kadar (genellikle 4-8 hafta), 1-2 haftada ortopedi kontrolü. Sporcu, mesleki gereksinim ya da estetik kaygıda birkaç gün içinde ortopedi; cerrahi kaynamama ve yanlış kaynamayı azaltır.",
        "Açık, nörovasküler hasarlı ya da cildi çadırlaştıran klavikula kırığında acil ortopedi. Uç kırıkları gözden kaçabilir: 45 derece sefalik açılı grafi ya da BT.",
        "Arkaya yer değiştirmiş proksimal klavikula kırığı mediasten için acildir.",
        "Skapula kırığı yüksek enerji göstergesidir; en sık glenoid boyun kırılır ve en sık eşlik eden yaralanma kaburga kırığıdır. AP grafide gizlenebilir, toraks BT ile görülür. Çoğu cerrahisiz tedavi edilir.",
        "Skapulotorasik ayrışma: şiddetli traksiyon, PA grafide skapula laterale kaymış; subklavyen ya da aksiller arter ve brakiyal pleksus yaralanması eşlik edebilir."
      ]},
      { h: "Akromiyoklaviküler eklem", items: [
        "Addüksiyondaki kol üzerine düşme; tanı kliniktir, karşı taraf ile karşılaştırılır.",
        "Tip 1-2: analjezi, soğuk, kısa sabitleme ve erken hareket. Tip 3: çoğunda askı denenir, cerrahi seçilmiş hastalarda. Tip 4-6: ağır, çoğunlukla cerrahi."
      ]},
      { h: "Glenohumeral çıkıklar", items: [
        "Ön çıkık: abdüksiyon, ekstansiyon ve dış rotasyonla; en sık subkorakoid. Kol hafif abdüksiyon ve dış rotasyonda; en sık sinir hasarı aksiller sinir (deltoid ve teres minör, omuz lateralinde duyu).",
        "İlk çıkıkta ya da kırık şüphesinde redüksiyon öncesi AP ile aksiller ya da skapular Y grafi; redüksiyon sonrası grafi başarıyı gösterir. Kırıklı çıkık riski 30'lu yaşlarda yaklaşık %1, her 10 yılda katlanarak artar.",
        "Teknikler traksiyon, kaldıraç ve skapular manipülasyon; iki-üç teknik bilinmeli. Fares tekniği sedasyonsuz yüksek başarılıdır, akut arka çıkıkta da başarılı. Redüksiyon sonrası kol iç rotasyon ve addüksiyonda askıya alınır.",
        "En sık komplikasyon tekrarlayan çıkık; çocuk ve genç erişkinde %90'ın üzerinde. İlk kez çıkan omuz ortopediye yönlendirilir.",
        "Yaşlıda rotator manşet yırtığı eşlik eder (dış rotasyon zayıflığı) ve aksiller arter yaralanabilir (radyal nabız kaybı, aksiller hematom). Sinir hasarı çıkıkların %10-25'inde, çoğu geçici aksiller nöropraksi.",
        "Arka çıkık: ön omuza darbe ya da zorlu iç rotasyon-addüksiyon; önde kontur silinmesi, arkada çıkıntı, dış rotasyon ve abdüksiyon kısıtlı. Tanı aksiller ya da skapular Y grafiyle.",
        "Alt çıkık: hiperabdüksiyon; kol tamamen yukarıda, el başın üstünde ya da arkasında, humerus başı göğüs yan duvarında ele gelir. Ağır yumuşak doku ve kırıklarla ilişkili."
      ]},
      { h: "Humerus kırıkları", items: [
        "Proksimal humerusta en sık cerrahi boyun ve tüberkülüm majus kırılır. Neer sınıflaması parçaları sayar: baş, tüberkülüm majus, tüberkülüm minus, şaft; bir parçanın yer değiştirmiş sayılması için >1 cm deplasman ya da >45 derece açılanma gerekir.",
        "Tek parçalı proksimal humerus kırığı: sabitleme, soğuk, analjezi, ortopedi; ağrı izin verince erken hareket.",
        "Humerus şaft kırığı iki tepeli: 30 yaşta genç erkek, 70 yaşta osteoporotik kadın; en sık orta üçte bir. En sık radyal sinir hasarı: el bileği düşüklüğü, 1-2. parmak arası dorsalde duyu kaybı. Nörovasküler hasarda acil ortopedi.",
        "Distal humerus kırıkları acil ortopedi konsültasyonu gerektirir."
      ]}
    ]
  },
  sorular: [
    { id: "om1", card: "omuz", stem: "Ragbi oyuncusu omzunun önüne darbe sonrası boğazda sıkışma hissi ve yutma güçlüğü tarifliyor. En olası tanı ve ilk görüntüleme hangisidir?",
      opts: ["Ön sternoklaviküler çıkık; omuz grafisi", "Arka sternoklaviküler çıkık; BT", "AK ayrışma; stres grafisi", "Klavikula orta üçte bir kırığı; grafi", "Ön omuz çıkığı; skapular Y"], ans: 1,
      exp: "Arka sternoklaviküler çıkıkta üst mediasten basısıyla stridor, disfaji ve dispne görülebilir. Rutin grafinin duyarlılığı düşüktür; mediasten yaralanması şüphesinde BT önerilir ve ortopedi konsültasyonu gerekir." },
    { id: "om2", card: "omuz", stem: "Komplike olmayan ön sternoklaviküler çıkıkta acil servis yaklaşımı hangisidir?",
      opts: ["Acil açık redüksiyon", "Redüksiyonsuz sekiz bandaj ya da askı, soğuk, analjezi ve ortopedi kontrolü", "BT anjiyografi ve damar cerrahisi", "Hemen kapalı redüksiyon zorunludur, yoksa 24 saatte kalıcı olur", "Yatış ve traksiyon"], ans: 1,
      exp: "Komplike olmayan ön çıkık redüksiyonsuz sabitleme ve poliklinik kontrolüyle izlenebilir; kapalı redüksiyon ilk 10 günde uygulanabilir ama yaklaşık yarısı yeniden çıkar." },
    { id: "om3", card: "omuz", stem: "Klavikula orta üçte bir kırığı olan ofis çalışanında başlangıç tedavisi ve kontrol zamanı hangisidir?",
      opts: ["Acil cerrahi", "Askı ya da sekiz bandaj; 1-2 hafta içinde ortopedi kontrolü", "Alçı ve 6 hafta sonra kontrol", "Tedavisiz taburcu", "Traksiyon"], ans: 1,
      exp: "Orta üçte bir kırıkların ilk tedavisi askı ya da sekiz bandajdır, ağrı geçene kadar (genellikle 4-8 hafta). Konservatif tedavide kontrol 1-2 hafta içindedir; sporcu ya da estetik kaygıda birkaç gün içinde ortopedi düşünülür." },
    { id: "om4", card: "omuz", stem: "Aşağıdaki klavikula kırıklarından hangisi acil ortopedi konsültasyonu gerektirir?",
      opts: ["Deplase olmayan orta üçte bir kırık", "Cildi çadırlaştıran kırık", "Ağrısı askıyla azalan kırık", "Çocukta yeşil ağaç kırığı", "Distal tip 1 kırık"], ans: 1,
      exp: "Açık, nörovasküler yaralanmanın eşlik ettiği ve ciltte çadırlaşma yapan kırıklar acil ortopedi gerektirir; arkaya kaymış proksimal kırık da mediasten riski nedeniyle acildir." },
    { id: "om5", card: "omuz", stem: "Yüksek enerjili travmada skapula kırığı saptanan hastada en sık eşlik eden yaralanma hangisidir?",
      opts: ["Humerus şaft kırığı", "Kaburga kırığı", "Servikal omurga kırığı", "Dalak yaralanması", "Klavikula kırığı"], ans: 1,
      exp: "Skapula kırığına aynı taraf akciğer, omuz kuşağı ve göğüs kafesi yaralanmaları sıklıkla eşlik eder; en sık kaburga kırığıdır. AP grafide gizlenebilir, toraks BT ile değerlendirilir." },
    { id: "om6", card: "omuz", stem: "Kolu makineye kapılan hastada PA akciğer grafisinde skapula laterale kaymış, radyal nabız alınamıyor ve kolda güç kaybı var. Tanı hangisidir?",
      opts: ["Ön omuz çıkığı", "Skapulotorasik ayrışma", "AK tip 3 ayrışma", "İzole glenoid kırığı", "Humerus boyun kırığı"], ans: 1,
      exp: "Skapulotorasik ayrışma şiddetli traksiyonla olur; grafide skapula laterale kayar. Subklavyen ya da aksiller arter ve brakiyal pleksus yaralanması eşlik edebilir." },
    { id: "om7", card: "omuz", stem: "Bisikletten addüksiyondaki omzu üzerine düşen hastada AK eklem tip 2 yaralanması düşünülüyor. Tedavi hangisidir?",
      opts: ["Acil cerrahi", "Analjezi, soğuk uygulama, kısa sabitleme ve erken hareket egzersizleri", "6 hafta alçı", "Kapalı redüksiyon", "Hiçbir tedavi gerekmez"], ans: 1,
      exp: "Tip 1 ve 2 AK yaralanmaları analjezi, soğuk, istirahat ve sabitlemeyi izleyen erken hareketle tedavi edilir; tip 4-6 çoğunlukla cerrahi gerektirir." },
    { id: "om8", card: "omuz", stem: "Ön omuz çıkığında redüksiyon öncesi mutlaka muayene edilmesi gereken ve en sık yaralanan sinir hangisidir; nasıl test edilir?",
      opts: ["Radyal sinir; el bileği ekstansiyonu", "Aksiller sinir; omuz lateralinde duyu ve deltoid kasılması", "Ulnar sinir; parmak abdüksiyonu", "Median sinir; başparmak opozisyonu", "Uzun torasik sinir; kanat skapula"], ans: 1,
      exp: "Ön çıkıkta en sık aksiller sinir hasarı görülür; deltoid ve teres minörü uyarır ve omuz lateraline duyu verir. Defisit redüksiyondan önce belgelenmelidir." },
    { id: "om9", card: "omuz", stem: "68 yaşında kadın düşme sonrası ilk kez omzunu çıkardı. Redüksiyondan önce hangi görüntüleme yapılmalıdır?",
      opts: ["Görüntüleme gerekmez", "AP ile aksiller ya da skapular Y grafi", "Yalnız BT", "Yalnız ultrason", "MR"], ans: 1,
      exp: "İlk çıkıkta ya da kırık şüphesinde çıkığın tipini belirlemek ve eşlik eden kırığı görmek için redüksiyon öncesi AP ve aksiller ya da skapular Y grafi istenir. Kırıklı çıkık riski yaşla katlanarak artar." },
    { id: "om10", card: "omuz", stem: "Ön omuz çıkığı redükte edilen 72 yaşındaki hastada sonraki kontrolde omuz dış rotasyonu zayıf. En olası eşlik eden yaralanma hangisidir?",
      opts: ["Aksiller arter trombozu", "Rotator manşet yırtığı", "Klavikula kırığı", "Bankart lezyonu", "Servikal radikülopati"], ans: 1,
      exp: "Rotator manşet yaşla zayıfladığından yaşlıda çıkığa yırtık eşlik eder; acil serviste fark edilmeyebilir, dış rotasyonda zayıflık şüphe uyandırmalıdır." },
    { id: "om11", card: "omuz", stem: "Yaşlı hastada ön omuz çıkığı sonrası radyal nabız yok, aksillada hematom ve göğüs yan duvarında ekimoz var. Düşünülmesi gereken yaralanma hangisidir?",
      opts: ["Aksiller sinir nöropraksisi", "Aksiller arter yaralanması", "Rotator manşet yırtığı", "Brakiyal ven trombozu", "Subakromiyal bursit"], ans: 1,
      exp: "Damar yaralanması nadirdir ancak yaşlıda aksiller arteri içerebilir; radyal nabız kaybı, aksiller hematom ve lateral göğüs duvarında ekimozla kendini gösterir." },
    { id: "om12", card: "omuz", stem: "Ön omuz çıkığının en sık komplikasyonu nedir ve genç hastada ne yapılmalıdır?",
      opts: ["Avasküler nekroz; MR", "Tekrarlayan çıkık; ilk çıkıkta ortopediye yönlendirme", "Aksiller arter yaralanması; anjiyografi", "Donuk omuz; uzun süreli immobilizasyon", "Kompartman sendromu; fasyotomi"], ans: 1,
      exp: "En sık komplikasyon tekrarlayan çıkıktır ve çocuk ile genç erişkinde %90'ı aşar. Erken cerrahi tekrarı azalttığından ilk kez çıkan omuz ortopediye yönlendirilir." },
    { id: "om13", card: "omuz", stem: "Sedasyon uygulanamayan hastada ön omuz çıkığı için yüksek başarılı, sedasyonsuz uygulanabilen ve akut arka çıkıkta da başarılı olan teknik hangisidir?",
      opts: ["Hipokrat", "Fares (modifiye Milch) tekniği", "Kocher", "Allis", "Bigelow"], ans: 1,
      exp: "Fares tekniği sedasyon ya da anestezi olmadan yaklaşık %90 başarı bildirir ve akut arka çıkıklarda da başarılıdır. Allis ve Bigelow kalça çıkığı manevralarıdır." },
    { id: "om14", card: "omuz", stem: "Ön omuz çıkığı redüksiyonundan sonra kol hangi pozisyonda sabitlenir?",
      opts: ["Abdüksiyon ve dış rotasyon", "İç rotasyon ve addüksiyon", "Tam fleksiyon", "90 derece abdüksiyon", "Ekstansiyon ve dış rotasyon"], ans: 1,
      exp: "Redüksiyon sonrası omuz iç rotasyon ve addüksiyonda kalacak şekilde askıyla sabitlenir; redüksiyon sonrası grafi başarıyı belgeler." },
    { id: "om15", card: "omuz", stem: "Epileptik nöbet sonrası omuz ağrısı olan hastada omzun önü düzleşmiş, arkada çıkıntı var, kol iç rotasyonda kilitli ve dış rotasyon yapılamıyor. Tanı ve doğrulayıcı görüntüleme hangisidir?",
      opts: ["Ön çıkık; AP grafi yeterli", "Arka çıkık; aksiller ya da skapular Y grafi", "Alt çıkık; BT", "AK ayrışma; stres grafisi", "Proksimal humerus kırığı; MR"], ans: 1,
      exp: "Arka çıkık ön omuza darbe ya da zorlu iç rotasyon-addüksiyonla olur; dış rotasyon ve abdüksiyon kısıtlıdır. AP grafide gözden kaçabilir; aksiller ya da skapular Y grafi tanı koydurur." },
    { id: "om16", card: "omuz", stem: "Hasta kolu tamamen yukarı kalkmış, eli başının üstünde, indiremeden geliyor; humerus başı göğüs yan duvarında ele geliyor. Tanı ve redüksiyon yönü hangisidir?",
      opts: ["Arka çıkık; dış rotasyon", "Alt çıkık (luxatio erecta); humerus doğrultusunda dışa ve yukarı çekme", "Ön çıkık; Stimson", "Skapula kırığı; askı", "AK tip 5; cerrahi"], ans: 1,
      exp: "Alt çıkık hiperabdüksiyonla olur ve ağır yumuşak doku yaralanması ve kırıklarla ilişkilidir. Redüksiyon humerus ile aynı doğrultuda dışa ve yukarı çekme kuvvetiyle yapılır." },
    { id: "om17", card: "omuz", stem: "Neer sınıflamasında bir proksimal humerus parçasının 'parça' sayılması için hangi ölçüt gerekir?",
      opts: ["Her kırık çizgisi bir parçadır", ">1 cm yer değiştirme ya da >45 derece açılanma", ">5 mm yer değiştirme", "Eklem içine uzanım", ">20 derece açılanma"], ans: 1,
      exp: "Neer sistemi yer değiştirmeyi parçalarla tanımlar; parçalar kırık çizgisi sayısına göre belirlenmez. <1 cm deplase ve <45 derece açılı kırık, birçok fragman içerse de tek parçalı kabul edilir." },
    { id: "om18", card: "omuz", stem: "Humerus orta üçte bir kırığı olan hastada el bileğini kaldıramıyor ve başparmakla işaret parmağı arasındaki dorsal ciltte uyuşma var. Etkilenen sinir hangisidir?",
      opts: ["Median sinir", "Radyal sinir", "Ulnar sinir", "Aksiller sinir", "Muskulokutanöz sinir"], ans: 1,
      exp: "Humerus şaft kırığında en sık radyal sinir hasarı görülür: el bileği ekstansiyonu azalır ve 1-2. parmak arası dorsal yüzde hipoestezi olur. Nörovasküler yaralanmada acil ortopedi konsültasyonu gerekir." },
    { id: "om19", card: "omuz", stem: "Humerus şaft kırıklarının yaş dağılımı için hangisi doğrudur?",
      opts: ["Yalnız çocuklarda görülür", "İki tepelidir: 30 yaş civarı genç erkekler ve 70 yaş civarı osteoporotik kadınlar", "Yalnız yaşlı erkeklerde", "Yaşla ilişkisi yoktur", "Tek tepe 50 yaşta"], ans: 1,
      exp: "Humerus şaft kırıkları iki tepeli dağılım gösterir; en sık orta üçte birden kırılır." },
    { id: "om20", card: "omuz", stem: "Klinik olarak klavikula kırığı düşünülen ancak standart omuz grafisinde kırık görülmeyen hastada sonraki adım hangisidir?",
      opts: ["Taburcu", "45 derece sefalik açılı grafi; gerekirse BT", "MR zorunlu", "Kemik sintigrafisi", "Yalnız ultrason ve taburcu"], ans: 1,
      exp: "Özellikle klavikula uçlarının kırıkları rutin grafide atlanabilir; şüphede 45 derece sefalik açılı grafi ve kesin tanı için BT kullanılır." }
  ]
});

  // 49-kalca.js
T({
  card: {
    id: "kalca",
    title: "Kalça ve femur yaralanmaları",
    cat: "travma",
    src: "KALCA",
    checked: "22 Aralık 2026",
    tags: "kalça kırığı femur boyun intrakapsüler ekstrakapsüler intertrokanterik subtrokanterik avasküler nekroz gizli kırık mr femur şaft traksiyon splinti kalça çıkığı posterior anterior obturator dashboard siyatik sinir femoral sinir allis bigelow captain morgan 6 saat",
    lead: "Yaşlıda düşük enerjili düşme ve kısalmış, dışa dönük bacak: kalça kırığı. Grafi negatif, ağrı sürüyorsa MR. Boyun kırığında traksiyon yok; izole femur şaftında traksiyon splinti. Kalça çıkığı ortopedik acildir: siyatik sinir ve 6 saat içinde redüksiyon.",
    sections: [
      { h: "Genel ilkeler", items: [
        "Kalça kırığı yaşlıda önemli mortalite nedenidir; ilk yıl mortalitesi yaklaşık %14-36.",
        "Yaşlıda en sık düşük enerjili düşme; gençte trafik kazası, yüksekten düşme ve ezilme.",
        "Tipik muayene: kısalık ve dış rotasyon deformitesi, kalça hareketlerinde şiddetli ağrı. Distal nabız, kapiller dolum, motor ve duyu; siyatik ve peroneal sinir."
      ]},
      { h: "Proksimal femur kırıkları", items: [
        "İntrakapsüler: femur boynu ve başı. Boyun kırığı yaşlıda en sık kalça kırığı, osteoporozla ilişkili; femur başı avasküler nekroz riski yüksek, çoğunlukla cerrahi.",
        "Femur başı kırığı nadir, yüksek enerjili; genellikle kalça çıkığıyla birlikte, siyatik sinir yaralanması eşlik edebilir.",
        "Ekstrakapsüler: intertrokanterik kırık büyük ve küçük trokanter arasında, yaşlıda sık; kanlanma korunur, kaynama iyi, avasküler nekroz riski düşük.",
        "Subtrokanterik kırık küçük trokanterin distalinde, yüksek enerjiyle ilişkili; cerrahisi teknik olarak daha zor.",
        "Femur boyun kırığında traksiyon önerilmez: femur başının kanlanmasını daha da bozabilir."
      ]},
      { h: "Görüntüleme", items: [
        "İlk tercih AP pelvis, kalça lateral ve femur grafileri.",
        "BT: şüpheli ama negatif grafi, femur başı kırığı, asetabulum ve eşlik eden pelvis yaralanması, çıkık sonrası redüksiyonun yeterliliği ve eklem içi parça.",
        "MR gizli femur boyun kırığında en duyarlı yöntemdir: negatif grafiye rağmen süren ağrıda."
      ]},
      { h: "Femur şaft kırığı", items: [
        "Yüksek enerji, en sık trafik kazası, genç erişkin. Tek taraflı kırıkta yaklaşık 1-1,5 L kan kaybı; iki taraflıda daha fazla.",
        "Aynı ekstremitede kalça ve diz mutlaka değerlendirilir.",
        "Analjezi, nörovasküler değerlendirme ve geçici immobilizasyon. İzole şaft kırığında traksiyon splinti ağrıyı ve kan kaybını azaltır; ek kırık ya da nörovasküler yaralanmada kullanılmaz. Kesin tedavi çoğunlukla cerrahi."
      ]},
      { h: "Kalça çıkıkları", items: [
        "Yüksek enerjili, ortopedik acil; yaklaşık %90'ı arka çıkık. Redüksiyon ideal olarak 6 saat içinde.",
        "Arka çıkık: araç içi kazada dizin ön panele çarpması. Kalça fleksiyon, addüksiyon ve iç rotasyonda; siyatik sinir değerlendirilir. AP pelviste femur başı asetabulum dışında, sıklıkla süperolateralde.",
        "Arka çıkık redüksiyonu analjezi ve sedasyonla: Allis (kalça ve diz 90 derece fleksiyonda, pelvis sabitlenip femur ekseninde yukarı traksiyon), Bigelow, Captain Morgan.",
        "Ön çıkık yaklaşık %10: abdüksiyon, dış rotasyon ve çoğunlukla ekstansiyonda kuvvet. Alt (obturator) tip en sık: kalça fleksiyon, abdüksiyon, dış rotasyonda. Üst (pubik) tip: ekstansiyon, abdüksiyon, dış rotasyonda.",
        "Ön çıkıkta femoral sinir: diz ekstansiyonu (kuadriseps) gücü, ön uyluk ve medial bacak duyusu.",
        "Ön çıkık redüksiyonu: longitudinal traksiyon, hafif fleksiyon, addüksiyon ve iç rotasyon (modifiye Allis).",
        "Redüksiyon sonrası BT: femur başı ve asetabulum kırığı, eklem içi parça, redüksiyonun yeterliliği. Kalça çıkığı femur başı avasküler nekrozu yapabilir."
      ]}
    ]
  },
  sorular: [
    { id: "kf1", card: "kalca", stem: "84 yaşında kadın evde kaydı düştü; sağ bacağı kısa ve dışa dönük, kalça hareketiyle şiddetli ağrı var. İlk görüntüleme hangisidir?",
      opts: ["MR", "AP pelvis ve kalça lateral grafisi", "Kemik sintigrafisi", "Ultrason", "Doğrudan BT anjiyografi"], ans: 1,
      exp: "Kısalık ve dış rotasyon deformitesi kalça kırığının tipik bulgularıdır. İlk tercih AP pelvis, kalça lateral ve gerekirse femur grafileridir." },
    { id: "kf2", card: "kalca", stem: "Düşme sonrası kalça ağrısı süren ve yük veremeyen yaşlı hastada grafiler normal. Gizli femur boyun kırığını en duyarlı gösteren yöntem hangisidir?",
      opts: ["Tekrar grafi 2 hafta sonra", "MR", "Ultrason", "Lateral grafi", "Kemik dansitometrisi"], ans: 1,
      exp: "Negatif grafiye rağmen süren ağrıda gizli femur boyun kırığı için MR en duyarlı yöntemdir; BT de şüpheli negatif grafide kullanılabilir." },
    { id: "kf3", card: "kalca", stem: "Aşağıdaki kalça kırıklarından hangisinde femur başı avasküler nekroz riski en yüksektir?",
      opts: ["İntertrokanterik kırık", "Femur boyun kırığı", "Subtrokanterik kırık", "Büyük trokanter avülsiyonu", "Femur şaft kırığı"], ans: 1,
      exp: "İntrakapsüler (boyun ve baş) kırıklarda femur başı kanlanması bozulabildiğinden avasküler nekroz riski yüksektir; intertrokanterik kırıkta kanlanma korunur ve risk düşüktür." },
    { id: "kf4", card: "kalca", stem: "Femur boyun kırığı olan hastada acil serviste traksiyon uygulanmamasının nedeni hangisidir?",
      opts: ["Ağrıyı artırması", "Femur başının kanlanmasını daha da bozabilmesi", "Siyatik siniri germesi", "Cilt nekrozu yapması", "Kanamayı artırması"], ans: 1,
      exp: "Femur boyun kırıklarında traksiyon femur başına giden kan akımını daha da bozabileceği için önerilmez." },
    { id: "kf5", card: "kalca", stem: "İntertrokanterik kırık için hangisi doğrudur?",
      opts: ["İntrakapsülerdir", "Kanlanma korunduğu için kaynama potansiyeli yüksek, avasküler nekroz riski düşüktür", "Yalnız gençlerde görülür", "Traksiyonla kesin tedavi edilir", "Küçük trokanterin distalindedir"], ans: 1,
      exp: "İntertrokanterik kırık büyük ve küçük trokanter arasında, ekstrakapsülerdir; yaşlıda sıktır, kanlanma korunur ve avasküler nekroz riski düşüktür." },
    { id: "kf6", card: "kalca", stem: "Küçük trokanterin distalinde, yüksek enerjiyle oluşan ve cerrahisi teknik olarak daha zor olan kırık hangisidir?",
      opts: ["Femur boyun kırığı", "Subtrokanterik kırık", "İntertrokanterik kırık", "Femur başı kırığı", "Asetabulum kırığı"], ans: 1,
      exp: "Subtrokanterik kırıklar küçük trokanterin distalinde oluşur, yüksek enerjili travmayla ilişkilidir ve cerrahi tedavisi daha zordur." },
    { id: "kf7", card: "kalca", stem: "Motosiklet kazası geçiren 25 yaşındaki hastada izole kapalı femur şaft kırığı var; TA 100/60, nabız 115. Kan kaybı ve immobilizasyon için hangisi doğrudur?",
      opts: ["Kan kaybı ihmal edilebilir; uzun bacak atel", "Tek taraflı kırıkta yaklaşık 1-1,5 L kayıp olabilir; izole kırıkta traksiyon splinti ağrıyı ve kanamayı azaltır", "Traksiyon splinti her femur kırığında kullanılır", "Kan kaybı en az 3 L'dir; hemen laparotomi", "İmmobilizasyon gerekmez"], ans: 1,
      exp: "Femur vücudun en büyük kemiğidir; tek taraflı şaft kırığında yaklaşık 1-1,5 L kan kaybedilebilir. İzole şaft kırığında traksiyon splinti ağrıyı ve kan kaybını azaltır." },
    { id: "kf8", card: "kalca", stem: "Traksiyon splinti hangi durumda kullanılmamalıdır?",
      opts: ["İzole orta şaft femur kırığı", "Aynı ekstremitede ek kırık ya da nörovasküler yaralanma varlığı", "Genç hasta", "Kapalı kırık", "Hastane öncesi taşıma"], ans: 1,
      exp: "Traksiyon splinti izole femur şaft kırıkları içindir; ek kırık ya da nörovasküler yaralanmada kullanılmaz. Boyun kırığında da traksiyon önerilmez." },
    { id: "kf9", card: "kalca", stem: "Femur şaft kırığı olan hastada aynı ekstremitede mutlaka değerlendirilmesi gereken yapılar hangileridir?",
      opts: ["Yalnız ayak bileği", "Kalça ve diz eklemleri", "Yalnız pelvis", "Lomber omurga", "Karşı femur"], ans: 1,
      exp: "Femur kırığında aynı ekstremitenin kalça ve diz eklemleri mutlaka değerlendirilir; distal nabız, kapiller dolum, motor ve duyu muayenesi yapılır." },
    { id: "kf10", card: "kalca", stem: "Araç içi kazada dizini ön panele çarpan sürücünün sol bacağı fleksiyon, addüksiyon ve iç rotasyonda kilitli. Tanı ve özellikle değerlendirilmesi gereken sinir hangisidir?",
      opts: ["Ön kalça çıkığı; femoral sinir", "Arka kalça çıkığı; siyatik sinir", "Femur boyun kırığı; obturator sinir", "Asetabulum ön kolon kırığı; femoral sinir", "Patella çıkığı; peroneal sinir"], ans: 1,
      exp: "Ön panel yaralanması arka kalça çıkığının tipik mekanizmasıdır; kalça fleksiyon, addüksiyon ve iç rotasyondadır. Siyatik sinir değerlendirilmelidir." },
    { id: "kf11", card: "kalca", stem: "Kalça çıkıklarının yüzde kaçı arka çıkıktır?",
      opts: ["Yaklaşık %10", "Yaklaşık %50", "Yaklaşık %90", "Yaklaşık %25", "Yaklaşık %99"], ans: 2,
      exp: "Kalça çıkıklarının yaklaşık %90'ı arka, %10'u ön çıkıktır." },
    { id: "kf12", card: "kalca", stem: "Kalça çıkığında redüksiyon zamanlaması için önerilen süre hangisidir?",
      opts: ["İdeal olarak 6 saat içinde", "24 saat içinde", "48 saat içinde", "Bir hafta içinde elektif", "Önce MR sonra"], ans: 0,
      exp: "Kalça çıkığı ortopedik acildir; redüksiyon ideal olarak 6 saat içinde yapılmalıdır. Gecikme femur başı avasküler nekroz riskini artırır." },
    { id: "kf13", card: "kalca", stem: "Arka kalça çıkığında Allis manevrası nasıl uygulanır?",
      opts: ["Hasta yüzüstü, bacak masadan sarkıtılır", "Hasta sırtüstü, kalça ve diz 90 derece fleksiyonda, pelvis sabitlenirken femur ekseninde yukarı traksiyon", "Kalça ekstansiyonda dış rotasyon", "Bacak abdüksiyonda yana çekme", "Diz ekstansiyonda aşağı traksiyon"], ans: 1,
      exp: "Allis'te hasta sırtüstüdür, kalça ve diz 90 derece fleksiyona getirilir; yardımcı pelvisi bastırırken hekim femur ekseninde yukarı traksiyon uygular, hafif rotasyon yapılabilir." },
    { id: "kf14", card: "kalca", stem: "Kalça çıkığı redüksiyonundan sonra BT çekilmesinin amacı hangisidir?",
      opts: ["Yumuşak doku ödemini görmek", "Femur başı ve asetabulum kırığı, eklem içi parça ve redüksiyon yeterliliğini değerlendirmek", "Avasküler nekrozu hemen göstermek", "Siyatik siniri görüntülemek", "Gerekli değildir"], ans: 1,
      exp: "BT femur başı kırığı, asetabular kırık, eklem içi fragman ve redüksiyonun yeterliliğini değerlendirmek için kullanılır." },
    { id: "kf15", card: "kalca", stem: "Kalçası fleksiyon, abdüksiyon ve dış rotasyonda kilitli gelen hastada en olası çıkık tipi hangisidir?",
      opts: ["Arka çıkık", "Ön alt (obturator) çıkık", "Ön üst (pubik) çıkık", "Santral çıkık", "Femur boyun kırığı"], ans: 1,
      exp: "Ön çıkıkların en sık tipi alt (obturator) çıkıktır; kalça fleksiyon, abdüksiyon ve dış rotasyondadır. Üst (pubik) tipte kalça ekstansiyondadır." },
    { id: "kf16", card: "kalca", stem: "Ön kalça çıkığında hangi sinir yaralanması değerlendirilmelidir ve nasıl?",
      opts: ["Siyatik; ayak dorsifleksiyonu", "Femoral; diz ekstansiyonu (kuadriseps) gücü, ön uyluk ve medial bacak duyusu", "Obturator; kalça addüksiyonu", "Peroneal; ayak eversiyonu", "Pudendal; perine duyusu"], ans: 1,
      exp: "Ön çıkıkta femoral sinir yaralanması önemlidir; kuadriseps gücü ve ön uyluk ile medial bacak duyusu değerlendirilir." },
    { id: "kf17", card: "kalca", stem: "Ön kalça çıkığının redüksiyonunda (modifiye Allis) uygulanan hareketler hangileridir?",
      opts: ["Abdüksiyon ve dış rotasyon", "Longitudinal traksiyon, hafif fleksiyon, addüksiyon ve iç rotasyon", "Ekstansiyon ve dış rotasyon", "Yalnız lateral traksiyon", "Tam fleksiyon ve abdüksiyon"], ans: 1,
      exp: "Ön çıkıkta femur ekseninde traksiyon, hafif kalça fleksiyonu, çıkığın oluştuğu abdüksiyonun tersine addüksiyon ve iç rotasyon uygulanır." },
    { id: "kf18", card: "kalca", stem: "Femur başı kırığı için hangisi doğrudur?",
      opts: ["Yaşlıda en sık kalça kırığıdır", "Nadirdir, yüksek enerjiyle ve genellikle kalça çıkığıyla birliktedir; siyatik sinir yaralanması eşlik edebilir", "Ekstrakapsülerdir", "Avasküler nekroz riski yoktur", "Traksiyonla tedavi edilir"], ans: 1,
      exp: "Femur başı kırıkları nadirdir, yüksek enerjili travmayla ve çoğunlukla kalça çıkığıyla birlikte görülür; siyatik sinir yaralanması eşlik edebilir ve BT ile değerlendirilir." },
    { id: "kf19", card: "kalca", stem: "Kalça kırığı sonrası birinci yıl mortalitesi için bildirilen aralık hangisidir?",
      opts: ["%1-3", "%14-36", "%50-60", "%70-80", "%5-8"], ans: 1,
      exp: "Kalça kırığı yaşlılarda önemli mortalite ve morbidite nedenidir; ilk yıl mortalitesi yaklaşık %14-36 olarak bildirilmiştir." },
    { id: "kf20", card: "kalca", stem: "Kalça kırığı olan yaşlı hastada acil servis öncelikleri hangileridir?",
      opts: ["Yalnız görüntüleme ve taburcu", "Ağrı kontrolü, immobilizasyon, nörovasküler değerlendirme ve erken ortopedi konsültasyonu", "Traksiyon ve 1 hafta yatak istirahati", "Kapalı redüksiyon", "Yalnız oral analjezik"], ans: 1,
      exp: "Acil serviste öncelikler ağrı kontrolü, immobilizasyon, nörovasküler değerlendirme ve erken ortopedik konsültasyondur; kesin tedavi çoğu hastada cerrahidir." }
  ]
});

  // 50-diz-bacak.js
T({
  card: {
    id: "diz-bacak",
    title: "Diz ve bacak yaralanmaları",
    cat: "travma",
    src: "DIZ",
    checked: "22 Aralık 2026",
    tags: "diz çıkığı popliteal arter peroneal sinir anjiyografi ön çapraz bağ arka çapraz bağ çekmece testi menisküs kollateral bağ septik artrit patella kırığı patella çıkığı tibia şaft kırığı radyolusen atel pilon maisonneuve fibula stres kırığı aşil tendon rüptürü thompson gastroknemius zorlanması",
    lead: "Diz çıkığı çoğunlukla kendiliğinden yerine oturmuş gelir: popliteal arter çıkıkların üçte birinde yaralanır, nabız olsa da iskemi ya da peroneal sinir hasarı varsa anjiyografi. Tibia en sık kırılan uzun kemiktir: grafiden önce atel ve kompartman takibi.",
    sections: [
      { h: "Diz çıkığı", items: [
        "Ön çıkık en sık (%60), hiperekstansiyonla; yaklaşık 50 derecede arka çapraz bağ ve popliteal arter yırtılır.",
        "Arka çıkık: diz 90 derecedeyken ön tibiaya darbe; ön çapraz bağ çoğunlukla korunur. Medial çıkık varus (ACL, PCL, LCL); lateral çıkık valgus (ACL, PCL, MCL).",
        "Popliteal arter yaralanması çıkıkların %35'inde. Ön çıkık intimayı gerip gecikmiş trombozun zeminini hazırlar; arka çıkık intimayı doğrudan yırtıp ani tromboz yapar.",
        "Peroneal sinir hasarı daha seyrektir; varsa eşlik eden arter yaralanması dışlanır.",
        "Anjiyografi: popliteal arter şüphesi yüksek, redüksiyon sonrası nabız ya da perfüzyon kötü, nabız normal ama iskemi bulgusu var, ya da peroneal sinir hasarı var."
      ]},
      { h: "Bağ, menisküs, eklem", items: [
        "ACL: sabit ayak üzerinde dönme, ani yön değiştirme; ani ağrı, kopma hissi, yürüyememe. PCL: hiperekstansiyon ya da fleksiyondaki dize önden darbe; kopma hissi yok, efüzyon, emniyetsizlik.",
        "Çekmece testlerinin doğruluğu %75-100; en değerli tanı MR. Çapraz bağ yırtığında tedavi rekonstrüksiyon.",
        "MCL ve grade I-II LCL konservatif; grade III LCL cerrahi.",
        "Menisküs: gençte ani batıcı ağrı ve efüzyon, eklem çizgisinde ağrı, merdiven ve çömelmede artış, takılma; tanı MR.",
        "Septik artrit ortopedik acil: en sık hematojen yol ve S. aureus; drenaj ve antibiyotik."
      ]},
      { h: "Patella", items: [
        "Patella kırığı kırıkların %1'i, en sık 20-50 yaş erkek; en sık transvers tip. En belirgin bulgu aktif diz ekstansiyonu yapamama; deplase değilse ekstansiyon korunabilir.",
        "Ekstansör mekanizma sağlam ve ayrışma <2 mm ise ekstansiyonda uzun bacak atel; ekstansör kayıp, açık kırık ya da belirgin deplasmanda cerrahi.",
        "Patella çıkığı genç kadınlarda sık, en sık lateral; diz hafif fleksiyonda kilitli. Redüksiyon: sedasyon, kalça fleksiyonda (kuadriseps gevşer), diz yavaşça ekstansiyona getirilirken patella mediale itilir. Sonrasında ekstansiyonda atel ve osteokondral kırık için grafi."
      ]},
      { h: "Tibia ve fibula", items: [
        "Tibia en sık kırılan uzun kemik; cilt altı dokusu ince olduğundan açık kırık sık. Transvers direkt darbe, spiral rotasyon, parçalı yüksek enerji.",
        "Grafiden önce radyolusen atel; atel öncesi ve sonrası nabız, hareket, duyu. Grafiler diz ve ayak bileğini içerir. Açık kırıkta irrigasyon ve sefazolin gibi parenteral antibiyotik.",
        "Kabul edilebilir redüksiyon: en az %50 kortikal temas, lateral görünümde 10-15 dereceden, AP'de 10 dereceden az açılanma, 5 dereceden az rotasyon. Belirgin ödemde alçı yerine elastik bandajlı atel; sıkı atel kompartman riskini artırır.",
        "Pilon kırığı: talus tibia eklem yüzeyine sürülür; atel içinde BT. L1 vertebra kırığı ve kompartman sendromu eşlik edebilir.",
        "Maisonneuve: dış rotasyonla medial ayak bileğinden (bağ ya da medial malleol) başlar, interosseöz membranı yırtar ve proksimal fibulayı kırar. Medial ayak bileği yaralanmasında proksimal fibula muayene edilir.",
        "İzole fibula orta şaft kırığında tibia sağlamsa yük verilebilir: kısa bacak alçısı ve koltuk değneği."
      ]},
      { h: "Stres ve yumuşak doku", items: [
        "Stres kırığı: ağrı önce aktiviteyle, sonra sürekli; ilk grafi sıklıkla normal, 10-15 günde periost reaksiyonu; en duyarlı MR ve kemik sintigrafisi. Tedavi aktiviteyi kesmek.",
        "Aşil rüptürü: kalkaneusun 2-6 cm üstü (en zayıf kanlanma), 30-50 yaş hafta sonu sporcusu; florokinolon ve steroid enjeksiyonu risk. Thompson testinde baldır sıkılınca plantar fleksiyon olmaz. Plantar fleksiyonda atel, koltuk değneği, ortopedi.",
        "Medial gastroknemius zorlanması: 40-60 yaş, baldırda ani sopa darbesi hissi, Aşil sağlam. Ayırıcı tanıda DVT, yırtılmış Baker kisti, kompartman sendromu.",
        "Egzersize bağlı kompartman sendromu istirahatle geçer; ağrı geçmiyor ya da orantısızsa akut kompartman sendromu düşünülür."
      ]}
    ]
  },
  sorular: [
    { id: "dz1", card: "diz-bacak", stem: "Motosiklet kazası sonrası dizde belirgin instabilite olan hastanın dizi acile gelmeden kendiliğinden yerine oturmuş; dorsalis pedis nabzı alınıyor ancak ayakta soğukluk ve solukluk var. Sonraki adım hangisidir?",
      opts: ["Nabız var, ortopedi polikliniği", "Anjiyografi ile popliteal arterin değerlendirilmesi", "MR ve elektif rekonstrüksiyon", "Elastik bandaj ve taburcu", "Yalnız peroneal sinir muayenesi"], ans: 1,
      exp: "Popliteal arter yaralanması diz çıkıklarının %35'inde görülür. Nabız normal olsa bile iskemi bulgusu, kötü perfüzyon ya da peroneal sinir hasarı varsa anjiyografi yapılır." },
    { id: "dz2", card: "diz-bacak", stem: "Diz çıkığı tipleri ve damar yaralanma biçimi eşleşmesinde hangisi doğrudur?",
      opts: ["Ön çıkık intimayı doğrudan yırtıp ani tromboz yapar", "Ön çıkık arteri gererek intima hasarı ve gecikmiş tromboz yapabilir; arka çıkık doğrudan intima yırtığı ve ani tromboz yapar", "Arka çıkıkta damar yaralanması görülmez", "Medial çıkık hiç bağ yırtığı yapmaz", "Lateral çıkıkta MCL korunur"], ans: 1,
      exp: "Ön çıkık popliteal artere gerilim uygulayarak ezilme ya da intima yaralanmasına ve gecikmiş tromboza neden olabilir; arka çıkık doğrudan intima yırtılması ve ani tromboz yapar." },
    { id: "dz3", card: "diz-bacak", stem: "Diz çıkığı sonrası ayakta dorsifleksiyon kaybı ve ayak sırtında uyuşma olan hastada hangisi doğrudur?",
      opts: ["Yalnız sinir hasarıdır, damar değerlendirmesi gerekmez", "Peroneal sinir hasarı varlığında eşlik eden popliteal arter yaralanması dışlanmalıdır; anjiyografi endikasyonudur", "Kesin tibial sinir hasarıdır", "Hemen sinir onarımı", "Yalnız NSAİİ"], ans: 1,
      exp: "Peroneal sinir yaralanması arter yaralanmasından daha seyrek görülür; varsa eş zamanlı arter yaralanması dışlanmalıdır ve anjiyografi endikasyonları arasındadır." },
    { id: "dz4", card: "diz-bacak", stem: "Diz çıkıklarının en sık tipi ve mekanizması hangisidir?",
      opts: ["Arka çıkık; ön panele darbe", "Ön çıkık; hiperekstansiyon", "Medial çıkık; valgus", "Lateral çıkık; varus", "Rotasyonel çıkık; düşme"], ans: 1,
      exp: "Ön çıkık çıkıkların yaklaşık %60'ıdır ve hiperekstansiyonla olur; yaklaşık 50 derecede arka çapraz bağ ve popliteal arter yırtılabilir." },
    { id: "dz5", card: "diz-bacak", stem: "Basketbolcu sabit ayağı üzerinde dönerken dizinden 'kopma' hissetti, hemen şişlik oldu ve yürüyemiyor. En olası yaralanma ve en değerli tanı yöntemi hangisidir?",
      opts: ["PCL; grafi", "ACL; MR", "MCL; ultrason", "Patella kırığı; grafi", "Menisküs; artroskopi zorunlu"], ans: 1,
      exp: "Sabit ayak üzerinde dönme ve ani yön değiştirmede ani ağrı, kopma hissi ve yürüyememe ACL yaralanmasını düşündürür. Çekmece testlerinin doğruluğu %75-100 olsa da en değerli tanı yöntemi MR'dır." },
    { id: "dz6", card: "diz-bacak", stem: "Kollateral bağ yaralanmalarında tedavi için hangisi doğrudur?",
      opts: ["Tüm MCL yaralanmaları cerrahi", "MCL ve grade I-II LCL konservatif; grade III LCL cerrahi", "LCL hiç cerrahi gerektirmez", "Hepsi acil rekonstrüksiyon", "Grade I MCL cerrahi"], ans: 1,
      exp: "MCL yaralanmaları ve grade I-II LCL yaralanmaları konservatif, grade III LCL yaralanması cerrahi tedavi edilir." },
    { id: "dz7", card: "diz-bacak", stem: "Travma öyküsü olmayan 60 yaşında hastada dizde ateş, kızarıklık, ısı artışı ve hareketle şiddetli ağrı var. En olası etken ve tedavi hangisidir?",
      opts: ["Gut; kolşisin", "S. aureus septik artriti; drenaj ve antibiyotik", "Menisküs yırtığı; MR", "Psödogut; NSAİİ", "Bursit; soğuk uygulama"], ans: 1,
      exp: "Septik artrit ortopedik acildir; en sık hematojen yayılımla ve S. aureus ile olur. Tedavi drenaj ve antibiyotiktir." },
    { id: "dz8", card: "diz-bacak", stem: "Dizi üzerine düşen hastada patella kırığı var ve aktif diz ekstansiyonu yapamıyor. Tedavi hangisidir?",
      opts: ["Konservatif uzun bacak atel", "Ekstansör mekanizma kaybı olduğu için cerrahi", "Yalnız soğuk uygulama", "Elastik bandaj ve erken yük", "Kısa bacak alçısı"], ans: 1,
      exp: "Aktif ekstansiyon kaybı ekstansör mekanizma kaybını gösterir ve cerrahi endikasyondur. Ekstansör mekanizma sağlam ve ayrışma <2 mm ise ekstansiyonda uzun bacak atel yeterlidir." },
    { id: "dz9", card: "diz-bacak", stem: "Patella kırıklarında en sık görülen tip hangisidir?",
      opts: ["Vertikal", "Transvers", "Parçalı", "Osteokondral", "Avülsiyon"], ans: 1,
      exp: "En sık tip transvers kırıktır; parçalı kırık yüksek enerjide görülür, dikey kırıklar genellikle stabildir." },
    { id: "dz10", card: "diz-bacak", stem: "16 yaşında kız dans ederken dizinin döndüğünü söylüyor; diz hafif fleksiyonda kilitli, patella lateralde ele geliyor. Redüksiyon nasıl yapılır?",
      opts: ["Diz fleksiyona zorlanır, patella laterale itilir", "Sedasyonla, kalça fleksiyonda diz yavaşça ekstansiyona getirilirken patella mediale itilir", "Redüksiyon yapılmaz, cerrahi beklenir", "Diz tam fleksiyonda dış rotasyon", "Yalnız elastik bandaj"], ans: 1,
      exp: "Lateral patella çıkığında kalça fleksiyona getirilerek kuadriseps gevşetilir; diz ekstansiyona getirilirken patella nazikçe mediale itilir. Sonrasında ekstansiyonda atel ve osteokondral kırık için kontrol grafisi." },
    { id: "dz11", card: "diz-bacak", stem: "Patella çıkığı redüksiyonundan sonra kontrol grafisinin amacı hangisidir?",
      opts: ["Bağ yırtığını göstermek", "Osteokondral kırığı dışlamak", "Popliteal arteri değerlendirmek", "Menisküsü görmek", "Gerekli değildir"], ans: 1,
      exp: "Redüksiyon sonrası diz ekstansiyonda atellenir ve kontrol grafisiyle osteokondral kırık dışlanır." },
    { id: "dz12", card: "diz-bacak", stem: "Tibia şaft kırığı şüphesi olan hastada grafiden önce yapılması gereken hangisidir?",
      opts: ["Kapalı redüksiyon", "Radyolusen atelle immobilizasyon ve atel öncesi-sonrası nörovasküler kontrol", "Sirküler alçı", "Hemen yük verdirme", "Yalnız analjezi, atel gerekmez"], ans: 1,
      exp: "Fragman hareketinin damar, sinir ve kasa vereceği zararı önlemek için grafiden önce radyolusen atel uygulanır; atelleme öncesi ve sonrası nabız, hareket ve duyu kontrol edilir." },
    { id: "dz13", card: "diz-bacak", stem: "Kapalı tibia şaft kırığının kabul edilebilir redüksiyonu için hangisi doğrudur?",
      opts: ["Kortikal temas %10 yeterli", "En az %50 kortikal temas, AP'de 10 dereceden az açılanma ve 5 dereceden az rotasyon", "20 derece açılanma kabul edilir", "Rotasyon önemsizdir", "Kortikal temas gerekmez"], ans: 1,
      exp: "Yeterli redüksiyon: en az %50 kortikal temas, lateral görünümde 10-15 dereceden, AP görünümde 10 dereceden az açılanma ve 5 dereceden az rotasyon." },
    { id: "dz14", card: "diz-bacak", stem: "Tibia kırığında belirgin ödem varsa ilk immobilizasyon nasıl olmalıdır?",
      opts: ["Sirküler alçı", "Elastik bandajlı atel; sıkı atel ya da alçı kompartman riskini artırır", "Yalnız elevasyon", "Eksternal fiksatör acil serviste", "Sıkı sargı"], ans: 1,
      exp: "Belirgin ya da beklenen ödemde kompartman sendromu riski nedeniyle alçı yerleştirilmez; elastik bandajlı atel tercih edilir." },
    { id: "dz15", card: "diz-bacak", stem: "Yüksekten ayakları üzerine düşen hastada distal tibia eklem yüzeyinde parçalı kırık (pilon) saptandı. Eşlik edebilecek ve aranması gereken yaralanma hangisidir?",
      opts: ["Klavikula kırığı", "L1 vertebra kırığı", "Skafoid kırığı", "Humerus kırığı", "Pelvis avülsiyonu"], ans: 1,
      exp: "Pilon kırığında aksiyel yük talusu tibia eklem yüzeyine sürer; L1 vertebra kırığı ve kompartman sendromu eşlik edebilir. Kırık planlaması için atel içinde BT çekilir." },
    { id: "dz16", card: "diz-bacak", stem: "Ayak bileğinin dış rotasyonu sonrası medial malleol hassasiyeti olan hastada grafide ayak bileğinde kırık yok, ancak diz lateralinde fibula başı hassas. Tanı hangisidir?",
      opts: ["Basit ayak bileği burkulması", "Maisonneuve kırığı", "Pilon kırığı", "İzole fibula stres kırığı", "Tibia plato kırığı"], ans: 1,
      exp: "Maisonneuve yaralanması dış rotasyonla medial ayak bileğinde başlar, interosseöz membranı yırtarak proksimal fibula kırığıyla sonlanır. Medial ayak bileği yaralanmasında proksimal fibula mutlaka muayene edilir." },
    { id: "dz17", card: "diz-bacak", stem: "Askeri acemi, son haftalarda artan yürüyüşlerle başlayan ve artık istirahatte de süren tibia ağrısı tarifliyor; grafi normal. Doğru yaklaşım hangisidir?",
      opts: ["Grafi normal, stres kırığı dışlandı", "Stres kırığı düşünülür; en duyarlı MR ya da kemik sintigrafisi, aktivite kesilir", "Hemen cerrahi", "Kompartman basıncı ölçümü ve fasyotomi", "Steroid enjeksiyonu"], ans: 1,
      exp: "Stres kırığında ilk grafi sıklıkla normaldir; 10-15 gün sonra periost reaksiyonu görülür. En duyarlı testler kemik sintigrafisi ve MR'dır. Tedavi aktivitenin kesilmesidir." },
    { id: "dz18", card: "diz-bacak", stem: "45 yaşında hafta sonu tenis oynayan ve siprofloksasin kullanan hastada topuğun birkaç santim üstünde ani ağrı ve parmak ucunda duramama var. Yüzüstü yatarken baldır sıkıldığında ayak plantar fleksiyona gelmiyor. Tanı ve tedavi hangisidir?",
      opts: ["Gastroknemius zorlanması; RICE", "Aşil tendon rüptürü; plantar fleksiyonda atel, koltuk değneği ve ortopedi", "DVT; antikoagülan", "Kalkaneus kırığı; BT", "Plantar fasiit; NSAİİ"], ans: 1,
      exp: "Thompson testi pozitiftir. Aşil rüptürü en sık kalkaneusun 2-6 cm üstünde olur; florokinolon ve steroid enjeksiyonu risk faktörüdür. Plantar fleksiyonda immobilizasyon ve ortopedi sevki yapılır." },
    { id: "dz19", card: "diz-bacak", stem: "50 yaşında hasta tenis oynarken baldırına 'sopayla vurulmuş gibi' ani ağrı hissetti; baldır asimetrik şiş ve hassas, Thompson testi normal. Ayırıcı tanıda mutlaka düşünülmesi gerekenler hangileridir?",
      opts: ["Siyatik ve lomber disk", "DVT, yırtılmış Baker kisti ve kompartman sendromu", "Selülit ve erizipel", "Aşil rüptürü ve kalkaneus kırığı", "Gut ve psödogut"], ans: 1,
      exp: "Medial gastroknemius zorlanmasında Aşil sağlamdır, pasif dorsifleksiyonla ağrı olur. Ayırıcı tanıda DVT, rüptüre Baker kisti ve kompartman sendromu düşünülür." },
    { id: "dz20", card: "diz-bacak", stem: "Koşucu, koşu sırasında baldırda kramp ve sıkışma hissettiğini, durunca dakikalar içinde geçtiğini söylüyor. Bu tablo ile ilgili hangisi doğrudur?",
      opts: ["Acil fasyotomi gerekir", "Egzersize bağlı kompartman sendromu; geri dönüşlüdür, ancak ağrı istirahatle geçmez ya da orantısızsa akut kompartman sendromu düşünülür", "Kesin stres kırığıdır", "Aşil rüptürüdür", "DVT'dir"], ans: 1,
      exp: "Egzersizde kas geçici şişer ve basınç yükselir; egzersiz bitince geçer ve kalıcı iskemi gelişmez. Ağrı istirahatle geçmiyorsa ya da orantısızsa akut kompartman sendromuna dönüşüp dönüşmediği sorgulanır." }
  ]
});

  // 51-trakeo-peg.js
T({
  card: {
    id: "trakeo-peg",
    title: "Trakeostomili ve PEG'li hasta",
    cat: "havayolu",
    src: "TRAKEO",
    checked: "22 Aralık 2026",
    tags: "trakeostomi mukus tıkacı iç kanül dekanülasyon trakeoinnominat arter fistülü trakea stenozu trakeoözofageal fistül aspirasyon peg gastrostomi jejunostomi tüp tıkanması tüp çıkması kanal olgunlaşması gastrografin foley balon",
    lead: "Trakeostomili hastada solunum sıkıntısında önce tıkaç: aspire et, iç kanülü değiştir. Çıkan kanülü zorlama; olmazsa stomayı kapatıp maskeyle solut ve ağızdan entübasyona hazırlan. Geç dönem kanamada trakeoinnominat fistül. PEG çıktıysa kanal kapanmadan birkaç saat içinde yeniden yerleştir.",
    sections: [
      { h: "Trakeostominin temelleri", items: [
        "Endikasyonlar: üst havayolu tıkanıklığı (tümör, yabancı cisim, anafilaktik ödem); uzun süreli mekanik ventilasyon (>10 gün), ALS, MS, inme.",
        "Erken komplikasyonlar (ilk 7 gün): en sık kanama (%3), enfeksiyon, istenmeden dekanülasyon, cilt altı amfizem, pnömotoraks, pnömomediasten, tıkanma, arka trakea duvarı perforasyonu, yanlış yerleşim.",
        "Geç komplikasyonlar: en sık trakea stenozu (aşırı kaf basıncı), trakeomalazi, granülasyon dokusu, trakeoözofageal fistül, kronik enfeksiyon; nadir ama ölümcül trakeoinnominat arter fistülü (masif hemoptizi)."
      ]},
      { h: "Aspirasyon ve tıkaç", items: [
        "Aspirasyon öncesi preoksijenasyon; sonda ilerletilir, döndürülerek ve vakumla geri çekilir.",
        "Sonda kalınlığı kanül çapının yarısını geçmez; hasta 10-15 saniyeden uzun oksijensiz kalmaz.",
        "Nemlendirilmemiş (kuru) oksijen ölümcül mukus tıkacına zemin hazırlar.",
        "Tıkaçta aspire et; iç kanül varsa değiştirmek tıkanmayı çoğunlukla çözer. Açıklık sağlanınca balonla 3-4 kurtarıcı soluk."
      ]},
      { h: "Dekanülasyon", items: [
        "Boyun ekstansiyona getirilir, stoma aydınlatılır; kılavuzla aynı ya da bir küçük kanül nazikçe yerleştirilir.",
        "Başarısızsa zorlanmaz: stoma gazlı bezle kapatılır, balon-valf-maske ile solutulur, acil entübasyona hazırlanılır."
      ]},
      { h: "Kanama ve fistüller", items: [
        "Erken dönem sızıntı genellikle masumdur (cerrahi alan, mukoza hasarı, aspirasyon travması): lokal bası, nemlendirme, aspirasyon basıncını düşürmek.",
        "Geç dönem kanamada trakeoinnominat arter fistülü düşünülür. Kontrol: stomadan parmakla fistülü bastırmak, trakeostomi kafını ya da endotrakeal tüp kafını aşırı şişirmek, rijit bronkoskopla bası. Kan grubu ve cross, KVC/göğüs cerrahisi.",
        "Trakeoözofageal fistül (arka duvar nekrozu): aspiratta mama ya da gıda, yerken boğulma ve öksürük, açıklanamayan tekrarlayan pnömoni. Oral ve tüple beslenme durdurulur, kaf şişirilir, baş 30-45 derece yukarıda.",
        "Enfeksiyöz başvurular: aspirasyon pnömonisi, trakeit, sepsis, peristomal dermatit."
      ]},
      { h: "PEG ve beslenme tüpleri", items: [
        "Sık minör sorunlar: pürülan akıntı (selülit ya da nekrotizan fasiit yoksa lokal bakım), stoma çevresinden sızıntı, tıkanma, yer değiştirme, kusma ve ishal. Granülom kanamasına gümüş nitrat.",
        "Sızıntıda dış destek ayarlanır, tüp değiştirilir ya da kanal olgunsa 24-48 saat çıkarılır; cerrahi konsültasyon. Tüpten gastrografin verip grafi ya da BT ile yer doğrulanabilir.",
        "Tıkanmayı önlemek için sık su ile yıkama ve ilaçları ezerek vermek; açmak için ılık su, karbonatlı sıvı ya da alkali pankreas enzimi.",
        "Tüp çıktıysa kanal kapanmadan birkaç saat içinde yeniden yerleştirilir. Kanallar çoğunlukla 2-3 haftada olgunlaşır; olgunlaşmamış kanala tüp sokulmaz.",
        "Tüp tipi bilinmiyorsa 16-18F gastrostomi tüpü ya da Foley ile başlanır; dirençle karşılaşınca işlem bırakılır. Kanalı açık tutmak için geçici olarak daha küçük tüp kullanılabilir.",
        "Yerleştirme sonrası doğrulama: 20-30 mL gastrografin ve 1-2 dakika içinde grafide mide kıvrımları ya da ince barsak; USG'de tüp ucuna 10 mL salinle mideye geçiş; ya da gastrik sıvı pH'sı.",
        "İç destekli tüp değişiminde iç destek endoskopik kesilir ya da distalden kesilip barsaktan geçmesine izin verilir; bu durumda 1 hafta sonra grafiyle geçiş doğrulanır, obstrüksiyon şüphesinde endoskopik çıkarma.",
        "Jejunostomi tüpleri küçük (8-14F) ve dikilmediği için sık çıkar. Foley kullanılırsa balon asla şişirilmez; yaklaşık 20 cm ilerletilir."
      ]}
    ]
  },
  sorular: [
    { id: "tp1", card: "trakeo-peg", stem: "Evde nemlendirilmemiş oksijen alan trakeostomili hasta ani solunum sıkıntısı ve desatürasyonla geliyor. İlk yapılması gereken hangisidir?",
      opts: ["Hemen ağızdan entübasyon", "Aspirasyon ve iç kanülün değiştirilmesi", "Kanülü çıkarıp yenisini zorla takmak", "Nebül salbutamol", "Akciğer grafisi"], ans: 1,
      exp: "Kuru oksijen ölümcül mukus tıkacına zemin hazırlar. Tıkaçta aspirasyon yapılır; iç kanül varsa değiştirilmesi tıkanmayı büyük ölçüde çözer. Açıklık sağlanınca 3-4 kurtarıcı soluk verilir." },
    { id: "tp2", card: "trakeo-peg", stem: "Trakeostomiden aspirasyonda doğru uygulama hangisidir?",
      opts: ["Sonda kanül çapına eşit olmalı", "Sonda kalınlığı kanül çapının yarısını geçmemeli ve hasta 10-15 saniyeden uzun oksijensiz kalmamalı", "Aspirasyon 30 saniye sürmeli", "Preoksijenasyon gerekmez", "Sonda ilerletilirken vakum yapılmalı"], ans: 1,
      exp: "Preoksijenasyon sonrası sonda ilerletilir ve döndürülerek vakumla geri çekilir. Sonda kalınlığı kanül çapının yarısını geçmemeli, oksijensiz süre 10-15 saniyeyi aşmamalıdır." },
    { id: "tp3", card: "trakeo-peg", stem: "Trakeostomi kanülü yerinden çıkmış hastada aynı boy kanül kılavuzla yerleştirilemedi. Sonraki adım hangisidir?",
      opts: ["Daha büyük kanülle zorlamak", "Stomayı gazlı bezle kapatıp balon-valf-maske ile solutmak ve acil entübasyona hazırlanmak", "Kör olarak Foley sokmak", "Krikotirotomi", "Hastayı yalnız oksijenle izlemek"], ans: 1,
      exp: "Boyun ekstansiyonda, stoma aydınlatılarak aynı ya da bir küçük kanül denenir. Başarısızsa zorlanmaz; stoma kapatılıp maskeyle solutulur ve entübasyon setleri hazırlanır." },
    { id: "tp4", card: "trakeo-peg", stem: "Trakeostomisi 3 hafta önce açılmış hastada stomadan önce az miktarda parlak kırmızı kanama, ardından masif kanama başladı. En olası tanı ve ilk müdahale hangisidir?",
      opts: ["Granülasyon dokusu; gümüş nitrat", "Trakeoinnominat arter fistülü; kafı aşırı şişirmek ya da stomadan parmakla bastırmak, kan grubu-cross ve acil cerrahi", "Trakeit; antibiyotik", "Mukoza travması; aspirasyon basıncını düşürmek", "Pnömoni; grafi"], ans: 1,
      exp: "Geç dönem kanamada nadir ama ölümcül trakeoinnominat arter fistülü düşünülür. Parmakla fistül alanına bası, trakeostomi ya da endotrakeal tüp kafının aşırı şişirilmesi ve rijit bronkoskopla kompresyon yapılabilir; KVC/göğüs cerrahisi konsülte edilir." },
    { id: "tp5", card: "trakeo-peg", stem: "Trakeostominin en sık erken ve en sık geç komplikasyonları hangileridir?",
      opts: ["Erken: trakea stenozu; geç: kanama", "Erken: kanama; geç: aşırı kaf basıncına bağlı trakea stenozu", "Erken: trakeoözofageal fistül; geç: pnömotoraks", "Erken: granülasyon; geç: enfeksiyon", "Erken: dekanülasyon; geç: trakeoinnominat fistül"], ans: 1,
      exp: "En yaygın erken komplikasyon kanamadır (%3); en sık geç komplikasyon aşırı kaf basıncına bağlı trakea stenozudur." },
    { id: "tp6", card: "trakeo-peg", stem: "Trakeostomili hastada aspirasyonda mama artıkları geliyor, beslenirken öksürük krizleri ve tekrarlayan pnömoni öyküsü var. Tanı ve acil yaklaşım hangisidir?",
      opts: ["Trakeit; antibiyotik ve beslenmeye devam", "Trakeoözofageal fistül; oral ve tüple beslenmeyi durdurmak, kafı şişirmek, baş 30-45 derece yukarı", "Mukus tıkacı; aspirasyon", "Trakea stenozu; dilatasyon", "Trakeoinnominat fistül; parmak basısı"], ans: 1,
      exp: "Arka trakea duvarı nekrozuyla oluşan trakeoözofageal fistülde aspiratta gıda, yemek sırasında boğulma ve tekrarlayan enfeksiyon görülür. Beslenme durdurulur, kaf şişirilir ve baş yukarı pozisyon verilir." },
    { id: "tp7", card: "trakeo-peg", stem: "Trakeostominin erken döneminde stoma çevresinden hafif kanama sızıntısı olan hastada uygun yaklaşım hangisidir?",
      opts: ["Acil cerrahi", "Lokal bası, nemlendirme ve aspirasyon basıncını düşürmek", "Kafı aşırı şişirmek", "Rijit bronkoskopi", "Kanülü çıkarmak"], ans: 1,
      exp: "Erken dönem sızıntılar çoğunlukla masumdur (cerrahi alan, mukoza tahribi, aspirasyon travması); lokal bası, nemlendirme ve aspirasyon basıncını düşürmek yeterli olabilir." },
    { id: "tp8", card: "trakeo-peg", stem: "Trakeostomili hastayı taburcu ederken hangi durumda yeniden başvurması gerektiği söylenmelidir?",
      opts: ["Yalnız kanül çıkarsa", "Sekresyonun renk değiştirmesi ya da pürülanlaşması, stoma çevresinde taze kan, ateş ve beslenirken öksürük krizi", "Yalnız ateş 40 °C üzerindeyse", "Sekresyon artınca evde aspirasyon yeterli, başvuru gerekmez", "Yalnız ses değişikliği"], ans: 1,
      exp: "Sekresyon renginde değişiklik ve pürülan akıntı, stoma çevresinde taze kanlı balgam ya da kanama, ateş ve beslenme sırasında öksürük krizi başvuru nedenleridir." },
    { id: "tp9", card: "trakeo-peg", stem: "Uzun süreli mekanik ventilasyon nedeniyle trakeostomi açılması için hangi süre eşik olarak kabul edilir?",
      opts: [">2 gün", ">10 gün", ">30 gün", ">90 gün", "Süre önemsiz"], ans: 1,
      exp: "Kronik endikasyonlar arasında 10 günü aşan mekanik ventilasyon, ALS, MS ve inme bulunur; acil endikasyon üst havayolu obstrüksiyonudur." },
    { id: "tp10", card: "trakeo-peg", stem: "PEG tüpü 6 saat önce kazara çıkmış, 3 ay önce takılmış. Doğru yaklaşım hangisidir?",
      opts: ["Ertesi gün gastroenteroloji polikliniğine yönlendirmek", "Kanal kapanmadan en kısa sürede yeni tüp (aynı tüp yoksa 16-18F gastrostomi ya da Foley) yerleştirip yerini doğrulamak", "Stomayı dikmek", "Yalnız pansuman", "Nazogastrik tüp ile beslemeye geçip PEG'i bırakmak"], ans: 1,
      exp: "Kanal olgunsa (çoğu 2-3 haftada olgunlaşır) tüp kanalın kapanmasını önlemek için birkaç saat içinde yeniden yerleştirilmelidir. Tüp tipi bilinmiyorsa 16-18F gastrostomi ya da Foley ile başlanır, dirençte bırakılır." },
    { id: "tp11", card: "trakeo-peg", stem: "PEG'i 10 gün önce takılan hastada tüp çıktı. Acil serviste hangisi doğrudur?",
      opts: ["Foley ile körlemesine yerleştirilir", "Olgunlaşmamış kanala tüp yerleştirmeye çalışılmaz; konsültasyon", "Daha büyük tüple zorlanır", "Kanal 2 günde olgunlaştığı için yerleştirilir", "Stoma kendiliğinden kapanmaz, beklenir"], ans: 1,
      exp: "Kanallar çoğunlukla 2-3 haftada olgunlaşır; olgunlaşmamış kanala tüp yerleştirilmeye çalışılmaz, yanlış yerleştirme riski vardır." },
    { id: "tp12", card: "trakeo-peg", stem: "Gastrostomi kanalına Foley yerleştirildikten sonra yer doğrulaması için uygun yöntem hangisidir?",
      opts: ["Yalnız dinleyerek hava verme", "20-30 mL gastrografin verip 1-2 dakika içinde grafi; mide kıvrımları ya da ince barsak görülmeli", "Yalnız tüpten kolay su verilebilmesi", "Doğrulama gerekmez", "Karın BT anjiyografi"], ans: 1,
      exp: "Yerleştirme sonrası 20-30 mL gastrografin bolusu ve 1-2 dakika içinde grafi yapılır. USG'de tüp ucundan salinin mideye geçişi ya da gastrik sıvı pH'sı da yer doğrulamada kullanılabilir." },
    { id: "tp13", card: "trakeo-peg", stem: "Jejunostomi tüpü çıkan hastada kanalı korumak için Foley kullanılacaksa hangisi doğrudur?",
      opts: ["Balon gastrostomide olduğu gibi şişirilir", "Balon asla şişirilmez; jejunum hasarı ve obstrüksiyon yapabilir", "24F Foley tercih edilir", "Yalnız 2 cm ilerletilir", "Jejunostomi tüpleri hiç çıkmaz"], ans: 1,
      exp: "Jejunostomi kanalları küçüktür (8-14F) ve tüpler dikilmediği için sık çıkar. Foley kullanılırsa balon şişirilmez; tüp yaklaşık 20 cm ilerletilir, olgun kanalda direnç olmaz." },
    { id: "tp14", card: "trakeo-peg", stem: "Tıkanan PEG tüpünü açmak için önerilen yöntem hangisidir?",
      opts: ["Kılavuz telle zorlamak", "Ilık su, karbonatlı sıvı ya da alkali pankreas enzimi", "Asit solüsyon", "Yüksek basınçlı enjektörle hava", "Tüpü kesmek"], ans: 1,
      exp: "Tıkanıklık ılık su, karbonatlı sıvı ya da alkali pankreas enzimleriyle açılmaya çalışılır; açılmazsa tüp değiştirilir. Sık su ile yıkama ve ezilmiş ilaç tıkanmayı önler." },
    { id: "tp15", card: "trakeo-peg", stem: "PEG stomasından pürülan akıntı olan, ateşi olmayan ve çevrede selülit bulgusu bulunmayan hastada yaklaşım hangisidir?",
      opts: ["Acil cerrahi debridman", "Lokal cilt bakımı; sık görülen yabancı cisim reaksiyonudur", "IV geniş spektrumlu antibiyotik", "Tüpü hemen çıkarmak", "BT çekmek"], ans: 1,
      exp: "Stomadan pürülan drenaj sıktır ve kateterle ilişkili yabancı cisim reaksiyonunu gösterir; selülit ya da nekrotizan fasiit yoksa lokal cilt bakımı sorunu giderir." },
    { id: "tp16", card: "trakeo-peg", stem: "PEG stomasındaki granülom dokusundan kaynaklanan lokal kanamada uygun tedavi hangisidir?",
      opts: ["Acil endoskopi", "Gümüş nitrat ile koterizasyon", "Tüpün çıkarılması", "Traneksamik asit IV", "Sistemik antikoagülanın kesilmesi şarttır"], ans: 1,
      exp: "Granülom oluşumundan kaynaklanan lokal kanamalar gümüş nitrat ile tedavi edilebilir." },
    { id: "tp17", card: "trakeo-peg", stem: "PEG çevresinden mide içeriği sızan hastada yönetim seçeneklerinden biri DEĞİLDİR?",
      opts: ["Tüpü yavaşça geri çekip dış desteği ayarlamak", "Tüpü değiştirmek", "Kanal olgunsa iyileşme için tüpü 24-48 saat çıkarmak", "Sızıntıyı durdurmak için daha büyük tüpe geçmek", "Cerrahi konsültasyon"], ans: 3,
      exp: "Sızıntıda dış destek ayarlanır, tüp değiştirilir ya da kanal olgunsa 24-48 saat çıkarılarak iyileşmeye izin verilir; cerrahi konsültasyon istenir. Daha büyük tüp sızıntı yönetim stratejisi olarak verilmez." },
    { id: "tp18", card: "trakeo-peg", stem: "İç destekli PEG tüpü distalden kesilip iç parçasının barsaktan geçmesine izin verildi. Sonraki izlem hangisidir?",
      opts: ["İzlem gerekmez", "1 hafta sonra ayakta direkt karın grafisiyle geçişin doğrulanması; obstrüksiyon şüphesinde endoskopik çıkarma tercih edilir", "Hemen kolonoskopi", "Günlük BT", "Laksatif ve taburcu, kontrol yok"], ans: 1,
      exp: "Tüp kesilirse içerdeki bileşenin geçişini doğrulamak için 1 hafta sonra grafi çekilir; şüpheli ya da olası obstrüksiyonda endoskopik çıkarma tercih edilir." },
    { id: "tp19", card: "trakeo-peg", stem: "PEG ile beslenen hastada kusma ve ishal gelişmesini önlemek için ne yapılabilir?",
      opts: ["Beslenme hızını artırmak", "Beslenme miktarını azaltmak ya da beslenmeyi seyreltmek", "Tüpü büyütmek", "Antibiyotik vermek", "Bolus beslemeye geçmek"], ans: 1,
      exp: "Beslenme miktarı azaltılarak ya da seyreltilerek kusma ve ishal engellenebilir." },
    { id: "tp20", card: "trakeo-peg", stem: "Tipi bilinmeyen, çıkmış bir beslenme tüpü için hangisi doğrudur?",
      opts: ["Karın duvarındaki yerine bakarak gastrostomi ve jejunostomi kesin ayrılır", "Karın duvarındaki yer güvenilir ayrım sağlamaz; mümkünse eski kayıtlara ulaşılır, gastrostomi tüpleri genelde daha büyüktür", "Her zaman jejunostomi kabul edilir", "Tüp yerleştirilmez", "Her zaman 24F tüp konur"], ans: 1,
      exp: "Kanalın gastrostomi mi jejunostomi mi olduğunu karın duvarındaki konum net ayırmaz; gastrostomi tüpü genelde daha büyüktür, hasta kayıtlarına ulaşılmaya çalışılır. Önce hastanın tüpü tanımlanır, aynı tüp varsa değişim genellikle mümkündür." }
  ]
});

  // 52-transplant.js
T({
  card: {
    id: "transplant",
    title: "Transplant hastası",
    cat: "enf",
    src: "TRANSP",
    checked: "22 Aralık 2026",
    tags: "organ nakli immünsüpresyon kalsinörin inhibitörü takrolimus siklosporin sirolimus rejeksiyon fırsatçı enfeksiyon cmv graft versus host transfüzyon ilişkili gvh ışınlanmış kan ptld böbrek nakli rezistif indeks karaciğer nakli biliyer kalp nakli denervasyon adenozin yarım doz akciğer nakli",
    lead: "Nakilli hasta ömür boyu immünsüpresedir: en sık sorun enfeksiyondur ve ateş ile lökositoz olmayabilir. Enfeksiyonla rejeksiyon aynı tabloyu verir, ikisi birlikte de olabilir. İlaç etkileşimlerine dikkat ve hastanın nakil ekibine ulaş.",
    sections: [
      { h: "Genel ilkeler", items: [
        "Acil başvuru nedenleri: enfeksiyon (%39), enfeksiyon dışı GİS/GÜS (%15), dehidratasyon (%15), elektrolit bozukluğu (%10), kardiyopulmoner (%10), rejeksiyon (%6).",
        "İmmünsüpresif ilaçlar metabolik sendrom, yeni diyabet, koroner arter hastalığı ve malignite riskini artırır. Çoğu hasta 2-3 ilaç kullanır.",
        "Nakil hekimine ulaşılır; görüntüleme, tedavi ve taburculuk kararı nakil ekibiyle verilir."
      ]},
      { h: "Enfeksiyon", items: [
        "İlk yılda %25-80; en sık idrar yolu enfeksiyonu. En sık semptom ateş, ama enfekte hastaların yarısında yok; düşük ateş ve hafif lökositoz bile agresif araştırılır.",
        "Zaman çizelgesi: ilk ay hastane kaynaklı, cerrahi alan ve donör organ kaynaklı; 1-6 ay fırsatçı (CMV, HSV, VZV, EBV, mantar); 6 aydan sonra toplum kökenli.",
        "Böbrek naklinde ilk 6 hafta üreteral stent bulunur. Nakilli böbrekte İYE'ye en az iki antibiyotik başlanır.",
        "Odak yoksa idrar ve kan kültürü, akciğer grafisi, laktat; gerekirse CMV PCR ve viral panel. Akciğer grafisi negatif ve şüphe varsa toraks BT."
      ]},
      { h: "Rejeksiyon ve ilaçlar", items: [
        "Hiperakut dakikalar-saatler, akut ilk 6 ay, kronik aylar-yıllar sonra.",
        "Kalsinörin inhibitörleri ve sirolimus düzeyini artıranlar (kalsiyum kanal blokerleri, amiodaron, makrolidler): nefrotoksisite.",
        "Düzeyi düşürenler (fenobarbital, fenitoin, karbamazepin, rifampin, izoniazid): akut rejeksiyon.",
        "Kalsinörin inhibitörü ve statin birlikte: rabdomiyoliz."
      ]},
      { h: "Graft versus host hastalığı", items: [
        "Allojenik kök hücre nakillerinin yarısında; ince barsak ve karaciğer naklinde ve ışınlanmamış kan transfüzyonunda da görülür.",
        "Akut (ilk 100 gün): en sık döküntü (avuç içi ve ayak tabanından başlayan, kaşıntılı-ağrılı, büllöz olabilir), ikinci sık ishal; karaciğerde sarılık ve hepatit.",
        "Tedavi: sıvı ve ışınlanmış kan ürünü, metilprednizolon ya da prednizon 1-2 mg/kg/gün, immünsüpresif doz ayarı. Yaklaşık yarısı kronikleşir.",
        "Kronik (100 günden sonra) otoimmün hastalıkları taklit eder.",
        "Transfüzyon ilişkili GVH neredeyse her zaman ölümcüldür: immünsüprese hastaya ışınlanmış kan ürünü."
      ]},
      { h: "Organa özgü", items: [
        "Nakil sonrası lenfoproliferatif hastalık: iki tepeli (ilk 2 yıl ve 5-15 yıl); en düşük risk böbrek naklinde.",
        "Böbrek nakli: ateş, idrar azalması, ödem, greft bölgesinde ağrı, hipertansiyon. Kreatininde %20 artış greft disfonksiyonudur. Piyüri rejeksiyonu düşündürebilir; ilaç düzeyi bakılır.",
        "Böbrek greftinde USG üriner obstrüksiyonda en iyisi; vasküler sorun, hematom, abse ve idrar kaçağını gösterir. Rezistif indeks normal 0,5-0,7; 0,9 ve üzeri artmış.",
        "Karaciğer nakli: en sık ateş ve karın ağrısı. Rejeksiyonda önce ALP ve bilirubin, sonra AST-ALT yükselir. Biliyer komplikasyon %4-25: erken dönemde kaçak, sonra darlık; ERCP ile tanı ve tedavi.",
        "Kalp nakli: denerve kalp. Koroner vaskülopati çoğunlukla ağrısız; terleme, dispne, senkop MI belirtisi olabilir. Bradikardide <b>atropin verilmez</b>: yüksek dereceli AV blok, hatta sinüs arresti yapabilir. Aminofilin 100-200 mg yavaş IV düşünülür (ERC 2025); ayrıca adrenalin ya da transkütan pacing. En sık disritmi VES; AF ya da flutter rejeksiyonla ilişkili olabilir. SVT'de vagal manevra etkisiz, adenozin yarım doz (3 mg). Kalsiyum kanal blokerinden kaçınılır.",
        "Akciğer nakli: ateş, öksürük, dispne; rejeksiyon en çok ilk yılda. Pulmoner ven trombozu erken, pulmoner arter darlığı her dönemde."
      ]}
    ]
  },
  sorular: [
    { id: "tn1", card: "transplant", stem: "Böbrek nakli olan, takrolimus ve mikofenolat kullanan hastada 37,4 °C ateş, halsizlik ve lökosit 11.000 var. Yaklaşım hangisidir?",
      opts: ["Ateş düşük, viral enfeksiyon kabul edip taburcu", "İmmünsüpresyon nedeniyle enfeksiyon agresif araştırılır; ateş ve lökositoz baskılanmış olabilir", "Yalnız parasetamol", "İmmünsüpresifleri kesip izlem", "Steroid pulse başlamak"], ans: 1,
      exp: "Nakil sonrası enfekte hastaların yarısında ateş yoktur; ilaç etkisi yanıtı baskılar. Hafif ateş ve lökositoz bile yüksek şüpheyle agresif araştırılmalıdır." },
    { id: "tn2", card: "transplant", stem: "Böbrek naklinden 3 ay sonra ateş, lökopeni ve hepatit tablosuyla gelen hastada öncelikle düşünülmesi gereken enfeksiyon grubu hangisidir?",
      opts: ["Toplum kökenli pnömokok", "Fırsatçı enfeksiyonlar (CMV başta olmak üzere)", "Cerrahi alan enfeksiyonu yalnız", "Donör kaynaklı enfeksiyon", "Hastane kaynaklı MRSA"], ans: 1,
      exp: "1-6. aylarda fırsatçı enfeksiyonlar (CMV, HSV, VZV, EBV, mantar) öne çıkar. İlk ay hastane, cerrahi alan ve donör kaynaklı; 6 aydan sonra toplum kökenli enfeksiyonlar baskındır." },
    { id: "tn3", card: "transplant", stem: "Nakilli hastalarda en sık görülen enfeksiyon hangisidir?",
      opts: ["Pnömoni", "İdrar yolu enfeksiyonu", "Menenjit", "Endokardit", "Gastroenterit"], ans: 1,
      exp: "Nakil sonrası tipik olarak en sık görülen enfeksiyon İYE'dir; böbrek naklinde ilk 6 hafta üreteral stent bulunur." },
    { id: "tn4", card: "transplant", stem: "Siklosporin kullanan böbrek nakilli hastaya pnömoni için klaritromisin başlandı; birkaç gün sonra kreatinin yükseldi. Mekanizma hangisidir?",
      opts: ["Klaritromisinin doğrudan böbrek toksisitesi", "Makrolidin kalsinörin inhibitörü düzeyini artırması ve nefrotoksisite", "Akut rejeksiyon nedeniyle ilaç düzeyinin düşmesi", "Pnömoniye bağlı prerenal ABY", "Statin etkileşimi"], ans: 1,
      exp: "Kalsiyum kanal blokerleri, amiodaron ve makrolidler kalsinörin inhibitörü ve sirolimus düzeyini artırarak nefrotoksisiteye yol açar." },
    { id: "tn5", card: "transplant", stem: "Takrolimus kullanan karaciğer nakilli hastaya tüberküloz nedeniyle rifampin başlandı. Beklenen risk hangisidir?",
      opts: ["Takrolimus toksisitesi", "İlaç düzeyinin düşmesi ve akut rejeksiyon", "Rabdomiyoliz", "Hiperkalemi", "QT kısalması"], ans: 1,
      exp: "Fenobarbital, fenitoin, karbamazepin, rifampin ve izoniazid immünsüpresif metabolizmasını artırır; düzey düşer ve akut rejeksiyon gelişebilir." },
    { id: "tn6", card: "transplant", stem: "Siklosporin kullanan hastaya yüksek doz statin başlandıktan sonra kas ağrısı ve koyu idrar gelişti. Olası tanı hangisidir?",
      opts: ["Akut rejeksiyon", "Kalsinörin inhibitörü ve statin etkileşimine bağlı rabdomiyoliz", "CMV miyoziti", "GVH", "Hipokalemik paralizi"], ans: 1,
      exp: "Kalsinörin inhibitörü ile statin birlikte kullanımı rabdomiyolize neden olabilir." },
    { id: "tn7", card: "transplant", stem: "Allojenik kök hücre naklinden 40 gün sonra avuç içi ve ayak tabanından başlayıp yayılan kaşıntılı döküntü, ishal ve sarılık gelişen hastada tanı ve ilk tedavi hangisidir?",
      opts: ["İlaç reaksiyonu; antihistaminik", "Akut graft versus host hastalığı; sıvı-ışınlanmış kan ürünü desteği ve 1-2 mg/kg/gün steroid", "CMV hepatiti; gansiklovir", "Kronik GVH; fototerapi", "Viral ekzantem; izlem"], ans: 1,
      exp: "Akut GVH ilk 100 günde deri (en sık döküntü), GİS (ikinci sık, ishal) ve karaciğeri tutar. Tedavi sıvı ve ışınlanmış kan ürünü desteği, metilprednizolon ya da prednizon 1-2 mg/kg/gün ve immünsüpresif doz ayarıdır." },
    { id: "tn8", card: "transplant", stem: "Kemoterapi alan immünsüprese hastaya transfüzyon gerekecek. Transfüzyon ilişkili GVH'yi önlemek için ne yapılmalıdır?",
      opts: ["Lökosit filtresi yeterlidir, ek işlem gerekmez", "Kan ürünleri ışınlanmalıdır", "Taze tam kan verilir", "Premedikasyon yeterlidir", "Plazma değişimi"], ans: 1,
      exp: "Transfüze edilen immünokompetan T lenfositler tutunup çoğalırsa transfüzyon ilişkili GVH gelişir ve neredeyse her zaman ölümcüldür; kan ürünleri ışınlanmalıdır." },
    { id: "tn9", card: "transplant", stem: "Akut ve kronik GVH ayrımında kullanılan zaman sınırı hangisidir?",
      opts: ["30 gün", "100 gün", "6 ay", "1 yıl", "2 yıl"], ans: 1,
      exp: "Akut GVH ilk 100 günde, kronik GVH 100 günden sonra görülür; kronik tablo otoimmün hastalıklara benzer." },
    { id: "tn10", card: "transplant", stem: "Nakil sonrası lenfoproliferatif hastalıkla ilgili hangisi doğrudur?",
      opts: ["Yalnız ilk ayda görülür", "İki tepelidir (ilk 2 yıl ve 5-15 yıl); en düşük risk böbrek naklindedir", "En yüksek risk böbrek naklindedir", "Prognozu çok iyidir", "Yalnız kök hücre naklinde görülür"], ans: 1,
      exp: "PTLD solid organ ve allojenik kök hücre nakli sonrası görülür, iki tepeli dağılım gösterir, sonuçları kötüdür ve en düşük risk böbrek naklindedir." },
    { id: "tn11", card: "transplant", stem: "Böbrek nakilli hastada idrar yolu enfeksiyonu saptandı. Antibiyotik yaklaşımı hangisidir?",
      opts: ["Tek oral antibiyotik ve taburcu", "En az iki antibiyotikle tedavi başlanır", "Antibiyotik verilmez, immünsüpresif azaltılır", "Yalnız kültür sonucu beklenir", "Yalnız fosfomisin tek doz"], ans: 1,
      exp: "Nakilli böbrekte İYE için en az iki antibiyotik başlanması önerilir; idrar ve kan kültürü alınır." },
    { id: "tn12", card: "transplant", stem: "Böbrek nakilli hastada idrar çıkışı azaldı ve kreatinin 1,0'dan 1,3'e yükseldi. İlk görüntüleme ve olası bulgular için hangisi doğrudur?",
      opts: ["BT anjiyo ilk tercih", "Greft USG; üriner obstrüksiyonda en iyi yöntem, rezistif indeks 0,9 ve üzeri artmış kabul edilir", "MR anjiyo her zaman güvenli", "Görüntüleme gerekmez", "Yalnız sintigrafi"], ans: 1,
      exp: "Kreatininde %20 artış greft disfonksiyonudur. USG üriner obstrüksiyonda en iyisidir ve vasküler sorunları, hematomu, abseyi gösterir; rezistif indeks normal 0,5-0,7, 0,9 ve üzeri artmıştır." },
    { id: "tn13", card: "transplant", stem: "Böbrek nakli olan hastada greft disfonksiyonu tanımı hangisidir?",
      opts: ["Kreatininde %5 artış", "Kreatininde %20 artış", "Kreatinin >4 mg/dL", "Yalnız oligüri", "Proteinüri varlığı"], ans: 1,
      exp: "Kreatininde %20 artış (örneğin 1,0'dan 1,2'ye) greft disfonksiyonunu gösterir; nedenler mekanik, vasküler, enfeksiyon, rejeksiyon ve nefrotoksik ilaçlardır." },
    { id: "tn14", card: "transplant", stem: "Karaciğer naklinden 2 ay sonra hastada ALP ve bilirubin yükselmeye başladı, transaminazlar henüz normal. Hangisi düşünülmelidir?",
      opts: ["Bu tablo rejeksiyonu dışlar", "Erken rejeksiyon olabilir; önce ALP-bilirubin, sonra AST-ALT yükselir, biyopsi gerekebilir", "Yalnız ilaç toksisitesi", "Normal iyileşme", "Kesin biliyer kaçak"], ans: 1,
      exp: "Karaciğer nakli rejeksiyonunda erken dönemde ALP ve bilirubin artışını AST ve ALT artışı izler; tanı biyopsiyle konur. Biliyer komplikasyonlar da benzer kolestatik tablo yapabilir." },
    { id: "tn15", card: "transplant", stem: "Karaciğer nakilli hastada sağ üst kadran ağrısı, ateş ve sarılık var. Biliyer komplikasyonun zamanlaması ve tedavisi için hangisi doğrudur?",
      opts: ["Erken dönemde darlık, geç dönemde kaçak; cerrahi", "Erken dönemde kaçak, sonra darlık; ERCP ile stent ve biloma drenajı, antibiyotik", "Biliyer komplikasyon görülmez", "Yalnız antibiyotik yeterli", "Yalnız ursodeoksikolik asit"], ans: 1,
      exp: "Biliyer komplikasyonlar %4-25 sıklıktadır: erken dönemde kaçak, sonra darlık. ERCP ile tanı ve stent tedavisi, biloma boşaltılması ve antibiyotik uygulanır." },
    { id: "tn16", card: "transplant", stem: "Kalp nakilli hastada semptomatik bradikardi var. Hangi ilaç verilmez?",
      opts: ["Adrenalin", "Atropin", "Transkütan pacing", "İzoproterenol infüzyonu", "Dopamin"], ans: 1,
      exp: "Nakil sırasında otonom sinirler kesildiği için vagal tonus yoktur; atropin işe yaramaz ve yüksek dereceli AV blok, hatta sinüs arresti yapabilir (ERC 2025: verilmez). Aminofilin 100-200 mg yavaş IV düşünülür; adrenalin ya da transkütan pacing de seçenektir." },
    { id: "tn17", card: "transplant", stem: "Kalp nakilli hastada dar QRS'li düzenli taşikardi (SVT) var. Doğru yaklaşım hangisidir?",
      opts: ["Vagal manevra ve 6 mg adenozin", "Vagal manevra etkisizdir; adenozin yarım dozda (3 mg)", "Verapamil", "12 mg adenozin", "Diltiazem infüzyonu"], ans: 1,
      exp: "Denerve kalpte vagal manevralar etkisizdir; adenozine duyarlılık arttığından doz yarıya (3 mg IV) indirilir. Kalsiyum kanal blokerlerinden kaçınılır." },
    { id: "tn18", card: "transplant", stem: "Kalp nakilli hastada yeni başlayan atriyal flutter hangi durumla ilişkili olabilir?",
      opts: ["Normal postoperatif bulgu", "Rejeksiyon", "Hipotiroidi", "Digoksin toksisitesi", "Hiperkalsemi"], ans: 1,
      exp: "Kalp naklinde disritmiler sıktır; en sık VES görülür. Atriyal flutter ya da AF rejeksiyonla ilişkili olabilir." },
    { id: "tn19", card: "transplant", stem: "Kalp nakilli hastada miyokard enfarktüsünün tanınmasının zor olmasının nedeni hangisidir?",
      opts: ["Troponin yükselmez", "Denervasyon nedeniyle göğüs ağrısı olmayabilir; terleme, dispne, senkop, bulantı-kusma tek belirti olabilir", "EKG değişikliği hiç olmaz", "Koroner hastalık gelişmez", "Ağrı her zaman sırta yayılır"], ans: 1,
      exp: "Nakil kalbinde koroner vaskülopati hastaların %30-70'inde gelişir ve çoğu asemptomatiktir; denervasyon nedeniyle göğüs ağrısı olmayabilir." },
    { id: "tn20", card: "transplant", stem: "Nakilli hastada enfeksiyon ve rejeksiyon birlikte düşünülüyorsa doğru yaklaşım hangisidir?",
      opts: ["Yalnız rejeksiyon tedavi edilir", "İkisi birlikte olabilir ve birlikte tedavi edilir; nakil ekibiyle görüşülür", "Önce kültür sonucu beklenir, tedavi ertelenir", "İmmünsüpresifler tamamen kesilir", "Yalnız antibiyotik verilir"], ans: 1,
      exp: "Rejeksiyon ya da GVH ile enfeksiyon benzer bulgular verir ve ikisi birlikte olabilir; birlikte tedavi edilmelidir. Hastanın nakil hekimine ulaşılır." }
  ]
});

  // 53-ako.js
T({
  card: {
    id: "ani-kardiyak-olum",
    title: "Ani kardiyak ölüm",
    cat: "kardiyo",
    src: "AKO",
    checked: "22 Aralık 2026",
    tags: "ani kardiyak ölüm koroner arter hastalığı ejeksiyon fraksiyonu icd hipertrofik kardiyomiyopati arvc brugada erken repolarizasyon uzun qt kısa qt jervell lange nielsen romano ward cpvt koroner anomali aort stenozu nabızsız elektriksel aktivite asistoli kamu erişimli defibrilasyon",
    lead: "Ani kardiyak ölümün %80'i koroner arter hastalığına bağlıdır ve çoğunda daha önce tanı yoktur. EF ≤%35 ICD adayıdır, ama ölümlerin yarısı normal EF'li hastadadır. Gençte senkop ya da ailede genç ani ölüm varsa EKG'de Brugada, uzun-kısa QT, erken repolarizasyon ve ARVC aranır.",
    sections: [
      { h: "Epidemiyoloji ve nedenler", items: [
        "Çoğu evde olur; kamusal alanda olanlarda başlangıç ritmi daha sık VF ve sağkalım daha yüksek. Düşük sosyoekonomik düzeyde %30-80 daha sık.",
        "Uyanmayı izleyen ilk saatlerde sık (sempatik artış); beta bloker koroner hastalıkta, MI sonrası ve düşük EF'de ani ölümü azaltır.",
        "Nedenler: koroner arter hastalığı %80, kardiyomiyopatiler %10-15, diğerleri (kanalopatiler, kapak, doğuştan) %5-10.",
        "Başlangıç ritmi çoğunlukla VF'dir, ancak geç ulaşıldığından arrestlerin yalnız %23'ünde VF görülür."
      ]},
      { h: "Sol ventrikül ve kardiyomiyopatiler", items: [
        "Düşük EF en iyi öngörücü; EF ≤%35 primer ICD adayı. Ani ölümlerin %50'si normal sol ventrikül işlevli hastalardadır.",
        "NYHA sınıf 2-3 kalp yetmezliğinde ani ölüm pompa yetmezliği ölümünden sık; sınıf 4'te pompa yetmezliği daha sık.",
        "Hipertrofik KMP: dilatasyonsuz açıklanamayan sol ventrikül hipertrofisi; yıllık %1 ani ölüm riski, genç sporcularda en sık ani ölüm nedeni (yaklaşık üçte biri). ICD: VF, anlamlı ya da sürekli olmayan VT, birinci derece yakında ani ölüm, açıklanamayan senkop, duvar kalınlığı ≥30 mm, egzersizde anormal kan basıncı yanıtı.",
        "ARVC: sağ ventrikül kaynaklı, sol dal bloğu morfolojili VT, senkop; EKG'de sağ prekordiyal T negatifliği. Beta bloker ve antiaritmikler çoğu zaman yetmez: ICD."
      ]},
      { h: "Doğuştan ve kapak", items: [
        "En sık koroner anomali: sol ana koronerin aorta ile pulmoner arter arasında seyri; egzersizde bası, iskemi ve ani ölüm.",
        "Ciddi aort stenozu: eforla dispne, iskemi, senkop, ani ölüm; sternum sağ üstünden boyuna yayılan sert, geç tepe yapan sistolik üfürüm."
      ]},
      { h: "Kanalopatiler", items: [
        "Ani aritmik ölüm sendromu: genç erkek, uyku ya da istirahatte, otopsi normal; çoğu karakteristik EKG ile tanınır. Birinci derece akrabaların yaklaşık yarısında saptanabilir.",
        "Brugada: çoğunlukla erkek, otozomal dominant, sodyum kanalı; V1-V3'te belirgin J dalgasıyla aşağı eğimli ST yükselmesi (sağ dal bloğuna benzer). Güneydoğu Asya'da sık. Sodyum kanal blokerleri ve beta bloker ST yükselmesini artırır, izoproterenol ve hafif egzersiz azaltır. Tedavi ICD.",
        "Erken repolarizasyon: erişkinlerin %1-2'si, sporcularda %10'a kadar; J benzeri çentik ve yukarı eğimli ST, aVR'de karşılık gelen çökme. Açıklanamayan senkop ya da ailede genç ani ölümde kardiyoloji.",
        "Uzun QT (normal QTc 0,35-0,44 s): senkop, torsade, VF. Jervell-Lange-Nielsen otozomal resesif ve sağırlıkla; Romano-Ward otozomal dominant, sağırlık yok. Kazanılmış: hipokalemi, hipomagnezemi, hipokalsemi, anoreksi, iskemi, SSS olayı, levofloksasin, terfenadin-ketokonazol, bazı antipsikotik ve antiaritmikler. Beta bloker; buna rağmen senkop, torsade ya da VF varsa ICD.",
        "Kısa QT: QTc <0,34 s; hiperkalsemi, hiperkalemi, asidoz, iskemi, vagal tonus artışı da yapar. AF dahil atriyal aritmi, senkop, polimorfik VT. Senkop ve ciddi ventriküler aritmide ICD.",
        "KPVT: egzersiz ve stresle VT ve senkop, çocukluk ve erken erişkinlik; EKG çoğunlukla normal ama açıklanamayan sinüs bradikardisi sık. Hastaların yarısı tanıya kadar epilepsi diye izlenir. Beta bloker, tekrarlayan senkopta ICD."
      ]},
      { h: "Önleme ve resüsitasyon", items: [
        "Prodrom yaygın ama özgül değil: göğüs rahatsızlığı, nefes darlığı, kendini iyi hissetmeme. Hiçbir risk testi yeterince duyarlı ve özgül değil.",
        "Güçlü sınıf 1C antiaritmikler (enkainid, flekainid, morisizin) proaritmik etkiyle kardiyak ölümü artırmıştır. ICD yüksek riskli ve VF/VT'den kurtarılmış hastada mortaliteyi azaltır.",
        "Kamusal alanda OED eğitimi almış gönüllüler, yalnız KPR yapanlara göre taburculuğu iki katına çıkarmıştır.",
        "VF/nabızsız VT'de sağkalım zamanla ters orantılı; başlangıç ritmi VF/VT değilse sağkalım çoğu seride <%5.",
        "Monitörde düz çizgide başka derivasyona geç (ince VF'yi kaçırma); varsa USG kullan.",
        "NEA nedenleri: hipovolemi, tansiyon pnömotoraks, tamponad, PE, iskemi, toksinler (beta bloker, KKB, TSA), hipoksi, asidoz, otoPEEP, hipotermi, hiperkalemi; psödo-NEA'yı ayırt et."
      ]}
    ]
  },
  sorular: [
    { id: "ks1", card: "ani-kardiyak-olum", stem: "Ani kardiyak ölümün en sık nedeni ve oranı hangisidir?",
      opts: ["Kardiyomiyopatiler, %50", "Koroner arter hastalığı, yaklaşık %80; çoğunda önceden tanı yok", "Kanalopatiler, %30", "Kapak hastalığı, %20", "Miyokardit, %40"], ans: 1,
      exp: "Ani kardiyak ölümün yaklaşık %80'i koroner arter hastalığına, %10-15'i kardiyomiyopatilere, %5-10'u kanalopati, kapak ve doğuştan hastalıklara bağlıdır." },
    { id: "ks2", card: "ani-kardiyak-olum", stem: "Ani kardiyak ölüm için en iyi öngörücü risk faktörü ve primer ICD eşiği hangisidir?",
      opts: ["LDL; >190 mg/dL", "Düşük ejeksiyon fraksiyonu; EF ≤%35", "QRS genişliği; >100 ms", "Yaş; >75", "Sol atriyum çapı"], ans: 1,
      exp: "Düşük EF ani kardiyak ölümün en iyi öngörücüsüdür; EF ≤%35 primer ICD adayıdır. Yine de ani ölümlerin yarısı normal sol ventrikül işlevli hastalarda olur." },
    { id: "ks3", card: "ani-kardiyak-olum", stem: "NYHA sınıf 2-3 ve sınıf 4 kalp yetmezliğinde ölüm biçimi için hangisi doğrudur?",
      opts: ["Her iki grupta pompa yetmezliği ölümü baskındır", "Sınıf 2-3'te ani kardiyak ölüm, sınıf 4'te pompa yetmezliği ölümü daha sıktır", "Sınıf 4'te ani ölüm daha sık", "Kalp yetmezliğinde ani ölüm görülmez", "Sınıf 1'de ani ölüm en sık"], ans: 1,
      exp: "NYHA 2 ve 3'te ani kardiyak ölüm oranları pompa yetmezliği ölümlerinden yüksektir; sınıf 4'te pompa yetmezliğine bağlı ölümler baskındır." },
    { id: "ks4", card: "ani-kardiyak-olum", stem: "Futbol antrenmanında ani kollaps geçiren 17 yaşındaki sporcuda en olası neden hangisidir?",
      opts: ["Koroner aterosklerozu", "Hipertrofik kardiyomiyopati", "Mitral kapak prolapsusu", "Aort diseksiyonu", "Miyokardit"], ans: 1,
      exp: "Hipertrofik KMP genç sporcularda en sık ani kardiyak ölüm nedenidir (yaklaşık üçte biri) ve yıllık yaklaşık %1 ani ölüm riski taşır." },
    { id: "ks5", card: "ani-kardiyak-olum", stem: "Hipertrofik kardiyomiyopatide aşağıdakilerden hangisi ICD endikasyonlarından biri DEĞİLDİR?",
      opts: ["Geçirilmiş VF", "Birinci derece yakında ani kardiyak ölüm", "Açıklanamayan senkop", "Sol ventrikül duvar kalınlığı ≥30 mm", "Asemptomatik hafif septal hipertrofi (15 mm) ve risk faktörü yok"], ans: 4,
      exp: "VF, anlamlı ya da sürekli olmayan VT, ailede ani ölüm, açıklanamayan senkop, duvar kalınlığı ≥30 mm ve egzersizde anormal kan basıncı yanıtı ICD endikasyonlarıdır." },
    { id: "ks6", card: "ani-kardiyak-olum", stem: "Genç hastada efor sırasında senkop; EKG'de V1-V3'te T negatifliği ve sol dal bloğu morfolojili VT kaydı var. Tanı ve tedavi hangisidir?",
      opts: ["Brugada; kinidin", "Aritmojenik sağ ventrikül kardiyomiyopatisi; ICD", "Uzun QT; beta bloker", "Hipertrofik KMP; verapamil", "WPW; ablasyon"], ans: 1,
      exp: "ARVC sağ ventrikül kaynaklı, sol dal bloğu morfolojili VT, senkop ve sağ prekordiyal T negatifliğiyle karakterizedir. Beta bloker ve antiaritmikler çoğunlukla yetersizdir; ICD takılır." },
    { id: "ks7", card: "ani-kardiyak-olum", stem: "Egzersiz sırasında senkop geçiren gençte ani ölümle ilişkili en sık doğuştan koroner anomali hangisidir?",
      opts: ["Sağ koronerin sağ sinüsten çıkışı", "Sol ana koronerin aorta ile pulmoner arter arasında seyri", "Miyokard köprüsü", "Koroner fistül", "Tek koroner"], ans: 1,
      exp: "En sık ilişkili anomali sol ana koronerin aorta ile ana pulmoner arter arasında seyretmesidir; egzersizde artan dönüşle pulmoner arter koronere bası yapar, iskemi ve ventriküler aritmi gelişir." },
    { id: "ks8", card: "ani-kardiyak-olum", stem: "Eforla dispne ve senkop tarifleyen yaşlı hastada sternum sağ üstünden boyuna yayılan sert, geç tepe yapan sistolik üfürüm var. Ani ölüm riski taşıyan bu hastalık hangisidir?",
      opts: ["Mitral yetmezlik", "Ciddi aort stenozu", "Triküspit yetmezlik", "Pulmoner stenoz", "VSD"], ans: 1,
      exp: "Hemodinamik olarak ciddi aort stenozu eforla dispne, iskemi, ventriküler aritmi, senkop ve ani ölümle ilişkilidir; tipik üfürüm sert ve geç tepe yapan, boyuna yayılan sistolik üfürümdür." },
    { id: "ks9", card: "ani-kardiyak-olum", stem: "35 yaşında erkek ateşli hastalık sırasında senkop geçirdi; EKG'de V1-V3'te belirgin J dalgasıyla aşağı eğimli ST yükselmesi var. Tanı ve hayat kurtarıcı tedavi hangisidir?",
      opts: ["Anterior STEMI; tromboliz", "Brugada sendromu; ICD", "Erken repolarizasyon; izlem", "Perikardit; NSAİİ", "Sağ dal bloğu; izlem"], ans: 1,
      exp: "Brugada sendromunda V1-V3'te J dalgasıyla aşağı eğimli ST yükselmesi görülür, sağ dal bloğunu taklit eder; ölümcül ventriküler aritmi riski yüksektir ve ICD hayat kurtarıcıdır." },
    { id: "ks10", card: "ani-kardiyak-olum", stem: "Brugada EKG paternini belirginleştiren ilaçlar hangileridir?",
      opts: ["İzoproterenol", "Sodyum kanal blokerleri ve beta blokerler", "Hafif egzersiz", "Atropin", "Kalsiyum"], ans: 1,
      exp: "Sodyum kanal blokerleri ve beta blokerler ST yükselmesini artırır; izoproterenol ve hafif egzersiz azaltır." },
    { id: "ks11", card: "ani-kardiyak-olum", stem: "Brugada sendromunun genetik ve epidemiyolojik özelliği hangisidir?",
      opts: ["Otozomal resesif, potasyum kanalı, kadınlarda sık", "Otozomal dominant, sodyum kanalı, erkeklerde ve Güneydoğu Asya'da sık", "X'e bağlı, kalsiyum kanalı", "Mitokondriyal kalıtım", "Edinsel, yalnız ilaçla"], ans: 1,
      exp: "Brugada otozomal dominant geçer, sodyum kanalı işlev kaybıyla ilişkilidir, çoğunlukla erkekleri etkiler ve Güneydoğu Asya'da daha sıktır." },
    { id: "ks12", card: "ani-kardiyak-olum", stem: "Doğuştan sağırlığı olan çocukta egzersiz sırasında senkop; EKG'de QTc uzun. Tanı ve kalıtım hangisidir?",
      opts: ["Romano-Ward; otozomal dominant", "Jervell-Lange-Nielsen; otozomal resesif", "Brugada; otozomal dominant", "KPVT; X'e bağlı", "Kısa QT; otozomal dominant"], ans: 1,
      exp: "Jervell-Lange-Nielsen sendromu sağırlıkla birlikte, otozomal resesif uzun QT'dir. Romano-Ward sağırlık olmadan, otozomal dominant geçer." },
    { id: "ks13", card: "ani-kardiyak-olum", stem: "Uzun QT sendromunda beta blokere rağmen senkop tekrarlayan hastada uygun tedavi hangisidir?",
      opts: ["Doz artırmak yeterli", "ICD", "Amiodaron eklemek", "Levofloksasin profilaksisi", "Sotalol"], ans: 1,
      exp: "Uzun QT'de QT'yi uzatan ilaçlardan ve yoğun spordan kaçınılır, beta bloker verilir; buna rağmen senkop, torsade ya da VF varsa ICD takılır." },
    { id: "ks14", card: "ani-kardiyak-olum", stem: "Aşağıdakilerden hangisi kazanılmış uzun QT nedeni DEĞİLDİR?",
      opts: ["Hipokalemi", "Hipomagnezemi", "Hiperkalsemi", "Levofloksasin", "Terfenadin ve ketokonazol birlikte"], ans: 2,
      exp: "Hipokalemi, hipomagnezemi, hipokalsemi, anoreksi, iskemi, SSS patolojileri, levofloksasin ve terfenadin-ketokonazol uzun QT yapar. Hiperkalsemi QT'yi kısaltır." },
    { id: "ks15", card: "ani-kardiyak-olum", stem: "Kısa QT sendromu için QTc eşiği ve eşlik eden aritmiler hangisidir?",
      opts: ["<0,40 s; yalnız bradikardi", "<0,34 s; AF dahil atriyal aritmiler, polimorfik VT ve VF", "<0,44 s; torsade", "<0,30 s; tam AV blok", ">0,46 s; VF"], ans: 1,
      exp: "Kısa QT'de QTc anormal kısadır (<0,34 s); AF dahil atriyal aritmiler, senkop, polimorfik VT, VF ve ani ölüm görülebilir. Senkop ve ciddi ventriküler aritmide ICD gerekir." },
    { id: "ks16", card: "ani-kardiyak-olum", stem: "12 yaşında çocuk heyecan ve koşu sırasında tekrarlayan bayılmalar nedeniyle epilepsi tanısıyla izleniyor; istirahat EKG'si sinüs bradikardisi dışında normal. Akla gelmesi gereken tanı ve profilaksi hangisidir?",
      opts: ["Vazovagal senkop; tuz", "Katekolaminerjik polimorfik VT; beta bloker", "Brugada; kinidin", "Absans epilepsi; etosüksimid", "Uzun QT; meksiletin"], ans: 1,
      exp: "KPVT egzersiz ve stresle VT ve senkop yapar; EKG çoğunlukla normaldir ama açıklanamayan sinüs bradikardisi sıktır. Hastaların yarısı tanıya kadar epilepsi diye izlenir. Beta blokerler profilaksinin temelidir." },
    { id: "ks17", card: "ani-kardiyak-olum", stem: "Ani kardiyak ölümü önlemede güçlü sınıf 1C antiaritmikler (enkainid, flekainid, morisizin) için hangisi doğrudur?",
      opts: ["Mortaliteyi azaltır", "Proaritmik etkiyle plaseboya göre kardiyak ölümü artırmıştır", "ICD'den üstündür", "Yalnız gençlerde etkilidir", "Brugada'da tedavi edicidir"], ans: 1,
      exp: "Güçlü sodyum kanal blokajı yapan sınıf 1C ilaçlar proaritmiktir ve kardiyak ölümü artırmıştır. ICD yüksek riskli hastalarda mortaliteyi azaltır." },
    { id: "ks18", card: "ani-kardiyak-olum", stem: "Kamu erişimli defibrilasyon çalışmasında OED eğitimi almış gönüllülerin etkisi hangisidir?",
      opts: ["Sağkalımda fark yok", "Yalnız KPR yapanlara göre hastaneden taburculuğu iki katına çıkarmıştır", "Nörolojik sonuçları kötüleştirmiştir", "Yalnız hastane içinde etkili", "Yalnız asistolide etkili"], ans: 1,
      exp: "Hastane dışı arrestlerde OED kullanma eğitimi almış gönüllüler, ambulansı beklerken yalnız KPR yapanlara göre taburculuk oranını iki katına çıkarmıştır." },
    { id: "ks19", card: "ani-kardiyak-olum", stem: "Resüsitasyon sırasında monitörde düz çizgi görüldü. İlk yapılması gereken hangisidir?",
      opts: ["Hemen resüsitasyonu sonlandırmak", "Başka derivasyona geçip ince VF'yi dışlamak; varsa USG ile kalp aktivitesine bakmak", "Defibrilasyon", "Atropin 3 mg", "Pacing"], ans: 1,
      exp: "VF'nin asistoli gibi görünmediğinden emin olmak için başka derivasyona geçilir; USG varsa kullanılır." },
    { id: "ks20", card: "ani-kardiyak-olum", stem: "Hastane dışı arrestte başlangıç ritmi VF/nabızsız VT değilse sağkalım için hangisi doğrudur?",
      opts: ["VF ile aynıdır", "Çoğu seride %5'in altındadır; tanıksız asistoliden nörolojik sağlam taburculuk nadirdir", "%50 civarındadır", "Asistoli her zaman iyi prognozludur", "Tanık olunması önemsizdir"], ans: 1,
      exp: "Başlangıç ritmi VT/VF değilse sağkalım çoğu seride %5'in altındadır. İstisna, vagal tonus artışı ya da kısa süreli hipoksiye bağlı tanıklı asistolidir." }
  ]
});

  // 54-dispne.js
T({
  card: {
    id: "dispne-yaklasim",
    title: "Nefes darlığına yaklaşım, hipoksemi ve hiperkapni",
    cat: "pulmoner",
    src: "NEFES",
    checked: "22 Aralık 2026",
    tags: "dispne nefes darlığı solunum sıkıntısı ortopne pnd trepopne platipne sessiz akciğer mutlu hipoksi oksijen hedefi nazal kanül rezervuarlı maske yüksek akımlı nazal oksijen niv entübasyon akciğer usg b çizgisi a-a gradyanı şant v/q uyumsuzluğu hipoventilasyon hiperkapni bikarbonat kompanzasyon kapnografi",
    lead: "Dispne öznel, hipoksemi ve hiperkapni ölçülebilir. Tanı tedaviyi geciktirmez: oturt, monitörize et, gerekiyorsa oksijen (hedef %94-98, hiperkapni riskinde %88-92). Sessiz akciğer ve azalan solunum çabası arrest habercisidir. Oksijene yanıt vermeyen hipoksemi şanttır.",
    sections: [
      { h: "Tanımlar ve epidemiyoloji", items: [
        "Dispne hastanın hissi, solunum sıkıntısı hekimin gördüğü, ventilasyon yetmezliği ölçülen sonuçtur.",
        "Acil başvuruların %4-7'si; yaklaşık üçte ikisi kardiyak ya da pulmoner. Dağılım: kalp yetmezliği %25, KOAH %15, pnömoni %13, PE %4. Hastane içi mortalite %9.",
        "Ortopne: çoğunlukla sol ventrikül yetmezliği, diyafram felci, KOAH. PND: kalp yetmezliği. Trepopne: tek akciğer hastalığı. Platipne (dik pozisyonda): sağdan sola intrakardiyak şant (PFO), karın kas tonusu kaybı. Hiperpne: metabolik asidoz ve artmış metabolik talep."
      ]},
      { h: "Hasta başı", items: [
        "Ciddiyet: bilinç değişikliği, konuşamama, terleme, retraksiyon, burun kanadı solunumu, paradoks karın hareketi.",
        "Arrest habercisi: sessiz akciğer, azalan solunum çabası, bradipne ve bradikardi; 'hasta sakinleşti' diye yorumlanmaz.",
        "Başlangıç: saniye-dakika yabancı cisim, tansiyon pnömotoraks, PE, anafilaksi; saatler astım-KOAH alevlenmesi, pulmoner ödem; günler pnömoni, kalp yetmezliği, efüzyon; haftalar-aylar malignite, interstisyel hastalık, anemi.",
        "Algı ile ciddiyet uyuşmayabilir. Hipoksemiye rağmen dispne yok: COVID-19, atelektazi, hepatopulmoner sendrom, kronik adaptasyon, ileri yaş, diyabetik nöropati. Satürasyon normal ama ciddi hastalık: PE, ağır anemi, metabolik asidoz, CO zehirlenmesi.",
        "Kalp yetmezliğini kuvvetle düşündürenler: S3, juguler venöz dolgunluk, grafide venöz konjesyon ya da alveoler ödem. Hışıltı, efor dispnesi, ortopne, PND ve bacak ödemi ayrımda yararlı değil; yoklukları da dışlamaz.",
        "Psikojenik dispne dışlama tanısıdır; hipoksi ve serebral hipoperfüzyon da ajitasyon yapar. Yaşlı ve diyabetikte izole dispne anjina eşdeğeri olabilir."
      ]},
      { h: "Tanı araçları", items: [
        "Çoğu hastada öykü, muayene, EKG, POCUS ve grafi yeterli. Nabız oksimetresi duyarlı olmayan bir tarama testidir; kan gazı metabolik asidoza bağlı hiperventilasyonu da gösterir.",
        "Akciğer USG: A çizgisi ve kayma (normal havalanma, astım, KOAH, PE); bir aralıkta ≥3 B çizgisi (ödem, ARDS, pnömoni); kayma yok ve akciğer noktası (pnömotoraks, akciğer noktası tanısal); doku görünümü ve shred (konsolidasyon); anekoik alan ve sinüzoid (efüzyon). Akut dekompanse KY'de akciğer USG grafiden daha duyarlı ve özgül.",
        "Kapnografi: obstrüksiyonda köpekbalığı yüzgeci; PE'de ölü boşluk artışıyla düşük EtCO2; bilinci bulanık hastada hiperkapniyi kan gazından önce gösterebilir.",
        "Laktat beta agonist tedavisi ve karaciğer hastalığında da yükselir; prokalsitonin acil serviste rutin değil."
      ]},
      { h: "Tedavi", items: [
        "İlk hedef PaO2 >60 mmHg ve/veya SaO2 ≥%90; sonra nedene yönelik tedavi.",
        "Oksijen: nazal kanül 2-6 L/dk (FiO2 %24-44), basit maske 5-10 L/dk (%35-60), rezervuarlı maske 10-15 L/dk (%60-90), Venturi kontrollü FiO2, yüksek akımlı nazal 30-60 L/dk (ısıtılmış, nemli, hafif PEEP).",
        "Hedef %94-98; KOAH, obezite-hipoventilasyon ve nöromüsküler hastalıkta %88-92. Liberal oksijen hastane içi mortaliteyi artırır.",
        "NIV endikasyonları: kardiyojenik pulmoner ödem, solunumsal asidozlu KOAH alevlenmesi (pH <7,35 ve PaCO2 >45), hipoksemik yetmezlik, obezite-hipoventilasyon. Kontrendikasyonlar: arrest, hemodinamik instabilite, havayolunu koruyamama ve bilinç bozukluğu, aşırı sekresyon, üst GİS kanama, yüz travması, üst havayolu tıkanıklığı, drene edilmemiş pnömotoraks.",
        "Entübasyon klinik karardır: havayolu korunamıyor, oksijenasyon ya da ventilasyon sağlanamıyor, solunum kasları yoruldu, beklenen seyir kötü.",
        "Terminal dönem hastada opioid ya da benzodiazepin rahatlatır."
      ]},
      { h: "Hipoksemi", items: [
        "Hipoksemi: PaO2 <60 mmHg ya da SaO2 <%90. Hipoksi doku düzeyinde yetersiz oksijendir; ikisi eş anlamlı değil.",
        "CaO2 = 1,38 x Hb x SaO2 + 0,0031 x PaO2; DO2 = CaO2 x kalp debisi.",
        "A-a gradyanı (deniz seviyesi, oda havası) yaklaşık 145 - PaCO2 - PaO2. Yaşa göre normal 2,5 + 0,21 x yaş; gençte <10 mmHg. Sırtüstü pozisyon gradyanı artırır.",
        "Hipoventilasyon ve düşük solunan oksijende A-a normal; şant, V/Q uyumsuzluğu ve difüzyon bozukluğunda artmış.",
        "Şant dışındaki tüm mekanizmalar oksijene yanıt verir; yüksek akımlı oksijene rağmen düzelmeyen hipoksemi sağdan sola şanttır (pulmoner ödem, ARDS, konsolidasyon)."
      ]},
      { h: "Hiperkapni", items: [
        "PaCO2 >45 mmHg; her zaman alveoler hipoventilasyondan kaynaklanır, hiçbir zaman yalnız artmış CO2 üretiminden değil.",
        "Nedenler: solunum merkezi baskılanması (beyin sapı lezyonu, opioid, sedatif), göğüs kafesi ve nöromüsküler hastalık (kifoskolyoz, morbid obezite, MG, GBS, organofosfat, botulizm), artmış ölü boşluk (KOAH), üst havayolu tıkanıklığı.",
        "Akut yükselmede baş ağrısı, konfüzyon, letarji, nöbet, koma; akut PaCO2 >100 kardiyovasküler kollaps yapabilir, kronikte 80 üzeri tolere edilebilir. Belirleyici olan yükselme hızıdır.",
        "Bikarbonat her 10 mmHg PaCO2 artışında akutta yaklaşık 1, kronikte yaklaşık 3,5 mEq/L artar.",
        "Tedavi dakika ventilasyonunu artırmaktır (NIV, mekanik ventilasyon, antidot). Kronik akciğer hastasında gereken minimum oksijen kesilmez.",
        "Yatış: yeni asidoz ya da SSS belirtisi yapan hiperkapni, akut hiperkapnili nöromüsküler hastalık, tedaviye rağmen kötüleşen ya da ek solunumsal asidozlu KOAH."
      ]}
    ]
  },
  sorular: [
    { id: "ny1", card: "dispne-yaklasim", stem: "KOAH alevlenmesiyle SpO2 %84 gelen hastaya rezervuarlı maskeyle 12 L/dk oksijen verildi, SpO2 %98'e çıktı. 3 saat sonra hasta uykuya daldı. En olası açıklama ve doğru yaklaşım hangisidir?",
      opts: ["Hasta rahatladı, izlem", "Kontrolsüz oksijene bağlı CO2 retansiyonu; kan gazı, hedef %88-92'ye titrasyon ve gerekirse NIV", "Hipoglisemi; dekstroz", "Sepsis; antibiyotik", "Uyku apnesi; sedasyon"], ans: 1,
      exp: "KOAH'ta kontrolsüz yüksek FiO2 CO2 retansiyonuna yol açar; bilinç baskılanması 'hasta rahatladı' diye yorumlanmamalıdır. Hiperkapni riskinde hedef %88-92'dir; solunumsal asidozda NIV endikedir." },
    { id: "ny2", card: "dispne-yaklasim", stem: "Ağır astım atağında hastanın göğsünde hışıltı kayboldu, solunum çabası azaldı ve hasta konuşamıyor. Yorum hangisidir?",
      opts: ["Bronkodilatöre yanıt, iyileşme", "Sessiz akciğer ve solunum kaslarının tükenmesi; arrest habercisi, entübasyon hazırlığı", "Anksiyete geçti", "Pnömotoraks kesin", "Uykuya geçiş, normal"], ans: 1,
      exp: "Sessiz akciğer, azalan solunum çabası, bradipne ve konuşamama arrest habercisi bulgulardır; solunum kaslarının yorulduğunu gösterir ve entübasyon endikasyonudur." },
    { id: "ny3", card: "dispne-yaklasim", stem: "Ayağa kalkınca ya da otururken artan, yatınca rahatlayan nefes darlığına ne ad verilir ve hangi durum düşünülür?",
      opts: ["Ortopne; sol kalp yetmezliği", "Platipne; patent foramen ovale ile sağdan sola şant", "Trepopne; tek taraflı akciğer hastalığı", "PND; kalp yetmezliği", "Hiperpne; metabolik asidoz"], ans: 1,
      exp: "Platipne ortopnenin tersidir: dik pozisyonda oluşan nefes darlığıdır; PFO ile sağdan sola intrakardiyak şant ve karın kas tonusu kaybında görülür." },
    { id: "ny4", card: "dispne-yaklasim", stem: "Dispneik hastada kalp yetmezliğini en kuvvetle düşündüren bulgu hangisidir?",
      opts: ["Bacak ödemi", "Ortopne", "S3 galo ritmi ve juguler venöz dolgunluk", "Hışıltılı solunum", "Efor dispnesi"], ans: 2,
      exp: "S3, juguler venöz dolgunluk ve grafide venöz konjesyon ya da alveoler ödem kalp yetmezliğini kuvvetle düşündürür. Hışıltı, efor dispnesi, ortopne, PND ve bacak ödemi ayrımda yararlı değildir." },
    { id: "ny5", card: "dispne-yaklasim", stem: "Nefes darlığıyla gelen hastada SpO2 %99. Aşağıdakilerden hangisinde satürasyon normal olmasına rağmen ciddi patoloji bulunabilir?",
      opts: ["Yalnız psikojenik hiperventilasyon", "Pulmoner emboli, ağır anemi, metabolik asidoz ve karbonmonoksit zehirlenmesi", "Yalnız astım", "Hiçbiri; normal satürasyon ciddi hastalığı dışlar", "Yalnız pnömotoraks"], ans: 1,
      exp: "PE, ağır anemi, metabolik asidoz (DKA, salisilat, sepsis) ve CO zehirlenmesinde satürasyon normal olabilir; normal satürasyona dayanarak ciddi patoloji dışlanmaz." },
    { id: "ny6", card: "dispne-yaklasim", stem: "Ağır dispnesi olan hastada ilk tedavi hedefi hangisidir?",
      opts: ["SaO2 %100", "PaO2 >60 mmHg ve/veya SaO2 ≥%90 olacak şekilde havayolu ve oksijenasyonun sürdürülmesi; ardından nedene yönelik tedavi", "Önce kesin tanı, sonra oksijen", "PaCO2 <35 mmHg", "Solunum sayısı <12"], ans: 1,
      exp: "İlk hedef havayolu ve oksijenasyonu PaO2 >60 mmHg ya da SaO2 ≥%90 düzeyinde sürdürmektir; sonra altta yatan neden tedavi edilir. Tanı tedavinin önüne geçmez." },
    { id: "ny7", card: "dispne-yaklasim", stem: "Rezervuarlı (geri solumasız) maske ile 10-15 L/dk akımda sağlanan yaklaşık FiO2 hangisidir?",
      opts: ["%24-44", "%35-60", "%60-90", "%100 sabit", "%21-30"], ans: 2,
      exp: "Nazal kanül 2-6 L/dk ile %24-44, basit maske 5-10 L/dk ile %35-60, rezervuarlı maske 10-15 L/dk ile %60-90 FiO2 sağlar." },
    { id: "ny8", card: "dispne-yaklasim", stem: "Hangi hasta grubunda hedef satürasyon %88-92 olmalıdır?",
      opts: ["Tüm pnömoni hastaları", "KOAH, obezite-hipoventilasyon sendromu ve nöromüsküler hastalık gibi hiperkapni riski olanlar", "Gebeler", "Çocuklar", "Akut MI"], ans: 1,
      exp: "Genel hedef %94-98'dir; KOAH, obezite-hipoventilasyon ve nöromüsküler hastalık gibi hiperkapni riski olan hastalarda %88-92 hedeflenir. Liberal oksijen mortaliteyi artırır." },
    { id: "ny9", card: "dispne-yaklasim", stem: "KOAH alevlenmesinde NIV başlamak için kan gazı ölçütü hangisidir?",
      opts: ["pH <7,45 ve PaCO2 >40", "pH <7,35 ve PaCO2 >45 mmHg", "PaO2 <80", "pH >7,45", "Yalnız SpO2 <%94"], ans: 1,
      exp: "Solunumsal asidozla seyreden KOAH alevlenmesi (pH <7,35 ve PaCO2 >45 mmHg) NIV endikasyonudur; kardiyojenik pulmoner ödem, hipoksemik yetmezlik ve obezite-hipoventilasyon da endikasyondur." },
    { id: "ny10", card: "dispne-yaklasim", stem: "Aşağıdakilerden hangisi NIV için kontrendikasyon DEĞİLDİR?",
      opts: ["Bilinç bozukluğu ve havayolunu koruyamama", "Hemodinamik instabilite", "Üst GİS kanama", "Drene edilmemiş pnömotoraks", "Kardiyojenik pulmoner ödem"], ans: 4,
      exp: "Kardiyojenik pulmoner ödem NIV'in temel endikasyonlarındandır ve entübasyon gereksinimini azaltır. Diğerleri kontrendikasyondur." },
    { id: "ny11", card: "dispne-yaklasim", stem: "Dispneik hastada akciğer USG'de iki tarafta her aralıkta 3'ten fazla B çizgisi görülüyor. Bu bulgu neyi düşündürür?",
      opts: ["Pnömotoraks", "İnterstisyel sendrom: pulmoner ödem, ARDS ya da pnömoni", "Normal havalanma", "Plevral efüzyon", "KOAH alevlenmesi"], ans: 1,
      exp: "Bir aralıkta ≥3 B çizgisi interstisyel sendromu gösterir (pulmoner ödem, ARDS, pnömoni). A çizgisi ve korunmuş kayma normal havalanma, astım, KOAH ya da PE ile uyumludur." },
    { id: "ny12", card: "dispne-yaklasim", stem: "Akciğer USG'de pnömotoraks için tanısal bulgu hangisidir?",
      opts: ["B çizgileri", "Akciğer noktası (plevral kaymanın olduğu ve olmadığı alanın sınırı)", "Shred işareti", "Sinüzoid işaret", "A çizgisi"], ans: 1,
      exp: "Plevral kaymanın yokluğu pnömotoraksı düşündürür; akciğer noktası tanısaldır." },
    { id: "ny13", card: "dispne-yaklasim", stem: "Deniz seviyesinde oda havasında PaO2 60, PaCO2 40 mmHg olan 30 yaşında hastada A-a gradyanı yaklaşık ne kadardır ve yorumu nedir?",
      opts: ["5 mmHg; normal", "45 mmHg; artmış, akciğer parankim ya da vasküler patoloji düşündürür", "100 mmHg; hipoventilasyon", "0; normal", "20 mmHg; yaşa göre normal"], ans: 1,
      exp: "Basit formül: 145 - PaCO2 - PaO2 = 145 - 40 - 60 = 45 mmHg. Gençte normal <10 mmHg; artmış gradyan şant, V/Q uyumsuzluğu ya da difüzyon bozukluğunu düşündürür." },
    { id: "ny14", card: "dispne-yaklasim", stem: "Opioid zehirlenmesine bağlı hipoksemide A-a gradyanı ve oksijene yanıt nasıldır?",
      opts: ["Artmış; yanıtsız", "Normal; oksijene iyi yanıt", "Artmış; iyi yanıt", "Normal; yanıtsız", "Ölçülemez"], ans: 1,
      exp: "Hipoventilasyonda artan PaCO2 alveolde oksijenin yerini alır; A-a gradyanı normaldir ve hipoksemi oksijene iyi yanıt verir. Düşük solunan oksijende de gradyan normaldir." },
    { id: "ny15", card: "dispne-yaklasim", stem: "Yüksek akımlı oksijene rağmen hipoksemisi düzelmeyen hastada en olası mekanizma hangisidir?",
      opts: ["Hipoventilasyon", "Sağdan sola şant", "V/Q uyumsuzluğu", "Difüzyon bozukluğu", "Düşük solunan oksijen"], ans: 1,
      exp: "Şant dışındaki tüm mekanizmalar oksijene yanıt verir; oksijene rağmen düzelmeyen hipoksemi sağdan sola şantın ayırt edici özelliğidir (pulmoner ödem, ARDS, konsolidasyon)." },
    { id: "ny16", card: "dispne-yaklasim", stem: "Hiperkapninin mekanizmasıyla ilgili hangisi doğrudur?",
      opts: ["Çoğunlukla artmış CO2 üretimine bağlıdır", "Her zaman alveoler hipoventilasyondan kaynaklanır", "Yalnız KOAH'ta görülür", "Oksijen tedavisi hiperkapniyi önler", "Hiperventilasyon yapar"], ans: 1,
      exp: "Hiperkapni (PaCO2 >45 mmHg) daima alveoler hipoventilasyondan kaynaklanır; hiçbir zaman tek başına CO2 üretimindeki artıştan değildir." },
    { id: "ny17", card: "dispne-yaklasim", stem: "PaCO2 40'tan 70 mmHg'ye yükselen hastada bikarbonat 26 mEq/L ölçüldü (bazal 24). Bu tablo hangisiyle uyumludur?",
      opts: ["Kronik solunumsal asidoz", "Akut solunumsal asidoz", "Metabolik alkaloz", "Tam kompanze kronik durum", "Metabolik asidoz"], ans: 1,
      exp: "Akutta her 10 mmHg PaCO2 artışında bikarbonat yaklaşık 1 mEq/L, kronikte yaklaşık 3,5 mEq/L artar. 30 mmHg artışta 3 mEq/L civarı artış akut tabloyla uyumludur; kronikte yaklaşık 10 mEq/L beklenirdi." },
    { id: "ny18", card: "dispne-yaklasim", stem: "Hiperkapnide klinik ağırlığı belirleyen esas etken hangisidir?",
      opts: ["PaCO2'nin mutlak değeri", "PaCO2'nin yükselme hızı", "Bikarbonat düzeyi", "Hemoglobin", "Solunum sayısı"], ans: 1,
      exp: "Akut PaCO2 >100 mmHg kardiyovasküler kollaps yapabilirken kronik hiperkapni 80 mmHg üzerinde bile tolere edilebilir; belirleyici olan yükselme hızıdır." },
    { id: "ny19", card: "dispne-yaklasim", stem: "Bilinci bulanık, somnolan dispneik hastada kan gazı sonucu beklenmeden hiperkapniyi gösterebilecek ve obstrüksiyonda köpekbalığı yüzgeci dalgası veren yöntem hangisidir?",
      opts: ["Nabız oksimetresi", "Kapnografi (EtCO2)", "Peak flow", "Akciğer grafisi", "BNP"], ans: 1,
      exp: "Kapnografi ventilasyonu sürekli izler; obstrüktif hastalıkta plato eğimlenir (köpekbalığı yüzgeci), PE'de ölü boşluk artışıyla düşük EtCO2 görülebilir ve bilinç bulanıklığında hiperkapniyi erken gösterebilir." },
    { id: "ny20", card: "dispne-yaklasim", stem: "Kronik hiperkapnik KOAH hastasında oksijen tedavisiyle ilgili hangisi doğrudur?",
      opts: ["Solunumu uyarmak için oksijen kesilir", "Hiperkapniyi azaltmak amacıyla gereken minimum oksijen kesilmez; hedef %88-92 ve gerekirse ventilasyon desteği", "Her zaman %100 oksijen", "Oksijen kontrendikedir", "Yalnız nebül tedavisi"], ans: 1,
      exp: "Kronik akciğer hastasında hiperkapniyi azaltmak için minimum satürasyonu koruyan oksijen kesilmez; tedavi dakika ventilasyonunu artırmaktır (NIV ya da mekanik ventilasyon)." }
  ]
});

  // 99-duzen.js
// Başlık düzeni (22 Ara): birden çok konuyu birleştiren kartlar tek konulu kartlara ayrılır,
  // uzun başlıklar kısalır, sorular içeriğine göre yeni kartlara dağılır. İlk parça eski kimliği korur.
  (function () {
    const N = s => String(s || "").toLocaleLowerCase("tr").replace(/<[^>]+>/g, " ").replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const plain = s => String(s || "").replace(/<[^>]+>/g, "").replace(/\s*\[[^\]]*\]/g, "").replace(/\s+/g, " ").trim().replace(/[.;:]$/, "");
    const leadOf = secs => { const out = []; secs.forEach((s, i) => { (s.items || []).slice(0, i ? 1 : 2).forEach(t => { const p = plain(t); if (p && out.length < 3) out.push(p); }); }); return out.join(". ") + (out.length ? "." : ""); };
    const SPLIT = {
      elektrolit: [["elektrolit", "Potasyum bozuklukları", [0, 1], ["potasyum", "hiperkalemi", "hipokalemi"]], ["ca-mg", "Kalsiyum ve magnezyum bozuklukları", [2, 3], ["kalsiyum", "hipokalsemi", "hiperkalsemi", "magnezyum", "hipomagnez", "hipermagnez", "kalsitonin", "bisfosfonat"]]],
      tasiaritmi: [["tasiaritmi", "Dar QRS taşikardi (SVT)", [0, 1, 2], ["svt", "adenozin", "vagal", "dar qrs", "avnrt", "avrt"]], ["vt", "Geniş QRS taşikardi (VT)", [0, 1, 4], ["genis qrs", "ventrikuler tasikardi", "\\bvt\\b", "amiodaron", "prokainamid", "polimorf", "torsades"]], ["af", "Atriyal fibrilasyon ve WPW", [0, 1, 3, 5], ["atriyal fibrilasyon", "\\baf\\b", "wpw", "on uyarim", "flutter", "hiz kontrol", "ritim kontrol", "diltiazem", "cha2ds2"]]],
      hemoptizi: [["hemoptizi", "Hemoptizi", [0, 1, 2], ["hemoptizi", "masif", "bronkoskopi", "bronsiyal arter"]], ["ampiyem", "Ampiyem ve akciğer absesi", [3, 4], ["ampiyem", "abse", "plevral", "parapnomonik", "light"]]],
      "trakeo-peg": [["trakeo-peg", "Trakeostomili hasta", [0, 1, 2, 3], ["trakeostomi", "kanul", "stoma", "dekanul", "fistul"]], ["peg", "PEG'li hasta", [4], ["\\bpeg\\b", "gastrostomi", "beslenme tupu", "beslenme"]]],
      "gis-kanama": [["gis-kanama", "Üst GİS kanaması", [0, 1, 2], ["ust gis", "hematemez", "melena", "varis", "ppi", "oktreotid", "blatchford", "endoskopi"]], ["alt-gis", "Alt GİS kanaması", [3], ["alt gis", "divertikul", "anjiyodisplazi", "hematokezi", "kolonoskopi", "oakland"]]],
      "sss-enf": [["sss-enf", "Menenjit", [0, 1, 2, 3, 4, 5, 7], ["menenjit", "deksametazon", "bos", "profilaksi", "seftriakson", "meningokok", "kriptokok", "tuberkuloz"]], ["ensefalit-apse", "Ensefalit ve beyin apsesi", [6, 8, 9], ["ensefalit", "hsv", "asiklovir", "apse", "sant", "ventrikulit", "dren"]]],
      toks: [["toks", "Opioid ve benzodiazepin zehirlenmesi", [0], ["opioid", "nalokson", "flumazenil", "fentanil", "morfin", "eroin"]], ["kardiyotoks", "Beta bloker, KKB ve TSA zehirlenmesi", [1, 2], ["beta bloker", "kalsiyum kanal", "\\bkkb\\b", "\\btsa\\b", "trisiklik", "amitriptilin", "bikarbonat", "yuksek doz insulin", "glukagon"]], ["organofosfat", "Organofosfat ve karbamat zehirlenmesi", [4], ["organofosfat", "karbamat", "pralidoksim", "kolinerjik", "atropin"]], ["kokain", "Kokain ve sempatomimetikler", [5], ["kokain", "sempatomimetik", "amfetamin", "metamfetamin"]], ["antidot", "Antidotlar", [3], ["antidot", "metanol", "etilen glikol", "fomepizol", "asetaminofen", "parasetamol", "asetilsistein", "siyanur", "hidroksokobalamin", "digoksin", "deferoksamin", "lipid", "metilen mavisi", "methemoglobin"]]],
      cevre: [["cevre", "Hipotermi", [0], ["hipotermi", "isitma", "osborn"]], ["hipertermi", "Sıcak çarpması ve hipertermi", [1], ["hipertermi", "sicak carpmasi", "sogutma", "malign hipertermi", "noroleptik"]], ["bogulma", "Boğulma", [2], ["bogulma", "suda", "suya"]], ["elektrik", "Elektrik yaralanması ve gaz embolisi", [3], ["elektrik", "yildirim", "gaz embolisi", "dekompresyon", "dalis", "barotravma"]]],
      antikoag: [["antikoag", "Antikoagülan kanaması ve antidotlar", [0, 1, 2], ["varfarin", "doak", "yoak", "dabigatran", "rivaroksaban", "apiksaban", "protamin", "idarusizumab", "andeksanet", "pcc", "k vitamini"]], ["hit", "Heparinle indüklenen trombositopeni", [3], ["\\bhit\\b", "trombositopeni", "\\b4t\\b", "argatroban", "bivalirudin", "heparinle induklenen"]]],
      ekstremite: [["ekstremite", "Ekstremite travmasına genel yaklaşım", [0, 1, 5], ["acik kirik", "gustilo", "norovaskuler", "atel", "splint", "sinir yaralanmasi"]], ["el", "El yaralanmaları", [2], ["parmak", "metakarp", "boksor", "tendon", "tirnak", "paronisi", "felon", "mallet", "bennett", "rolando", "gamekeeper", "\\bel\\b"]], ["el-bilegi", "El bileği yaralanmaları", [3], ["el bilegi", "skafoid", "distal radius", "colles", "smith", "lunat", "barton", "enfiye"]], ["dirsek", "Dirsek ve önkol yaralanmaları", [4], ["dirsek", "onkol", "radius basi", "olekranon", "monteggia", "galeazzi", "suprakondiler", "ulna", "subluksasyon"]]],
      omuz: [["omuz", "Omuz kuşağı: klavikula, AC ve SC eklem", [0, 1, 2], ["klavikula", "akromiyoklavikuler", "\\bac\\b", "sternoklavikuler", "skapula"]], ["omuz-cikik", "Omuz çıkığı", [3], ["glenohumeral", "omuz cikigi", "hill", "bankart", "aksiller sinir", "reduksiyon"]], ["humerus", "Humerus kırıkları", [4], ["humerus", "radial sinir"]]],
      kalca: [["kalca", "Kalça kırıkları", [0, 1, 2], ["femur boynu", "boyun kirigi", "intertrokanterik", "subtrokanterik", "garden", "proksimal femur", "kalca kirigi"]], ["kalca-cikik", "Kalça çıkığı", [4], ["kalca cikigi", "cikik", "avaskuler"]], ["femur", "Femur şaft kırığı", [3], ["saft", "traksiyon", "yag embolisi"]]],
      "diz-bacak": [["diz-bacak", "Diz yaralanmaları", [0, 1, 2], ["diz", "patella", "menisk", "capraz bag", "kollateral", "popliteal"]], ["tibia", "Tibia ve fibula yaralanmaları", [3, 4], ["tibia", "fibula", "plato", "pilon", "maisonneuve", "stres kirigi", "asil"]]]
    };
    const RENAME = { arrest: "Kardiyak arrest", rsi: "Hızlı ardışık entübasyon", psa: "Prosedürel sedasyon", aks: "Akut koroner sendrom", pe: "Pulmoner emboli", dalblok: "Dal blokları", aort: "Aort diseksiyonu", pnomoni: "Pnömoni", "dispne-yaklasim": "Nefes darlığına yaklaşım", "gebe-resus": "Gebede resüsitasyon", yde: "Yumuşak doku enfeksiyonları", status: "Status epileptikus", deliryum: "Deliryum", hbot: "Hiperbarik oksijen", adrenal: "Adrenal yetmezlik ve kriz", hhs: "Hiperozmolar hiperglisemik durum", travma: "Çoklu travmada birincil bakı", fast: "FAST ve eFAST", txa: "Traneksamik asit", "yasli-travma": "Yaşlıda travma", kompartman: "Kompartman sendromu", "travmatik-sok": "Travmatik şok ve masif transfüzyon", "akut-karin": "Akut karın ağrısına yaklaşım", inme: "Akut iskemik inme" };
    // Bölünen kartta otomatik özet yanlış birleşince elle yazılan özet kullanılır.
    const LEAD = {
      elektrolit: "Hiperkalemi: hafif 5,5-6,0, orta 6,1-6,9, ağır >7,0 mEq/L. Önce psödohiperkalemi (hemoliz, turnike, lökositoz, trombositoz) dışlanır. Membran: %10 kalsiyum klorür 5-10 mL veya %10 kalsiyum glukonat 10-20 mL IV (1-3 dk'da başlar, 30-50 dk sürer). Hipokalemi: 3,5 mEq/L altı.",
      antikoag: "Dabigatran: CrCl 30 mL/dk altında kullanılmaz, antidotu idarusizumab. Rivaroksaban, apiksaban, edoksaban: CrCl 15 mL/dk altında kullanılmaz, hayatı tehdit eden kanamada 4 faktörlü PCC. Varfarin: antidotu K vitamini, hızlı geri döndürmede PCC. Heparin: antidotu protamin."
    };
    Object.entries(RENAME).forEach(([id, t]) => { const c = D.cards.find(x => x.id === id); if (c) c.title = t; });
    const score = (q, kws) => { const t = N(q.stem + " " + (q.opts || []).join(" ") + " " + (q.exp || "")); return kws.reduce((n, k) => n + (k.startsWith("\\b") ? (t.match(new RegExp(k, "g")) || []).length : t.split(k).length - 1), 0); };
    Object.entries(SPLIT).forEach(([pid, parts]) => {
      const i = D.cards.findIndex(c => c.id === pid); if (i < 0) return;
      const P = D.cards[i];
      const made = parts.map(([id, title, idx]) => { const secs = idx.map(k => P.sections[k]).filter(Boolean); return Object.assign({}, P, { id, title, sections: secs.map(s => Object.assign({}, s)), lead: LEAD[id] || leadOf(secs), parent: pid, calc: id === pid ? P.calc : [] }); });
      D.cards.splice(i, 1, ...made);
      Q.filter(q => q.card === pid).forEach(q => { let best = 0, bs = -1; parts.forEach(([, , , kws], j) => { const s = score(q, kws); if (s > bs) { bs = s; best = j; } }); q.card = parts[best][0]; });
    });
  })();
})();
