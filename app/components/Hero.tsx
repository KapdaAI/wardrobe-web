import { AccentButton, GhostButton, Badge, AndroidGlyph } from "./ui";
import { PhoneMock } from "./PhoneMock";
import { HeroReveal } from "./motion";
import { ANDROID_APK } from "../lib/links";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[image:var(--grad-hero)]"
    >
      {/* radial mint glow, top-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[180px] -right-[120px] h-[640px] w-[640px] rounded-full bg-[image:var(--glow-radial)]"
      />
      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[60px] px-6 pt-20 pb-24 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24 lg:pb-28">
        <div>
          <HeroReveal>
            <Badge>Smart Capture is live</Badge>
          </HeroReveal>
          <HeroReveal delay={0.06}>
            <h1 className="mt-[26px] text-[clamp(26px,6.8vw,82px)] leading-[0.94] font-extrabold tracking-[-0.035em] uppercase">
              <span className="block">You own</span>
              <span className="block">enough clothes.</span>
              <span className="block text-accent">Wear them.</span>
            </h1>
          </HeroReveal>
          <HeroReveal delay={0.14}>
            <p className="mt-6 max-w-[480px] text-[17px] leading-[1.6] text-muted text-pretty sm:text-[18px]">
              Snap your closet once — our AI cuts each piece out of its
              background and names its colors. Then build fits from what you
              already own and drop them onto your week.
            </p>
          </HeroReveal>
          <HeroReveal delay={0.22}>
            <div className="mt-9 flex flex-wrap gap-[14px]">
              <AccentButton href={ANDROID_APK}>
                <AndroidGlyph className="mr-2.5 h-[15px] w-[15px]" />
                Download for Android
              </AccentButton>
              <GhostButton href="#ai">See how it works</GhostButton>
            </div>
          </HeroReveal>
          <HeroReveal delay={0.3}>
            <div className="mt-[30px]">
              <span className="text-[13px] text-muted-dim">
                Free while we build it · iOS coming · sign in with Google,
                that&apos;s the whole signup
              </span>
            </div>
          </HeroReveal>
        </div>

        <HeroReveal delay={0.18}>
          <PhoneMock />
        </HeroReveal>
      </div>
    </section>
  );
}
