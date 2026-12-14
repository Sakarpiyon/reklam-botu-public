import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function ClientsPage() {
  const clients = await prisma.client.findMany({
    include: { platforms: true, _count: { select: { campaigns: true } } },
    orderBy: { name: "asc" }
  });

  return (
    <section className="card">
      <div className="section-head">
        <div>
          <h2>Müşteriler</h2>
          <p className="muted">Brief, platform ve durum bilgilerini müşteri detayından yönet.</p>
        </div>
        <Link className="button" href="/clients/new">
          Yeni müşteri
        </Link>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Müşteri</th>
            <th>Brief</th>
            <th>Platformlar</th>
            <th>Kampanya</th>
            <th>Durum</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id}>
              <td>
                <Link className="table-link" href={`/clients/${client.slug}`}>
                  {client.name}
                </Link>
                <div className="muted">{client.slug}</div>
              </td>
              <td>
                <div>{client.sector || "Sektör bekliyor"}</div>
                <div className="muted">{client.adGoal || "Reklam hedefi bekliyor"}</div>
              </td>
              <td>{client.platforms.filter((platform) => platform.isActive).length} platform kaydı</td>
              <td>{client._count.campaigns}</td>
              <td>
                <span className={`badge ${client.status.toLowerCase()}`}>
                  {client.status === "ACTIVE" ? "Aktif" : "Pasif"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
