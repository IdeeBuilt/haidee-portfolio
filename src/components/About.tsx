import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

const facts = [
  { label: "Location", value: "Iloilo City, PH · Remote worldwide" },
  { label: "Experience", value: "8+ years QA, now building" },
  { label: "Daily driver", value: "Claude Code" },
  { label: "Focus", value: "Websites + AI automation" },
];

export function About() {
  return (
    <section id="about" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="From breaking software to building it"
          />
        </FadeIn>

        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          <FadeIn className="lg:col-span-3" delay={80}>
            <div className="space-y-5 text-base leading-relaxed text-muted">
              <p>
                I spent{" "}
                <span className="text-foreground">
                  8+ years as a Senior QA Engineer
                </span>{" "}
                — finding the bugs, edge cases, and broken flows before they
                ever reached real users. Then I crossed over and started{" "}
                <span className="text-foreground">building the systems</span>{" "}
                myself.
              </p>
              <p>
                Today I&apos;m a web developer and AI automation builder. I use{" "}
                <span className="text-foreground">Claude Code every day</span> to
                ship real, production-grade websites and automations — not
                mockups, not demos, but systems businesses actually run on.
              </p>
              <p>
                My dual specialty is the part most freelancers can&apos;t offer:
                I build the{" "}
                <span className="text-foreground">website</span> and the{" "}
                <span className="text-foreground">automation behind it</span>.
                One person, one clear point of contact, a system that looks good
                and actually works when nobody&apos;s watching.
              </p>

              <div className="glow-hover card-border rounded-2xl bg-card/60 p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  The QA edge
                </p>
                <p className="mt-3 text-lg font-medium text-foreground text-balance">
                  &ldquo;I catch bugs, broken links, and mobile issues before
                  clients do.&rdquo;
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-2" delay={160}>
            <div className="card-border h-full rounded-2xl bg-card/40 p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                Quick facts
              </p>
              <dl className="mt-5 space-y-5">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-1 border-b border-white/5 pb-4 last:border-0 last:pb-0"
                  >
                    <dt className="font-mono text-xs text-accent">
                      {fact.label}
                    </dt>
                    <dd className="text-sm text-foreground">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
