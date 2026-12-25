"use client";
import { startTransition, useActionState } from "react";
import {
  saveRates,
  type RatesState,
} from "@/app/(admin)/admin/(panel)/livraison/actions";
import { wilayas } from "@/data/wilayas";

type Rate = { domicile: number | null; bureau: number | null };

const input = "w-28 border border-violet/20 bg-creme px-3 py-2";

export default function RatesForm({ rates }: { rates: Record<number, Rate> }) {
  const [state, run, pending] = useActionState<RatesState, FormData>(
    saveRates,
    {},
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => run(data));
      }}
    >
      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-xl text-left text-sm">
          <thead>
            <tr className="eyebrow border-b-2 border-violet text-violet/70">
              <th className="py-3">Wilaya</th>
              <th>À domicile (DA)</th>
              <th>Au bureau (DA)</th>
            </tr>
          </thead>
          <tbody>
            {wilayas.map((name, i) => (
              <tr key={name} className="border-b border-violet/10">
                <td className="py-2">
                  {String(i + 1).padStart(2, "0")} · {name}
                </td>
                <td>
                  <input
                    name={`d${i + 1}`}
                    type="number"
                    min={0}
                    defaultValue={rates[i + 1]?.domicile ?? ""}
                    aria-label={`${name}, à domicile`}
                    className={input}
                  />
                </td>
                <td>
                  <input
                    name={`b${i + 1}`}
                    type="number"
                    min={0}
                    defaultValue={rates[i + 1]?.bureau ?? ""}
                    aria-label={`${name}, au bureau`}
                    className={input}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="sticky bottom-0 mt-6 flex items-center gap-6 border-t border-violet/15 bg-creme py-5">
        <button
          type="submit"
          disabled={pending}
          className="btn bg-violet text-creme"
        >
          {pending ? "Enregistrement…" : "Enregistrer les tarifs"}
        </button>
        {state.error && (
          <p role="alert" className="text-sm">
            {state.error}
          </p>
        )}
        {state.saved && !pending && (
          <p role="status" className="text-sm">
            Tarifs enregistrés.
          </p>
        )}
      </div>
    </form>
  );
}
