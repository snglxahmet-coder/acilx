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
