"use client";

import { useActionState } from "react";
import { loginAction } from "./actions";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, null);

  return (
    <main className="login-shell">
      <section className="login-card">
        <h1>Reklam Botu</h1>
        <p>Yerel reklam yönetim paneline giriş yap.</p>

        <form className="form-stack" action={formAction}>
          <label className="field">
            <span>Kullanıcı adı</span>
            <input name="username" defaultValue="admin" autoComplete="username" required />
          </label>

          <label className="field">
            <span>Şifre</span>
            <input name="password" type="password" defaultValue="admin" autoComplete="current-password" required />
          </label>

          {state?.error ? <p className="error">{state.error}</p> : null}

          <button className="button" disabled={pending} type="submit">
            {pending ? "Giriş yapılıyor..." : "Giriş yap"}
          </button>
        </form>
      </section>
    </main>
  );
}
