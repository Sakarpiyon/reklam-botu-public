import Link from "next/link";
import { logoutAction } from "@/app/actions";
import { requireUser } from "@/lib/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <strong>Reklam Botu</strong>
          <span>Taslak ve müşteri operasyon paneli</span>
        </div>

        <nav className="nav">
          <Link href="/">Dashboard</Link>
          <Link href="/clients">Müşteriler</Link>
          <Link href="/campaigns">Kampanyalar</Link>
          <Link href="/settings">Ayarlar</Link>
          <form action={logoutAction}>
            <button className="logout-button" type="submit">
              Çıkış yap
            </button>
          </form>
        </nav>
      </aside>

      <main className="content">
        <div className="topbar">
          <div className="page-title">
            <h1>Yönetim Paneli</h1>
            <p>Müşteri briefleri, kampanya taslakları ve bütçe görünümü.</p>
          </div>
          <span className="user-pill">{user.username} · {user.role}</span>
        </div>
        {children}
      </main>
    </div>
  );
}
