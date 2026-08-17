"use client";

import { useState } from "react";
import {
  Microscope,
  Scan,
  Dna,
  HeartPulse,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import type { Solution } from "@/data/solutions";
import { cn } from "@/lib/cn";

const iconMap: Record<Solution["icon"], LucideIcon> = {
  Microscope,
  Scan,
  Dna,
  HeartPulse,
};

type SolutionCardProps = {
  solution: Solution;
};

export function SolutionCard({ solution }: SolutionCardProps) {
  const [expanded, setExpanded] = useState(false);
  const Icon = iconMap[solution.icon];
  const visibleFeatures = expanded
    ? solution.allFeatures
    : solution.highlights.slice(0, 8);

  return (
    <article className="card-hover group flex h-full flex-col p-6 sm:p-7">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-primary transition-transform duration-300 group-hover:-translate-y-0.5">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="text-sm font-semibold tabular-nums text-text-muted">
          {solution.number}
        </span>
      </div>
      <h3 className="text-xl font-bold text-navy">{solution.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-text-muted">
        {solution.description}
      </p>
      <ul className="mt-5 flex-1 space-y-2">
        {visibleFeatures.map((feature) => (
          <li
            key={feature}
            className="flex gap-2 text-sm leading-snug text-text"
          >
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
              aria-hidden="true"
            />
            {feature}
          </li>
        ))}
      </ul>
      {solution.allFeatures.length > 8 ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
          aria-expanded={expanded}
        >
          {expanded ? "Show less" : "View all capabilities"}
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              expanded && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>
      ) : null}
    </article>
  );
}
