import Link from "next/link";
import { ANDROID_APK, CONTACTS } from "../lib/links";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "Smart Capture", href: "#ai" },
  { label: "Upcoming", href: "#upcoming" },
  { label: "Download", href: "#download" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-deep">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <div className="text-[17px] font-extrabold tracking-[0.14em] text-accent">
            FITTED
          </div>
          <div className="mt-3 max-w-[250px] text-[13px] leading-[1.6] text-muted-dim">
            The wardrobe app that makes you wear what you already own.
          </div>
          <Link
            href={ANDROID_APK}
            // Same tab on purpose — a new tab strands the download on Android
            // Chrome. See isFileDownload() in ui.tsx.
            className="mt-4 inline-block text-[13px] font-semibold text-accent transition-opacity hover:opacity-80"
          >
            Download for Android ↗
          </Link>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="text-[10px] font-bold tracking-[0.14em] text-ink uppercase">
            Product
          </div>
          {productLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-[13px] text-muted-dim transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/privacy"
            className="text-[13px] text-muted-dim transition-colors hover:text-ink"
          >
            Privacy
          </Link>
        </div>

        {/* Two people, two real inboxes — no support desk to pretend about. */}
        <div className="flex flex-col gap-2.5">
          <div className="text-[10px] font-bold tracking-[0.14em] text-ink uppercase">
            Talk to us
          </div>
          <div className="max-w-[280px] text-[13px] leading-[1.6] text-muted-dim">
            It&apos;s the two of us building this. Mail either one — we read
            everything.
          </div>
          <div className="mt-1 flex flex-col gap-2">
            {CONTACTS.map((c) => (
              <a
                key={c.email}
                href={`mailto:${c.email}`}
                className="group text-[13px] text-muted-dim transition-colors hover:text-ink"
              >
                <span className="font-semibold text-ink">{c.name}</span>
                <span className="mx-1.5 text-muted-faint">·</span>
                <span className="underline decoration-line-md underline-offset-2 transition-colors group-hover:decoration-accent">
                  {c.email}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] border-t border-line px-6 py-[22px] sm:px-10">
        <span className="text-[12px] text-muted-faint">
          © 2026 Fitted. Made for people with too many clothes.
        </span>
      </div>
    </footer>
  );
}
