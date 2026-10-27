import type { Metadata } from "next";
import Link from "next/link";
import policyPages from "./policy-pages.json";

const policyUrl = "/politica-de-privacidad.pdf";

export const metadata: Metadata = {
  title: "Política de Privacidad | AND Marketing Digital",
  description: "Política de protección, privacidad y tratamiento de datos de ANDMD S.A.S.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-10 text-slate-900 dark:bg-[#0E1111] dark:text-white sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
          Volver al inicio
        </Link>
        <h1 className="mt-8 text-3xl font-bold sm:text-4xl">Política de Privacidad</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Política de Protección, Privacidad y Tratamiento de Datos de ANDMD S.A.S.
        </p>
        <p className="mt-6 text-sm">
          <a href={policyUrl} className="font-semibold text-emerald-700 underline dark:text-emerald-400">
            Abrir o descargar el documento completo (PDF)
          </a>
        </p>
        <article className="mt-8 space-y-8 rounded-xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:p-8">
          {policyPages.map((page, index) => (
            <section key={index} aria-label={`Página ${index + 1} de ${policyPages.length}`} className="whitespace-pre-line border-b border-slate-200 pb-8 last:border-b-0 last:pb-0 dark:border-slate-700">
              {page}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
