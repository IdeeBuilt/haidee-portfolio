import Link from "next/link";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";
import { posts } from "@/data/posts";

function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function Blog() {
  return (
    <section id="blog" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <SectionHeading
            index="07"
            eyebrow="Writing"
            title="Build journal & insights"
            subtitle="Notes from the work — how things were built and the lessons that stuck."
          />
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {posts.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 100}>
              <Link
                href={`/blog/${post.slug}`}
                className="glow-hover card-border group flex h-full flex-col rounded-2xl bg-card/60 p-7"
              >
                <div className="flex items-center gap-3 font-mono text-xs text-muted">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden>·</span>
                  <span>{post.readingTime}</span>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-foreground transition-colors group-hover:text-accent text-balance">
                  {post.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-transform group-hover:gap-2.5">
                  Read more
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
