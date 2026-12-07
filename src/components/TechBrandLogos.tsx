import type { SVGProps } from "react";

export type TechBrandKey =
  | "react"
  | "nextjs"
  | "ts"
  | "js"
  | "tailwind"
  | "html"
  | "gsap"
  | "three"
  | "mobile"
  | "vite"
  | "redux"
  | "router"
  | "flow"
  | "charts"
  | "figma"
  | "node"
  | "express"
  | "fastapi"
  | "python"
  | "rest"
  | "micro"
  | "mongo"
  | "postgres"
  | "mysql"
  | "redis"
  | "vector"
  | "gemini"
  | "claude"
  | "openai"
  | "langgraph"
  | "rag"
  | "livekit"
  | "socket"
  | "pip"
  | "jwt"
  | "fcm"
  | "jest"
  | "postman"
  | "monaco"
  | "aws"
  | "docker"
  | "nginx"
  | "cicd"
  | "git";

interface LogoProps extends SVGProps<SVGSVGElement> {
  brand: TechBrandKey;
}

/**
 * Renders clean, crisp vector brand marks for languages, frameworks,
 * databases, AI platforms, and cloud tools using currentColor / theme accents.
 */
export function TechBrandLogo({ brand, className = "h-4 w-4", ...rest }: LogoProps) {
  switch (brand) {
    case "react":
    case "mobile":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 16V8l7.5 9.5M15.5 8v5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "ts":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 11.5h5M9 11.5V18M14 17.3c.6.5 1.4.7 2.2.7 1.1 0 1.8-.5 1.8-1.4 0-.8-.5-1.2-1.7-1.6l-.7-.2c-1-.3-1.5-.8-1.5-1.6 0-1 .8-1.7 2-1.7.8 0 1.4.2 1.9.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10.5 11.5v4.8c0 1.2-.6 1.8-1.7 1.8-.6 0-1.1-.2-1.5-.6M14 17.3c.6.5 1.4.7 2.2.7 1.1 0 1.8-.5 1.8-1.4 0-.8-.5-1.2-1.7-1.6l-.7-.2c-1-.3-1.5-.8-1.5-1.6 0-1 .8-1.7 2-1.7.8 0 1.4.2 1.9.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path d="M6 10.5c1-3 3-4.5 6-4.5 3.5 0 4.5 2.5 6 3 1.2.4 2.2.1 3-.9-1 3-3 4.4-6 4.4-3.5 0-4.5-2.5-6-3-1.2-.4-2.2-.1-3 1Zm-3 6c1-3 3-4.5 6-4.5 3.5 0 4.5 2.5 6 3 1.2.4 2.2.1 3-.9-1 3-3 4.4-6 4.4-3.5 0-4.5-2.5-6-3-1.2-.4-2.2-.1-3 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path d="M12 3c-3.5 0-3.3 1.5-3.3 1.5v1.6h3.4v.6H6.9S4 6.4 4 10.2c0 3.8 2.5 3.7 2.5 3.7h1.5v-1.8s-.1-2.5 2.5-2.5h3.3s2.4.1 2.4-2.3V5.2S16.5 3 12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 21c3.5 0 3.3-1.5 3.3-1.5v-1.6h-3.4v-.6h5.2s2.9.3 2.9-3.5c0-3.8-2.5-3.7-2.5-3.7H16v1.8s.1 2.5-2.5 2.5h-3.3S7.8 14.3 7.8 16.7v2.1S7.5 21 12 21Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="10.2" cy="5.2" r="0.7" fill="currentColor" />
          <circle cx="13.8" cy="18.8" r="0.7" fill="currentColor" />
        </svg>
      );

    case "node":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path d="M12 2.5 20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2L12 2.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.5 14.5v-5l5 5v-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path d="M4 14.5c0-2.5 1.8-4 4-4 2.1 0 3.5 1.3 3.5 3.3v.5H4.3M4.5 14.5c.3 1.7 1.6 2.8 3.6 2.8 1.2 0 2.2-.4 2.9-1.1M14 10.5l5.5 6.8M19.5 10.5 14 17.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "fastapi":
    case "gsap":
    case "vite":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M13.2 6.5 8.5 13h3.6l-1.3 4.5 4.7-6.5h-3.6l1.3-4.5Z" fill="currentColor" />
        </svg>
      );

    case "three":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path d="M4 4.5 20 8.8 8.3 20.5 4 4.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 6.7 6.2 12.5l8 2.2L12 6.7Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );

    case "mongo":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path d="M12 3c2.8 3.1 4.8 6.4 4.8 9.8 0 3.3-2 5.6-4.8 6.8-2.8-1.2-4.8-3.5-4.8-6.8C7.2 9.4 9.2 6.1 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 8v13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "postgres":
    case "mysql":
    case "vector":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );

    case "redis":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path d="M12 4 20 8l-8 4-8-4 8-4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="m4 12 8 4 8-4M4 16l8 4 8-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "gemini":
    case "claude":
    case "openai":
    case "langgraph":
    case "rag":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path d="M12 2.5c.8 4.9 4.6 8.7 9.5 9.5-4.9.8-8.7 4.6-9.5 9.5-.8-4.9-4.6-8.7-9.5-9.5 4.9-.8 8.7-4.6 9.5-9.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );

    case "livekit":
    case "socket":
    case "pip":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
          <path d="M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 19.1a10 10 0 0 1 0-14.2M19.1 4.9a10 10 0 0 1 0 14.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path d="M6 10h2.5v2.5H6V10Zm3.5 0H12v2.5H9.5V10Zm3.5 0h2.5v2.5H13V10Zm-3.5-3.5H12V9H9.5V6.5Zm3.5 0h2.5V9H13V6.5Z" stroke="currentColor" strokeWidth="1.3" />
          <path d="M3 13.5h15.5c1.5 0 2.7-.8 3-2-.7-.3-1.4-.2-2 .1-.3-1.2-1.1-2-2.2-2.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 13.5c0 3.8 3.2 6.5 8 6.5 4.8 0 8.2-2.3 9.8-6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "aws":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path d="M6.5 14a4 4 0 0 1-.4-7.9A5.5 5.5 0 0 1 16.8 7a3.5 3.5 0 0 1 .7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M5 17.5c4.2 2.4 9.8 2.4 14 0M17.5 16l2.2 1.2-.8 2.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "git":
    case "cicd":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <circle cx="7" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17" cy="9" r="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7 8v8M17 11c0 3.5-3 4-10 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path d="M8 7 3.5 12 8 17M16 7l4.5 5-4.5 5M13.5 5l-3 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
