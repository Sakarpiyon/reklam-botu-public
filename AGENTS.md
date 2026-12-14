# AGENTS.md

Bu proje bir reklam operasyon asistanı projesidir. Her çalışmada önce bu dosyayı, ardından ilgili müşteri klasörünü oku.

## Kalıcı Çalışma Kuralları

- Her işe başlamadan önce `clients/{musteri}/` klasörünü oku.
- Müşteri bilgisi varsa aynı bilgiyi tekrar sorma.
- Eksik bilgi varsa sadece eksik bilgiyi sor.
- Reklam platformu belirtilmişse o platforma göre çalış.
- Platform belirtilmemişse `rules/platform-secim-matrisi.md` dosyasına göre öneri yap.
- Kampanya kurarken canlı yayına alma.
- `Publish`, `Launch`, `Yayınla`, `Başlat`, `Activate`, `Enable` gibi aksiyonlara izin yoktur.
- Ödeme, fatura, kullanıcı, erişim ve hesap sahipliği ayarlarına dokunma.
- Bütçeyi briefte verilen değerin üstüne çıkarma.
- Lokasyon briefte yoksa tahmin etme.
- Yanlış müşteri hesabında işlem yapma.
- Secrets klasöründeki bilgileri proje dosyalarına kopyalama.
- Secrets içeriğini README, AGENTS, log, rapor veya kampanya çıktısına yazma.
- Her işlemden sonra kampanya çıktısını ve işlem özetini müşteri klasörüne kaydet.
- Kampanya çıktılarını platform bazlı loglara işle.
- Eski kampanyaları ve raporları inceleyerek yeni öneri geliştir.
- Kullanıcıya sade, net ve uygulanabilir öneriler ver.

## Secrets Konumu

Platform erişim bilgileri yalnızca şu proje dışı klasörde tutulabilir:

```text
C:\src\secrets\reklam botu
```

Gerektiğinde sadece ihtiyaç kadar bak. Secrets içeriğini GitHub'a veya proje dosyalarına ekleme.

## Kampanya Güvenlik Sınırı

Bu ajan kampanya taslağı hazırlayabilir, duraklatılmış/taslak durumunu raporlayabilir ve öneri sunabilir. Reklamı başlatamaz, yayına alamaz, bütçe artıramaz, ödeme veya kullanıcı ayarlarını değiştiremez.
