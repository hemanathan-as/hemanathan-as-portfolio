"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { TechStackSection } from "@/components/TechStackSection";
import { WorkSection } from "@/components/WorkSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection, SiteFooter } from "@/components/ContactSection";
import { ThemeToggle } from "@/components/ThemeToggle";

const SECTIONS = [
  { id: "top", label: "Hero" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/**
 * Coordinates the Hero and About sections inside a single editorial frame,
 * driving the scroll-scrubbed Hero-to-About cinematic portrait glide,
 * SVG DrawSVG/MotionPath guide animation, active section indicator, and floating controls.
 */
export function PortfolioExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgOverlayRef = useRef<SVGSVGElement>(null);
  const guidePathRef = useRef<SVGPathElement>(null);
  const guideOrbRef = useRef<SVGCircleElement>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  const [showFloatingNav, setShowFloatingNav] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  const clearHoverCloseTimer = () => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const openMenu = () => {
    clearHoverCloseTimer();
    setMenuOpen((prev) => {
      if (!prev) {
        hoverOpenedAtRef.current = performance.now();
      }
      return true;
    });
  };

  const scheduleCloseMenu = () => {
    clearHoverCloseTimer();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setMenuOpen(false);
    }, 120);
  };

  useEffect(() => {
    return () => clearHoverCloseTimer();
  }, []);

  // Track when the Hero header scrolls out of view so floating controls appear
  useEffect(() => {
    const heroHeader = document.querySelector("[data-hero-header]");
    if (!heroHeader) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowFloatingNav(!entry.isIntersecting);
        if (entry.isIntersecting) {
          clearHoverCloseTimer();
          setMenuOpen(false);
        }
      },
      { threshold: 0 },
    );

    observer.observe(heroHeader);
    return () => observer.disconnect();
  }, []);

  // Dismiss menu cleanly on outside pointer press
  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDownOutside = (event: PointerEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        clearHoverCloseTimer();
        setMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDownOutside);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDownOutside);
    };
  }, [menuOpen]);

  useGSAP(
    () => {
      const container = containerRef.current;
      const heroSlot = container?.querySelector<HTMLElement>(
        "[data-hero-portrait-slot]",
      );
      const heroLayer = container?.querySelector<HTMLElement>(
        "[data-hero-portrait-layer]",
      );
      const aboutSlot = container?.querySelector<HTMLElement>(
        "[data-about-portrait-slot]",
      );
      const aboutCard = container?.querySelector<HTMLElement>(
        "[data-about-portrait-card]",
      );
      const colorLayer = container?.querySelector<HTMLElement>(
        "[data-about-color-layer]",
      );
      const shutterLine = container?.querySelector<HTMLElement>(
        "[data-about-shutter-line]",
      );
      const innerImgs = container?.querySelectorAll<HTMLElement>(
        ".data-about-img",
      );
      const svgRect = container?.querySelector<SVGRectElement>(
        "[data-about-svg-rect]",
      );
      const svgCorners = container?.querySelectorAll<SVGPathElement>(
        "[data-about-svg-corner]",
      );
      const guidePath = guidePathRef.current;
      const guideOrb = guideOrbRef.current;

      const mm = gsap.matchMedia();

      // Track active section cleanly for floating section indicator
      SECTIONS.forEach((sec) => {
        const el = container?.querySelector<HTMLElement>(`#${sec.id}`);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveSection(sec.id),
          onEnterBack: () => setActiveSection(sec.id),
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!container || !heroSlot || !heroLayer || !aboutSlot || !aboutCard) {
          return;
        }

        // Compute dynamic curved SVG path between Hero portrait and About portrait
        const computeCoords = () => {
          const cRect = container.getBoundingClientRect();
          const hRect = heroSlot.getBoundingClientRect();
          const aRect = aboutSlot.getBoundingClientRect();

          const hCx = hRect.left + hRect.width / 2;
          const hCy = hRect.top + hRect.height / 2;
          const aCx = aRect.left + aRect.width / 2;
          const aCy = aRect.top + aRect.height / 2;

          if (guidePath) {
            const x1 = hCx - cRect.left;
            const y1 = hCy - cRect.top;
            const x2 = aCx - cRect.left;
            const y2 = aCy - cRect.top;
            const midY = (y1 + y2) / 2;
            if (Math.abs(y2 - y1) > 8) {
              guidePath.setAttribute(
                "d",
                `M ${x1.toFixed(1)},${y1.toFixed(1)} C ${x1.toFixed(1)},${midY.toFixed(1)} ${x2.toFixed(1)},${midY.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`,
              );
            }
          }

          return {
            dx: hCx - aCx,
            dy: hCy - aCy,
            sx: hRect.width / (aRect.width || 1),
            sy: hRect.height / (aRect.height || 1),
          };
        };

        let metrics = computeCoords();

        const refreshListener = () => {
          metrics = computeCoords();
        };
        ScrollTrigger.addEventListener("refreshInit", refreshListener);

        // Cinematic scroll-scrubbed trajectory: lift, subtle camera tilt, Ken Burns settle, and shutter color wipe
        const cinemaTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#top",
            start: "18% top",
            endTrigger: "#about",
            end: "bottom bottom",
            scrub: 0.85,
            invalidateOnRefresh: true,
          },
        });

        cinemaTl
          .fromTo(
            heroLayer,
            { autoAlpha: 1 },
            { autoAlpha: 0, duration: 0.08, ease: "none" },
            0,
          )
          .fromTo(
            aboutCard,
            {
              autoAlpha: 0,
              x: () => metrics.dx,
              y: () => metrics.dy,
              scaleX: () => metrics.sx,
              scaleY: () => metrics.sy,
              rotateZ: 0,
              boxShadow: "0 0 0 rgba(0,0,0,0)",
            },
            {
              autoAlpha: 1,
              duration: 0.06,
              ease: "none",
            },
            0,
          )
          // Mid-flight elevation & subtle camera tilt (non-overlapping with settle)
          .to(
            aboutCard,
            {
              rotateZ: -1.8,
              boxShadow: "0 28px 60px -15px rgba(20, 19, 17, 0.28)",
              duration: 0.44,
              ease: "power2.out",
            },
            0.06,
          )
          .to(
            aboutCard,
            {
              rotateZ: 0,
              boxShadow: "0 4px 16px -4px rgba(20, 19, 17, 0.08)",
              duration: 0.5,
              ease: "power2.inOut",
            },
            0.5,
          )
          // Precision positional glide from Hero slot into About center frame
          .to(
            aboutCard,
            {
              x: 0,
              y: 0,
              scaleX: 1,
              scaleY: 1,
              duration: 0.94,
              ease: "power3.inOut",
            },
            0.06,
          );

        // Subtle Ken Burns optical zoom settle inside the portrait frame
        if (innerImgs && innerImgs.length > 0) {
          cinemaTl.fromTo(
            innerImgs,
            { scale: 1.12 },
            { scale: 1, duration: 0.92, ease: "power2.out" },
            0.08,
          );
        }

        // Cinema shutter wipe revealing full natural color from bottom-to-top
        if (colorLayer) {
          cinemaTl.fromTo(
            colorLayer,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.65,
              ease: "power2.inOut",
            },
            0.25,
          );
        }

        // GPU-composited amber scanline sweeping along the shutter reveal edge
        if (shutterLine && colorLayer) {
          cinemaTl
            .fromTo(
              shutterLine,
              { y: 0, autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.06, ease: "none" },
              0.24,
            )
            .to(
              shutterLine,
              {
                y: () => -(colorLayer.clientHeight || 380),
                duration: 0.62,
                ease: "power2.inOut",
              },
              0.25,
            )
            .to(shutterLine, { autoAlpha: 0, duration: 0.08, ease: "none" }, 0.87);
        }

        // SVG curved guide DrawSVG + safe getPointAtLength orb tracking the portrait glide
        if (guidePath && guideOrb && guidePath.getClientRects().length > 0) {
          const orbProxy = { progress: 0 };
          cinemaTl
            .fromTo(
              guidePath,
              { drawSVG: "0% 0%", opacity: 0.9 },
              { drawSVG: "0% 100%", opacity: 0.9, duration: 0.78, ease: "none" },
              0.05,
            )
            .to(
              guidePath,
              { opacity: 0, duration: 0.17, ease: "power1.out" },
              0.83,
            )
            .fromTo(
              guideOrb,
              { autoAlpha: 0 },
              {
                autoAlpha: 1,
                duration: 0.08,
              },
              0.05,
            )
            .to(
              orbProxy,
              {
                progress: 1,
                duration: 0.85,
                ease: "power3.inOut",
                onUpdate: () => {
                  try {
                    const total = guidePath.getTotalLength();
                    if (total > 4) {
                      const pt = guidePath.getPointAtLength(
                        total * orbProxy.progress,
                      );
                      guideOrb.setAttribute("cx", pt.x.toFixed(1));
                      guideOrb.setAttribute("cy", pt.y.toFixed(1));
                    }
                  } catch {
                    // Ignore transient SVG measurement errors during unmount/resize
                  }
                },
              },
              0.05,
            )
            .to(guideOrb, { autoAlpha: 0, duration: 0.1 }, 0.9);
        }

        // SVG viewfinder frame border & corner brackets lock in around About portrait
        if (svgRect) {
          cinemaTl.fromTo(
            svgRect,
            { drawSVG: "0% 0%" },
            { drawSVG: "0% 100%", duration: 0.45, ease: "power2.out" },
            0.55,
          );
        }
        if (svgCorners && svgCorners.length > 0) {
          cinemaTl.fromTo(
            svgCorners,
            { drawSVG: "0% 0%" },
            {
              drawSVG: "0% 100%",
              duration: 0.3,
              stagger: 0.04,
              ease: "power2.out",
            },
            0.7,
          );
        }

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", refreshListener);
        };
      });
    },
    { scope: containerRef },
  );

  const handleScrollToSection = (id: string) => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      document.getElementById(id)?.scrollIntoView();
      return;
    }
    gsap.to(window, {
      duration: 0.75,
      scrollTo: { y: `#${id}`, offsetY: 0 },
      ease: "power3.inOut",
    });
  };

  return (
    <div className="relative w-full overflow-x-clip bg-[var(--bg)] text-[var(--ink)]">
      {/* Floating Utility Controls (shown after scrolling past Hero header) */}
      <div
        className={`fixed right-3 top-3 z-40 flex items-stretch gap-2 transition-all duration-300 sm:right-6 sm:top-5 ${
          showFloatingNav
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="h-11 w-11 border border-[var(--grid-border)] bg-[var(--bg)] shadow-sm">
          <ThemeToggle />
        </div>

        <div
          ref={menuContainerRef}
          className="relative"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") openMenu();
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") scheduleCloseMenu();
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              clearHoverCloseTimer();
              setMenuOpen(false);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && menuOpen) {
              e.stopPropagation();
              clearHoverCloseTimer();
              setMenuOpen(false);
              menuTriggerRef.current?.focus();
            }
          }}
        >
          <button
            ref={menuTriggerRef}
            type="button"
            onClick={(e) => {
              clearHoverCloseTimer();
              if (
                e.detail > 0 &&
                menuOpen &&
                performance.now() - hoverOpenedAtRef.current < 450
              ) {
                return;
              }
              setMenuOpen((prev) => !prev);
            }}
            aria-expanded={menuOpen}
            aria-controls="floating-quick-nav"
            aria-label={
              menuOpen ? "Close quick navigation" : "Open quick navigation"
            }
            className="flex h-11 w-11 cursor-pointer items-center justify-center bg-[var(--badge-bg)] text-[var(--badge-ink)] shadow-sm transition-all duration-150 hover:opacity-90 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Gap-free hover bridge (pt-2) + origin-top-right reveal */}
          <div
            id="floating-quick-nav"
            aria-hidden={!menuOpen}
            className={`absolute right-0 top-full pt-2 origin-top-right transition-all duration-150 ease-out motion-reduce:transition-none ${
              menuOpen
                ? "visible translate-y-0 scale-100 opacity-100"
                : "pointer-events-none invisible -translate-y-1 scale-95 opacity-0"
            }`}
          >
            <nav
              aria-label="Quick section navigation"
              className="w-52 border border-[var(--grid-border)] bg-[var(--bg)] p-1.5 shadow-lg"
            >
              {SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                const displayLabel =
                  sec.id === "stack" ? "Tech Stack" : sec.label;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={(e) => {
                      e.preventDefault();
                      clearHoverCloseTimer();
                      setMenuOpen(false);
                      handleScrollToSection(sec.id);
                    }}
                    className={`flex items-center justify-between px-3 py-2 text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--accent)]/18 font-semibold text-[var(--ink)]"
                        : "text-[var(--ink)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    <span>{displayLabel}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                      />
                    )}
                  </a>
                );
              })}

              <div className="my-1 border-t border-[var(--grid-border)]" />

              <a
                href="/resume/hemanathan-as-resume.pdf"
                target="_blank"
                rel="noreferrer"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  clearHoverCloseTimer();
                  setMenuOpen(false);
                }}
                className="block px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                View Resume
              </a>
            </nav>
          </div>
        </div>
      </div>

      {/* Main Full-Width Editorial Container */}
      <div
        ref={containerRef}
        className="relative w-full bg-[var(--bg)]"
      >
        {/* Dynamic SVG Scroll Path Overlay connecting Hero portrait -> About portrait */}
        <svg
          ref={svgOverlayRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
        >
          <path
            ref={guidePathRef}
            d="M 0,0 C 0,40 0,80 0,120"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="opacity-0"
          />
          <circle
            ref={guideOrbRef}
            r="5"
            fill="var(--accent)"
            className="opacity-0"
          />
        </svg>

        <HeroSection />
        <AboutSection />
        <TechStackSection />
        <WorkSection />
        <ExperienceSection />
        <ContactSection />
        <SiteFooter />
      </div>
    </div>
  );
}
