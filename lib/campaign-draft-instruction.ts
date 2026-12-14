import type { Campaign, Client, ClientPlatform, Platform } from "@prisma/client";
import { formatCurrency, platformLabel } from "@/lib/format";

type CampaignWithClient = Campaign & { client: Client & { platforms: ClientPlatform[] } };

function platformSpecificChecklist(platform: Platform) {
  if (platform === "GOOGLE_ADS") {
    return [
      "Kampanya türünü brief hedefiyle uyumlu seç.",
      "Reklam gruplarını ürün/hizmet kırılımına göre kur.",
      "Anahtar kelimeleri ve negatif kelimeleri taslak olarak gir.",
      "Başlık ve açıklamaları politika kontrolü yaparak ekle.",
      "Kampanyayı yayına alma; taslak veya duraklatılmış durumda bırak."
    ];
  }

  if (platform === "META_ADS") {
    return [
      "Kampanya amacı, reklam seti, hedef kitle, yerleşim ve kreatif brieflerini gir.",
      "Görsel/video alanlarında yalnızca brief veya kullanıcı tarafından verilen varlıkları kullan.",
      "CTA ve metinleri taslak olarak ekle.",
      "Kampanyayı yayınlama; taslak veya duraklatılmış durumda bırak."
    ];
  }

  return [
    "Kampanya amacı, hedef unvan/sektör/kıdem ve şirket büyüklüğü alanlarını briefle uyumlu gir.",
    "Reklam formatını ve lead form/landing page tercihini kaydet.",
    "Metin ve CTA alanlarını taslak olarak ekle.",
    "Kampanyayı yayına alma; taslak veya duraklatılmış durumda bırak."
  ];
}

function line(label: string, value: string | number | null | undefined) {
  return `- ${label}: ${value || "Eksik / kontrol et"}`;
}

export function buildPlatformDraftInstruction(campaign: CampaignWithClient) {
  const checklist = platformSpecificChecklist(campaign.platform).map((item) => `- ${item}`).join("\n");
  const platformAccount = campaign.client.platforms.find((platform) => platform.platform === campaign.platform);
  const payload = {
    safetyMode: "DRAFT_ONLY",
    forbiddenActions: ["Publish", "Launch", "Yayınla", "Başlat", "Activate", "Enable", "Budget increase", "Payment settings"],
    expectedAdAccount: {
      platform: campaign.platform,
      accountName: platformAccount?.accountName || null,
      accountId: platformAccount?.accountId || null,
      accountEmail: platformAccount?.accountEmail || null
    },
    platformBrief: {
      dailyBudget: platformAccount?.dailyBudget || null,
      monthlyBudget: platformAccount?.monthlyBudget || null,
      campaignGoal: platformAccount?.campaignGoal || null,
      landingPage: platformAccount?.landingPage || null,
      targetLocations: platformAccount?.targetLocations || null,
      targetAudience: platformAccount?.targetAudience || null,
      conversionAction: platformAccount?.conversionAction || null,
      bidStrategy: platformAccount?.bidStrategy || null,
      keywordThemes: platformAccount?.keywordThemes || null,
      negativeKeywords: platformAccount?.negativeKeywords || null,
      sellingPoints: platformAccount?.sellingPoints || null
    },
    client: {
      name: campaign.client.name,
      slug: campaign.client.slug,
      website: campaign.client.website,
      sector: campaign.client.sector,
      targetLocation: campaign.client.targetLocation
    },
    campaign: {
      platform: campaign.platform,
      platformLabel: platformLabel(campaign.platform),
      name: campaign.name,
      objective: campaign.objective,
      status: campaign.status,
      budget: campaign.budget,
      duration: campaign.duration,
      location: campaign.location,
      targetAudience: campaign.targetAudience,
      landingPage: campaign.landingPage,
      summary: campaign.summary
    }
  };

  return `# Codex Platform Taslak Görevi

Bu çıktı, Codex ajanının ilgili reklam platformunda yalnızca taslak veya duraklatılmış kampanya oluşturması için hazırlanmıştır.

## Kesin Güvenlik Kuralları

- Reklamı yayına alma.
- Publish, Launch, Yayınla, Başlat, Activate, Enable gibi aksiyonlara basma.
- Kampanyayı aktif etme.
- Bütçeyi burada verilen değerin üzerine çıkarma.
- Ödeme, fatura, kullanıcı, erişim ve hesap sahipliği ayarlarına dokunma.
- Yanlış müşteri hesabındaysan işlemi durdur.
- Beklenen reklam hesabı adı, ID veya e-posta panelde gördüğün değerlerle uyuşmuyorsa işlemi durdur.
- Eksik veya çelişkili bilgi varsa tahmin etme; kullanıcıdan bilgi iste.
- Secrets içeriğini proje dosyalarına, loglara veya raporlara kopyalama.

## Reklam Hesabı Doğrulaması

${line("Beklenen hesap adı", platformAccount?.accountName)}
${line("Beklenen hesap ID", platformAccount?.accountId)}
${line("Beklenen hesap e-posta/login göstergesi", platformAccount?.accountEmail)}

Platform paneline girince önce bu değerleri kontrol et. Eşleşme yoksa kampanya oluşturma ekranına geçme.

## Platform Brief

${line("Platform günlük bütçe", formatCurrency(platformAccount?.dailyBudget))}
${line("Platform aylık bütçe", formatCurrency(platformAccount?.monthlyBudget))}
${line("Platform reklam hedefi", platformAccount?.campaignGoal)}
${line("Platform landing page", platformAccount?.landingPage)}
${line("Platform hedef lokasyonlar", platformAccount?.targetLocations)}
${line("Platform hedef kitle", platformAccount?.targetAudience)}
${line("Dönüşüm aksiyonu", platformAccount?.conversionAction)}
${line("Teklif stratejisi", platformAccount?.bidStrategy)}
${line("Anahtar kelime temaları", platformAccount?.keywordThemes)}
${line("Negatif kelimeler", platformAccount?.negativeKeywords)}
${line("Satış argümanları", platformAccount?.sellingPoints)}

## Ön Kontrol

${line("Müşteri", campaign.client.name)}
${line("Platform", platformLabel(campaign.platform))}
${line("Kampanya adı", campaign.name)}
${line("Amaç", campaign.objective)}
${line("Bütçe", formatCurrency(campaign.budget))}
${line("Süre", campaign.duration)}
${line("Lokasyon", campaign.location || campaign.client.targetLocation)}
${line("Hedef kitle", campaign.targetAudience || campaign.client.targetAudience)}
${line("Landing page", campaign.landingPage || campaign.client.landingPage)}

## Platform İş Akışı

${checklist}

## Kampanya Özeti

${campaign.summary || "Özet notu yok. Brief ve kampanya alanlarını kontrol et."}

## İşlem Sonu Raporu

İşlem bitince kullanıcıya şunları raporla:

- Hangi platform ve hangi müşteri hesabı kontrol edildi?
- Kampanya taslağı hangi adla oluşturuldu?
- Kampanya durumu taslak/duraklatılmış mı?
- Girilen bütçe, lokasyon, hedef kitle ve landing page nedir?
- Eksik bırakılan veya kullanıcı onayı gereken alan var mı?
- Reklamın yayına alınmadığını açıkça belirt.

## Makine Okunabilir Veri

\`\`\`json
${JSON.stringify(payload, null, 2)}
\`\`\`
`;
}
