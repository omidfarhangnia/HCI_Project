"use client";

import { useState } from "react";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import { landingData } from "@/data/landing/data";

const { faqSection } = landingData;

export default function Faq() {
  const [openItemId, setOpenItemId] = useState<string | null>(
    faqSection.items[0]?.id ?? null
  );

  const toggleItem = (itemId: string) => {
    setOpenItemId((currentItemId) =>
      currentItemId === itemId ? null : itemId
    );
  };

  return (
    <section
      className="border-b border-slate-200 bg-white py-16 sm:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto w-[min(100%-32px,900px)] sm:w-[min(100%-40px,900px)]">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2
            id="faq-heading"
            className="text-2xl font-extrabold text-slate-900 sm:text-3xl"
          >
            {faqSection.title}
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            {faqSection.subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {faqSection.items.map((item) => {
            const isOpen = openItemId === item.id;
            const buttonId = `${item.id}-button`;
            const panelId = `${item.id}-panel`;

            return (
              <article
                key={item.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-200 ${
                  isOpen
                    ? "border-amber-300"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-right text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-amber-600 sm:px-6"
                  >
                    <span className="text-sm font-bold leading-7 sm:text-base">
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex size-11 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-amber-500 text-slate-950"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {isOpen ? (
                        <RemoveRoundedIcon fontSize="small" />
                      ) : (
                        <AddRoundedIcon fontSize="small" />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-slate-100 px-5 py-5 sm:px-6">
                      <p className="text-sm leading-7 text-slate-600">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
