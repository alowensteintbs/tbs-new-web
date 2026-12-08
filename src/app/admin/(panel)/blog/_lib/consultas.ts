import { db } from "@/lib/db";
import type { OpcionCategoria } from "../_components/formulario-entrada";

export function getOpcionesCategoria(): Promise<OpcionCategoria[]> {
  return db.blogCategory.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } });
}
