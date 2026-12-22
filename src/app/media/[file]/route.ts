import { readFile } from "node:fs/promises";
import path from "node:path";
import { UPLOADS } from "@/lib/uploads";

// Les fichiers ajoutés dans public/ après le build ne sont pas servis : d’où cette route.
export async function GET(
  _: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  if (!/^[a-z0-9-]+\.webp$/.test(file))
    return new Response(null, { status: 404 });
  const data = await readFile(path.join(UPLOADS, file)).catch(() => null);
  if (!data) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
