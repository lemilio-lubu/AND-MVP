"use client";

import Link from "next/link";
import { EnvelopeSimple } from "@phosphor-icons/react";

export function UnifiedFooter() {
  return (
    <footer
      id="footer"
      className="mt-16 w-full rounded-t-[40px] md:rounded-t-[60px] bg-[#F5F5F5] text-[#333333]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/images/figma/logo-and-local-ads.png"
                alt="AND Local Ads"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm text-sm font-light leading-relaxed text-[#5A5A5A]">
              Factura local, sin complicaciones. Nacionaliza tus facturas de publicidad digital y
              optimiza tu inversión con total trazabilidad.
            </p>

            {/* Contact Link with Icon */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="mailto:aandrade@and-md.com"
                className="group inline-flex items-center gap-2 rounded-full border border-[#D9D9D9] bg-white px-4 py-2 text-xs font-medium text-[#5A5A5A] transition-all duration-200 hover:border-[#238C22] hover:text-[#238C22]"
              >
                <EnvelopeSimple
                  size={16}
                  weight="duotone"
                  className="text-[#808080] transition-colors group-hover:text-[#238C22]"
                />
                <span>aandrade@and-md.com</span>
              </a>
            </div>
          </div>

          {/* Navegación */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-widest text-[#808080]">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5A5A5A]">
              <li>
                <Link href="/" className="hover:text-[#333333] transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/#calculadora" className="hover:text-[#333333] transition-colors">
                  Calcula tu ahorro
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#333333] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/acerca-de" className="hover:text-[#333333] transition-colors">
                  Acerca de
                </Link>
              </li>
            </ul>
          </div>

          {/* Acceso y Legal */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-widest text-[#808080]">
              Acceso y Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5A5A5A]">
              <li>
                <a
                  href="https://localads-production-6bf1.up.railway.app/"
                  className="hover:text-[#333333] transition-colors"
                >
                  Iniciar sesión
                </a>
              </li>
              <li>
                <Link href="/registro/empresa" className="hover:text-[#333333] transition-colors">
                  Registro de empresas
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidad"
                  className="hover:text-[#333333] transition-colors"
                >
                  Política de Privacidad
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-[#D9D9D9] pt-8 sm:flex-row">
          <p className="text-xs text-[#808080]">
            © 2026 AND Local Ads · ANDMD S.A.S. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#808080]">
              Desarrollado por
            </span>
            <img
              src="/images/Exodo_logo_dark.svg"
              alt="EXODO"
              className="h-8 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
