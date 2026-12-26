import "server-only";
import { put } from "@vercel/blob";
import sharp from "sharp";
import type { Picture } from "@/db/schema";

// Vercel limite le corps d’une requête à 4,5 Mo : 3 images de 1,4 Mo maximum par enregistrement.
const MAX = 1.4 * 1024 * 1024;

/** Vérifie que c’est une vraie image, la réencode en WebP (métadonnées EXIF/GPS supprimées). */
export async function saveImage(file: File, name: string): Promise<Picture> {
  if (file.size > MAX)
    throw new Error(
      "Image trop lourde (1,4 Mo maximum). Réduisez-la ou enregistrez-la en WebP.",
    );
  const input = sharp(Buffer.from(await file.arrayBuffer()), {
    limitInputPixels: 40_000_000,
  });
  const { format } = await input
    .metadata()
    .catch(() => ({ format: undefined }));
  if (!format || !["jpeg", "png", "webp"].includes(format))
    throw new Error("Format accepté : JPG, PNG ou WebP.");

  const { data, info } = await input
    .rotate()
    .resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 85 })
    .toBuffer({ resolveWithObject: true });

  const blob = await put(`produits/${name}.webp`, data, {
    access: "public",
    contentType: "image/webp",
    addRandomSuffix: true,
  });
  return { src: blob.url, w: info.width, h: info.height };
}
