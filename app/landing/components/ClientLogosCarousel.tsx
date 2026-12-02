"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import {
  DEFAULT_CLIENT_LOGOS,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
  type CmsClientLogo,
  type CmsTestimonial,
} from "@/lib/sanity/queries";

const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ClientLogosCarouselProps {
  logos?: CmsClientLogo[];
  testimonials?: CmsTestimonial[];
  totalSavingsAmount?: number;
  activeClientsLabel?: string;
}

export function ClientLogosCarousel({
  logos = DEFAULT_CLIENT_LOGOS,
  testimonials = DEFAULT_TESTIMONIALS,
  totalSavingsAmount = DEFAULT_SITE_SETTINGS.totalSavingsAmount,
  activeClientsLabel = DEFAULT_SITE_SETTINGS.activeClientsLabel,
}: ClientLogosCarouselProps) {
  const safeLogos = logos.length > 0 ? logos : DEFAULT_CLIENT_LOGOS;
  const safeTestimonials = testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS;

  const [activeLogo, setActiveLogo] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    if (isPaused || safeLogos.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveLogo((prev) => (prev + 1) % safeLogos.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [isPaused, safeLogos.length]);

  const goToLogo = (nextIdx: number, dir: number) => {
    setDirection(dir);
    setActiveLogo(nextIdx);
  };

  const prevLogoIndex = (activeLogo - 1 + safeLogos.length) % safeLogos.length;
  const nextLogoIndex = (activeLogo + 1) % safeLogos.length;
  const currentTestimonial = safeTestimonials[activeTestimonial % safeTestimonials.length];

  const logoSlideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 55 : -55,
      opacity: 0,
      scale: 0.92,
      filter: "blur(4px)",
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -55 : 55,
      opacity: 0,
      scale: 0.92,
      filter: "blur(4px)",
    }),
  };

  return (
    <div className="w-full bg-white text-[#333333]">
      {/* 1. Empresas que confían (Figma #9:25) */}
      <section className="mx-auto max-w-[1280px] px-4 pt-24 pb-16 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-[48px] font-medium tracking-tight text-[#333333]">
            empresas que confian
          </h2>
          <p className="mt-2 text-base sm:text-[20px] font-light text-[#333333]/80">
            {activeClientsLabel}
          </p>
        </div>

        {/* 3-Capsule Dynamic Sliding Showcase */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex items-center justify-center gap-4 md:gap-8"
        >
          {/* Left Side Capsule */}
          <button
            type="button"
            onClick={() => goToLogo(prevLogoIndex, -1)}
            aria-label="Cliente anterior"
            className="hidden sm:flex relative overflow-hidden h-[98px] w-[220px] md:w-[310px] items-center justify-center rounded-[60px] bg-[#E8E8E8] border border-[#DCDCDC] px-8 transition-all duration-300 hover:bg-[#DFDFDF] hover:scale-[1.03]"
          >
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.img
                key={`prev-${prevLogoIndex}`}
                custom={direction}
                variants={logoSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.52, ease: APPLE_EASE }}
                src={safeLogos[prevLogoIndex].src}
                alt={safeLogos[prevLogoIndex].name}
                className="max-h-12 max-w-[80%] object-contain brightness-0 opacity-65 transition-opacity hover:opacity-95"
              />
            </AnimatePresence>
          </button>

          {/* Center Featured Capsule */}
          <div className="relative overflow-hidden flex h-[140px] sm:h-[170px] w-full max-w-[576px] items-center justify-center rounded-[45px] md:rounded-[60px] bg-[#E2E2E2] border border-[#D4D4D4] px-10 transition-all duration-300 hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] hover:scale-[1.015]">
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.img
                key={`active-${activeLogo}`}
                custom={direction}
                variants={logoSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: APPLE_EASE }}
                src={safeLogos[activeLogo].src}
                alt={safeLogos[activeLogo].name}
                className="max-h-20 sm:max-h-24 max-w-[82%] object-contain brightness-0 opacity-100"
              />
            </AnimatePresence>
          </div>

          {/* Right Side Capsule */}
          <button
            type="button"
            onClick={() => goToLogo(nextLogoIndex, 1)}
            aria-label="Siguiente cliente"
            className="hidden sm:flex relative overflow-hidden h-[98px] w-[220px] md:w-[310px] items-center justify-center rounded-[60px] bg-[#E8E8E8] border border-[#DCDCDC] px-8 transition-all duration-300 hover:bg-[#DFDFDF] hover:scale-[1.03]"
          >
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.img
                key={`next-${nextLogoIndex}`}
                custom={direction}
                variants={logoSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.52, ease: APPLE_EASE }}
                src={safeLogos[nextLogoIndex].src}
                alt={safeLogos[nextLogoIndex].name}
                className="max-h-12 max-w-[80%] object-contain brightness-0 opacity-65 transition-opacity hover:opacity-95"
              />
            </AnimatePresence>
          </button>
        </div>

        {/* Subtle interactive dots for all viewports */}
        <div className="mt-7 flex justify-center gap-2">
          {safeLogos.map((logo, idx) => (
            <button
              key={logo.id}
              type="button"
              aria-label={logo.name}
              onClick={() => goToLogo(idx, idx >= activeLogo ? 1 : -1)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeLogo ? "w-7 bg-[#333333]" : "w-1.5 bg-[#D9D9D9] hover:bg-[#949494]"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="mx-auto max-w-[1256px] px-4 sm:px-6">
        <div className="h-px w-full bg-[#D9D9D9]" />
      </div>

      {/* 2. Testimonios (Figma #21:2 + #21:4) */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 md:py-24 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl sm:text-4xl md:text-[48px] font-medium tracking-tight text-[#333333]">
          testimonios
        </h2>

        <div className="mx-auto max-w-[1240px] rounded-[36px] md:rounded-[60px] bg-white p-8 shadow-[11px_16px_46px_5px_rgba(0,0,0,0.1)] sm:p-12 md:p-16">
          <div className="flex flex-col justify-between min-h-[260px] md:min-h-[360px]">
            <div className="flex items-center gap-5">
              <div className="h-14 w-14 sm:h-[71px] sm:w-[71px] shrink-0 overflow-hidden rounded-full bg-[#D9D9D9]">
                {currentTestimonial.avatarUrl && (
                  <img
                    src={currentTestimonial.avatarUrl}
                    alt={currentTestimonial.company}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div>
                <h3 className="text-xl sm:text-[32px] font-medium leading-tight text-[#949494]">
                  {currentTestimonial.company}
                </h3>
                <p className="mt-1 text-sm sm:text-[20px] font-light text-[#333333]">
                  {currentTestimonial.tenure}
                </p>
              </div>
            </div>

            <p className="mt-10 max-w-4xl text-lg sm:text-2xl font-light leading-relaxed text-[#5A5A5A]">
              “{currentTestimonial.quote}”
            </p>

            {/* Testimonial controls */}
            <div className="mt-10 flex items-center justify-between">
              <div className="flex gap-2">
                {safeTestimonials.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`Ver testimonio de ${t.company}`}
                    onClick={() => setActiveTestimonial(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === activeTestimonial ? "w-8 bg-[#8BD38A]" : "w-2 bg-[#D9D9D9]"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Testimonio anterior"
                  onClick={() =>
                    setActiveTestimonial(
                      (prev) => (prev - 1 + safeTestimonials.length) % safeTestimonials.length,
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D9D9D9] text-[#5A5A5A] hover:border-[#333333] hover:text-[#333333] transition-colors"
                >
                  <CaretLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Siguiente testimonio"
                  onClick={() =>
                    setActiveTestimonial((prev) => (prev + 1) % safeTestimonials.length)
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D9D9D9] text-[#5A5A5A] hover:border-[#333333] hover:text-[#333333] transition-colors"
                >
                  <CaretRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="mx-auto max-w-[1256px] px-4 sm:px-6">
        <div className="h-px w-full bg-[#D9D9D9]" />
      </div>

      {/* 3. Dólares que hemos ayudado a ahorrar (Figma #21:14 + #21:13) */}
      <SavingsCounterSection targetAmount={totalSavingsAmount} />
    </div>
  );
}

function SavingsCounterSection({ targetAmount }: { targetAmount: number }) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? targetAmount : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplayValue(targetAmount);
      return;
    }

    const durationMs = 1800;
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Apple-like ease-out quart: fast roll at start, silky deceleration into exact target
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(Math.round(eased * targetAmount));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(targetAmount);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion, targetAmount]);

  const formatted = `$${displayValue.toLocaleString("de-DE")}`;

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[1200px] px-4 py-20 md:py-28 text-center sm:px-6"
    >
      <h2 className="text-2xl sm:text-4xl md:text-[48px] font-medium tracking-tight text-[#333333]">
        dolares que hemos ayudado a ahorrar
      </h2>
      <p className="mt-4 text-5xl sm:text-7xl md:text-[108px] lg:text-[128px] font-medium leading-none tracking-tight text-[#333333] tabular-nums">
        {formatted}
      </p>
    </section>
  );
}
