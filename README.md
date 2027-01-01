# AcilX

Acil tıp nöbet başucu uygulaması: kılavuz kaynaklı hap bilgi kartları ve skor/doz hesaplayıcıları. Telefonda ana ekrana eklenebilen, internetsiz çalışan bir web uygulaması (PWA).

- **Kartlar:** akut koroner sendrom (ACC/AHA 2025), göğüs ağrısına yaklaşım (AHA/ACC 2021), perikardit ve miyokardit, kardiyak tamponad, pulmoner emboli (AHA/ACC 2026), aort diseksiyonu (ADD-RS)
- **Hesaplayıcılar:** STEMI fibrinolitik ve antikoagülan dozu, sPESI, AHA/ACC 2026 PE kategorisi, ADD-RS, perikardit tanı sınıfı, perikardit ilk tedavi dozları
- **Kaynaklar:** 2025 ESC Miyokardit ve Perikardit, 2026 AHA/ACC Akut PE, ACEP 2025 Aort Diseksiyonu klinik politikası

AcilX eğitim ve hatırlatma amaçlıdır; klinik kararın, kurum protokolünün ve hekim değerlendirmesinin yerine geçmez.

## Güncelleme

İçerik `data.js` içinde. Dosyalar değişince `sw.js` içindeki `VERSION` artırılır; telefonlar bir sonraki açılışta yeni sürümü alır.

Dr. Ahmet Şengül

## v0.3.0: tek kabuk
- Alt menü: Başucu (kartlar ve hesaplayıcılar), Vaka (nöbet simülasyonu), Akademi, Ben (kayıtlar, ayarlar, kaynaklar).
- Ortak tasarım: shell.css (renk, yazı tipi, menü). Yazı tipleri ilk açılıştan sonra çevrimdışı da gelir.

## v0.4.0: güncellik ve hata bildir
- Her kart ve hesaplayıcıda güncellik rozeti: kılavuz yılı ve son kontrol tarihi. Yeşil: kılavuz en fazla 3 yaşında ve kontrol 6 aydan yeni; sarı: kılavuz 4-5 yaşında ya da kontrol 6-12 ay; kırmızı: daha eski. İsteğe bağlı alanlar: kaynakta `year`, kartta `checked`.
- Hata bildir: tür, bölüm ve not; cihazda saklanır (Ben > Bildirimlerim), paylaş, kopyala ya da GitHub kaydı olarak gönderilir.

## v0.5.0: etkileşimli algoritmalar
- algos.js: soru soru ilerleyen akışlar (göğüs ağrısı ilk ayrım ve düşük risk, STEMI reperfüzyon, aort diseksiyonu şüphesi, PE kategori ve ileri tedavi). Her adım kartlardaki kılavuz önerilerine dayanır; yeni tıbbi bilgi önce karta girer.
- Başucu'nda Kartlar / Algoritmalar / Hesaplayıcılar seçici; kartlardan algoritmaya bağlantı; verilen cevaplara dokunup o adıma dönme.

## v0.6.0: hasta modu
- Kilo, yaş ve KrKl <30 bir kez girilir; doz hesaplayıcıları (STEMI fibrinolitik, perikardit dozu) ve sPESI'nin yaş maddesi kendiliğinden dolar. Hesaplayıcıda değiştirilen değer hasta kaydını da günceller.
- Kimlik bilgisi alınmaz. Kayıt yalnız cihazda durur ve 12 saat sonra (ya da Temizle ile) hesaplayıcılardaki değerlerle birlikte silinir.

## v0.7.0: Vaka ve Başucu bağlantısı
- Vaka debrifinginde "Başucu'nda çalış": ilgili algoritma, kart ve hesaplayıcı; kılavuzdan sapan karar sayısıyla. Kartı olmayan vakada bunu açıkça yazar.
- Kart ve algoritma ekranında "▶ Vaka" düğmesi; vaka.html#vaka-<id> o vakayı başlatır (kilitliyse uyarıyla ana ekrana döner).
- Eşleşme tek yerde: algos.js içindeki ACILX_VAKA.

