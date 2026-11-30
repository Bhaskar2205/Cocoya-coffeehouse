import { cacheLife } from "next/cache";
import { ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/brand";
import { InstagramIcon } from "@/components/icons";
import { directionsUrl, navigation, site } from "@/content/site";

/** Cached so the static shell can prerender (Cache Components guards Date). */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  const instagram = site.social.instagram;
  return (
    <footer className="cv-auto relative overflow-hidden bg-espresso text-foam [--cv-size:700px]">
      <div className="mx-auto max-w-[90rem] px-5 pt-20 pb-10 sm:px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark />
            <p className="font-display mt-6 max-w-sm text-2xl leading-snug font-light text-foam/80">{site.tagline}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.3em] text-gold/80 uppercase">Explore</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-foam/70 md:grid-cols-1">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-gold">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#feedback" className="transition-colors hover:text-gold">
                  Feedback
                </a>
              </li>
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.3em] text-gold/80 uppercase">Connect</p>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-foam/70">
              <li>
                <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-gold">
                  Directions <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              <li>
                <a href={site.googleProfileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-gold">
                  Google reviews <ArrowUpRight className="size-3.5" />
                </a>
              </li>
              {site.contact.phone && (
                <li>
                  <a href={`tel:${site.contact.phone}`} className="hover:text-gold">
                    {site.contact.phoneDisplay ?? site.contact.phone}
                  </a>
                </li>
              )}
              {instagram && (
                <li>
                  <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold">
                    <InstagramIcon className="size-4" /> {instagram.handle}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <svg aria-hidden viewBox="0 0 1000 200" className="pointer-events-none mt-16 block w-full select-none">
          <text x="500" y="170" textAnchor="middle" fontSize="235" letterSpacing="-9" fill="rgb(242 233 220 / 0.05)" style={{ fontFamily: "var(--font-fraunces)", fontWeight: 300 }}>
            COCOYA
          </text>
        </svg>

        <div className="mt-8 flex flex-col gap-3 border-t border-foam/10 pt-6 text-xs text-foam/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p>Brewed with care · Made for slow moments</p>
        </div>
      </div>

      {site.credit && (
        <div className="relative border-t border-foam/[0.06] bg-black/25">
          {/* hairline glow along the top edge */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-xl bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          <div className="mx-auto flex max-w-[90rem] justify-center px-5 py-5 sm:px-6 lg:px-10">
            <a
              href={site.credit.url}
              target="_blank"
              rel="noopener"
              className="group inline-flex min-h-11 flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full border border-foam/10 bg-foam/[0.03] px-5 py-2.5 text-center text-xs text-foam/60 transition-all duration-500 ease-cinematic hover:border-gold/40 hover:bg-foam/[0.06] hover:text-foam/80 focus-visible:border-gold focus-visible:outline-none active:scale-[0.98] sm:text-[0.8rem]"
            >
              <span aria-hidden className="size-1 rounded-full bg-gold/70 transition-colors group-hover:bg-gold" />
              <span>The website is owned and managed by</span>
              <span className="inline-flex items-center gap-1 font-semibold tracking-wide text-gold">
                <span className="bg-gradient-to-r from-gold to-gold bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-px transition-[background-size] duration-500 ease-cinematic group-hover:bg-[length:100%_1px]">
                  {site.credit.label}
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="size-3.5 transition-transform duration-500 ease-cinematic group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      )}
    </footer>
  );
}
