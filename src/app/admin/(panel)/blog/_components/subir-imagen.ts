/** Sube una imagen del blog por la misma ruta que las de productos y devuelve su URL pública. */
export async function subirImagenBlog(archivo: File): Promise<string> {
  const datos = new FormData();
  datos.append("file", archivo);
  datos.append("carpeta", "blog");
  const res = await fetch("/admin/api/upload", { method: "POST", body: datos });
  const cuerpo = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!res.ok || !cuerpo.url) throw new Error(cuerpo.error ?? "No se pudo subir la imagen.");
  return cuerpo.url;
}

export const TIPOS_IMAGEN = "image/jpeg,image/png,image/webp,image/avif";
