import type { Campaign, CampaignStatus, Client, Platform } from "@prisma/client";
import { platformLabel, statusLabel } from "@/lib/format";

type CampaignFormProps = {
  campaign?: Campaign;
  clients: Pick<Client, "id" | "name">[];
  action: (formData: FormData) => void | Promise<void>;
  submitLabel: string;
};

const platforms: Platform[] = ["GOOGLE_ADS", "META_ADS", "LINKEDIN_ADS"];
const statuses: CampaignStatus[] = ["DRAFT", "ONGOING", "PAUSED", "COMPLETED", "ARCHIVED"];

function stringValue(value: string | number | null | undefined) {
  return value ?? "";
}

export function CampaignForm({ campaign, clients, action, submitLabel }: CampaignFormProps) {
  return (
    <form className="form-stack" action={action}>
      <div className="form-grid">
        {!campaign ? (
          <label className="field">
            <span>Müşteri</span>
            <select name="clientId" required defaultValue="">
              <option value="" disabled>
                Müşteri seç
              </option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <label className="field">
          <span>Kampanya adı</span>
          <input name="name" defaultValue={stringValue(campaign?.name)} required />
        </label>

        <label className="field">
          <span>Platform</span>
          <select name="platform" defaultValue={campaign?.platform || "GOOGLE_ADS"}>
            {platforms.map((platform) => (
              <option key={platform} value={platform}>
                {platformLabel(platform)}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Durum</span>
          <select name="status" defaultValue={campaign?.status || "DRAFT"}>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {statusLabel(status)}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Amaç</span>
          <input name="objective" defaultValue={stringValue(campaign?.objective)} placeholder="Form, satış, trafik..." />
        </label>

        <label className="field">
          <span>Bütçe</span>
          <input name="budget" inputMode="numeric" defaultValue={stringValue(campaign?.budget)} />
        </label>

        <label className="field">
          <span>Süre</span>
          <input name="duration" defaultValue={stringValue(campaign?.duration)} />
        </label>

        <label className="field">
          <span>Lokasyon</span>
          <input name="location" defaultValue={stringValue(campaign?.location)} />
        </label>

        <label className="field">
          <span>Hedef kitle</span>
          <input name="targetAudience" defaultValue={stringValue(campaign?.targetAudience)} />
        </label>

        <label className="field">
          <span>Landing page</span>
          <input name="landingPage" defaultValue={stringValue(campaign?.landingPage)} />
        </label>
      </div>

      <label className="field">
        <span>Kampanya özeti / çıktı notları</span>
        <textarea name="summary" defaultValue={stringValue(campaign?.summary)} />
      </label>

      <div className="form-actions">
        <button className="button" type="submit">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