## v0.8.0: Sınav ve AcilX Pro
- Sınav sekmesi (alt menüde 5. sekme): sorular.js'teki asistan sınavı düzeyinde sorular (ilk 16 soru, 7 karttan). Konu seçimi, 10 soruluk test, süreli mod (soru başı 75 sn), yanlışlarım, konu istatistiği. Şıklar her gösterimde karışır. Her soru açıklamasında kaynak bölümü ve karta bağlantı; soru bildirimi.
- AcilX Pro: ücretsiz = kartlar, hesaplayıcılar, günde 10 soru, ilk iki vaka, göğüs ağrısı algoritması; Pro = sınırsız soru, tüm vakalar, tüm algoritmalar. Ödeme altyapısı yokken kilitler yalnız Ben > "Kilitleri önizle" açıkken görünür.

## v0.8.1: soru bankası 69 soru
- PE 12, AKS 13, perikardit 11, SSS enfeksiyonları 12, göğüs ağrısı 7, aort 7, tamponad 7. Yalnız kart içeriğinden; her soruda kaynak bölümü.

## v0.9.0: iki giriş
- Başucu: "Semptoma göre" (göğüs ağrısı, nefes darlığı, şok, ateş-baş ağrısı, bilinç değişikliği, arrest, çarpıntı, nöbet, fokal defisit, karın-sırt ağrısı, travma) ve "Sistemlere göre" (organ sistemi ve konu alanı). Her grup sayfasında algoritma, kart, hesaplayıcı, o gruptan 10 soru ve vaka bağlantısı; henüz kartı olmayan konular "Yakında".
- "Tümü" eski düz liste (kartlar, algoritmalar, hesaplayıcılar). Gruplar yapi.js'te.

## v0.16.0: kaynak künyeleri ve sade başlıklar
- Kaynaklar tek dosyada: kaynaklar.js (künyeler ve konu-kaynak eşleşmesi). Kaynak satırında kitap ve kılavuz adı yazar; ders sunumu kaynak sayılmaz. Karşılığı teyit edilmemiş konuda "Kaynak teyit ediliyor" görünür.
- Başlıklardan ve maddelerden kılavuz bölüm, tablo ve şekil numaraları kaldırıldı. Soru, algoritma ve vaka ekranlarında da yalnız kaynağın adı yazar.
- Çocuk resüsitasyonu 2025 AHA ile güncellendi: yabancı cisimde 5 sırt vurusu + 5 karın itişi (1 yaş altında göğüs itişi), iki parmak tekniği önerilmez, kompresyon 100-120/dk, kardiyoversiyon 0,5-1 J/kg.

## v0.16.4 ve v0.16.5: vaka doğrulama
- Beş vaka kaynağıyla tek tek karşılaştırıldı. PE (2026 AHA/ACC ve ESC 2019) ve STEMI (2025 ACC/AHA) tam metinden; inme, KOAH alevlenmesi ve travma Türkçe özet ve çevirilerden.
- v0.16.8: sahne metni bir değer söylüyorsa düğümün `enter` alanı monitörü o değere getirir; değişen etiketler düğümde `chips` ile yazılır. Karar sayısı oynanan kararlara göre artar.
- Şık sırası her oyunda değişir. Çok doğrulu kararda süre dolarsa doğruların hepsi yazılır. Bir karar başka kılavuza dayanıyorsa düğümde `src` alanı o kaynağı gösterir.

## v0.17.0: arama ve sadeleştirme
- arama.js: ilaç, konu ve skoru bulur; eş adları (warfarin/varfarin, TNK/tenekteplaz, adrenalin/epinefrin), yazım farkını ve tek harf hatasını tanır. En ilgili konu üstte; sonuçta kartın dozlu satırı kısaltılmadan görünür ve dokununca o bölüm açık gelir. Eklenmemiş konuda (yapi.js `yakinda`) bunu yazar.
- Akademi alt menüden Ben sayfasına taşındı. Pro kutusu ve kilitler satış başlayana kadar görünmez (sorular.js `ACILX_PRO.satis`). Vakalar sıra beklemeden açılır. "Çevrimiçi" rozeti yalnız internet yokken görünür. "Sırada bekleyen kılavuzlar" listesi Ben sayfasından kaldırıldı.
- v0.17.1: sayfalar dosyaları `?v=sürüm` ile çağırır, böylece telefonda eski ve yeni dosya karışmaz. Sürüm yükseltirken dört yer birlikte değişir: app.js `SHELL`, sw.js `VERSION`, index.html / vaka.html / akademi.html içindeki `?v=`. Tek komut: `sed -i 's/0\.17\.1/YENİ/g' app.js sw.js index.html vaka.html akademi.html`.
- v0.17.2: soru ve hesaplayıcı denetiminden dokuz düzeltme. Kostik alımında erişkine önce kontrastlı BT (WSES 2019), pnömotoraksta boyut ve uçuş (BTS 2023), çocukta atropin alt sınırı (AHA 2025), ADD-RS puanı (ACEP 2025), BT koroner anjiyografi (ESC 2023); tenekteplaz, perikardit dozu ve PE kategorisi hesaplayıcıları.
- v0.17.3: 75 yaş üstünde yarım doz tenekteplaz notu (ESC 2023) AKS kartına ve STEMI algoritmasına eklendi; gözlem ya da aspirasyon sonrası pnömotoraks kontrol grafisi 2-4 hafta (BTS 2023).

