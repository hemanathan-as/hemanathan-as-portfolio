"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  MapPin,
} from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ThemeToggle } from "@/components/ThemeToggle";

/**
 * Clean, spacious Hero section with inline navigation, direct social/resume
 * actions, monochrome portrait with rotating stamp badge, and crisp metadata bar.
 */
export function HeroSection() {
  const scopeRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-reveal", {
          y: 14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: scopeRef },
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hems.cloud.2k01@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:hems.cloud.2k01@gmail.com";
    }
  };

  return (
    <section
      id="top"
      ref={scopeRef}
      aria-label="Hero introduction"
      className="relative flex min-h-screen min-h-dvh w-full flex-col border-b border-[var(--grid-border)]"
    >
      {/* Top Bar */}
      <header
        data-hero-header
        className="grid h-14 grid-cols-[1fr_auto] items-stretch border-b border-[var(--grid-border)] sm:h-16 lg:h-[72px] lg:grid-cols-[auto_1fr_auto]"
      >
        <div className="flex min-w-0 items-center px-4 sm:px-8 lg:px-10">
          <a
            href="#top"
            className="truncate font-brand text-[1.35rem] font-extrabold tracking-[-0.04em] text-[var(--ink)] transition-opacity hover:opacity-75 sm:text-[1.6rem]"
          >
            Hemanathan
          </a>
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center justify-center gap-7 border-l border-[var(--grid-border)] px-6 lg:flex"
        >
          {[
            { href: "#about", label: "About" },
            { href: "#stack", label: "Tech Stack" },
            { href: "#work", label: "Work" },
            { href: "#experience", label: "Experience" },
            { href: "#contact", label: "Contact" },
          ].map((nav) => (
            <a
              key={nav.href}
              href={nav.href}
              className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              {nav.label}
            </a>
          ))}
        </nav>

        <div className="w-14 border-l border-[var(--grid-border)] sm:w-16 lg:w-[72px]">
          <ThemeToggle />
        </div>
      </header>

      {/* Main Hero Split */}
      <div className="grid flex-1 grid-cols-1 md:grid-cols-[1fr_290px] lg:grid-cols-[1fr_350px] xl:grid-cols-[1fr_410px]">
        {/* Left Stage */}
        <div className="hero-type-container flex min-w-0 flex-col justify-end px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14 xl:px-14">
          <p className="hero-reveal font-mono text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
            Full Stack Developer · MERN Stack, Next.js, Python &amp; AI
          </p>

          <h1 className="hero-display-title mt-3 font-display font-black uppercase leading-[0.88] tracking-[-0.04em] text-[var(--ink)]">
            <span className="hero-reveal block">HEMANATHAN</span>
            <span className="hero-reveal mt-1 block">A S</span>
          </h1>

          <p className="hero-reveal mt-6 max-w-xl text-justify text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            I design and build{" "}
            <strong className="font-semibold text-[var(--ink)] underline decoration-[var(--accent)] decoration-2 underline-offset-4">
              production SaaS platforms
            </strong>
            ,{" "}
            <strong className="font-semibold text-[var(--ink)]">
              real-time virtual classrooms
            </strong>
            , and{" "}
            <strong className="font-semibold text-[var(--ink)] underline decoration-[var(--accent)] decoration-2 underline-offset-4">
              AI-powered web &amp; mobile apps
            </strong>{" "}
            from architecture to cloud deployment.
          </p>

          <div className="hero-reveal mt-7 flex flex-wrap items-center gap-3">
            <a
              href="/resume/hemanathan-as-resume.pdf"
              download="Hemanathan-AS-Resume.pdf"
              className="inline-flex min-h-[46px] items-center gap-2 bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            >
              <Download className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#work"
              className="inline-flex min-h-[46px] items-center gap-2 border border-[var(--grid-border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--surface)]"
            >
              <span>View Work</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 border border-[var(--grid-border)] bg-[var(--surface)]/70 px-4 py-2.5 font-mono text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
                  <span>hems.cloud.2k01@gmail.com</span>
                </>
              )}
            </button>

            <a
              href="https://github.com/hemanathan-as"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[46px] items-center gap-1 px-2.5 py-2 font-mono text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/hemanathan-a-s-6241a1383/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[46px] items-center gap-1 px-2.5 py-2 font-mono text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <span className="sr-only" aria-live="polite">
              {copied ? "Email hems.cloud.2k01@gmail.com copied to clipboard." : ""}
            </span>
          </div>
        </div>

        {/* Right Portrait Column */}
        <div className="relative border-t border-[var(--grid-border)] p-4 sm:p-5 md:border-l md:border-t-0 lg:p-6">
          <div
            data-hero-portrait-slot
            className="relative aspect-[4/4.3] max-h-[420px] w-full overflow-hidden bg-[var(--surface)] sm:max-h-[460px] md:aspect-auto md:h-full md:max-h-none md:min-h-[380px] lg:min-h-[420px] xl:min-h-[460px]"
          >
            <div data-hero-portrait-layer className="relative h-full w-full">
              <Image
                src="/images/hemanathan-as.svg"
                alt="Portrait of Hemanathan A S, Full Stack Developer"
                fill
                unoptimized
                preload={true}
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 290px, (max-width: 1279px) 350px, 410px"
                className="object-cover object-top grayscale contrast-[1.08] transition-all duration-700 hover:grayscale-0"
              />

              {/* Rotating Circular Stamp Badge */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 flex h-20 w-20 items-center justify-center bg-[var(--badge-bg)] text-[var(--badge-ink)] sm:h-24 sm:w-24 xl:h-28 xl:w-28"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="badge-spin h-[88%] w-[88%]"
                >
                  <defs>
                    <path
                      id="heroBadgeCircle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-current font-mono text-[7.8px] font-semibold uppercase tracking-[0.17em]">
                    <textPath href="#heroBadgeCircle" startOffset="0%">
                      • FULL STACK DEVELOPER • HEMANATHAN
                    </textPath>
                  </text>
                </svg>

                <span className="absolute flex h-8 w-8 items-center justify-center rounded-[4px] bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm sm:h-9 sm:w-9 xl:h-10 xl:w-10">
                  <Code2 className="h-4 w-4 stroke-[2.2]" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="grid grid-cols-1 border-t border-[var(--grid-border)] sm:grid-cols-2 lg:grid-cols-[1.2fr_1.4fr_0.9fr_auto]">
        <div className="flex min-w-0 flex-col justify-center border-b border-[var(--grid-border)] px-4 py-3.5 sm:border-r sm:px-6 sm:py-4 lg:border-b-0 xl:px-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] sm:text-[11px]">
            Based In
          </span>
          <span className="mt-1 inline-flex min-w-0 items-center gap-1.5 text-[13px] font-semibold text-[var(--ink)] xl:text-sm">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]"
              aria-hidden="true"
            />
            <span className="truncate">Thiruvannamalai, India</span>
          </span>
        </div>

        <div className="flex min-w-0 flex-col justify-center border-b border-[var(--grid-border)] px-4 py-3.5 sm:px-6 sm:py-4 lg:border-b-0 lg:border-r xl:px-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] sm:text-[11px]">
            Core Stack
          </span>
          <span className="mt-1 truncate text-[13px] font-semibold text-[var(--ink)] xl:text-sm">
            MERN Stack · Next.js 16 · Python/FastAPI · AI
          </span>
        </div>

        <div className="flex min-w-0 flex-col justify-center border-b border-[var(--grid-border)] px-4 py-3.5 sm:border-r sm:px-6 sm:py-4 lg:border-b-0 xl:px-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] sm:text-[11px]">
            Experience
          </span>
          <span className="mt-1 inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--ink)] xl:text-sm">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            <span>2+ Years · 99.9% Uptime</span>
          </span>
        </div>

        <a
          href="/resume/hemanathan-as-resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[48px] items-center justify-center gap-2 bg-[var(--surface)] px-6 py-4 text-[13px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ink)] sm:px-8 xl:text-sm"
        >
          <span className="whitespace-nowrap">View Resume</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
