import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

const pillars = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="m8 9-3 3 3 3" />
        <path d="m16 9 3 3-3 3" />
        <path d="M13.5 6.5 10.5 17.5" />
      </svg>
    ),
    title: "Website Building",
    subtitle: "Sites that look great and convert.",
    items: [
      "Custom websites & web apps",
      "Landing pages & sales funnels",
      "Editable content sections — update your own site",
      "Mobile-responsive & fast-loading",
      "SEO-friendly, built to be found",
    ],
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13l0-8Z" />
      </svg>
    ),
    title: "Automation & AI",
    subtitle: "Systems that save you hours.",
    items: [
      "Workflow automation with n8n",
      "AI features with Claude API — extraction, routing, classification",
      "API & webhook integrations (CRM, email, SMS, calendars)",
      "Lead capture & email automation",
      "Scheduled reports that send themselves",
    ],
  },
];

export function Services() {
  return (
    <section id="services" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <SectionHeading
            index="02"
            eyebrow="Services"
            title="Two things I do exceptionally well"
            subtitle="Hire one person for both — and skip the handoff problems between a designer, a developer, and 'whoever connects everything.'"
          />
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {pillars.map((pillar, i) => (
            <FadeIn key={pillar.title} delay={i * 120}>
              <div className="glow-hover card-border group relative h-full overflow-hidden rounded-2xl bg-card/60 p-8">
                {/* corner glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl transition-opacity duration-300 group-hover:bg-accent/20"
                />
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                    {pillar.icon}
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-muted">{pillar.subtitle}</p>

                  <ul className="mt-6 space-y-3">
                    {pillar.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-foreground/90"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
