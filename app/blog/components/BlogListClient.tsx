"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { MagnifyingGlass } from "@phosphor-icons/react";
import type { CmsBlogArticle } from "@/lib/sanity/queries";

const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const BLOG_HEADLINE_WORDS = ["Conoce", "las", "últimas", "noticias", "de", "pauta", "digital"];

export function BlogListClient({ articles }: { articles: CmsBlogArticle[] }) {
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? articles.filter(
        (article) =>
          article.title.toLowerCase().includes(normalized) ||
          article.excerpt.toLowerCase().includes(normalized) ||
          article.category.toLowerCase().includes(normalized),
      )
    : articles;

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      {/* Header + Search */}
      <div className="relative mx-auto max-w-[766px] pt-16 pb-16 text-center md:pt-24 md:pb-24">
        {/* Subtle Apple-style ambient aura behind Blog Hero */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{
              opacity: [0.2, 0.55, 0.2],
              scale: [0.96, 1.04, 0.96],
              x: [-14, 14, -14],
            }}
            transition={{
              duration: 9,
              delay: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute top-1/2 left-1/2 h-[220px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,211,138,0.13)_0%,rgba(204,204,204,0.11)_48%,transparent_72%)] blur-2xl"
          />
        )}

        <h1
          aria-label="Conoce las últimas noticias de pauta digital"
          className="relative z-10 mx-auto max-w-[650px] text-3xl font-medium leading-[1.15] tracking-tight text-[#333333] sm:text-4xl md:text-[48px]"
        >
          {BLOG_HEADLINE_WORDS.map((word, idx) => (
            <motion.span
              key={`${word}-${idx}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 20, filter: "blur(10px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.9,
                delay: 0.1 + idx * 0.09,
                ease: APPLE_EASE,
              }}
              className={`inline-block ${idx === BLOG_HEADLINE_WORDS.length - 1 ? "" : "mr-[0.26em]"}`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Floating Pill Search Bar (Figma #21:228) */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 14, scale: 0.97, filter: "blur(5px)" }
          }
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.85, delay: 0.85, ease: APPLE_EASE }}
          className="relative z-10 overflow-hidden mt-10 flex h-[54px] w-full items-center gap-3 rounded-full bg-white px-6 shadow-[0_6px_11px_3px_rgba(0,0,0,0.1)] transition-all duration-300 focus-within:scale-[1.01] focus-within:ring-2 focus-within:ring-[#8BD38A]/70 focus-within:shadow-[0_10px_24px_rgba(139,211,138,0.22)]"
        >
          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              initial={{ x: "-130%", opacity: 0 }}
              animate={{ x: "260%", opacity: [0, 0.75, 0] }}
              transition={{
                duration: 1.4,
                delay: 1.9,
                repeat: Infinity,
                repeatDelay: 6,
                ease: APPLE_EASE,
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-black/[0.05] to-transparent skew-x-[-20deg]"
            />
          )}
          <MagnifyingGlass size={22} className="relative z-10 shrink-0 text-[#808080]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="buscar por tema"
            aria-label="Buscar artículos por tema"
            className="relative z-10 w-full bg-transparent text-base sm:text-xl font-light text-[#333333] placeholder:text-black/45 outline-none"
          />
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.15, ease: APPLE_EASE }}
          className="relative z-10 mt-6 text-sm sm:text-base font-light text-[#333333]/80"
        >
          organizado por últimos articulos
        </motion.p>
      </div>

      {/* Article Cards Stack (Figma #21:231, #21:235, #21:236) */}
      <div className="mx-auto max-w-[1240px] space-y-5">
        {filtered.length > 0 ? (
          filtered.map((article, idx) => (
            <motion.div
              key={article.slug}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, delay: Math.min(idx * 0.08, 0.24), ease: APPLE_EASE }}
            >
              <Link
                href={`/blog/${article.slug}`}
                className="group flex flex-col gap-6 rounded-[36px] md:rounded-[60px] border border-black/45 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#238C22] hover:shadow-[11px_16px_46px_5px_rgba(0,0,0,0.08)] sm:p-9 md:flex-row md:items-center md:gap-12"
              >
              {/* Thumbnail Placeholder / Cover Image (Figma #21:242) */}
              <div className="relative overflow-hidden flex h-[200px] w-full shrink-0 flex-col justify-between rounded-[30px] border border-[#5A5A5A] bg-[#F5F5F5]/70 p-6 md:h-[260px] md:w-[304px]">
                {article.coverImageUrl && (
                  <img
                    src={article.coverImageUrl}
                    alt={article.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <span className="relative z-10 inline-flex w-fit rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-[#238C22] border border-[#238C22]/25">
                  {article.category}
                </span>
                <div className="relative z-10 inline-flex w-fit rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-mono text-[#5A5A5A]">
                  {article.publishedAt} · {article.readingTimeMinutes} min
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl sm:text-4xl md:text-[44px] font-medium leading-[1.08] tracking-tight text-[#808080] transition-colors group-hover:text-[#333333]">
                  {article.title}
                </h2>
                <p className="mt-5 max-w-2xl text-sm sm:text-base font-normal leading-relaxed text-[#808080]">
                  {article.excerpt}
                </p>
                <span className="mt-6 inline-block text-sm font-medium text-[#238C22] opacity-80 group-hover:opacity-100">
                  Leer artículo →
                </span>
              </div>
              </Link>
            </motion.div>
          ))
        ) : (
          <div className="rounded-[40px] border border-[#D9D9D9] bg-[#F5F5F5]/50 py-16 text-center">
            <p className="text-base text-[#5A5A5A]">
              No encontramos artículos para “{query}”. Prueba con otro tema.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
