"use client";

import { useRef } from "react";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

interface ExperienceBullet {
  lead: string;
  body: string;
  metric: string;
}

interface RoleItem {
  id: string;
  number: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: ExperienceBullet[];
}

const ROLES: RoleItem[] = [
  {
    id: "dsais",
    number: "01",
    company: "Data Spark AI Solutions (DSAIS)",
    role: "Full Stack Developer",
    period: "Jan 2025 – Sep 2026 · 1 yr 9 mos",
    location: "Chennai, Tamil Nadu",
    summary:
      "Owned end-to-end architecture, multi-tenant frontend delivery, backend microservices, and Git dev-to-main releases across 5+ production portals and 15+ microservices at 99.9% uptime.",
    bullets: [
      {
        lead: "School of Sasthra (SOS):",
        body: "Engineered 5 multi-tenant portals (React 19, Vite) and Google Play React Native apps with LiveKit WebRTC classrooms and the Katral multilingual AI tutor (Gemini, LangGraph)—",
        metric: "99.5% uptime · 500+ learners · 1–2+ hrs saved/onboarding.",
      },
      {
        lead: "Sasthra AI (SAI):",
        body: "Built interactive Three.js 3D avatars, AI Voice Bot, custom usePictureInPicture hook, and Socket.IO + Redis telemetry—",
        metric: "+50% practice completion · -70% analysis effort.",
      },
      {
        lead: "IntervU Suite:",
        body: "Architected 3 Next.js 16 (App Router) & React 19 TypeScript apps with a voice mock interview engine, Monaco IDE, and SheetJS bulk roster validation—",
        metric: "95% faster loads · -40% voice latency · 1,000+ rosters/sec.",
      },
      {
        lead: "Backend & Cloud:",
        body: "Built and deployed Node.js, Express.js, and Python/FastAPI microservices across PostgreSQL, MongoDB, MySQL, Redis, and Vector DB with JWT/OAuth/RBAC, Jest, Docker, Nginx, AWS (EC2, S3), and GitLab/GitHub CI/CD—",
        metric: "99.9% production uptime · -40% release cycle time.",
      },
    ],
  },
  {
    id: "rvs",
    number: "02",
    company: "RVS Educational Group",
    role: "Full Stack Developer Intern",
    period: "Jan 2024 – Aug 2024 · 8 mos",
    location: "Coimbatore, Tamil Nadu",
    summary:
      "Built full-stack academic ERP and enterprise inventory platforms serving institutions and partner organizations across the RVS group.",
    bullets: [
      {
        lead: "Teaching Learning Evaluation (TLE):",
        body: "Built a role-based ERP in React.js, Tailwind CSS, Node.js (Express.js), and MySQL automating attendance, lesson plans, leave approvals, timetables, and daily-to-yearly reports—",
        metric: "5+ hrs/week saved in manual reporting.",
      },
      {
        lead: "Material Management Service (MMS):",
        body: "Developed a MERN stack inventory platform managing store stock, multi-department transfers, asset disposal, reorders, purchase approvals, and gate-passes—",
        metric: "500+ daily active users · -75% stock discrepancies.",
      },
    ],
  },
];

const EDUCATION_ITEMS = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "RVS College of Arts and Science, Coimbatore",
    score: "9.0 / 10",
    pct: 90,
    period: "2022 – 2024",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "RVS College of Arts and Science, Coimbatore",
    score: "8.0 / 10",
    pct: 80,
    period: "2019 – 2022",
  },
];

/**
 * Clean, fully visible Experience timeline & Education section featuring
 * highlighted impact callouts, a scroll-drawn SVG timeline spine with a
 * traveling indicator dot, sticky role headers, and CGPA gauges.
 */
