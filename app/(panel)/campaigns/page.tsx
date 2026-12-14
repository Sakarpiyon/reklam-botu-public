import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatCurrency, platformLabel, statusLabel } from "@/lib/format";

export default async function CampaignsPage() {
  const campaigns = await prisma.campaign.findMany({
    include: { client: true },
    orderBy: { updatedAt: "desc" }
  });

  return (
    <section className="card">
      <div className="section-head">
        <div>
          <h2>Kampanyalar</h2>
          <p className="muted">Taslak, devam eden, geçmiş ve arşiv kayıtları burada listelenir.</p>
        </div>
        <Link className="button" href="/campaigns/new">
          Yeni kampanya
        </Link>
      </div>

      {campaigns.length ? (
        <table className="table">
          <thead>
            <tr>
              <th>Kampanya</th>
              <th>Müşteri</th>
              <th>Platform</th>
              <th>Durum</th>
              <th>Bütçe</th>
              <th>Lokasyon</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => (
              <tr key={campaign.id}>
                <td>
                  <Link className="table-link" href={`/campaigns/${campaign.id}`}>
                    {campaign.name}
                  </Link>
                  <div className="muted">{campaign.objective || "Amaç bekliyor"}</div>
                </td>
                <td>{campaign.client.name}</td>
                <td>{platformLabel(campaign.platform)}</td>
                <td><span className={`badge ${campaign.status.toLowerCase()}`}>{statusLabel(campaign.status)}</span></td>
                <td>{formatCurrency(campaign.budget)}</td>
                <td>{campaign.location || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="empty">Henüz kampanya yok. İlk kampanya taslağı oluşturulduğunda burada görünecek.</p>
      )}
    </section>
  );
}
