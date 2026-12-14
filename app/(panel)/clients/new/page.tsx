import Link from "next/link";
import { createClientAction } from "../actions";
import { ClientForm } from "../form";

export default function NewClientPage() {
  return (
    <section className="card">
      <div className="section-head">
        <div>
          <h2>Yeni müşteri</h2>
          <p className="muted">Brief ve kullanılacak platformları tek ekrandan oluştur.</p>
        </div>
        <Link className="button secondary" href="/clients">
          Listeye dön
        </Link>
      </div>

      <ClientForm action={createClientAction} submitLabel="Müşteriyi kaydet" />
    </section>
  );
}
