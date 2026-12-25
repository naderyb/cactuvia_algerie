"use server";
import { revalidatePath } from "next/cache";
import { createOrder, type OrderInput } from "@/lib/orders";

export async function placeOrder(input: OrderInput) {
  const result = await createOrder(input);
  if (result.ok) revalidatePath("/", "layout"); // le stock affiché a changé
  return result;
}