export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        if (!section) return;

        const spine = section.querySelector<SVGLineElement>(
          "[data-exp-svg-spine]",
        );
        const spineOrb = section.querySelector<HTMLElement>(
          "[data-exp-spine-orb]",
        );
        if (spine && spine.getClientRects().length > 0) {
          const spineTl = gsap.timeline({
            scrollTrigger: {
              trigger: "[data-exp-timeline]",
              start: "top 72%",
              end: "bottom 75%",
              scrub: 0.55,
            },
          });

          spineTl.fromTo(
            spine,
            { drawSVG: "0% 0%" },
            { drawSVG: "0% 100%", ease: "none", duration: 1 },
            0,
          );

          if (spineOrb) {
            spineTl
              .fromTo(
                spineOrb,
                { autoAlpha: 0, top: "0%" },
                { autoAlpha: 1, duration: 0.05 },
                0,
              )
              .to(
                spineOrb,
                {
                  top: "100%",
                  ease: "none",
                  duration: 0.95,
                },
                0.02,
              );
          }
        }

        const nodeRings = section.querySelectorAll<SVGCircleElement>(
          "[data-exp-node-ring]",
        );
        nodeRings.forEach((ring) => {
          if (ring.getClientRects().length === 0) return;
          gsap.fromTo(
            ring,
            { drawSVG: "0% 0%" },
            {
              drawSVG: "0% 100%",
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ring,
                start: "top 78%",
                once: true,
              },
            },
          );
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        if (!section) return;

        const cgpaArcs = section.querySelectorAll<SVGCircleElement>(
          "[data-exp-cgpa-arc]",
        );
        cgpaArcs.forEach((arc) => {
          const pct = arc.getAttribute("data-pct") || "80";
          gsap.fromTo(
            arc,
            { drawSVG: "0% 0%" },
            {
              drawSVG: `0% ${pct}%`,
              duration: 0.9,
              ease: "power2.out",
              scrollTrigger: {
                trigger: arc,
                start: "top 86%",
                once: true,
              },
            },
          );
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative z-20 w-full border-b border-[var(--grid-border)] bg-[var(--bg)] text-[var(--ink)]"
    >
      {/* Header Row */}
      <div className="grid grid-cols-1 border-b border-[var(--grid-border)] md:grid-cols-[0.82fr_1.18fr]">
        <div className="px-4 py-8 sm:px-8 sm:py-10 md:border-r md:border-[var(--grid-border)] lg:px-12 lg:py-12">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
            Experience &amp; Education
          </span>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-[clamp(2rem,4.2vw,3.4rem)] font-black leading-[0.98] tracking-[-0.03em] text-[var(--ink)]"
          >
            Where I&apos;ve worked
          </h2>
        </div>

        <div className="flex items-center border-t border-[var(--grid-border)] px-4 py-6 sm:px-8 sm:py-8 md:border-t-0 lg:px-12 lg:py-12">
          <p className="max-w-xl text-justify text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            2+ years of combined full-time and internship experience owning
            production frontends, APIs, databases, and cloud deployments.
          </p>
        </div>
      </div>

      {/* Roles Timeline */}
      <div data-exp-timeline className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[21px] top-0 z-10 hidden w-3 md:block lg:left-[29px]"
        >
          <svg
            viewBox="0 0 12 100"
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
          >
            <line
              x1="6"
              y1="0"
              x2="6"
              y2="100"
              stroke="var(--grid-border)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <line
              data-exp-svg-spine
              x1="6"
              y1="0"
              x2="6"
              y2="100"
              stroke="var(--accent)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div
            data-exp-spine-orb
            className="absolute left-1/2 top-0 z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--bg)] bg-[var(--accent)] opacity-0 shadow-[0_0_10px_rgba(243,179,64,0.85)]"
          />
        </div>

        {ROLES.map((item, idx) => (
          <div
            key={item.id}
            className={`grid grid-cols-1 border-b border-[var(--grid-border)] md:grid-cols-[290px_1fr] lg:grid-cols-[340px_1fr] xl:grid-cols-[380px_1fr] ${
              idx % 2 === 1 ? "bg-[var(--band-2)]" : "bg-[var(--band-1)]"
            }`}
          >
            <div className="relative px-4 py-8 sm:px-8 md:border-r md:border-[var(--grid-border)] md:pl-14 lg:px-10 lg:py-10 lg:pl-16">
              <div
                aria-hidden="true"
                className="absolute left-3 top-9 z-20 hidden h-6 w-6 items-center justify-center rounded-full bg-[var(--bg)] md:flex lg:left-5 lg:top-10"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6">
                  <circle
                    data-exp-node-ring
                    cx="12"
                    cy="12"
                    r="9"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                  />
                  <circle cx="12" cy="12" r="3.5" fill="var(--ink)" />
                </svg>
              </div>

              <div className="md:sticky md:top-20">
                <div className="font-mono text-xs text-[var(--muted)]">
                  <span className="font-semibold text-[var(--accent)]">
                    {item.number}
                  </span>{" "}
                  · {item.period}
                </div>

                <h3 className="mt-2 font-display text-2xl font-black tracking-tight text-[var(--ink)]">
                  {item.company}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[var(--ink)]/85">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase
                      className="h-3.5 w-3.5 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    {item.role}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--grid-border)] px-4 py-8 sm:px-8 md:border-t-0 lg:px-10 lg:py-10">
              <p className="text-justify text-sm font-semibold leading-relaxed text-[var(--ink)] sm:text-base">
                {item.summary}
              </p>

              <ul className="mt-5 space-y-3 text-justify text-sm leading-relaxed text-[var(--muted)]">
                {item.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>
                      <strong className="font-semibold text-[var(--ink)]">
                        {bullet.lead}
                      </strong>{" "}
                      {bullet.body}{" "}
                      <span className="font-mono text-xs font-semibold text-[var(--ink)] underline decoration-[var(--accent)] decoration-2 underline-offset-4">
                        {bullet.metric}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Education Strip */}
      <div className="grid grid-cols-1 bg-[var(--band-3)] md:grid-cols-[290px_1fr] lg:grid-cols-[340px_1fr] xl:grid-cols-[380px_1fr]">
        <div className="flex items-center gap-3 px-4 py-6 sm:px-8 md:border-r md:border-[var(--grid-border)] lg:px-10 lg:py-8">
          <GraduationCap
            className="h-5 w-5 shrink-0 text-[var(--accent)]"
            aria-hidden="true"
          />
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] sm:text-[11px]">
              Education
            </span>
            <h3 className="font-display text-lg font-black tracking-tight text-[var(--ink)]">
              Academic Degrees
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--grid-border)] border-t border-[var(--grid-border)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 md:border-t-0">
          {EDUCATION_ITEMS.map((edu) => (
            <div
              key={edu.degree}
              className="flex items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8 lg:py-7"
            >
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)]">
                  {edu.period}
                </div>
                <div className="mt-1 font-display text-sm font-bold text-[var(--ink)] sm:text-base">
                  {edu.degree}
                </div>
                <div className="mt-0.5 text-xs text-[var(--muted)]">
                  {edu.institution}
                </div>
              </div>

              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                <svg viewBox="0 0 48 48" className="h-14 w-14 -rotate-90">
                  <circle
                    cx="24"
                    cy="24"
                    r="20"
                    fill="none"
                    stroke="var(--grid-border)"
                    strokeWidth="3"
                  />
                  <circle
                    data-exp-cgpa-arc
                    data-pct={edu.pct}
                    cx="24"
                    cy="24"
                    r="20"
                    pathLength={100}
                    strokeDasharray={`${edu.pct} 100`}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute font-mono text-[10px] font-bold text-[var(--ink)]">
                  {edu.score.split(" ")[0]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
