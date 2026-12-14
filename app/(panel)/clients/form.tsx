import type { Client, ClientPlatform, Platform } from "@prisma/client";
import { platformLabel } from "@/lib/format";

type ClientWithPlatforms = Client & { platforms: ClientPlatform[] };

const platformOptions: Platform[] = ["GOOGLE_ADS", "META_ADS", "LINKEDIN_ADS"];

type ClientFormProps = {
  client?: ClientWithPlatforms;
  action: (formData: FormData) => void | Promise<void>;
  submitLabel: string;
};

function stringValue(value: string | number | null | undefined) {
  return value ?? "";
}

function platformRecord(client?: ClientWithPlatforms) {
  return Object.fromEntries((client?.platforms || []).map((platform) => [platform.platform, platform])) as Partial<
    Record<Platform, ClientPlatform>
  >;
}

export function ClientForm({ client, action, submitLabel }: ClientFormProps) {
  const records = platformRecord(client);

  return (
    <form className="form-stack" action={action}>
      <div className="client-tabs">
        <input className="tab-radio" type="radio" name="clientFormTab" id="tab-profile" defaultChecked />
        <label className="tab-label" htmlFor="tab-profile">Müşteri Bilgileri</label>

        {platformOptions.map((platform) => (
          <input className="tab-radio" id={`tab-${platform}`} key={`input-${platform}`} name="clientFormTab" type="radio" />
        ))}

        {platformOptions.map((platform) => (
          <label className="tab-label" htmlFor={`tab-${platform}`} key={`label-${platform}`}>
            {platformLabel(platform)}
          </label>
        ))}

        <section className="tab-panel profile-panel">
          <div className="form-grid">
            <label className="field">
              <span>Firma adı</span>
              <input name="name" defaultValue={stringValue(client?.name)} required />
            </label>
            <label className="field">
              <span>Sektör</span>
              <input name="sector" defaultValue={stringValue(client?.sector)} />
            </label>
            <label className="field">
              <span>Satış modeli</span>
              <input name="salesModel" defaultValue={stringValue(client?.salesModel)} placeholder="Perakende, e-ticaret, B2B..." />
            </label>
            <label className="field">
              <span>Web sitesi</span>
              <input name="website" defaultValue={stringValue(client?.website)} placeholder="https://..." />
            </label>
            <label className="field">
              <span>Hedef müşteri</span>
              <input name="targetAudience" defaultValue={stringValue(client?.targetAudience)} />
            </label>
            <label className="field">
              <span>Hedef lokasyon</span>
              <input name="targetLocation" defaultValue={stringValue(client?.targetLocation)} />
            </label>
            <label className="field">
              <span>Reklam hedefi</span>
              <input name="adGoal" defaultValue={stringValue(client?.adGoal)} placeholder="Form, WhatsApp, satış..." />
            </label>
            <label className="field">
              <span>Kampanya süresi</span>
              <input name="campaignDuration" defaultValue={stringValue(client?.campaignDuration)} />
            </label>
            <label className="field">
              <span>Günlük bütçe</span>
              <input name="dailyBudget" inputMode="numeric" defaultValue={stringValue(client?.dailyBudget)} />
            </label>
            <label className="field">
              <span>Aylık bütçe</span>
              <input name="monthlyBudget" inputMode="numeric" defaultValue={stringValue(client?.monthlyBudget)} />
            </label>
            <label className="field">
              <span>Landing page</span>
              <input name="landingPage" defaultValue={stringValue(client?.landingPage)} />
            </label>
            <label className="field">
              <span>Instagram hesabı</span>
              <input name="instagram" defaultValue={stringValue(client?.instagram)} />
            </label>
            <label className="field">
              <span>LinkedIn sayfası</span>
              <input name="linkedin" defaultValue={stringValue(client?.linkedin)} />
            </label>
          </div>

          <label className="field">
            <span>Ürün/hizmetler</span>
            <textarea name="products" defaultValue={stringValue(client?.products)} />
          </label>

          <label className="field">
            <span>Kullanılmayacak ifadeler</span>
            <textarea name="bannedPhrases" defaultValue={stringValue(client?.bannedPhrases)} />
          </label>

          <label className="field">
            <span>Özel notlar</span>
            <textarea name="notes" defaultValue={stringValue(client?.notes)} />
          </label>
        </section>

        {platformOptions.map((platform) => (
          <section className={`tab-panel platform-panel platform-panel-${platform}`} key={`panel-${platform}`}>
            <label className="check-row">
              <input
                name={`platform_${platform}`}
                type="checkbox"
                defaultChecked={client ? records[platform]?.isActive : true}
              />
              <span>{platformLabel(platform)}</span>
            </label>
            <label className="field">
              <span>Reklam hesabı adı</span>
              <input
                name={`platformAccountName_${platform}`}
                defaultValue={stringValue(records[platform]?.accountName)}
                placeholder="Panelde görünen hesap adı"
              />
            </label>
            <label className="field">
              <span>Reklam hesabı ID</span>
              <input
                name={`platformAccountId_${platform}`}
                defaultValue={stringValue(records[platform]?.accountId)}
                placeholder="Örn. 123-456-7890"
              />
            </label>
            <label className="field">
              <span>Hesap e-posta / login göstergesi</span>
              <input
                name={`platformAccountEmail_${platform}`}
                defaultValue={stringValue(records[platform]?.accountEmail)}
                placeholder="Panelde görünen e-posta"
              />
            </label>
            <label className="field">
              <span>Platform notu</span>
              <textarea name={`platformNotes_${platform}`} defaultValue={stringValue(records[platform]?.notes)} />
            </label>
            <label className="field">
              <span>Platform günlük bütçe</span>
              <input
                name={`platformDailyBudget_${platform}`}
                inputMode="numeric"
                defaultValue={stringValue(records[platform]?.dailyBudget)}
              />
            </label>
            <label className="field">
              <span>Platform aylık bütçe</span>
              <input
                name={`platformMonthlyBudget_${platform}`}
                inputMode="numeric"
                defaultValue={stringValue(records[platform]?.monthlyBudget)}
              />
            </label>
            <label className="field">
              <span>Platform reklam hedefi</span>
              <textarea name={`platformCampaignGoal_${platform}`} defaultValue={stringValue(records[platform]?.campaignGoal)} />
            </label>
            <label className="field">
              <span>Platform landing page</span>
              <input name={`platformLandingPage_${platform}`} defaultValue={stringValue(records[platform]?.landingPage)} />
            </label>
            <label className="field">
              <span>Platform hedef lokasyonlar</span>
              <textarea name={`platformTargetLocations_${platform}`} defaultValue={stringValue(records[platform]?.targetLocations)} />
            </label>
            <label className="field">
              <span>Platform hedef kitle</span>
              <textarea name={`platformTargetAudience_${platform}`} defaultValue={stringValue(records[platform]?.targetAudience)} />
            </label>
            <label className="field">
              <span>Dönüşüm aksiyonu</span>
              <input name={`platformConversionAction_${platform}`} defaultValue={stringValue(records[platform]?.conversionAction)} />
            </label>
            <label className="field">
              <span>Teklif stratejisi</span>
              <input name={`platformBidStrategy_${platform}`} defaultValue={stringValue(records[platform]?.bidStrategy)} />
            </label>
            <label className="field">
              <span>Anahtar kelime temaları</span>
              <textarea name={`platformKeywordThemes_${platform}`} defaultValue={stringValue(records[platform]?.keywordThemes)} />
            </label>
            <label className="field">
              <span>Negatif kelimeler</span>
              <textarea name={`platformNegativeKeywords_${platform}`} defaultValue={stringValue(records[platform]?.negativeKeywords)} />
            </label>
            <label className="field">
              <span>Satış argümanları</span>
              <textarea name={`platformSellingPoints_${platform}`} defaultValue={stringValue(records[platform]?.sellingPoints)} />
            </label>
          </section>
        ))}
      </div>

      <div className="form-actions">
        <button className="button" type="submit">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
