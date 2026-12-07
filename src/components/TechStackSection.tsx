"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { TechBrandLogo, type TechBrandKey } from "@/components/TechBrandLogos";

interface TechItem {
  name: string;
  icon: TechBrandKey;
  core?: boolean;
}

interface WorkflowStage {
  step: string;
  title: string;
  items: TechItem[];
}

interface StackBand {
  id: string;
  number: string;
  title: string;
  tagline: string;
  bgVar: string;
  stages: [WorkflowStage, WorkflowStage, WorkflowStage];
}

const STACK_BANDS: StackBand[] = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend & Mobile",
    tagline: "Core syntax to React/Next.js interfaces, 3D motion, and mobile apps",
    bgVar: "var(--band-1)",
    stages: [
      {
        step: "01 · Core",
        title: "Languages & Markup",
        items: [
          { name: "TypeScript", icon: "ts", core: true },
          { name: "JavaScript (ES6+)", icon: "js", core: true },
          { name: "HTML5 / CSS3", icon: "html" },
        ],
      },
      {
        step: "02 · Frameworks",
        title: "Web & Mobile UI",
        items: [
          { name: "React 19", icon: "react", core: true },
          { name: "Next.js 16", icon: "nextjs", core: true },
          { name: "React Native", icon: "mobile", core: true },
          { name: "Vite.js", icon: "vite" },
          { name: "Tailwind CSS", icon: "tailwind", core: true },
        ],
      },
      {
        step: "03 · Interactive",
        title: "State, 3D & Motion",
        items: [
          { name: "Redux Toolkit", icon: "redux" },
          { name: "GSAP", icon: "gsap" },
          { name: "Three.js", icon: "three", core: true },
          { name: "React Flow", icon: "flow" },
          { name: "Highcharts / Recharts", icon: "charts" },
          { name: "Figma", icon: "figma" },
        ],
      },
    ],
  },
  {
    id: "backend",
    number: "02",
    title: "Backend & AI Systems",
    tagline: "API runtimes to databases, caching, and multi-LLM RAG workflows",
    bgVar: "var(--band-2)",
    stages: [
      {
        step: "01 · APIs",
        title: "Runtimes & Services",
        items: [
          { name: "Python", icon: "python", core: true },
          { name: "Node.js", icon: "node", core: true },
          { name: "FastAPI", icon: "fastapi", core: true },
          { name: "Express.js", icon: "express" },
          { name: "REST APIs", icon: "rest" },
          { name: "Microservices", icon: "micro" },
        ],
      },
      {
        step: "02 · Data",
        title: "Databases & Cache",
        items: [
          { name: "PostgreSQL", icon: "postgres", core: true },
          { name: "MongoDB", icon: "mongo", core: true },
          { name: "MySQL", icon: "mysql" },
          { name: "Redis", icon: "redis", core: true },
          { name: "Vector DB", icon: "vector" },
        ],
      },
      {
        step: "03 · AI & Agents",
        title: "Multi-LLM & RAG",
        items: [
          { name: "Google Gemini", icon: "gemini", core: true },
          { name: "Claude API", icon: "claude" },
          { name: "OpenAI API", icon: "openai" },
          { name: "LangGraph", icon: "langgraph", core: true },
          { name: "RAG Pipelines", icon: "rag", core: true },
        ],
      },
    ],
  },
  {
    id: "performance",
    number: "03",
    title: "Real-Time & Quality",
    tagline: "Auth & SSR routing into WebRTC streaming and automated testing",
    bgVar: "var(--band-3)",
    stages: [
      {
        step: "01 · Security",
        title: "SSR & Auth",
        items: [
          { name: "App Router SSR", icon: "nextjs", core: true },
          { name: "JWT", icon: "jwt" },
          { name: "RBAC", icon: "jwt" },
          { name: "OAuth", icon: "jwt" },
          { name: "Firebase FCM", icon: "fcm" },
        ],
      },
      {
        step: "02 · Streaming",
        title: "Live Media & Sync",
        items: [
          { name: "LiveKit (WebRTC)", icon: "livekit", core: true },
          { name: "Socket.IO", icon: "socket", core: true },
          { name: "WebSockets", icon: "socket" },
          { name: "Document PiP", icon: "pip" },
        ],
      },
      {
        step: "03 · Tooling",
        title: "Testing & Utilities",
        items: [
          { name: "Jest", icon: "jest", core: true },
          { name: "Postman", icon: "postman" },
          { name: "Monaco IDE", icon: "monaco" },
          { name: "SheetJS", icon: "rest" },
        ],
      },
    ],
  },
  {
    id: "architecture",
    number: "04",
    title: "Cloud & Delivery",
    tagline: "Version control through CI/CD containers to AWS production",
    bgVar: "var(--band-4)",
    stages: [
      {
        step: "01 · Source",
        title: "Architecture & Git",
        items: [
          { name: "Git / GitHub / GitLab", icon: "git" },
          { name: "MERN Stack", icon: "mongo", core: true },
          { name: "Multi-Tenant SaaS", icon: "micro", core: true },
          { name: "Micro-Frontends", icon: "nextjs" },
        ],
      },
      {
        step: "02 · Pipeline",
        title: "CI / CD & Containers",
        items: [
          { name: "GitLab CI/CD", icon: "cicd" },
          { name: "GitHub Actions", icon: "cicd", core: true },
          { name: "Docker", icon: "docker", core: true },
          { name: "Nginx", icon: "nginx" },
        ],
      },
      {
        step: "03 · Cloud",
        title: "Hosting & Storage",
        items: [
          { name: "AWS EC2", icon: "aws", core: true },
          { name: "AWS S3", icon: "aws", core: true },
        ],
      },
    ],
  },
];

