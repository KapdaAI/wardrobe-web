import { Eyebrow } from "./ui";
import { Reveal, Stagger, StaggerItem } from "./motion";

/**
 * The honest roadmap. Everything here is explicitly NOT built — the section
 * exists so the rest of the page can stay strictly true to what ships today.
 * Only add an item we actually intend to build; nothing here may contradict a
 * product guardrail (see CLAUDE.md §Product Guardrails).
 */

const nextUp = [
  {
    title: "Footwear & accessories, detected",
    body: "They already exist as types — right now the AI only calls tops and bottoms. Next it learns the rest.",
  },
  {
    title: "Tag suggestions",
    body: "Fabric, pattern and season read straight off the photo, yours to accept or ignore. Today every tag is one you type.",
  },
  {
    title: "Bigger batches",
    body: "Bulk import handles ten photos at a time. We want it to swallow a whole wardrobe in one go.",
  },
  {
    title: "Confidence on every guess",
    body: "See how sure the AI is before you accept it, and correct it in one tap.",
  },
  {
    title: "iOS",
    body: "Android is live as a direct download today. TestFlight is next in the queue.",
  },
];

const later = [
  "Outfit suggestions from what you own",
  "Weather-aware week planning",
  "On-body virtual try-on",
  "Import straight from Myntra & Ajio",
  "Hindi & Hinglish throughout",
];

export function Upcoming() {
  return (
    <section id="upcoming" className="border-t border-line bg-bg-deep">
      <div className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10">
        <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end lg:gap-10">
          <div>
            <Eyebrow>Not built yet</Eyebrow>
            <h2 className="mt-4 max-w-[560px] text-[clamp(26px,6.5vw,48px)] leading-[1.02] font-extrabold tracking-[-0.03em] uppercase">
              <span className="block">Everything above</span>
              <span className="block">works today.</span>
              <span className="block text-accent">This part doesn&apos;t.</span>
            </h2>
          </div>
          <p className="max-w-[380px] text-[15px] leading-[1.6] text-muted-dim">
            We&apos;d rather show you the gap than pretend it isn&apos;t there.
            Here&apos;s what we&apos;re building next — and what&apos;s further
            out.
          </p>
        </Reveal>

        {/* Next up — concrete, in progress */}
        <Stagger className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {nextUp.map((f) => (
            <StaggerItem
              key={f.title}
              className="rounded-[22px] border border-line-soft bg-surface p-[26px]"
            >
              <div className="text-[10px] font-bold tracking-[0.14em] text-accent uppercase">
                Next up
              </div>
              <div className="mt-3 text-[17px] font-extrabold">{f.title}</div>
              <div className="mt-2 text-[14px] leading-[1.6] text-muted">
                {f.body}
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Later — deliberately dimmer, no promises attached */}
        <Reveal className="mt-6 rounded-[22px] border border-dashed border-line-md px-[26px] py-6">
          <div className="text-[10px] font-bold tracking-[0.14em] text-muted-dim uppercase">
            Further out — no dates
          </div>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {later.map((l) => (
              <span
                key={l}
                className="rounded-full border border-line-soft px-3.5 py-2 text-[13px] text-muted"
              >
                {l}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
