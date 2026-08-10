import { Badge, AndroidGlyph } from "./ui";
import { Reveal, Stagger, StaggerItem, Pressable } from "./motion";
import { ANDROID_APK, ANDROID_RELEASE } from "../lib/links";

const perks = [
  {
    n: "01",
    title: "Free for everyone in beta",
    body: "Every AI feature unlocked while we're testing. No card, no trial timer.",
  },
  {
    n: "02",
    title: "Delete it all, any time",
    body: "Items, outfits, photos, the whole account — one tap, and it's gone for good.",
  },
  {
    n: "03",
    title: "Shape what we build",
    body: "We're small enough that your reply actually changes the roadmap.",
  },
];

export function Download() {
  return (
    <section
      id="download"
      className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10 lg:py-28"
    >
      <Reveal className="mx-auto max-w-[760px] text-center">
        <Badge>Private beta · Android</Badge>
        <h2 className="mt-[22px] text-[clamp(30px,7.5vw,52px)] leading-[1.02] font-extrabold tracking-[-0.03em] uppercase">
          <span className="block">Get the</span>
          <span className="block text-accent">app.</span>
        </h2>
        <p className="mt-[18px] text-[16px] leading-[1.6] text-muted">
          Download it straight from GitHub — no store listing, no invite code,
          no queue. It&apos;s the same build we use ourselves.
        </p>
      </Reveal>

      {/* download card */}
      <Reveal delay={0.08} className="mx-auto mt-9 max-w-[620px]">
        <div className="rounded-[26px] border border-accent bg-[image:var(--grad-download)] p-7 text-center shadow-[var(--glow-cutout)]">
          <Pressable className="w-full">
            <a
              href={ANDROID_APK}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-[19px] text-[13px] font-extrabold tracking-[0.04em] text-on-accent uppercase shadow-[var(--glow-cta)]"
            >
              <AndroidGlyph className="h-[17px] w-[17px]" />
              Download for Android
            </a>
          </Pressable>

          {/* No version or size here on purpose — they'd go stale the moment a
              release is cut, and the link already resolves to the newest one. */}
          <div className="mt-3.5 text-[12.5px] text-muted-dim">
            Latest build · Android 64-bit ·{" "}
            <a
              href={ANDROID_RELEASE}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line-md underline-offset-2 transition-colors hover:text-ink"
            >
              release notes
            </a>
          </div>

          <p className="mx-auto mt-5 max-w-[420px] border-t border-line-soft pt-5 text-[12.5px] leading-[1.6] text-muted-dim">
            Android will warn you it&apos;s from an unknown source — that&apos;s
            normal for a direct download. Tap through and it installs like any
            other app.
          </p>
        </div>

        <p className="mt-4 text-center text-[13px] text-muted-dim">
          On iPhone? There&apos;s nothing to install yet — we&apos;re still
          getting through App Store setup.
        </p>
      </Reveal>

      {/* supporting cards */}
      <Stagger className="mx-auto mt-9 grid max-w-[900px] grid-cols-1 gap-5 sm:grid-cols-3">
        {perks.map((p) => (
          <StaggerItem
            key={p.n}
            className="rounded-[20px] border border-line-soft bg-surface-soft p-[22px]"
          >
            <div className="font-serif text-[26px] text-accent italic">{p.n}</div>
            <div className="mt-2.5 text-[15px] font-bold">{p.title}</div>
            <div className="mt-1.5 text-[13px] leading-[1.6] text-muted">
              {p.body}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
