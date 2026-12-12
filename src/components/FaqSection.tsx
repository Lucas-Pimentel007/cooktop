import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { CONFIG } from '../config';
import { getFaqItems } from '../data/salesContent';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqItems = getFaqItems(CONFIG.garantiaDias);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqItems.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className="rounded-xl bg-white text-[#10243D] shadow-sm overflow-hidden transition-shadow duration-150"
          >
            <button
              type="button"
              onClick={() => toggleItem(index)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${index}`}
              id={`faq-trigger-${index}`}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1A3654]"
            >
              <span className="text-sm sm:text-base font-bold text-[#10243D] leading-snug">
                {item.question}
              </span>
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#10243D]"
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-5 w-5 stroke-[2.5]" />
                ) : (
                  <Plus className="h-5 w-5 stroke-[2.5]" />
                )}
              </span>
            </button>

            <div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-trigger-${index}`}
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-slate-100 px-5 pb-5 pt-3 sm:px-6 sm:pb-6 space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#667085]">
                  {item.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
