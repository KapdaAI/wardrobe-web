import { Stagger, StaggerItem } from "./motion";

// Only claims we can point at in the product. No usage metrics until we have
// real beta numbers to quote — see the Upcoming section for the honest gaps.
const stats = [
  { value: "0", label: "fields to type" },
  { value: "1", label: "photo per piece" },
  { value: "∞", label: "items, no limits" },
  { value: "0", label: "public links, ever" },
];

export function StatStrip() {
  return (
    <section className="border-y border-line bg-bg-deep">
      <Stagger className="mx-auto grid max-w-[1200px] grid-cols-2 gap-8 px-6 py-9 sm:px-10 lg:grid-cols-4">
        {stats.map((s) => (
          <StaggerItem key={s.label}>
            <div className="text-[30px] font-extrabold tracking-[-0.02em]">
              {s.value}
            </div>
            <div className="mt-1.5 text-[11px] font-medium tracking-[0.1em] text-muted-dim uppercase">
              {s.label}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
