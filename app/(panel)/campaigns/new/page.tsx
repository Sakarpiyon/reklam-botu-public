import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { createCampaignAction } from "../actions";
import { CampaignForm } from "../form";

export default async function NewCampaignPage() {
  const clients = await prisma.client.findMany({
    where: { status: "ACTIVE" },
    orderBy: { name: "asc" },
    select: { id: true, name: true }
  });

  return (
    <section className="card">
      <div className="section-head">
        <div>
          <h2>Yeni kampanya taslağı</h2>
          <p className="muted">Bu kayıt reklam platformunda kullanılacak güvenli taslak görevine dönüştürülebilir.</p>
        </div>
        <Link className="button secondary" href="/campaigns">
          Listeye dön
        </Link>
      </div>

      <CampaignForm clients={clients} action={createCampaignAction} submitLabel="Kampanyayı kaydet" />
    </section>
  );
}
