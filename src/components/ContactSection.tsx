"use client";

import { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SITEMAP_LINKS = [
  { href: "#top", label: "Hero" },
  { href: "#about", label: "About" },
  { href: "#stack", label: "Tech Stack" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

/**
 * Editorial Contact section featuring a direct View/Download Resume block
 * and an accessible 3-field form (Name, Email, Message) following Modern Web
 * Guidance validation timing and focus-routing rules.
 */
export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [touched, setTouched] = useState<Record<keyof FormErrors, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    text: string;
    fallbackEmail?: string;
  } | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        if (!section) return;

        const docPaths = section.querySelectorAll<SVGGeometryElement>(
          "[data-contact-svg-draw]",
        );
        if (docPaths.length > 0) {
          gsap.fromTo(
            docPaths,
            { drawSVG: "0% 0%" },
            {
              drawSVG: "0% 100%",
              duration: 0.85,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "[data-contact-resume-card]",
                start: "top 82%",
                once: true,
              },
            },
          );
        }
      });
    },
    { scope: sectionRef },
  );

  const validateField = (
    field: keyof FormErrors,
    value: string,
  ): string | undefined => {
    const trimmed = value.trim();
    if (field === "name") {
      if (!trimmed) return "Please enter your name.";
    }
    if (field === "email") {
      if (!trimmed) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(trimmed)) {
        return "Enter a valid email address (e.g., name@example.com).";
      }
    }
    if (field === "message") {
      if (!trimmed) return "Please enter a brief message.";
      if (trimmed.length < 10) {
        return "Please write at least 10 characters so I know how to help.";
      }
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (value.trim().length > 0 || errors[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors: FormErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      message: validateField("message", message),
    };

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);
    setSubmitStatus(null);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fallbackEmail?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
          if (payload.fieldErrors.name) nameRef.current?.focus();
          else if (payload.fieldErrors.email) emailRef.current?.focus();
          else if (payload.fieldErrors.message) messageRef.current?.focus();
        }
        setSubmitStatus({
          type: "error",
          text:
            payload.error ||
            "Could not send your message. Please try again or email hems.cloud.2k01@gmail.com.",
          fallbackEmail: payload.fallbackEmail,
        });
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      setTouched({ name: false, email: false, message: false });
      setErrors({});
      setSubmitStatus({
        type: "success",
        text:
          payload.message || "Message sent successfully! I'll get back to you soon.",
      });
    } catch {
      setSubmitStatus({
        type: "error",
        text: "Network error while sending your message. Please email hems.cloud.2k01@gmail.com directly.",
        fallbackEmail: "hems.cloud.2k01@gmail.com",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative z-20 w-full border-b border-[var(--grid-border)] bg-[var(--bg)] text-[var(--ink)]"
    >
      {/* Main 2-Column Split: Left Resume & Direct Details / Right 3-Field Form */}
      <div className="grid grid-cols-1 md:grid-cols-[0.92fr_1.08fr]">
        {/* Left Stage: Heading, View Resume Block & Quick Contact */}
        <div className="flex flex-col justify-between px-4 py-8 sm:px-8 sm:py-10 md:border-r md:border-[var(--grid-border)] lg:px-12 lg:py-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
              Contact
            </span>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-[clamp(2rem,4.2vw,3.4rem)] font-black leading-[0.98] tracking-[-0.03em] text-[var(--ink)]"
            >
              Let&apos;s build together
            </h2>

            <p className="mt-4 max-w-md text-justify text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Open to Full Stack Developer, Next.js, and AI Engineering roles or
              product builds. Send a message or view my resume below.
            </p>

            {/* View & Download Resume Block */}
            <div
              data-contact-resume-card
              className="relative mt-7 border border-[var(--grid-border)] bg-[var(--band-2)] p-5"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="pointer-events-none absolute -left-px -top-px h-5 w-5"
              >
                <path
                  data-contact-svg-draw
                  d="M 1 19 L 1 1 L 19 1"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="pointer-events-none absolute -bottom-px -right-px h-5 w-5"
              >
                <path
                  data-contact-svg-draw
                  d="M 1 19 L 19 19 L 19 1"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--accent)] text-[var(--accent-ink)]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    Curriculum Vitae · 1-Page ATS PDF
                  </div>
                  <h3 className="mt-0.5 font-display text-base font-black text-[var(--ink)] sm:text-lg">
                    Hemanathan A S — Resume
                  </h3>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href="/resume/hemanathan-as-resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] sm:text-sm"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href="/resume/hemanathan-as-resume.pdf"
                  download="Hemanathan-AS-Resume.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--grid-border)] bg-[var(--bg)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--surface)] sm:text-sm"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-reveal mt-8 space-y-2.5 border-t border-[var(--grid-border)] pt-6 text-sm">
            <a
              href="mailto:hems.cloud.2k01@gmail.com"
              className="flex items-center gap-2.5 font-medium text-[var(--ink)] transition-opacity hover:opacity-75"
            >
              <Mail
                className="h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <span>hems.cloud.2k01@gmail.com</span>
            </a>
            <a
              href="tel:+919361094253"
              className="flex items-center gap-2.5 font-medium text-[var(--ink)] transition-opacity hover:opacity-75"
            >
              <Phone
                className="h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <span>+91 9361094253</span>
            </a>
          </div>
        </div>

        {/* Right Stage: Accessible 3-Field Contact Form (Name, Email, Message) */}
        <div className="border-t border-[var(--grid-border)] bg-[var(--band-1)] px-4 py-8 sm:px-8 sm:py-10 md:border-t-0 lg:px-12 lg:py-14">
          <form
            aria-labelledby="contact-form-title"
            action="/api/contact"
            method="POST"
            onSubmit={handleSubmit}
            noValidate
            className="contact-reveal mx-auto max-w-xl"
          >
            {/* Hidden spam honeypot */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>
            <h3
              id="contact-form-title"
              className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink)]"
            >
              Send a Direct Message
            </h3>

            <div className="mt-6 space-y-5">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-sm font-semibold text-[var(--ink)]"
                >
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  value={name}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    setName(nextVal);
                    setSubmitStatus(null);
                    if (errors.name) {
                      setErrors((prev) => ({
                        ...prev,
                        name: validateField("name", nextVal),
                      }));
                    }
                  }}
                  onBlur={() => handleBlur("name", name)}
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  placeholder="Your full name"
                  className="min-h-[48px] w-full border border-[var(--grid-border)] bg-[var(--bg)] px-3.5 py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--muted)]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                />
                {touched.name && errors.name && (
                  <p
                    id="contact-name-error"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-sm font-semibold text-[var(--ink)]"
                >
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  value={email}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    setEmail(nextVal);
                    setSubmitStatus(null);
                    if (errors.email) {
                      setErrors((prev) => ({
                        ...prev,
                        email: validateField("email", nextVal),
                      }));
                    }
                  }}
                  onBlur={() => handleBlur("email", email)}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  placeholder="you@company.com"
                  className="min-h-[48px] w-full border border-[var(--grid-border)] bg-[var(--bg)] px-3.5 py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--muted)]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                />
                {touched.email && errors.email && (
                  <p
                    id="contact-email-error"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-semibold text-[var(--ink)]"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  enterKeyHint="done"
                  required
                  value={message}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    setMessage(nextVal);
                    setSubmitStatus(null);
                    if (errors.message) {
                      setErrors((prev) => ({
                        ...prev,
                        message: validateField("message", nextVal),
                      }));
                    }
                  }}
                  onBlur={() => handleBlur("message", message)}
                  aria-invalid={Boolean(touched.message && errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  placeholder="Tell me about your role, project timeline, or idea..."
                  className="min-h-[120px] w-full resize-y border border-[var(--grid-border)] bg-[var(--bg)] px-3.5 py-2.5 text-base text-[var(--ink)] placeholder:text-[var(--muted)]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                />
                {touched.message && errors.message && (
                  <p
                    id="contact-message-error"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <div role="status" aria-live="polite" className="min-h-[24px]">
                {submitStatus?.type === "success" && (
                  <p className="inline-flex items-center gap-2 border border-emerald-600/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-[var(--ink)]">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{submitStatus.text}</span>
                  </p>
                )}
                {submitStatus?.type === "error" && (
                  <p className="inline-flex flex-wrap items-center gap-2 border border-red-600/30 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-600 dark:text-red-400">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitStatus.text}</span>
                    {submitStatus.fallbackEmail && (
                      <a
                        href={`mailto:${submitStatus.fallbackEmail}`}
                        className="underline underline-offset-2"
                      >
                        Open email client
                      </a>
                    )}
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/**
 * Editorial 4-column Footer with Contact details (email + mobile),
 * full Sitemap navigation, Connect links (LinkedIn, GitHub), and Based In location.
 */
export function SiteFooter() {
  return (
    <footer
      aria-label="Site footer"
      className="relative z-20 w-full bg-[var(--band-2)] text-[var(--ink)]"
    >
      <div className="grid grid-cols-1 divide-y divide-[var(--grid-border)] sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
        {/* 1. Contact */}
        <div className="px-5 py-7 sm:px-7 lg:px-8 lg:py-10">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)] sm:text-[11px]">
            Contact
          </span>
          <div className="mt-4 space-y-2.5 text-sm">
            <a
              href="mailto:hems.cloud.2k01@gmail.com"
              className="flex items-center gap-2 font-medium text-[var(--ink)] underline decoration-[var(--grid-border)] underline-offset-4 transition-colors hover:decoration-[var(--ink)]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
              <span className="break-all">hems.cloud.2k01@gmail.com</span>
            </a>
            <a
              href="tel:+919361094253"
              className="flex items-center gap-2 font-medium text-[var(--ink)] transition-opacity hover:opacity-75"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
              <span>+91 9361094253</span>
            </a>
          </div>
        </div>

        {/* 2. Sitemap (All Menus) */}
        <div className="px-5 py-7 sm:px-7 lg:px-8 lg:py-10">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)] sm:text-[11px]">
            Sitemap
          </span>
          <nav aria-label="Footer sitemap" className="mt-4">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {SITEMAP_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* 3. Connect (LinkedIn & GitHub) */}
        <div className="px-5 py-7 sm:px-7 lg:px-8 lg:py-10">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)] sm:text-[11px]">
            Connect
          </span>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href="https://www.linkedin.com/in/hemanathan-a-s-6241a1383/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] transition-opacity hover:opacity-75"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/hemanathan-as"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] transition-opacity hover:opacity-75"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://hemanathan.space/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] transition-opacity hover:opacity-75"
              >
                <span>hemanathan.space</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        {/* 4. Based In (Location) */}
        <div className="px-5 py-7 sm:px-7 lg:px-8 lg:py-10">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)] sm:text-[11px]">
            Based In
          </span>
          <div className="mt-4 space-y-1.5 text-sm">
            <div className="flex items-start gap-2 font-semibold text-[var(--ink)]">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <span>Thiruvannamalai, Tamil Nadu, India</span>
            </div>
            <p className="pl-6 text-xs text-[var(--muted)]">
              Chennai · Remote · Open to Relocation
            </p>
            <p className="pl-6 font-mono text-[11px] text-[var(--muted)]">
              IST (UTC+05:30)
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Colophon Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--grid-border)] bg-[var(--bg)] px-5 py-4 sm:px-7 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="font-brand text-base font-extrabold tracking-[-0.03em] text-[var(--ink)]">
            Hemanathan
          </span>
          <span className="font-mono text-[11px] text-[var(--muted)]">
            © 2026 Hemanathan A S
          </span>
        </div>

        <a
          href="/resume/hemanathan-as-resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
        >
          <span>View Resume</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
