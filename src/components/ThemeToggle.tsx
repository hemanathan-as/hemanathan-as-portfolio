"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

/**
 * Two-state color-scheme toggle synced with `<meta name="color-scheme">` and
 * `localStorage`, defaulting to the user's system preference.
 */
export function ThemeToggle() {
  useEffect(() => {
    const syncFromStorage = (event: StorageEvent) => {
      if (event.key !== "color-scheme") return;
      const meta = document.querySelector<HTMLMetaElement>(
        'meta[name="color-scheme"]',
      );
      if (!meta) return;
      const next =
        event.newValue === "light" || event.newValue === "dark"
          ? event.newValue
          : "light dark";
      meta.content = next;
    };

    window.addEventListener("storage", syncFromStorage);
    return () => window.removeEventListener("storage", syncFromStorage);
  }, []);

  const handleToggle = () => {
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]',
    );
    if (!meta) return;

    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const current =
      meta.content === "dark" || meta.content === "light"
        ? meta.content
        : systemDark
          ? "dark"
          : "light";

    const target = current === "dark" ? "light" : "dark";
    const systemCurrent = systemDark ? "dark" : "light";

    try {
      if (target !== systemCurrent) {
        localStorage.setItem("color-scheme", target);
        meta.content = target;
      } else {
        localStorage.removeItem("color-scheme");
        meta.content = "light dark";
      }
    } catch {
      meta.content = target;
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle color scheme"
      title="Toggle light/dark theme"
      className="flex h-full w-full cursor-pointer items-center justify-center px-4 text-[var(--ink)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
    >
      <span className="theme-icon-sun" aria-hidden="true">
        <Sun className="h-[18px] w-[18px] stroke-[1.75]" />
      </span>
      <span className="theme-icon-moon" aria-hidden="true">
        <Moon className="h-[18px] w-[18px] stroke-[1.75]" />
      </span>
    </button>
  );
}
