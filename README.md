# Reklam Botu

Reklam Botu, yerelde çalışan bir reklam operasyon asistanı projesidir. Amaç Google Ads, Meta / Instagram Ads ve LinkedIn Ads için müşteri bilgilerini düzenli saklamak, tekrar eden brief sorularını azaltmak ve kampanya taslaklarını güvenli biçimde üretmektir.

Bu proje reklamları yayına almaz. Kampanya yapısı, hedefleme, metin, bütçe planı, kontrol listesi, rapor ve öneri hazırlar. Yayına alma, bütçe artırma, ödeme, fatura, kullanıcı ve erişim ayarları her zaman kullanıcı sorumluluğundadır.

## Nasıl Çalışılır

1. Müşteri klasörü `clients/{musteri-slug}/` altında bulunur.
2. Yeni işte önce ilgili müşterinin `brief.md`, platform logları, eski kampanya çıktıları ve raporları okunur.
3. Kayıtlı bilgi tekrar sorulmaz.
4. Eksik veya çelişkili bilgi varsa sadece eksik alanlar sorulur.
5. Kampanya çıktısı `kampanya-ciktilari/` altına tarihli dosya olarak kaydedilir.
6. Platform özeti `platform-loglari/{platform}.md` dosyasına eklenir.

## Klasör Yapısı

```text
rules/
templates/
clients/
  _template/
  musteri-slug/
    brief.md
    firma-bilgileri.md
    hedefler.md
    platformlar.md
    notlar.md
    kampanya-talepleri/
    kampanya-ciktilari/
    platform-loglari/
      google-ads.md
      meta-ads.md
      linkedin-ads.md
    raporlar/
scripts/
```

## Brief Nasıl Alınır

Yeni müşteri eklenirken `templates/musteri-brief-template.md` kullanılır. Mevcut müşteri için önce `clients/{musteri}/brief.md` okunur. Boş alanlar listelenir ve yalnızca o alanlar kullanıcıdan istenir.

## Kampanya Talebi

Yeni kampanya talebi `kampanya-talepleri/` altında şu adlandırma ile tutulur:

```text
2026-06-02_google-ads_teklif-formu-talebi.md
```

Talepte platform, amaç, ürün/hizmet, bütçe, süre, lokasyon, hedef kitle, landing page, reklam dili, özel notlar, eksik bilgiler ve durum yer alır.

## Çıktılar

Kampanya taslakları `kampanya-ciktilari/` altında saklanır. Her çıktı; kampanya adı, amaç, durum, bütçe, süre, lokasyon, hedef kitle, kampanya yapısı, reklam metinleri, kontrol listesi ve kullanıcının onaylaması gereken noktaları içerir.

## Platform Erişim Bilgileri

Platform erişim bilgileri proje içine yazılmaz. Şifre, token, API anahtarı ve benzeri bilgiler yalnızca şu klasörde tutulabilir:

```text
C:\src\secrets\reklam botu
```

Bu klasör GitHub'a eklenmez. Secrets içeriği README, AGENTS, log, rapor veya kampanya çıktısına kopyalanmaz.

## GitHub'a Gönderilenler

Gönderilir:
- Proje dokümantasyonu
- Kurallar
- Şablonlar
- Müşteri briefleri ve kampanya kayıtları

Gönderilmez:
- Platform giriş bilgileri
- Token, API key, refresh token
- Şifre, credential, özel anahtar
- `.env` dosyaları

## Ajanın Yapabilecekleri

- Müşteri profili ve brief dosyası oluşturmak
- Eksik müşteri bilgilerini sormak
- Google Ads, Meta / Instagram Ads ve LinkedIn Ads kampanya taslağı hazırlamak
- Kampanya çıktısı, platform logu ve rapor yazmak
- Eski kampanyaları inceleyerek öneri geliştirmek
- Platform seçim matrisiyle kısa öneri sunmak

## Ajanın Yapamayacakları

- Reklamı yayına almak
- Kampanyayı başlatmak, etkinleştirmek veya activate etmek
- Bütçeyi briefteki değerin üstüne çıkarmak
- Ödeme, fatura, kullanıcı, erişim veya hesap sahipliği ayarlarına dokunmak
- Secrets içeriğini proje dosyalarına yazmak
- Lokasyon veya bütçe gibi kritik bilgileri tahmin etmek

## Örnek Müşteri Briefi

```text
Firma adı: ABC Dekorasyon
Sektör: Dekorasyon
Satış modeli: Hizmet
Web sitesi: https://example.com
Ürün/hizmetler: Mağaza ve eczane dekorasyonu
Hedef müşteri: İşletme sahipleri
Hedef lokasyon: İstanbul
Reklam hedefi: Teklif formu
Platformlar: Google Ads, Meta Ads
Günlük/aylık bütçe: Günlük 1.000 TL
Kampanya süresi: 30 gün
Landing page: https://example.com/teklif
```

## Örnek Kampanya Talebi

```text
Platform: Google Ads
Amaç: Teklif formu toplamak
Ürün/hizmet: Eczane dekorasyonu
Bütçe: Günlük 1.000 TL
Süre: 30 gün
Lokasyon: İstanbul
Durum: Taslak hazırlanacak
```

## Örnek İşlem Sonu Raporu

```text
Tarih: 2026-06-02
İşlem: Google Ads kampanya taslağı hazırlandı.
Durum: Taslak, yayına alınmadı.
Kaydedilen dosya: clients/abc-dekorasyon/kampanya-ciktilari/2026-06-02_google-ads_teklif-formu.md
Sonraki işlem: Kullanıcı hedef lokasyon ve bütçeyi onaylamalı.
```

## Yerel demo hesabı

SQLite veritabanı için proje kökünde bir .env dosyası oluşturun. DATABASE_URL değerini file:./dev.db olarak belirleyin. DEMO_ADMIN_PASSWORD değişkenine en az 12 karakterli kendi parolanızı verin. AUTH_SECRET için en az 32 karakter uzunluğunda rastgele bir değer kullanın.

Bağımlılıklar kurulduktan sonra sırayla npm run prisma:generate, npm run db:push ve npm run db:seed komutlarını çalıştırın. Ardından npm run dev ile uygulamayı açıp admin kullanıcı adıyla giriş yapabilirsiniz. Demo yalnızca örnek firma kaydıyla başlar.
