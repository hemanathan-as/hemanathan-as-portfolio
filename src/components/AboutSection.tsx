"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";

/**
 * Clean, open editorial About section with all content visible at once,
 * preserving the center portrait slot and SVG viewfinder frame for the
 * Hero-to-About cinematic shutter reveal.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-20 flex min-h-screen min-h-dvh w-full flex-col border-b border-[var(--grid-border)] text-[var(--ink)]"
    >
      <div className="grid flex-1 grid-cols-1 md:grid-cols-[1fr_270px_1fr] lg:grid-cols-[1fr_320px_1fr] xl:grid-cols-[1fr_360px_1fr] 2xl:grid-cols-[1fr_400px_1fr]">
        {/* Left Column */}
        <div className="flex flex-col justify-between">
          <div className="px-4 pb-6 pt-10 sm:px-8 sm:pb-8 sm:pt-12 lg:px-12 lg:pt-16">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
              About
            </span>
            <h2
              id="about-heading"
              className="mt-2 font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-black leading-[0.95] tracking-[-0.04em] text-[var(--ink)]"
            >
              Hey, I&apos;m Hemanathan.
            </h2>
          </div>

          <div className="border-t border-[var(--grid-border)] px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-12">
            <p className="max-w-md text-justify font-display text-lg font-bold leading-[1.35] tracking-tight text-[var(--ink)] sm:text-xl lg:text-[1.4rem]">
              I build fast, reliable web, mobile, and AI-driven products that
              hold up in real production environments.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] font-semibold">
              <span className="border border-[var(--accent)]/60 bg-[var(--accent)]/15 px-2.5 py-1 text-[var(--ink)]">
                MCA · 9.0 CGPA
              </span>
              <span className="border border-[var(--grid-border)] bg-[var(--surface)] px-2.5 py-1 text-[var(--ink)]">
                5+ Prod Portals
              </span>
              <span className="border border-[var(--grid-border)] bg-[var(--surface)] px-2.5 py-1 text-[var(--ink)]">
                15+ Microservices
              </span>
            </div>
          </div>
        </div>

        {/* Center Column: Portrait receiving the Hero -> About Cinematic Glide & Shutter Wipe */}
        <div className="relative flex items-center justify-center border-t border-[var(--grid-border)] px-4 py-8 sm:py-10 md:items-end md:border-t-0 md:px-0 md:pb-0 md:pt-20 lg:pt-24">
          <div
            data-about-portrait-slot
            className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-none"
          >
            {/* Animated SVG Viewfinder Frame */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 120"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -inset-2.5 z-10 h-[calc(100%+20px)] w-[calc(100%+20px)]"
            >
              <rect
                data-about-svg-rect
                x="1"
                y="1"
                width="98"
                height="118"
                fill="none"
                stroke="var(--grid-border)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <path
                data-about-svg-corner
                d="M 1 14 L 1 1 L 14 1"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <path
                data-about-svg-corner
                d="M 86 1 L 99 1 L 99 14"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <path
                data-about-svg-corner
                d="M 1 106 L 1 119 L 14 119"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <path
                data-about-svg-corner
                d="M 86 119 L 99 119 L 99 106"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div
              data-about-portrait-card
              className="relative z-20 border border-[var(--grid-border)] bg-[var(--bg)] p-2 shadow-sm will-change-transform"
            >
              <div className="relative aspect-[4/4.9] w-full overflow-hidden bg-[var(--surface)]">
                <Image
                  src="/images/hemanathan-as.svg"
                  alt=""
                  aria-hidden="true"
                  fill
                  unoptimized
                  sizes="(max-width: 767px) 280px, (max-width: 1023px) 270px, (max-width: 1279px) 320px, 360px"
                  className="data-about-img object-cover object-top grayscale contrast-[1.08]"
                />

                <div
                  data-about-color-layer
                  className="absolute inset-0 will-change-[clip-path]"
                >
                  <Image
                    src="/images/hemanathan-as.svg"
                    alt="Hemanathan A S — Full Stack Developer"
                    fill
                    unoptimized
                    sizes="(max-width: 767px) 280px, (max-width: 1023px) 270px, (max-width: 1279px) 320px, 360px"
                    className="data-about-img object-cover object-top"
                  />
                </div>

                <div
                  data-about-shutter-line
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[2px] bg-[var(--accent)] opacity-0 shadow-[0_0_12px_rgba(243,179,64,0.85)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Full visible bio without hidden tabs */}
        <div className="flex flex-col justify-end border-t border-[var(--grid-border)] md:border-t-0">
          <div className="hidden flex-1 md:block" />
          <div className="flex flex-col justify-center border-t border-[var(--grid-border)] px-4 py-6 sm:px-8 sm:py-8 md:min-h-[52%] lg:px-12 lg:py-12">
            <div className="max-w-md space-y-4 text-justify text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
              <p>
                Over the past two years at{" "}
                <strong className="font-semibold text-[var(--ink)]">
                  Data Spark AI Solutions
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-[var(--ink)]">
                  RVS Educational Group
                </strong>
                , I&apos;ve shipped{" "}
                <span className="font-medium text-[var(--ink)] underline decoration-[var(--accent)] decoration-2 underline-offset-4">
                  multi-tenant K-12 portals
                </span>
                , Google Play Store React Native apps,{" "}
                <span className="font-medium text-[var(--ink)]">
                  LiveKit WebRTC classrooms
                </span>
                , Three.js 3D experiences, and enterprise{" "}
                <strong className="font-semibold text-[var(--ink)]">
                  MERN Stack
                </strong>{" "}
                &amp; hiring suites in{" "}
                <strong className="font-semibold text-[var(--ink)]">
                  Next.js 16 &amp; TypeScript
                </strong>
                .
              </p>
              <p>
                On the backend and AI side, I work across{" "}
                <strong className="font-semibold text-[var(--ink)]">
                  Node.js, Express.js &amp; Python/FastAPI
                </strong>{" "}
                with PostgreSQL, MongoDB, Redis, and Vector DBs—integrating{" "}
                <span className="font-medium text-[var(--ink)] underline decoration-[var(--accent)] decoration-2 underline-offset-4">
                  Google Gemini, Claude, OpenAI &amp; LangGraph RAG
                </span>{" "}
                workflows deployed via Docker, Nginx, and AWS.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--grid-border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--surface)]"
              >
                <span>See shipped work</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
