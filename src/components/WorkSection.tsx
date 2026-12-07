"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { TechBrandLogo, type TechBrandKey } from "@/components/TechBrandLogos";

interface ShippedWorkItem {
  id: string;
  number: string;
  category: string;
  year: string;
  title: string;
  metrics: string[];
  summary: string;
  highlights: string[];
  stack: Array<{ name: string; icon: TechBrandKey }>;
  liveUrl?: string;
  liveLabel?: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
}

const SHIPPED_WORK: ShippedWorkItem[] = [
  {
    id: "sos",
    number: "01",
    category: "K-12 Multi-Tenant SaaS",
    year: "2025 – 2026",
    title: "School of Sasthra (SOS)",
    metrics: [
      "99.5% WebRTC Uptime",
      "500+ Active Learners",
      "1–2+ hrs Saved / Onboarding",
    ],
    summary:
      "Multi-tenant school management ecosystem with 5 role-based portals (Admin, Director, Classroom, Student, Parent) and companion React Native apps on Google Play.",
    highlights: [
      "LiveKit multi-party WebRTC classrooms with Picture-in-Picture, facial emotion detection, and Socket.IO telemetry.",
      'Built "Katral" multilingual AI tutor, ClassroomBot, NotebookLM RAG study assistant, and EquationBalancerAI.',
    ],
    stack: [
      { name: "React 19", icon: "react" },
      { name: "React Native", icon: "mobile" },
      { name: "LiveKit", icon: "livekit" },
      { name: "Python/FastAPI", icon: "fastapi" },
      { name: "LangGraph", icon: "langgraph" },
      { name: "PostgreSQL", icon: "postgres" },
    ],
    liveUrl: "https://sos.sasthra.in/",
    liveLabel: "sos.sasthra.in",
    secondaryUrl:
      "https://play.google.com/store/apps/details?id=com.schoolofsasthra.students&pcampaignid=web_share",
    secondaryLabel: "Google Play",
  },
  {
    id: "sai",
    number: "02",
    category: "AI Exam Preparation",
    year: "2025 – 2026",
    title: "Sasthra AI (SAI)",
    metrics: [
      "+50% Practice Completion",
      "-70% Review Effort",
      "5 User Roles",
    ],
    summary:
      "Competitive exam preparation platform pairing role-based learning paths with interactive Three.js 3D avatars and a conversational AI Voice Bot.",
    highlights: [
      "Interactive Three.js 3D avatars with OrbitControls, dynamic lighting, and Mission UI.",
      "Custom usePictureInPicture React hook (Chrome Document PiP API) and Socket.IO + Redis behavioral telemetry.",
    ],
    stack: [
      { name: "Vite.js", icon: "vite" },
      { name: "Redux Toolkit", icon: "redux" },
      { name: "Three.js", icon: "three" },
      { name: "Document PiP", icon: "pip" },
      { name: "Socket.IO", icon: "socket" },
      { name: "Redis", icon: "redis" },
    ],
    liveUrl: "https://sai.sasthra.in/",
    liveLabel: "sai.sasthra.in",
  },
  {
    id: "intervu",
    number: "03",
    category: "Enterprise AI Hiring",
    year: "2025 – 2026",
    title: "IntervU Suite",
    metrics: [
      "95% Faster Loads",
      "-40% Voice Latency",
      "1,000+ Rosters / Sec",
    ],
    summary:
      "Three Next.js 16 (App Router) & React 19 micro-frontends serving B2C candidates, B2B colleges, and B2E mass hiring with 3-tier RBAC.",
    highlights: [
      "Low-latency voice mock interview engine (AudioRecorder.tsx + WebSockets), @monaco-editor/react coding IDE, and Dagre roadmaps.",
      "SheetJS bulk roster validation, real-time ATS resume builder (html2pdf.js/DOCX), and Docker + AWS CI/CD pipelines.",
    ],
    stack: [
      { name: "Next.js 16", icon: "nextjs" },
      { name: "TypeScript", icon: "ts" },
      { name: "Monaco IDE", icon: "monaco" },
      { name: "Docker", icon: "docker" },
      { name: "AWS EC2/S3", icon: "aws" },
      { name: "Jest", icon: "jest" },
    ],
    liveUrl: "https://g.sasthra.in/",
    liveLabel: "g.sasthra.in",
  },
  {
    id: "rvs-erp",
    number: "04",
    category: "Enterprise ERP & Inventory",
    year: "2024",
    title: "Material Management & Academic ERP",
    metrics: [
      "500+ Daily Active Users",
      "-75% Stock Errors",
      "5+ hrs/week Saved",
    ],
    summary:
      "Production MERN inventory platform (MMS) and academic operations ERP (TLE) built for institutions and partner organizations across the RVS group.",
    highlights: [
      "MMS handles multi-department stock transfers, asset disposal/scrapping, automated reorders, purchase approvals, and gate-passes.",
      "TLE automates attendance, lesson plans, leave workflows, faculty timetables, and daily-to-yearly institutional reports.",
    ],
    stack: [
      { name: "MongoDB", icon: "mongo" },
      { name: "Express.js", icon: "express" },
      { name: "React.js", icon: "react" },
      { name: "Node.js", icon: "node" },
      { name: "MySQL", icon: "mysql" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
];

/**
 * Clean, fully visible showcase of real shipped products with highlighted
 * impact pills, SVG top accent rules, live links, and scroll choreography.
 */
export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        if (!section) return;

        const cards = section.querySelectorAll<HTMLElement>("[data-work-card]");
        cards.forEach((card, idx) => {
          gsap.from(card, {
            y: 18,
            opacity: 0.45,
            duration: 0.5,
            delay: (idx % 2) * 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          });

          const accentRule = card.querySelector<SVGLineElement>(
            "[data-work-accent-line]",
          );
          if (accentRule) {
            gsap.fromTo(
              accentRule,
              { drawSVG: "0% 0%" },
              {
                drawSVG: "0% 100%",
                duration: 0.7,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 86%",
                  once: true,
                },
              },
            );
          }
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="relative z-20 w-full border-b border-[var(--grid-border)] bg-[var(--bg)] text-[var(--ink)]"
    >
      <div className="grid grid-cols-1 border-b border-[var(--grid-border)] md:grid-cols-[0.82fr_1.18fr]">
        <div className="px-4 py-8 sm:px-8 sm:py-10 md:border-r md:border-[var(--grid-border)] lg:px-12 lg:py-12">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
            Selected Work
          </span>
          <h2
            id="work-heading"
            className="mt-2 font-display text-[clamp(2rem,4.2vw,3.4rem)] font-black leading-[0.98] tracking-[-0.03em] text-[var(--ink)]"
          >
            Shipped in production
          </h2>
        </div>

        <div className="flex items-center border-t border-[var(--grid-border)] px-4 py-6 sm:px-8 sm:py-8 md:border-t-0 lg:px-12 lg:py-12">
          <p className="max-w-xl text-justify text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Real platforms used by schools, coaching centers, hiring teams, and
            enterprise institutions—built end-to-end from UI to backend APIs.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {SHIPPED_WORK.map((item, idx) => {
          const isLeftCol = idx % 2 === 0;
          const isTopRow = idx < 2;

          return (
            <article
              key={item.id}
              data-work-card
              className={`group relative flex flex-col justify-between bg-[var(--band-1)] p-5 transition-colors duration-300 hover:bg-[var(--surface)]/55 sm:p-8 lg:p-10 ${
                isLeftCol ? "md:border-r md:border-[var(--grid-border)]" : ""
              } ${
                isTopRow
                  ? "border-b border-[var(--grid-border)]"
                  : idx < SHIPPED_WORK.length - 1
                    ? "border-b border-[var(--grid-border)] md:border-b-0"
                    : ""
              }`}
            >
              {/* Animated SVG Top Accent Line */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 2"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] w-full"
              >
                <line
                  data-work-accent-line
                  x1="0"
                  y1="1"
                  x2="400"
                  y2="1"
                  stroke="var(--accent)"
                  strokeWidth="2"
                />
              </svg>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
                  <span className="text-[var(--accent)]">
                    {item.number} · {item.category}
                  </span>
                  <span className="text-[var(--muted)]">{item.year}</span>
                </div>

                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-black tracking-tight text-[var(--ink)]">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2">
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 border border-[var(--grid-border)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                      >
                        <span>{item.liveLabel}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {item.secondaryUrl && (
                      <a
                        href={item.secondaryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 border border-[var(--grid-border)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                      >
                        <span>{item.secondaryLabel}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Highlighted Key Metrics */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="border border-[var(--accent)]/55 bg-[var(--accent)]/14 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink)]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                <p className="mt-3.5 text-justify text-sm leading-relaxed text-[var(--muted)]">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 text-justify text-sm leading-relaxed text-[var(--muted)]">
                  {item.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--grid-border)] pt-4">
                {item.stack.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 border border-[var(--grid-border)] bg-[var(--bg)]/85 px-2.5 py-1 font-mono text-[11px] text-[var(--ink)]"
                  >
                    <TechBrandLogo
                      brand={tech.icon}
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    <span>{tech.name}</span>
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
