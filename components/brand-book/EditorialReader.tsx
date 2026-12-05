"use client";

import { useState } from "react";
import type { EditorialArticle } from "@/data/publications";
import { cn } from "@/lib/utils";

export function EditorialReader({ articles }: { articles: EditorialArticle[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const active = articles[selectedIndex] ?? articles[0];

  if (!active) return null;

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      {/* Essay Index */}
      <div className="space-y-4 lg:col-span-4">
        <p className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#A6A198]">
          Index of Essays
        </p>
        <div
          role="tablist"
          aria-label="Editorial essays in this edition"
          className="divide-y divide-[#D7D0C5] border-y border-[#D7D0C5]"
        >
          {articles.map((article, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <button
                key={article.title}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "block w-full py-5 text-left transition-colors focus-visible:outline-2",
                  isActive
                    ? "text-[#252521]"
                    : "text-[#A6A198] hover:text-[#51463C]"
                )}
              >
                <span className="font-technical text-[10px] uppercase tracking-[0.2em]">
                  {article.number} · {article.readTime}
                </span>
                <span
                  className={cn(
                    "mt-1.5 block font-editorial text-2xl font-light",
                    isActive && "italic text-[#252521]"
                  )}
                >
                  {article.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Essay Body */}
      <article
        role="tabpanel"
        className="space-y-8 border-t border-[#D7D0C5] pt-8 lg:col-span-7 lg:col-start-6 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0"
      >
        <div className="space-y-3 border-b border-[#D7D0C5] pb-6">
          <p className="font-technical text-[11px] uppercase tracking-[0.2em] text-[#A6A198]">
            {active.number} · By {active.author} · {active.readTime}
          </p>
          <h3 className="font-editorial text-3xl font-light leading-tight text-[#252521] sm:text-4xl">
            {active.title}
          </h3>
          <p className="font-editorial text-xl italic font-light text-[#51463C]">
            {active.excerpt}
          </p>
        </div>

        <div className="space-y-6 text-base leading-[1.9] text-[#51463C]">
          {active.body.map((paragraph, pIdx) => (
            <p key={pIdx}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
