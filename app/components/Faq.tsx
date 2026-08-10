"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal } from "./motion";

const faqs = [
  {
    q: "Do I have to photograph everything?",
    a: "No. Start with the fifteen pieces you actually wear — that's enough to plan a week. Add the rest whenever you're bored.",
  },
  {
    q: "Can my friends see my closet?",
    a: "Only if you send them a link. You can share one wardrobe at a time, read-only — they see the items in it and nothing else, they can't change anything, and you can revoke the link or set it to expire whenever you like. Nothing is public by default.",
  },
  {
    q: "What happens to my photos?",
    a: "They're yours. Stored privately under your account, never on a public link, and never used to train public AI models. Delete a piece — or your whole account — and the photos go with it.",
  },
  {
    q: "Does it work with multiple wardrobes?",
    a: "Yes. Keep work, weekend, gym, and travel as separate wardrobes, each with its own shelves — and share any one of them on its own.",
  },
  {
    q: "How far along is Fitted, honestly?",
    a: "Early. Capture, outfits, the calendar, wear stats and sharing all work today — that's everything described above. What isn't built yet is listed in Upcoming, so you can judge for yourself before joining.",
  },
  {
    q: "When do invites go out?",
    a: "We're a small beta and there's no automated queue yet — you email us, we reply. Android is a direct download today; iOS follows once we're through App Store setup.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);
  const still = useReducedMotion();

  return (
    <section className="border-t border-line bg-bg-deep">
      <div className="mx-auto max-w-[900px] px-6 py-24 sm:px-10">
        <Reveal>
          <h2 className="mb-8 text-[clamp(28px,6vw,40px)] leading-none font-extrabold tracking-[-0.03em] uppercase">
            Questions
          </h2>
        </Reveal>
        <Reveal delay={0.06} className="flex flex-col">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-t border-line-soft last:border-b">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-[22px] text-left"
                >
                  <span className="text-[17px] font-bold">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen && !still ? 135 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className={`text-[16px] font-bold ${
                      isOpen ? "text-accent" : "text-muted-dim"
                    }`}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={
                        still
                          ? { duration: 0 }
                          : { height: { duration: 0.28, ease: [0.32, 0.72, 0, 1] }, opacity: { duration: 0.2 } }
                      }
                      className="overflow-hidden"
                    >
                      <p className="max-w-[660px] pb-[22px] text-[14.5px] leading-[1.65] text-muted">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
