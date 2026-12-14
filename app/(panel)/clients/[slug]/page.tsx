import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { formatCurrency, platformLabel } from "@/lib/format";
import { setClientStatusAction, updateClientAction } from "../actions";
import { ClientForm } from "../form";

function savedMessage(saved: string | undefined) {
  if (saved === "profile") return "Müşteri profil bilgileri güncellendi.";
  if (saved === "status") return "Müşteri durumu güncellendi.";
  return null;
}

export default async function ClientDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { slug } = await params;
  const { saved } = await searchParams;
  const client = await prisma.client.findUnique({
    where: { slug },
    include: {
      platforms: { orderBy: { platform: "asc" } },
      campaigns: { orderBy: { updatedAt: "desc" }, take: 6 },
      reports: { orderBy: { updatedAt: "desc" }, take: 4 }
    }
  });

  if (!client) notFound();

  const updateAction = updateClientAction.bind(null, client.id);
  const passiveAction = setClientStatusAction.bind(null, client.id, ClientStatus.PASSIVE);
  const activeAction = setClientStatusAction.bind(null, client.id, ClientStatus.ACTIVE);
  const message = savedMessage(saved);

  return (
    <div className="grid">
      {message ? <div className="notice success">{message}</div> : null}

      <section className="card">
        <div className="section-head">
          <div>
            <h2>{client.name}</h2>
            <p className="muted">{client.slug} · {client.status === "ACTIVE" ? "Aktif müşteri" : "Pasif müşteri"}</p>
          </div>
          <div className="toolbar">
            <Link className="button secondary" href="/clients">
              Listeye dön
            </Link>
            <form action={client.status === "ACTIVE" ? passiveAction : activeAction}>
              <button className="button secondary" type="submit">
                {client.status === "ACTIVE" ? "Pasife al" : "Aktife al"}
              </button>
            </form>
          </div>
        </div>

        <div className="profile-summary">
          <div>
            <span className="stat-label">Sektör</span>
            <strong>{client.sector || "Bekliyor"}</strong>
          </div>
          <div>
            <span className="stat-label">Reklam hedefi</span>
            <strong>{client.adGoal || "Bekliyor"}</strong>
          </div>
          <div>
            <span className="stat-label">Günlük bütçe</span>
            <strong>{formatCurrency(client.dailyBudget)}</strong>
          </div>
          <div>
            <span className="stat-label">Aylık bütçe</span>
            <strong>{formatCurrency(client.monthlyBudget)}</strong>
          </div>
        </div>
      </section>

      <section className="grid two-col">
        <div className="card">
          <div className="section-head">
            <h2>Brief ve profil bilgileri</h2>
          </div>
          <ClientForm client={client} action={updateAction} submitLabel="Bilgileri güncelle" />
        </div>

        <aside className="grid">
          <div className="card">
            <div className="section-head">
              <h2>Platformlar</h2>
            </div>
            <div className="list-stack">
              {client.platforms.map((platform) => (
                <div className="mini-row" key={platform.id}>
                  <div>
                    <strong>{platformLabel(platform.platform)}</strong>
                    <p className="muted">{platform.accountName || "Hesap adı bekliyor"}</p>
                    <p className="muted">ID: {platform.accountId || "Bekliyor"}</p>
                    <p className="muted">E-posta: {platform.accountEmail || "Bekliyor"}</p>
                    <p className="muted">Bütçe: {formatCurrency(platform.dailyBudget)} günlük</p>
                    <p className="muted">Hedef: {platform.campaignGoal || "Bekliyor"}</p>
                    <p className="muted">Landing: {platform.landingPage || "Bekliyor"}</p>
                    <p className="muted">Dönüşüm: {platform.conversionAction || "Bekliyor"}</p>
                    {platform.notes ? <p className="muted">{platform.notes}</p> : null}
                  </div>
                  <span className={`badge ${platform.isActive ? "active" : "passive"}`}>
                    {platform.isActive ? "Aktif" : "Pasif"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="section-head">
              <h2>Son kampanyalar</h2>
            </div>
            {client.campaigns.length ? (
              <div className="list-stack">
                {client.campaigns.map((campaign) => (
                  <div className="mini-row" key={campaign.id}>
                    <div>
                      <strong>{campaign.name}</strong>
                      <p className="muted">{platformLabel(campaign.platform)}</p>
                    </div>
                    <span className={`badge ${campaign.status.toLowerCase()}`}>{campaign.status}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty">Bu müşteri için kampanya kaydı yok.</p>
            )}
          </div>

          <div className="card">
            <div className="section-head">
              <h2>Son raporlar</h2>
            </div>
            {client.reports.length ? (
              <div className="list-stack">
                {client.reports.map((report) => (
                  <div className="mini-row" key={report.id}>
                    <strong>{report.title}</strong>
                    <span className="muted">{platformLabel(report.platform)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty">Bu müşteri için rapor kaydı yok.</p>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}
