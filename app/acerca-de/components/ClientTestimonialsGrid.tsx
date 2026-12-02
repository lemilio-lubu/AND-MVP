"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { X } from "@phosphor-icons/react";
import { DEFAULT_TESTIMONIALS, type CmsTestimonial } from "@/lib/sanity/queries";

const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ClientTestimonialsGrid({
  testimonials = DEFAULT_TESTIMONIALS,
}: {
  testimonials?: CmsTestimonial[];
}) {
  const safeTestimonials = testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS;
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <LayoutGroup>
      <motion.div
        layout
        className="mx-auto grid max-w-[1080px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start"
      >
        {safeTestimonials.map((card) => {
          const isSelected = selectedId === card.id;
          const isDimmed = selectedId !== null && !isSelected;

          return (
            <motion.button
              key={card.id}
              type="button"
              layout
              onClick={() => setSelectedId(isSelected ? null : card.id)}
              transition={{ duration: 0.45, ease: APPLE_EASE }}
              className={`group relative w-full text-left rounded-[36px] bg-white transition-shadow duration-300 focus:outline-none ${
                isSelected
                  ? "sm:col-span-2 lg:col-span-2 p-8 border border-[#8BD38A] shadow-[11px_16px_46px_5px_rgba(0,0,0,0.12)]"
                  : isDimmed
                    ? "p-5 min-h-[126px] border border-transparent opacity-65 scale-[0.96] shadow-[5px_8px_22px_2px_rgba(0,0,0,0.07)] hover:opacity-100 hover:scale-[0.99]"
                    : "p-6 min-h-[180px] border border-transparent shadow-[7px_10px_30px_3px_rgba(0,0,0,0.1)] hover:-translate-y-0.5 hover:shadow-[10px_14px_36px_4px_rgba(0,0,0,0.12)]"
              }`}
            >
              {/* Header row */}
              <motion.div layout="position" className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className={`shrink-0 overflow-hidden rounded-full bg-[#D9D9D9] transition-all duration-300 ${
                      isSelected ? "h-14 w-14" : isDimmed ? "h-10 w-10" : "h-12 w-12"
                    }`}
                  >
                    {card.avatarUrl && (
                      <img
                        src={card.avatarUrl}
                        alt={card.company}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3
                      className={`truncate font-medium transition-colors ${
                        isSelected
                          ? "text-xl sm:text-2xl text-[#333333]"
                          : isDimmed
                            ? "text-base text-[#949494] group-hover:text-[#333333]"
                            : "text-lg text-[#949494] group-hover:text-[#333333]"
                      }`}
                    >
                      {card.company}
                    </h3>
                    <p
                      className={`mt-0.5 font-light text-[#333333] ${
                        isSelected ? "text-sm" : "text-xs"
                      }`}
                    >
                      {card.tenure}
                    </p>
                  </div>
                </div>

                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] text-[#808080] group-hover:text-[#333333] transition-colors"
                  >
                    <X size={16} />
                  </span>
                )}
              </motion.div>

              {/* Expanded Quote */}
              <AnimatePresence initial={false}>
                {isSelected && (
                  <motion.div
                    key="quote"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3, delay: 0.1, ease: APPLE_EASE }}
                    className="mt-6 border-t border-[#F2F1F1] pt-5"
                  >
                    <p className="text-base sm:text-lg font-light leading-relaxed text-[#5A5A5A]">
                      “{card.quote}”
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </motion.div>
    </LayoutGroup>
  );
}
