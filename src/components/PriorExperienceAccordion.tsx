"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { ExperienceItem } from "@/data/profile";

interface PriorExperienceAccordionProps {
  items: ExperienceItem[];
}

export function PriorExperienceAccordion({ items }: PriorExperienceAccordionProps) {
  const [openOrg, setOpenOrg] = useState<string | null>(null);

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
        <h3 className="font-mono text-xs font-semibold tracking-wider text-ink-muted uppercase">
          Prior Production Engineering (2023–2026)
        </h3>
        <span className="text-xs text-ink-muted">
          Remote across US &amp; Hong Kong engineering teams
        </span>
      </div>

      <div className="divide-y divide-rule border-t border-b border-rule">
        {items.map((item) => {
          const isOpen = openOrg === item.org;
          const panelId = `prior-panel-${item.org.toLowerCase().replace(/\s+/g, "-")}`;
          return (
            <div key={item.org}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenOrg(isOpen ? null : item.org)}
                className="grid w-full grid-cols-1 items-baseline gap-2 py-4 text-left transition-colors hover:bg-surface/60 sm:px-2 lg:grid-cols-12 lg:gap-6"
              >
                <span className="font-mono text-xs text-ink-muted tabular-nums lg:col-span-3">
                  {item.period}
                </span>
                <span className="flex flex-wrap items-baseline gap-x-2 lg:col-span-3">
                  <span className="font-display text-base font-bold text-ink">{item.org}</span>
                  <span className="text-xs text-ink-muted">{item.engagement}</span>
                </span>
                <span className="text-sm text-ink-secondary lg:col-span-5">
                  {item.compactOutcome}
                </span>
                <span className="flex items-center justify-end gap-1 font-mono text-xs text-accent-ink lg:col-span-1">
                  <span>{isOpen ? "Hide" : "Details"}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-rule bg-surface/50 px-4 py-5 sm:px-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-ink">
                          {item.role} · {item.location}
                        </p>
                        <p className="font-mono text-xs text-ink-muted">{item.domain}</p>
                      </div>
                      <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>
                      <ul className="mt-3 space-y-2">
                        {item.highlights.map((bullet) => (
                          <li
                            key={bullet.lead}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            />
                            <span>
                              <strong className="font-semibold text-ink">{bullet.lead} </strong>
                              {bullet.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 font-mono text-xs text-ink-muted" translate="no">
                        {item.stack.join(" · ")}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
