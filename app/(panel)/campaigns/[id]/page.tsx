import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatCurrency, platformLabel, statusLabel } from "@/lib/format";
import { CampaignForm } from "../form";
import { createPlatformDraftInstructionAction, updateCampaignAction } from "../actions";

export default async function CampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const campaign = await prisma.campaign.findUnique({
    where: { id },
    include: {
      client: true,
      outputs: { orderBy: { createdAt: "desc" } }
    }
  });

  if (!campaign) notFound();

  const clients = [{ id: campaign.client.id, name: campaign.client.name }];
  const updateAction = updateCampaignAction.bind(null, campaign.id);
  const instructionAction = createPlatformDraftInstructionAction.bind(null, campaign.id);

  return (
    <div className="grid">
      <section className="card">
        <div className="section-head">
          <div>
            <h2>{campaign.name}</h2>
            <p className="muted">
              {campaign.client.name} · {platformLabel(campaign.platform)} · {statusLabel(campaign.status)}
            </p>
          </div>
          <div className="toolbar">
            <Link className="button secondary" href="/campaigns">
              Listeye dön
            </Link>
            <form action={instructionAction}>
              <button className="button" type="submit">
                Codex taslak görevini oluştur
              </button>
            </form>
          </div>
        </div>

        <div className="profile-summary">
          <div>
            <span className="stat-label">Platform</span>
            <strong>{platformLabel(campaign.platform)}</strong>
          </div>
          <div>
            <span className="stat-label">Durum</span>
            <strong>{statusLabel(campaign.status)}</strong>
          </div>
          <div>
            <span className="stat-label">Bütçe</span>
            <strong>{formatCurrency(campaign.budget)}</strong>
          </div>
          <div>
            <span className="stat-label">Lokasyon</span>
            <strong>{campaign.location || campaign.client.targetLocation || "Bekliyor"}</strong>
          </div>
        </div>
      </section>

      <section className="grid two-col">
        <div className="card">
          <div className="section-head">
            <h2>Kampanya bilgileri</h2>
          </div>
          <CampaignForm campaign={campaign} clients={clients} action={updateAction} submitLabel="Kampanyayı güncelle" />
        </div>

        <aside className="grid">
          <div className="card">
            <div className="section-head">
              <h2>Güvenli platform görevi</h2>
            </div>
            <p className="muted">
              Buton, Codex için yalnızca taslak/duraklatılmış kampanya oluşturma talimatı üretir. Yayına alma,
              bütçe artırma ve ödeme/erişim ayarları bu görevde yasaktır.
            </p>
          </div>

          <div className="card">
            <div className="section-head">
              <h2>Çıktılar</h2>
            </div>
            {campaign.outputs.length ? (
              <div className="list-stack">
                {campaign.outputs.map((output) => (
                  <details className="output-box" key={output.id} open={campaign.outputs[0]?.id === output.id}>
                    <summary>{output.title}</summary>
                    <pre>{output.content}</pre>
                  </details>
                ))}
              </div>
            ) : (
              <p className="empty">Henüz çıktı yok. Codex taslak görevini oluştur butonuyla ilk çıktıyı üret.</p>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}
