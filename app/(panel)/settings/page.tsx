import { prisma } from "@/lib/prisma";

export default async function SettingsPage() {
  const users = await prisma.user.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <div className="grid two-col">
      <section className="card">
        <div className="section-head">
          <h2>Panel kullanıcıları</h2>
          <span className="muted">Yetki yönetimi sonraki sürümde düzenlenebilir olacak.</span>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Kullanıcı</th>
              <th>Rol</th>
              <th>Durum</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.username}</td>
                <td>{user.role}</td>
                <td><span className={`badge ${user.isActive ? "active" : "passive"}`}>{user.isActive ? "Aktif" : "Pasif"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <div className="section-head">
          <h2>Yayınlama güvenliği</h2>
        </div>
        <p className="muted">
          Panel şu an kampanya kayıtlarını ve taslaklarını yönetmek için tasarlanmıştır. Reklamı yayına alma,
          bütçe artırma, ödeme ve erişim ayarları bu sistemin dışında kalır.
        </p>
      </section>
    </div>
  );
}
