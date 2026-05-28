import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    no: "01",
    title: "Understand",
    desc: "I learn your business and find the real bottleneck before writing any code.",
  },
  {
    no: "02",
    title: "Build",
    desc: "I ship a working version fast using Claude Code, so you see progress early — not weeks later.",
  },
  {
    no: "03",
    title: "Test & Harden",
    desc: "My QA background means I catch edge cases, broken links, and failures before they reach your users.",
  },
  {
    no: "04",
    title: "Hand Off",
    desc: "Clear documentation so you (or your team) can maintain and extend it without me.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div aria-hidden className="absolute inset-0 bg-dots opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl">
        <FadeIn>
          <SectionHeading
            index="03"
            eyebrow="How I Work"
            title="A process built for trust"
            subtitle="No disappearing for two weeks. You see progress early, give feedback often, and own everything at the end."
          />
        </FadeIn>

        <div className="relative mt-16 grid gap-8 md:grid-cols-4 md:gap-6">
          {/* connecting line on desktop */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block"
          />
          {steps.map((step, i) => (
            <FadeIn key={step.no} delay={i * 120}>
              <div className="relative">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-background font-mono text-sm font-bold text-accent">
                  {step.no}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
