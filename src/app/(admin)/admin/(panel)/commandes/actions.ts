"use server";
import { and, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { orderItems, orders, products } from "@/db/schema";
import { isStatus, NEXT } from "@/lib/order-status";
import { requireUser } from "@/lib/session";

export async function changeStatus(id: number, next: string) {
  await requireUser();
  if (!isStatus(next)) return;

  await db.transaction(async (tx) => {
    const [order] = await tx
      .select({ status: orders.status })
      .from(orders)
      .where(eq(orders.id, id));
    if (!order || !isStatus(order.status) || !NEXT[order.status].includes(next))
      return;

    // Le statut actuel fait partie de la condition : deux clics ne passent pas deux fois.
    const [moved] = await tx
      .update(orders)
      .set({ status: next })
      .where(and(eq(orders.id, id), eq(orders.status, order.status)))
      .returning({ id: orders.id });
    if (!moved) return;

    // Annuler avant l’expédition remet les produits en stock.
    if (next === "annulee") {
      for (const item of await tx
        .select()
        .from(orderItems)
        .where(eq(orderItems.orderId, id))) {
        if (item.productId)
          await tx
            .update(products)
            .set({ stock: sql`${products.stock} + ${item.qty}` })
            .where(eq(products.id, item.productId));
      }
    }
  });

  revalidatePath("/admin", "layout");
  revalidatePath("/", "layout"); // le stock affiché dans la boutique a pu changer
}
