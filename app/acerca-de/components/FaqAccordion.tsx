"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { DEFAULT_FAQS, type CmsFaq } from "@/lib/sanity/queries";

export function FaqAccordion({ items = DEFAULT_FAQS }: { items?: CmsFaq[] }) {
  const safeItems = items.length > 0 ? items : DEFAULT_FAQS;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[1200px]">
      {safeItems.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="border-t border-[#E6E6E6] last:border-b">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors"
            >
              <span
                className={`text-xl sm:text-2xl md:text-[32px] font-medium leading-snug transition-colors ${
                  isOpen ? "text-[#333333]" : "text-[#333333]/60 hover:text-[#333333]"
                }`}
              >
                {item.question}
              </span>
              <CaretDown
                size={24}
                className={`shrink-0 text-[#808080] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#238C22]" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-6 pr-8 text-sm sm:text-base font-light leading-relaxed text-[#5A5A5A]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
