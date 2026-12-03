import type { Metadata } from "next";
import { connection } from "next/server";
import { requireRole } from "@/lib/auth/dal";

// TEMPORAL: muestra SESSION_SECRET para recuperarlo desde Vercel (variable
// Sensitive). Borrar esta página en cuanto se haya copiado el valor.
export const metadata: Metadata = { title: "Secreto temporal", robots: { index: false } };

export default async function VerSecretoPage() {
  await connection();
  await requireRole("SUPERADMIN");

  const secret = process.env.SESSION_SECRET ?? "(no definido)";

  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">SESSION_SECRET</h1>
      <p className="text-sm text-gray-600">
        Página temporal. Copiá el valor y pedí que se borre.
      </p>
      <pre className="overflow-x-auto rounded border bg-gray-50 p-3 text-sm select-all">{secret}</pre>
    </div>
  );
}
