"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/(admin)/admin/change-password/actions";

type Props = {
  action: (state: FormState, form: FormData) => Promise<FormState>;
};

const input =
  "mt-2 w-full border border-violet/20 bg-creme px-4 py-3 font-body text-base tracking-normal normal-case";

export default function ChangePasswordForm({ action }: Props) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="mt-8 grid gap-6">
      <label className="eyebrow block text-violet/70">
        Nouveau mot de passe
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={12}
          maxLength={128}
          required
          className={input}
        />
      </label>
      <label className="eyebrow block text-violet/70">
        Confirmer le mot de passe
        <input
          name="confirmation"
          type="password"
          autoComplete="new-password"
          minLength={12}
          maxLength={128}
          required
          className={input}
        />
      </label>
      {state.error && (
        <p role="alert" className="text-sm text-red-800">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="btn justify-self-start bg-violet text-creme disabled:opacity-50"
      >
        {pending ? "Enregistrement…" : "Changer le mot de passe"}
      </button>
    </form>
  );
}