## v0.18.0: acil kartların üstü
- Arrest ve status kartında üstte "Şimdi yap", altında dozlar, sonra kırmızı uyarı var. Metin ust.js'te; ust.js'te kaydı olmayan kart eskisi gibi özet cümleleriyle açılır. Kartta bir doz değişirse ust.js de birlikte değişir. Anafilaksi, RSI ve hiperkalemi kılavuzları klasöre gelince eklenecek.

## v0.19.0: spontan intraserebral kanama
- Yeni kart ve 20 soru: 2026 AHA/ASA Spontan İntraserebral Kanama Kılavuzu (Stroke, 17 Aralık 2026). ust.js'te "Şimdi yap" ve dozlar var.
- Antikoagülan kartı: Xa inhibitörü kanamasında andeksanet yerine 4 faktörlü PCC; varfarinde PCC ve K vitamini dozları, idarusizumab dozu eklendi.

## v0.19.1: intraserebral kanama acil hekimine göre sadeleşti
- Kart yalnız acilde verilen kararları tutuyor; yatış, ameliyat tekniği ve uzun dönem izlem maddeleri çıktı.
- 6 soru acil kararıyla değişti (isk-y7, y10, y12, y13, y15, y17); toplam 20.

## v0.21.1: Yamaç görünümü
- Varsayılan görünüm Yamaç: renkler seçilen bir yamaç fotoğrafının paletinden (siyah, yosun yeşili, filiz yeşili). Başlıktaki `yamac.webp` kodla çizildi, fotoğraf değil. Seçilmemişse telefonun ayarına uyar; üst çubuktaki güneş/ay düğmesi ya da Ben > Ayarlar > Tema ile değişir.
- `yamac.css` yalnız `data-palette=yamac` iken çalışır. `yamac.js` metne dokunmaz. Sade ve Zeytin duruyor.
- Telefonda sayfalar uygulama gibi kayar: içeri girince sağdan gelir, geri dönünce sağa gider, parmakla da geri çekilir. Büyük başlık kaydırınca üst çubuğa küçülür. Sekmeler kaldığı yeri hatırlar.
- Vaka (`vaka.html`) boşta gizli bir çerçevede hazırlanır, sekmeye basınca beklemeden açılır; çerçeve açılamazsa eskisi gibi ayrı sayfa olarak gider.
- Hareket yalnız dokunuşa cevap verir, yarıda kesilebilir. "Hareketi azalt" ayarında hiçbiri çalışmaz.
- 900 px ve üstünde bilgisayar düzeni: menü solda, konular üç sütun, acil kartlarda adımlar solda, dozlar sağda.
- İçerik dosyalarına (data, konular, sorular, algos, kaynaklar, ust) dokunulmadı.

## v0.22.0: hastane öncesi bakım
- Kitap sırasının ilk kısmı: 5 yeni konu, 73 soru. Kaynak: AHA 2025, ERC 2025, ACC/AHA 2025 AKS, AHA/ASA 2026 inme, SSC 2026, ATLS.
- Kitabın ilk kısmındaki ambulans donanımı, hava nakli ve kitlesel etkinlik başlıkları kaynak gelene kadar "yakında" listesinde.

## v0.24.0: spontan pnömotoraks, subaraknoid kanama, hipertansif acil
- 3 yeni konu, 60 yeni soru. Pnömotoraks kartı ikiye ayrıldı: spontan (katamenyal dahil) ve tansiyon/travmatik.

## v0.25.0: yenidoğan resüsitasyonu, kardiyoversiyon ve pacing
- 2 yeni konu, 40 soru. Kaynak: AHA/AAP 2025 yenidoğan, AHA 2025 erişkin ileri yaşam desteği, ERC 2025.

## v0.25.1: açık kırık antibiyotiği
- Ekstremite kartı ve iki soru travma kartına (ATLS 11) eşitlendi: gentamisin tip 3'te eklenir.
