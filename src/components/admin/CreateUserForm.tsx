"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/(admin)/admin/(panel)/utilisateurs/actions";

type Props = {
  action: (state: FormState, form: FormData) => Promise<FormState>;
};

const input =
  "mt-2 w-full border border-violet/20 bg-creme px-4 py-3 font-body text-base tracking-normal normal-case";
const label = "eyebrow block text-violet/70";

export default function CreateUserForm({ action }: Props) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="mt-8 grid max-w-xl gap-6">
      <label className={label}>
        Nom
        <input
          name="name"
          type="text"
          autoComplete="name"
          maxLength={100}
          required
          className={input}
        />
      </label>
      <label className={label}>
        Adresse e-mail
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          className={input}
        />
      </label>
      <label className={label}>
        Rôle
        <select name="role" defaultValue="gestionnaire" className={input}>
          <option value="gestionnaire">Gestionnaire</option>
          <option value="admin">Administrateur</option>
        </select>
      </label>
      {state.error && (
        <p role="alert" className="text-sm text-red-800">
          {state.error}
        </p>
      )}
      {state.temporaryPassword && (
        <div role="status" className="border border-violet/20 p-5">
          <p>
            Compte créé pour <strong>{state.email}</strong>. Transmettez ce mot
            de passe provisoire à l’utilisateur par un canal sûr. Il ne sera
            plus affiché après avoir quitté cette page.
          </p>
          <code className="mt-3 block select-all break-all bg-violet/5 p-3">
            {state.temporaryPassword}
          </code>
        </div>
      )}
      <button
        type="submit"
        disabled={pending}
        className="btn justify-self-start bg-violet text-creme disabled:opacity-50"
      >
        {pending ? "Création…" : "Créer le compte"}
      </button>
    </form>
  );
}
