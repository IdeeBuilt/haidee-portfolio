"use client";

import { useState } from "react";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";
import { projects, type ProjectCategory } from "@/data/projects";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", "Website", "Automation & AI"];

export function Projects() {
  const [active, setActive] = useState<Filter>("All");

  const visible =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <SectionHeading
            index="04"
            eyebrow="Selected Work"
            title="Projects shipped to production"
            subtitle="Real, live links — not concepts. Click through and poke around."
          />
        </FadeIn>

        {/* filter tabs */}
        <FadeIn delay={80}>
          <div className="mt-10 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
                  active === f
                    ? "border-accent/50 bg-accent/10 text-accent"
                    : "border-white/10 text-muted hover:border-white/20 hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <FadeIn key={project.title} delay={(i % 3) * 100}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-hover card-border group flex h-full flex-col overflow-hidden rounded-2xl bg-card/60"
              >
                {/* gradient header with monogram */}
                <div className="relative flex h-32 items-center justify-center overflow-hidden bg-gradient-to-br from-accent/15 via-card to-accent2/15">
                  <div className="absolute inset-0 bg-grid opacity-30" />
                  <span className="relative font-mono text-4xl font-bold text-foreground/90">
                    {project.title.charAt(0)}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-background/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-accent">
                    {project.blurb}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-background/50 px-2 py-1 font-mono text-[11px] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-transform group-hover:gap-2.5">
                    View Live
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </span>
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
