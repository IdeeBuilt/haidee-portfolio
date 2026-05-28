import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";
import { testimonials } from "@/data/testimonials";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          fill={i < rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          className={`h-4 w-4 ${i < rating ? "text-accent" : "text-muted/40"}`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11.48 3.5a.56.56 0 0 1 1.04 0l2.12 5.11a.56.56 0 0 0 .48.34l5.52.44c.5.04.7.66.32.99l-4.2 3.6a.56.56 0 0 0-.18.56l1.28 5.38c.12.49-.42.88-.85.62l-4.73-2.89a.57.57 0 0 0-.58 0l-4.73 2.89c-.43.26-.97-.13-.85-.62l1.28-5.38a.56.56 0 0 0-.18-.56l-4.2-3.6c-.38-.33-.18-.95.32-.99l5.52-.44a.56.56 0 0 0 .48-.34l2.12-5.11Z"
          />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <SectionHeading
            index="06"
            eyebrow="Testimonials"
            title="What clients say"
            subtitle="Fresh on Upwork and building my review wall — your project could be the first story here."
            center
          />
        </FadeIn>

        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {testimonials.map((t, i) => (
            <FadeIn
              key={t.name}
              delay={i * 100}
              className="w-full max-w-md sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <figure className="glow-hover card-border relative flex h-full flex-col rounded-2xl bg-card/60 p-6">
                {t.placeholder ? (
                  <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-background/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                    Sample
                  </span>
                ) : null}

                <Stars rating={t.rating} />

                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full gradient-cta font-mono text-sm font-bold text-background">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {t.name}
                    </div>
                    <div className="text-xs text-muted">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
