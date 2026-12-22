"use client";
import { useSyncExternalStore } from "react";

// A 40-line store instead of a Context/Redux/Zustand: components subscribe with
// useSyncExternalStore and only re-render when the cart actually changes.
// Persistence: localStorage, cart content only (no personal data → nothing under law 18-07 here).

export type Line = {
  slug: string;
  nom: string;
  prix: number;
  contenance: string;
  stock: number;
  image: string;
};
export type Item = Line & { qty: number };

const KEY = "cactuvia:cart:v2";
let items: Item[] = [];
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    items = JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    items = [];
  }
}

function commit(next: Item[]) {
  items = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {}
  subs.forEach((f) => f());
}

export const cart = {
  add(line: Line, qty = 1) {
    load();
    const max = line.stock;
    const found = items.find((i) => i.slug === line.slug);
    commit(
      found
        ? items.map((i) =>
            i.slug === line.slug
              ? { ...i, qty: Math.min(max, i.qty + qty) }
              : i,
          )
        : [...items, { ...line, qty: Math.min(max, qty) }],
    );
    window.dispatchEvent(new CustomEvent("cart:add", { detail: line.slug }));
  },
  set(slug: string, qty: number) {
    commit(
      qty <= 0
        ? items.filter((i) => i.slug !== slug)
        : items.map((i) =>
            i.slug === slug ? { ...i, qty: Math.min(i.stock, qty) } : i,
          ),
    );
  },
  clear: () => commit([]),

  /** Aligne le panier sur les prix et stocks actuels ; retire ce qui n’est plus vendu. */
  sync(fresh: { slug: string; prix: number; stock: number }[]) {
    commit(
      items.flatMap((i) => {
        const f = fresh.find((x) => x.slug === i.slug);
        return f && f.stock > 0
          ? [
              {
                ...i,
                prix: f.prix,
                stock: f.stock,
                qty: Math.min(i.qty, f.stock),
              },
            ]
          : [];
      }),
    );
  },
};

const EMPTY: Item[] = [];
function subscribe(f: () => void) {
  subs.add(f);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      f();
    }
  };
  window.addEventListener("storage", onStorage); // sync between tabs
  return () => {
    subs.delete(f);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  return useSyncExternalStore(
    subscribe,
    () => (load(), items),
    () => EMPTY,
  );
}

export const count = (list: Item[]) => list.reduce((n, i) => n + i.qty, 0);
export const total = (list: Item[]) => list.reduce((n, i) => n + i.qty * i.prix, 0);

