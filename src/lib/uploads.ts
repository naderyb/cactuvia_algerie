import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { Picture } from "@/db/schema";

export const UPLOADS = path.join(process.cwd(), "uploads");
const MAX = 4 * 1024 * 1024;

/** Vérifie que c’est une vraie image, la réencode en WebP (métadonnées EXIF/GPS supprimées). */
export async function saveImage(file: File, name: string): Promise<Picture> {
  if (file.size > MAX) throw new Error("Image trop lourde (4 Mo maximum).");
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

  const filename = `${name}-${randomUUID().slice(0, 8)}.webp`;
  await mkdir(UPLOADS, { recursive: true });
  await writeFile(path.join(UPLOADS, filename), data);
  return { src: `/media/${filename}`, w: info.width, h: info.height };
}
