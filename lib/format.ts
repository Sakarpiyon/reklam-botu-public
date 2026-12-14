import type { CampaignStatus, Platform } from "@prisma/client";

export function formatCurrency(value: number | null | undefined) {
  if (!value) return "-";
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0
  }).format(value);
}

export function platformLabel(platform: Platform) {
  const labels: Record<Platform, string> = {
    GOOGLE_ADS: "Google Ads",
    META_ADS: "Meta / Instagram",
    LINKEDIN_ADS: "LinkedIn Ads"
  };
  return labels[platform];
}

export function statusLabel(status: CampaignStatus) {
  const labels: Record<CampaignStatus, string> = {
    DRAFT: "Taslak",
    ONGOING: "Devam ediyor",
    PAUSED: "Duraklatıldı",
    COMPLETED: "Tamamlandı",
    ARCHIVED: "Arşiv"
  };
  return labels[status];
}
