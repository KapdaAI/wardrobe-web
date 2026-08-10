import type { ReactNode } from "react";
import { Reveal, Stagger, StaggerItem } from "./motion";

const swatches = ["var(--sw-olive)", "var(--sw-sand)", "var(--sw-blue)", "var(--sw-rust)"];

const features: { n: string; title: string; body: string; extra?: ReactNode }[] = [
  {
    n: "01",
    title: "Ghost-mannequin cutouts",
    body: "Background removed, shape cleaned up. Your closet looks like a catalog, not a camera roll.",
  },
  {
    n: "02",
    title: "Top or bottom, called for you",
    body: "The AI picks one and you confirm. Footwear and accessories you still set yourself — that's next on the list.",
  },
  {
    n: "03",
    title: "Colors, named",
    body: 'Up to three dominant shades, named in words you\'d actually use. "Olive", not "#6B7A45".',
    extra: (
      <div className="mt-3.5 flex gap-1.5">
        {swatches.map((c) => (
          <span
            key={c}
            className="h-5 w-5 rounded-md"
            style={{ background: c }}
          />
        ))}
      </div>
    ),
  },
  {
    n: "04",
    title: "Tags you invent",
    body: "No fixed taxonomy to learn. Make up \"chaotic monday\" if you want — tags cut across wardrobes, items and outfits alike.",
  },
  {
    n: "05",
    title: "Bulk import",
    body: "Send up to ten photos at once and they process in the background while you get on with your day.",
    extra: (
      <>
        <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-line-soft">
          <div className="h-full w-[70%] bg-accent" />
        </div>
        <div className="mt-[7px] text-[10px] font-medium tracking-[0.1em] text-muted-dim uppercase">
          7 of 10 processed
        </div>
      </>
    ),
  },
  {
    n: "06",
    title: "Laundry awareness",
    body: "Mark a piece dirty and it greys out everywhere — no outfit can use it until it's back.",
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="border-t border-line bg-bg-deep">
      <div className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10">
        <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end lg:gap-10">
          <h2 className="max-w-[520px] text-[clamp(26px,6.5vw,48px)] leading-[1.02] font-extrabold tracking-[-0.03em] uppercase">
            <span className="block">The boring part</span>
            <span className="block text-accent">is automated.</span>
          </h2>
          <p className="max-w-[380px] text-[15px] leading-[1.6] text-muted-dim">
            Cataloguing a closet by hand is why every other wardrobe app dies at
            twelve items. Fitted does the data entry for you.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <StaggerItem
              key={f.n}
              className="rounded-[22px] border border-line-soft bg-surface p-[26px]"
            >
              <div className="font-serif text-[30px] text-accent italic">
                {f.n}
              </div>
              <div className="mt-3.5 text-[17px] font-extrabold">{f.title}</div>
              <div className="mt-2 text-[14px] leading-[1.6] text-muted">
                {f.body}
              </div>
              {f.extra}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
