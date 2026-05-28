import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";
import { skillGroups } from "@/data/skills";

export function TechStack() {
  return (
    <section
      id="stack"
      className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <SectionHeading
            index="05"
            eyebrow="Stack & Skills"
            title="Tools I build with"
            subtitle="A practical, modern stack — chosen because it ships fast and stays maintainable."
          />
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <FadeIn key={group.label} delay={(i % 3) * 100}>
              <div className="glow-hover card-border h-full rounded-2xl bg-card/50 p-6">
                <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                  {group.label}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-background/50 px-3 py-1.5 font-mono text-sm text-foreground/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
