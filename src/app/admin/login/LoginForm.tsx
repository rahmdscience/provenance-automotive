"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "./actions";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="admin-email" className="admin-label">
          Email editorial
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          required
          autoComplete="username"
          className="admin-input"
          placeholder="editor@contoh.id"
        />
      </div>
      <div>
        <label htmlFor="admin-password" className="admin-label">
          Kata sandi
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="admin-input"
          placeholder="••••••••••••"
        />
      </div>

      {state.error && (
        <p
          role="alert"
          className="border border-red/40 bg-red/10 px-3 py-2.5 text-[13px] leading-relaxed text-red"
        >
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} className="admin-btn admin-btn-primary w-full justify-center">
        {pending ? "Memeriksa…" : "Masuk ke Meja Editorial"}
      </button>
    </form>
  );
}
