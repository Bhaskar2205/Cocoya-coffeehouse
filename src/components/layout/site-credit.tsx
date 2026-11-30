import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Ownership credit band shown beneath the footer, with a Jaipur "Pink City"
 * touch: a row of Hawa Mahal-style jharokha arches, a faint jaali lattice,
 * a spinning rani-pink border and twinkling sparkles.
 *
 * All motion is pure CSS (see `.credit-*` in globals.css), so it ships no JS
 * and calms down automatically for visitors who prefer reduced motion.
 */

/** A cusped (multifoil) Rajput arch with a finial, drawn in a 40 × 56 tile. */
const ARCH = "M6 56V30A6 6 0 0 1 10.5 21A7 7 0 0 1 20 14A7 7 0 0 1 29.5 21A6 6 0 0 1 34 30V56";

const SPARKLES = [
  { pos: "-top-2.5 left-[6%]", size: "size-2.5", color: "text-blush", delay: "0s" },
  { pos: "-top-3.5 left-[58%]", size: "size-[7px]", color: "text-petal", delay: "1.1s" },
  { pos: "-bottom-3 left-[28%]", size: "size-2", color: "text-marigold", delay: "0.6s" },
  { pos: "-bottom-2.5 right-[8%]", size: "size-[11px]", color: "text-blush", delay: "1.6s" },
  { pos: "top-[30%] -left-4", size: "size-[9px]", color: "text-petal", delay: "2.1s" },
  { pos: "top-[18%] -right-[18px]", size: "size-2", color: "text-blossom", delay: "0.3s" },
] as const;

function Sparkle({ className, delay }: { className: string; delay: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("credit-sparkle pointer-events-none absolute fill-current", className)}
      style={{ animationDelay: delay }}
    >
      <path d="M12 0C12.6 7.2 16.8 11.4 24 12 16.8 12.6 12.6 16.8 12 24 11.4 16.8 7.2 12.6 0 12 7.2 11.4 11.4 7.2 12 0Z" />
    </svg>
  );
}

/** Small jharokha (palace window) used as the pill's icon: outlined arch, glowing inner window. */
const INNER_ARCH =
  "M12 56V33A3.5 3.5 0 0 1 14.8 27.6A4.2 4.2 0 0 1 20 23.5A4.2 4.2 0 0 1 25.2 27.6A3.5 3.5 0 0 1 28 33V56Z";

function Jharokha({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="2 2 36 56" className={className}>
      <path d={ARCH} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M2 56H38" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <path d={INNER_ARCH} fill="currentColor" opacity="0.55" />
      <circle cx="20" cy="7" r="3" fill="currentColor" />
    </svg>
  );
}

export function SiteCredit() {
  const credit = site.credit;
  if (!credit) return null;

  return (
    <div className="relative isolate overflow-hidden border-t border-foam/[0.06] bg-gradient-to-b from-black/30 via-[#1c0a12]/80 to-[#2a0e1b]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* drifting rani-pink + marigold aurora */}
        <span className="credit-orb absolute top-1/3 left-[20%] size-56 -translate-y-1/2 rounded-full bg-blossom/20 blur-3xl" />
        <span
          className="credit-orb absolute top-1/2 right-[18%] size-44 -translate-y-1/2 rounded-full bg-marigold/10 blur-3xl"
          style={{ animationDelay: "-7s", animationDirection: "alternate-reverse" }}
        />

        {/* jaali lattice, strongest around the centre */}
        <svg className="credit-jaali absolute inset-0 size-full text-blush">
          <defs>
            <pattern id="credit-jaali" width="28" height="28" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="currentColor" strokeWidth="0.6">
                <circle cx="14" cy="14" r="14" />
                <circle cx="0" cy="0" r="14" />
                <circle cx="28" cy="0" r="14" />
                <circle cx="0" cy="28" r="14" />
                <circle cx="28" cy="28" r="14" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#credit-jaali)" />
        </svg>

        {/* Hawa Mahal-style row of jharokha arches along the bottom */}
        <svg className="credit-arches absolute inset-x-0 bottom-0 h-14 w-full text-pinkcity">
          <defs>
            <pattern id="credit-arch" width="40" height="56" patternUnits="userSpaceOnUse" x="50%">
              <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
                <path d={ARCH} />
                <path d="M20 14V10" />
                <circle cx="20" cy="8" r="1.6" />
                <path d="M0 55.5H40" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="56" fill="url(#credit-arch)" />
        </svg>
      </div>

      {/* rani-pink hairline along the top edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-2xl bg-gradient-to-r from-transparent via-blush/60 to-transparent"
      />

      <div className="mx-auto flex max-w-[90rem] flex-col items-center px-5 pt-9 pb-16 sm:px-6 lg:px-10">
        <span className="relative inline-block max-w-full">
          {SPARKLES.map((s, i) => (
            <Sparkle key={i} className={cn(s.pos, s.size, s.color)} delay={s.delay} />
          ))}

          <a
            href={credit.url}
            target="_blank"
            rel="noopener"
            className="credit-ring group relative inline-flex min-h-11 flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full px-5 py-2.5 text-center text-xs text-foam/70 transition-[color,scale] duration-500 ease-cinematic hover:text-foam/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blush active:scale-[0.97] sm:px-6 sm:text-[0.8rem]"
          >
            <Jharokha className="credit-twinkle h-[18px] w-3 shrink-0 text-blush" />
            <span>The website is owned and managed by</span>
            <span className="inline-flex items-center gap-1 font-semibold tracking-wide">
              <span className="credit-shimmer">{credit.label}</span>
              <ArrowUpRight
                aria-hidden
                className="size-3.5 text-blush transition-transform duration-500 ease-cinematic group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </span>

        <p className="mt-4 flex max-w-full items-center justify-center gap-2.5 text-center text-[0.6rem] font-semibold tracking-[0.22em] text-petal/55 uppercase sm:gap-3 sm:text-[0.65rem] sm:tracking-[0.35em]">
          <span aria-hidden className="hidden h-px w-12 bg-gradient-to-r from-transparent to-pinkcity/60 sm:block" />
          <span aria-hidden className="text-marigold/80">✦</span>
          <span>
            Crafted in the <span className="credit-shimmer">Pink City</span> · Jaipur
          </span>
          <span aria-hidden className="text-marigold/80">✦</span>
          <span aria-hidden className="hidden h-px w-12 bg-gradient-to-l from-transparent to-pinkcity/60 sm:block" />
        </p>
      </div>
    </div>
  );
}
