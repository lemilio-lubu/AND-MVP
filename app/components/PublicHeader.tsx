"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react";

const NAV_LINKS = [
  { href: "/blog", label: "blog", match: (p: string) => p.startsWith("/blog") },
  { href: "/#calculadora", label: "calcula tu ahorro", match: () => false },
  { href: "/acerca-de", label: "acerca de", match: (p: string) => p.startsWith("/acerca-de") },
];

export function PublicHeader() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 md:h-24 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0" aria-label="AND Local Ads - Inicio">
          <img
            src="/images/figma/logo-and-local-ads.png"
            alt="AND Local Ads"
            className="h-7 md:h-[34px] w-auto object-contain opacity-75 hover:opacity-100 transition-opacity"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-12 lg:gap-16" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => {
            const isActive = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] font-medium text-[#333333] transition-opacity duration-200 ${
                  isActive ? "opacity-100" : "opacity-50 hover:opacity-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Login Pill */}
        <div className="hidden md:flex items-center">
          <a
            href="https://localads-production-6bf1.up.railway.app/"
            className="inline-flex h-[26px] w-[122px] items-center justify-center rounded-full border border-black/50 text-[15px] font-medium text-black/50 transition-all duration-200 hover:border-[#333333] hover:text-[#333333]"
          >
            log in
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-[#333333] hover:bg-[#F5F5F5] transition-colors"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <List size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#F2F1F1] bg-white px-6 py-5 shadow-lg">
          <nav className="flex flex-col gap-4" aria-label="Navegación móvil">
            {NAV_LINKS.map((item) => {
              const isActive = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-base font-medium text-[#333333] ${
                    isActive ? "opacity-100" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href="https://localads-production-6bf1.up.railway.app/"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-full border border-black/50 text-[15px] font-medium text-[#333333]"
            >
              log in
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
