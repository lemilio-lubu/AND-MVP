"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import { PartnersStrip } from "@/app/components/PartnersStrip";

const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HERO_PART_1 = ["Tu", "publicidad."];
const HERO_PART_2 = ["Sin", "las", "reglas", "de", "siempre."];

const FEATURE_CARDS = [
  {
    title: "factura local",
    description: "Tu inversión publicitaria con facturación local",
    icon: "/images/figma/icon-factura-local.svg",
  },
  {
    title: "Recargas",
    description: "Gestiona y recarga tu presupuesto desde la app",
    icon: "/images/figma/icon-recargas.svg",
  },
  {
    title: "Control total",
    description: "Conoce exactamente cuánto estás invirtiendo.",
    icon: "/images/figma/icon-control-total.svg",
  },
  {
    title: "Historial de facturas",
    description:
      "Consulta tus documentos y movimientos para tener mayor trazabilidad de tu inversión.",
    icon: "/images/figma/icon-historial.svg",
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const showcaseRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"],
  });

  const rawPhoneY = useTransform(scrollYProgress, [0, 0.52, 1], [230, 0, -30]);
  const rawPhoneOpacity = useTransform(scrollYProgress, [0.02, 0.42], [0.15, 1]);
  const rawPhoneScale = useTransform(scrollYProgress, [0, 0.52], [0.93, 1]);

  const phoneY = useSpring(rawPhoneY, {
    stiffness: 100,
    damping: 22,
    mass: 0.35,
  });
  const phoneOpacity = useSpring(rawPhoneOpacity, {
    stiffness: 120,
    damping: 26,
    mass: 0.3,
  });
  const phoneScale = useSpring(rawPhoneScale, {
    stiffness: 100,
    damping: 24,
    mass: 0.35,
  });

  const scrollToCalculator = () => {
    document.getElementById("calculadora")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_38%,#F1F1F1_82%,#FFFFFF_100%)] text-[#333333]"
    >
      {/* Hero Headline + CTA */}
      <div className="relative mx-auto max-w-[1200px] px-4 pt-24 pb-24 text-center sm:px-6 md:pt-44 md:pb-36 lg:px-8">
        {/* Subtle Apple-style ambient living aura behind Hero */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{
              opacity: [0.25, 0.65, 0.25],
              scale: [0.96, 1.05, 0.96],
              x: [-18, 18, -18],
            }}
            transition={{
              duration: 9,
              delay: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute top-1/2 left-1/2 -z-0 h-[260px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,211,138,0.14)_0%,rgba(204,204,204,0.12)_45%,transparent_72%)] blur-2xl"
          />
        )}

        <div className="relative z-10 inline-flex max-w-full flex-col items-center md:items-end">
          <motion.h1
            aria-label="Tu publicidad. Sin las reglas de siempre."
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -2.5, 0],
                  }
            }
            transition={{
              duration: 6.5,
              delay: 2.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-center text-3xl font-medium tracking-[-0.015em] text-[#333333] sm:text-4xl md:whitespace-nowrap md:text-[44px] lg:text-[48px] leading-[1.15]"
          >
            {HERO_PART_1.map((word, idx) => (
              <motion.span
                key={`p1-${idx}`}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 22, filter: "blur(10px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 1.05,
                  delay: 0.15 + idx * 0.15,
                  ease: APPLE_EASE,
                }}
                className="inline-block mr-[0.26em]"
              >
                {word}
              </motion.span>
            ))}
            {HERO_PART_2.map((word, idx) => (
              <motion.span
                key={`p2-${idx}`}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 22, filter: "blur(10px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 1.05,
                  delay: 0.65 + idx * 0.11,
                  ease: APPLE_EASE,
                }}
                className={`inline-block ${idx === HERO_PART_2.length - 1 ? "" : "mr-[0.26em]"}`}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <div className="mt-2.5 flex w-full justify-center md:justify-end">
            <motion.button
              type="button"
              onClick={scrollToCalculator}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12, scaleX: 0.92, filter: "blur(5px)" }
              }
              animate={{ opacity: 1, y: 0, scaleX: 1, filter: "blur(0px)" }}
              transition={{
                duration: 0.95,
                delay: 1.35,
                ease: APPLE_EASE,
              }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              style={{ transformOrigin: "right center" }}
              className="group relative overflow-hidden inline-flex h-[40px] w-full max-w-[405px] items-center justify-end gap-3 rounded-full border border-[#888888] bg-white/75 px-6 text-lg font-medium text-black/50 transition-colors duration-300 hover:border-[#333333] hover:bg-white hover:text-[#333333] sm:text-[23px]"
            >
              {/* Periodic subtle Apple-style optical sheen */}
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: "-130%", opacity: 0 }}
                  animate={{ x: "260%", opacity: [0, 0.85, 0] }}
                  transition={{
                    duration: 1.4,
                    delay: 2.3,
                    repeat: Infinity,
                    repeatDelay: 5.5,
                    ease: APPLE_EASE,
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-black/[0.08] to-transparent skew-x-[-20deg]"
                />
              )}
              <span className="relative z-10">calcula tu ahorro</span>
              <motion.span
                className="relative z-10 inline-flex items-center"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: [0, 3, 0],
                        y: [0, -3, 0],
                      }
                }
                transition={{
                  duration: 0.9,
                  delay: 2.5,
                  repeat: Infinity,
                  repeatDelay: 6,
                  ease: APPLE_EASE,
                }}
              >
                <ArrowUpRight
                  size={18}
                  weight="bold"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </motion.span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Partners Strip */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.75, ease: APPLE_EASE }}
      >
        <PartnersStrip className="pb-12 md:pb-16" />
      </motion.div>

      {/* App Showcase: "tu inversión publicitaria, bajo control" */}
      <div ref={showcaseRef} className="mx-auto max-w-[1200px] px-4 pt-4 pb-0 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: iPhone Mockup (pronounced Apple-style scroll emergence) */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: phoneY, opacity: phoneOpacity, scale: phoneScale }
            }
            className="order-2 flex justify-center will-change-transform lg:order-1 lg:col-span-5 lg:justify-center"
          >
            <img
              src="/images/figma/iphone-mockup.png"
              alt="AND Local Ads Flex en móvil"
              className="w-[290px] sm:w-[350px] lg:w-[400px] h-auto object-contain select-none -mb-20 sm:-mb-28 lg:-mb-40"
            />
          </motion.div>

          {/* Right: Heading + 2x2 Feature Cards (exact 293x176 Figma proportions) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="order-1 pb-6 lg:order-2 lg:col-span-7 lg:pt-2 lg:pb-16"
          >
            <div className="mx-auto max-w-[606px] lg:ml-auto lg:mr-0">
              <h2 className="mb-6 text-center text-3xl font-medium leading-[1.04] tracking-tight text-[#808080] sm:text-4xl md:text-[48px] lg:text-right">
                tu inversión publicitaria,
                <br />
                bajo control
              </h2>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {FEATURE_CARDS.map((card, idx) => (
                  <div
                    key={card.title}
                    className="group flex min-h-[176px] flex-col justify-between rounded-[30px] border border-[#5A5A5A] bg-white/40 px-6 py-4 text-right transition-all duration-200 hover:border-[#238C22] hover:bg-white/80 hover:shadow-md"
                  >
                    <div className="flex justify-end">
                      <img
                        src={card.icon}
                        alt={card.title}
                        className="h-11 w-auto object-contain opacity-85 transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-3">
                      <h3
                        className={`${
                          idx === 3 ? "text-[22px] lg:text-[24px]" : "text-[26px] lg:text-[30px]"
                        } font-medium leading-tight text-[#808080] group-hover:text-[#333333] transition-colors`}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={`mt-1 ${
                          idx === 3 ? "text-[13px]" : "text-[14px]"
                        } font-medium leading-snug text-[#808080]`}
                      >
                        {card.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
