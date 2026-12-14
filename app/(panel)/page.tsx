import { CampaignStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { formatCurrency, platformLabel, statusLabel } from "@/lib/format";

export default async function DashboardPage() {
  const [clientCount, activeClientCount, draftCount, ongoingCount, latestClients, latestCampaigns] = await Promise.all([
    prisma.client.count(),
    prisma.client.count({ where: { status: "ACTIVE" } }),
    prisma.campaign.count({ where: { status: "DRAFT" } }),
    prisma.campaign.count({ where: { status: "ONGOING" } }),
    prisma.client.findMany({ orderBy: { updatedAt: "desc" }, take: 5 }),
    prisma.campaign.findMany({
      include: { client: true },
      orderBy: { updatedAt: "desc" },
      take: 6
    })
  ]);

  const totalBudget = await prisma.campaign.aggregate({
    where: { status: { in: [CampaignStatus.DRAFT, CampaignStatus.ONGOING, CampaignStatus.PAUSED] } },
    _sum: { budget: true }
  });

  return (
    <div className="grid">
      <section className="grid stats-grid">
        <div className="card">
          <span className="stat-label">Toplam müşteri</span>
          <strong className="stat-value">{clientCount}</strong>
        </div>
        <div className="card">
          <span className="stat-label">Aktif müşteri</span>
          <strong className="stat-value">{activeClientCount}</strong>
        </div>
        <div className="card">
          <span className="stat-label">Taslak kampanya</span>
          <strong className="stat-value">{draftCount}</strong>
        </div>
        <div className="card">
          <span className="stat-label">Devam eden kampanya</span>
          <strong className="stat-value">{ongoingCount}</strong>
        </div>
      </section>

      <section className="grid two-col">
        <div className="card">
          <div className="section-head">
            <h2>Son kampanyalar</h2>
            <span className="muted">Toplam bütçe: {formatCurrency(totalBudget._sum.budget)}</span>
          </div>
          {latestCampaigns.length ? (
            <table className="table">
              <thead>
                <tr>
                  <th>Kampanya</th>
                  <th>Müşteri</th>
                  <th>Platform</th>
                  <th>Durum</th>
                  <th>Bütçe</th>
                </tr>
              </thead>
              <tbody>
                {latestCampaigns.map((campaign) => (
                  <tr key={campaign.id}>
                    <td>{campaign.name}</td>
                    <td>{campaign.client.name}</td>
                    <td>{platformLabel(campaign.platform)}</td>
                    <td><span className={`badge ${campaign.status.toLowerCase()}`}>{statusLabel(campaign.status)}</span></td>
                    <td>{formatCurrency(campaign.budget)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="empty">Henüz kampanya kaydı yok.</p>
          )}
        </div>

        <div className="card">
          <div className="section-head">
            <h2>Son güncellenen müşteriler</h2>
          </div>
          <table className="table">
            <tbody>
              {latestClients.map((client) => (
                <tr key={client.id}>
                  <td>
                    <strong>{client.name}</strong>
                    <div className="muted">{client.sector || "Sektör bekliyor"}</div>
                  </td>
                  <td><span className={`badge ${client.status.toLowerCase()}`}>{client.status === "ACTIVE" ? "Aktif" : "Pasif"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
