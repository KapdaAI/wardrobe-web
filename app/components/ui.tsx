import Link from "next/link";
import type { ReactNode } from "react";
import { Pressable } from "./motion";

/** External links open in a new tab; in-page anchors and routes don't. */
function isExternal(href: string) {
  return href.startsWith("http");
}

/**
 * A link that hands back a file rather than a page — the APK download.
 *
 * These must NOT open in a new tab. Android Chrome strands the download when
 * it starts in a fresh tab that immediately follows a cross-origin redirect
 * (GitHub's /releases/latest/download/... → signed asset URL): the progress
 * entry appears and then never completes. Same-tab navigation downloads fine,
 * which is why the GitHub release page always worked.
 */
function isFileDownload(href: string) {
  return /\.(apk|aab|ipa|zip|dmg)(\?|#|$)/i.test(href);
}

function linkProps(href: string) {
  return isExternal(href) && !isFileDownload(href)
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};
}

/** Accent-filled pill CTA. Defaults to the download section. */
export function AccentButton({
  href = "#download",
  children,
  className = "",
  glow = true,
}: {
  href?: string;
  children: ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <Pressable>
      <Link
        href={href}
        {...linkProps(href)}
        className={`inline-flex items-center justify-center rounded-full bg-accent px-[34px] py-[19px] text-[13px] font-extrabold tracking-[0.04em] text-on-accent uppercase ${
          glow ? "shadow-[var(--glow-cta)]" : ""
        } ${className}`}
      >
        {children}
      </Link>
    </Pressable>
  );
}

/** Outlined pill CTA. */
export function GhostButton({
  href = "#download",
  children,
  className = "",
}: {
  href?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Pressable>
      <Link
        href={href}
        {...linkProps(href)}
        className={`inline-flex items-center justify-center rounded-full border border-line-strong px-[30px] py-[19px] text-[13px] font-bold tracking-[0.04em] text-ink uppercase transition-colors duration-200 hover:border-accent ${className}`}
      >
        {children}
      </Link>
    </Pressable>
  );
}

/** Small mint dot + uppercase micro-label pill. */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-[9px] rounded-full border border-line-strong px-4 py-2">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      <span className="text-[10.5px] font-bold tracking-[0.14em] text-accent uppercase">
        {children}
      </span>
    </div>
  );
}

/** Android robot head — drawn inline so nothing loads from a CDN. */
export function AndroidGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      focusable="false"
      className={`h-[14px] w-[14px] shrink-0 ${className}`}
      fill="currentColor"
    >
      <path d="M6 9.5h12v7.2a1.3 1.3 0 0 1-1.3 1.3H7.3A1.3 1.3 0 0 1 6 16.7V9.5Zm-2.1 0a1.15 1.15 0 0 1 1.15 1.15v4.1a1.15 1.15 0 0 1-2.3 0v-4.1A1.15 1.15 0 0 1 3.9 9.5Zm16.2 0a1.15 1.15 0 0 1 1.15 1.15v4.1a1.15 1.15 0 0 1-2.3 0v-4.1A1.15 1.15 0 0 1 20.1 9.5ZM9 18.6h1.6v2.25a1.15 1.15 0 0 1-2.3 0V18.6H9Zm4.4 0H15v2.25a1.15 1.15 0 0 1-2.3 0V18.6h.7ZM8.6 3.3l.93 1.7A6.4 6.4 0 0 1 12 4.5c.9 0 1.74.18 2.47.5l.93-1.7a.3.3 0 0 1 .53.29l-.92 1.68A5.6 5.6 0 0 1 18 8.6H6a5.6 5.6 0 0 1 2.99-3.33l-.92-1.68a.3.3 0 1 1 .53-.29ZM9.4 6.6a.6.6 0 1 0 0 1.2.6.6 0 0 0 0-1.2Zm5.2 0a.6.6 0 1 0 0 1.2.6.6 0 0 0 0-1.2Z" />
    </svg>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <span className={`text-[12px] font-extrabold text-accent ${className}`}>
      ✓
    </span>
  );
}

/** Uppercase eyebrow label above a section heading. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="text-[10.5px] font-bold tracking-[0.16em] text-accent uppercase">
      {children}
    </div>
  );
}
