"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AcercaHero() {
  const prefersReducedMotion = useReducedMotion();
  const [cardFocused, setCardFocused] = useState(false);
  const [sheenKey, setSheenKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const rawLaptopY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const laptopY = useSpring(rawLaptopY, { stiffness: 100, damping: 24, mass: 0.35 });

  const handleCardClick = () => {
    setCardFocused((prev) => !prev);
    setSheenKey((prev) => prev + 1);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-white pt-4 md:pt-10"
    >
      <div className="relative mx-auto max-w-[1440px]">
        {/* Full Laptop Image with Apple optical entrance + subtle scroll parallax */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 28, scale: 0.96, filter: "blur(8px)" }
          }
          animate={{
            opacity: cardFocused ? 0.86 : 1,
            y: 0,
            scale: cardFocused ? 0.99 : 1,
            filter: "blur(0px)",
          }}
          transition={{ duration: 0.95, ease: APPLE_EASE }}
          style={prefersReducedMotion ? undefined : { y: laptopY }}
          className="relative will-change-transform"
        >
          <img
            src="/images/figma/acerca-laptop.png"
            alt="Plataforma AND Local Ads en laptop"
            className="block h-auto w-full object-contain select-none"
          />

          {/* Seamless white fade on all 4 edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-36 bg-gradient-to-b from-white via-white/75 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-36 bg-gradient-to-t from-white via-white/80 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/60 to-transparent"
          />
        </motion.div>

        {/* Right Story Card: Apple entrance + interactive click focus & optical sheen */}
        <div className="px-4 py-8 lg:pointer-events-none lg:absolute lg:top-[8%] lg:right-[6%] lg:p-0">
          <motion.button
            type="button"
            onClick={handleCardClick}
            aria-pressed={cardFocused}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: 28, y: 12, filter: "blur(8px)" }
            }
            animate={{
              opacity: 1,
              x: 0,
              y: cardFocused ? -4 : 0,
              scale: cardFocused ? 1.03 : 1,
              filter: "blur(0px)",
            }}
            whileHover={prefersReducedMotion ? undefined : { scale: cardFocused ? 1.035 : 1.015 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
            transition={{
              duration: 0.85,
              delay: sheenKey === 0 ? 0.35 : 0,
              ease: APPLE_EASE,
            }}
            className={`pointer-events-auto relative overflow-hidden mx-auto block max-w-[440px] cursor-pointer rounded-[30px] border p-7 text-right backdrop-blur-md transition-colors duration-300 focus:outline-none sm:p-8 lg:mx-0 ${
              cardFocused
                ? "border-[#238C22]/70 bg-white/90 shadow-[12px_20px_50px_rgba(35,140,34,0.12)]"
                : "border-black/45 bg-white/45 hover:border-[#333333] hover:bg-white/65"
            }`}
          >
            {/* Optical sheen on entrance & on every click */}
            {!prefersReducedMotion && (
              <motion.span
                key={sheenKey}
                aria-hidden="true"
                initial={{ x: "-130%", opacity: 0 }}
                animate={{ x: "250%", opacity: [0, 0.8, 0] }}
                transition={{
                  duration: 1.15,
                  delay: sheenKey === 0 ? 1.05 : 0,
                  ease: APPLE_EASE,
                }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-black/[0.06] to-transparent skew-x-[-20deg]"
              />
            )}

            <p
              className={`relative z-10 text-lg font-medium leading-[1.2] transition-colors duration-300 sm:text-2xl xl:text-[29px] ${
                cardFocused ? "text-[#333333]" : "text-[#999999]"
              }`}
            >
              AND nació con una idea: transformar la manera en que las empresas hacen publicidad.
              Desde la estrategia y la creatividad hasta la tecnología, construimos soluciones para
              hacer que invertir en marketing digital sea más accesible, inteligente y transparente.
            </p>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
