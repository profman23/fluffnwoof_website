"use client";

import { useTranslations } from "next-intl";
import Image, { type StaticImageData } from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import solukyLogo from "@/assets/partners/soluky.jpeg";

/** Logos are matched to translated items by index. */
const PARTNER_LOGOS: StaticImageData[] = [solukyLogo];

function HandshakeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
      <path d="m21 3 1 11h-2" />
      <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
      <path d="M3 4h8" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.58l7.3-7.3a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function PartnersSection() {
  const t = useTranslations("partners");
  const items = t.raw("items") as Array<{ name: string; tagline: string }>;
  const points = t.raw("ctaPoints") as string[];

  return (
    <section
      id="partners"
      className="relative overflow-hidden bg-gradient-to-b from-white via-primary-light/40 to-white py-20 md:py-28"
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -start-24 top-24 h-72 w-72 rounded-full bg-secondary/40 blur-3xl" />
      <div className="pointer-events-none absolute -end-24 bottom-10 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {/* Heading */}
        <ScrollReveal>
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/60 bg-white/80 px-4 py-1.5 text-sm font-medium text-dark shadow-sm backdrop-blur">
              <HandshakeIcon className="h-4 w-4 text-primary-dark" />
              {t("eyebrow")}
            </span>
            <div className="mx-auto mb-4 h-[3px] w-12 rounded-full bg-primary" />
            <h2 className="text-3xl font-bold text-dark md:text-4xl lg:text-5xl">
              {t("sectionTitle")}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-500 md:text-xl">
              {t("sectionSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid items-stretch gap-6 lg:grid-cols-5 lg:gap-8">
          {/* Featured partner(s) */}
          <div className="grid gap-6 lg:col-span-3">
            {items.map((item, i) => {
              const logo = PARTNER_LOGOS[i];
              if (!logo) return null;
              return (
                <ScrollReveal key={item.name} direction="right" className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-gray-100 bg-white p-8 shadow-[0_4px_24px_rgba(33,30,31,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(33,30,31,0.12)] md:p-10">
                    {/* Top accent line */}
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-secondary via-primary to-accent" />

                    {/* Badge */}
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-light px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-dark">
                        <CheckIcon className="h-3.5 w-3.5 text-secondary-dark" />
                        {t("featuredBadge")}
                      </span>
                      <HandshakeIcon className="h-6 w-6 text-gray-300 transition-colors duration-300 group-hover:text-primary-dark" />
                    </div>

                    {/* Logo stage */}
                    <div className="relative my-8 flex flex-1 items-center justify-center py-6 md:my-10">
                      <div className="absolute h-40 w-64 rounded-full bg-[#38518C]/[0.06] blur-2xl transition-transform duration-700 group-hover:scale-125" />
                      <Image
                        src={logo}
                        alt={item.name}
                        sizes="(min-width: 1024px) 420px, 80vw"
                        className="relative h-auto w-full max-w-[340px] object-contain transition-transform duration-500 group-hover:scale-[1.04] md:max-w-[400px]"
                      />
                    </div>

                    {/* Footer */}
                    <div className="flex flex-col gap-1 border-t border-gray-100 pt-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-start">
                      <h3 className="text-xl font-bold text-dark">{item.name}</h3>
                      <p className="text-gray-500">{item.tagline}</p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Become a partner CTA */}
          <ScrollReveal direction="left" className="h-full lg:col-span-2">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-dark p-8 text-white shadow-xl md:p-10">
              <div className="pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full bg-primary/25 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -start-10 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />

              <div className="relative flex h-full flex-col">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-dark shadow-lg">
                  <HandshakeIcon className="h-7 w-7" />
                </div>

                <h3 className="text-2xl font-bold md:text-3xl">{t("ctaTitle")}</h3>
                <p className="mt-4 leading-relaxed text-gray-300">{t("ctaText")}</p>

                <ul className="mt-6 space-y-3">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20">
                        <CheckIcon className="h-3 w-3 text-primary" />
                      </span>
                      <span className="text-gray-200">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-2 lg:mt-auto">
                  <Button
                    variant="primary"
                    size="lg"
                    whatsappMessage={t("whatsappMessage")}
                    className="w-full"
                    icon={<HandshakeIcon className="h-5 w-5" />}
                  >
                    {t("ctaButton")}
                  </Button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