function WorkflowStageCard({ stage }: { stage: WorkflowStage }) {
  return (
    <div
      data-wf-stage
      className="flex-1 border border-[var(--grid-border)] bg-[var(--bg)]/90 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] sm:p-4"
    >
      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
        {stage.step}
      </div>
      <h3 className="mt-0.5 font-display text-sm font-bold text-[var(--ink)]">
        {stage.title}
      </h3>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {stage.items.map((item) => (
          <li
            key={item.name}
            className={`inline-flex items-center gap-1.5 border px-2 py-1 text-xs font-medium text-[var(--ink)] transition-colors ${
              item.core
                ? "border-[var(--accent)]/60 bg-[var(--accent)]/12 font-semibold"
                : "border-[var(--grid-border)] bg-[var(--surface)]/75"
            }`}
          >
            <TechBrandLogo brand={item.icon} className="h-3.5 w-3.5 shrink-0" />
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WorkflowConnector({ bandId }: { bandId: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center py-1 lg:px-1 lg:py-0"
    >
      <svg
        viewBox="0 0 36 20"
        className="hidden h-5 w-7 shrink-0 lg:block xl:w-9"
      >
        <path
          data-wf-path={bandId}
          d="M 2 10 L 30 10"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          data-wf-path={bandId}
          d="M 24 5 L 31 10 L 24 15"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <svg viewBox="0 0 20 28" className="h-6 w-5 shrink-0 lg:hidden">
        <path
          data-wf-path={bandId}
          d="M 10 2 L 10 22"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          data-wf-path={bandId}
          d="M 5 17 L 10 23 L 15 17"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/**
 * Fully visible Technical Stack workflow section with highlighted core
 * technologies, SVG data-flow rails, and scroll-scrubbed connector animations.
 */
export function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        if (!section) return;

        STACK_BANDS.forEach((band) => {
          const bandEl = section.querySelector<HTMLElement>(
            `[data-stack-band="${band.id}"]`,
          );
          if (!bandEl) return;

          const stageCards = bandEl.querySelectorAll<HTMLElement>(
            "[data-wf-stage]",
          );

          if (stageCards.length > 0) {
            gsap.from(stageCards, {
              y: 16,
              opacity: 0.45,
              duration: 0.45,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: bandEl,
                start: "top 90%",
                once: true,
              },
            });
          }

          const visibleConnectors = Array.from(
            bandEl.querySelectorAll<SVGGeometryElement>(
              `[data-wf-path="${band.id}"]`,
            ),
          ).filter((el) => el.getClientRects().length > 0);

          if (visibleConnectors.length > 0) {
            gsap.fromTo(
              visibleConnectors,
              { drawSVG: "0% 0%" },
              {
                drawSVG: "0% 100%",
                stagger: 0.08,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: bandEl,
                  start: "top 86%",
                  end: "center 52%",
                  scrub: 0.6,
                },
              },
            );
          }
        });
      });

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        if (!section) return;

        STACK_BANDS.forEach((band) => {
          const bandEl = section.querySelector<HTMLElement>(
            `[data-stack-band="${band.id}"]`,
          );
          if (!bandEl) return;

          const rail = bandEl.querySelector<SVGPathElement>(
            `[data-wf-rail="${band.id}"]`,
          );
          const pulseOrb = bandEl.querySelector<HTMLElement>(
            `[data-wf-orb="${band.id}"]`,
          );

          if (rail && pulseOrb && rail.getClientRects().length > 0) {
            const flowTl = gsap.timeline({
              scrollTrigger: {
                trigger: bandEl,
                start: "top 84%",
                end: "bottom 35%",
                scrub: 0.65,
              },
            });

            flowTl
              .fromTo(
                rail,
                { drawSVG: "0% 0%" },
                { drawSVG: "0% 100%", duration: 0.9, ease: "none" },
                0,
              )
              .fromTo(
                pulseOrb,
                { autoAlpha: 0, left: "4%" },
                { autoAlpha: 1, duration: 0.08 },
                0,
              )
              .to(
                pulseOrb,
                {
                  left: "96%",
                  duration: 0.88,
                  ease: "none",
                },
                0.04,
              )
              .to(pulseOrb, { autoAlpha: 0, duration: 0.08 }, 0.92);
          }
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="stack"
      ref={sectionRef}
      aria-labelledby="stack-heading"
      className="relative z-20 w-full border-b border-[var(--grid-border)] bg-[var(--bg)] text-[var(--ink)]"
    >
      {/* Header Row */}
      <div className="grid grid-cols-1 border-b border-[var(--grid-border)] md:grid-cols-[0.82fr_1.18fr]">
        <div className="px-4 py-8 sm:px-8 sm:py-10 md:border-r md:border-[var(--grid-border)] lg:px-12 lg:py-12">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
            Technical Stack
          </span>
          <h2
            id="stack-heading"
            className="mt-2 font-display text-[clamp(2rem,4.2vw,3.4rem)] font-black leading-[0.98] tracking-[-0.03em] text-[var(--ink)]"
          >
            How everything fits together
          </h2>
        </div>

        <div className="flex flex-col justify-center border-t border-[var(--grid-border)] px-4 py-6 sm:px-8 sm:py-8 md:border-t-0 lg:px-12 lg:py-12">
          <p className="max-w-xl text-justify text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Languages, frameworks, databases, AI workflows, and cloud tooling
            aligned into the exact pipeline I use to take products from idea to
            production.
          </p>
          <div className="mt-3 flex items-center gap-2 font-mono text-[11px] text-[var(--muted)]">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 border border-[var(--accent)] bg-[var(--accent)]/25"
            />
            <span>Highlighted pills denote primary daily production stack</span>
          </div>
        </div>
      </div>

      {/* All 4 Workflow Bands — 100% visible */}
      <div>
        {STACK_BANDS.map((band) => (
          <div
            key={band.id}
            data-stack-band={band.id}
            style={{ backgroundColor: band.bgVar }}
            className="border-b border-[var(--grid-border)] last:border-b-0"
          >
            <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] lg:grid-cols-[310px_1fr] xl:grid-cols-[350px_1fr]">
              <div className="flex flex-col justify-center px-4 py-6 sm:px-8 sm:py-7 md:border-r md:border-[var(--grid-border)] lg:px-10 lg:py-8">
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {band.number}
                </span>
                <h3 className="mt-1 font-display text-xl font-black tracking-tight text-[var(--ink)] xl:text-[1.45rem]">
                  {band.title}
                </h3>
                <p className="mt-2 text-justify text-xs leading-relaxed text-[var(--muted)] sm:text-[13px]">
                  {band.tagline}
                </p>
              </div>

              <div className="border-t border-[var(--grid-border)] px-4 py-5 sm:px-6 sm:py-6 md:border-t-0 lg:px-8 lg:py-7">
                {/* Animated Top SVG Data-Flow Rail across the 3 Stages */}
                <div className="relative mb-3 hidden h-4 lg:block">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 900 18"
                    preserveAspectRatio="none"
                    className="h-full w-full overflow-visible"
                  >
                    <line
                      x1="36"
                      y1="9"
                      x2="864"
                      y2="9"
                      stroke="var(--grid-border)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      data-wf-rail={band.id}
                      d="M 36 9 L 864 9"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="1.8"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <div
                    data-wf-orb={band.id}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[4%] top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--bg)] bg-[var(--accent)] opacity-0 shadow-[0_0_8px_rgba(243,179,64,0.85)]"
                  />
                </div>

                <div className="flex flex-col items-stretch lg:flex-row lg:items-stretch">
                  {band.stages.map((stage, sIdx) => (
                    <div
                      key={stage.step}
                      className="flex flex-1 flex-col items-stretch lg:flex-row lg:items-stretch"
                    >
                      <WorkflowStageCard stage={stage} />
                      {sIdx < band.stages.length - 1 && (
                        <WorkflowConnector bandId={band.id} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
