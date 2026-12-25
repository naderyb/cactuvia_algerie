"use client";
import { createAuthClient } from "better-auth/react";
import { useState } from "react";

const authClient = createAuthClient();

const field =
  "mt-1 w-full border-b border-violet/25 bg-transparent py-3 outline-none transition-colors focus:border-violet";

export default function LoginForm() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setPending(true);
    setError("");
    // Passe par /api/auth : c’est là que la limite de tentatives s’applique.
    const { error } = await authClient.signIn.email({
      email: String(data.get("email")),
      password: String(data.get("password")),
    });
    if (!error) return location.assign("/admin");
    setError(
      error.status === 429
        ? "Trop de tentatives. Réessayez dans une minute."
        : "E-mail ou mot de passe incorrect.",
    );
    setPending(false);
  };

  return (
    <form onSubmit={submit} method="post" className="mt-10 grid gap-8">
      <label className="eyebrow text-violet/70">
        E-mail
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          className={`${field} font-sans text-base tracking-normal normal-case`}
        />
      </label>
      <label className="eyebrow text-violet/70">
        Mot de passe
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={`${field} text-base tracking-normal normal-case`}
        />
      </label>
      {error && (
        <p
          role="alert"
          className="flex items-center gap-2 text-sm before:size-1.5 before:rotate-45 before:bg-orange"
        >
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="btn bg-violet text-creme"
      >
        {pending ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}
