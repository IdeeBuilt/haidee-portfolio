import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { posts, getPostBySlug } from "@/data/posts";

// Required for `output: export` — pre-render a page per post.
export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Render the lightweight content blocks: "## " headings, "- " bullets, else paragraphs. */
function renderContent(content: string[]) {
  const nodes: React.ReactNode[] = [];
  let bullets: string[] = [];

  const flushBullets = () => {
    if (bullets.length === 0) return;
    nodes.push(
      <ul
        key={`ul-${nodes.length}`}
        className="my-5 space-y-2 pl-1 text-muted"
      >
        {bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
            <span>{b}</span>
          </li>
        ))}
      </ul>,
    );
    bullets = [];
  };

  content.forEach((block) => {
    if (block.startsWith("- ")) {
      bullets.push(block.slice(2));
      return;
    }
    flushBullets();
    if (block.startsWith("## ")) {
      nodes.push(
        <h2
          key={`h-${nodes.length}`}
          className="mt-10 text-2xl font-semibold tracking-tight text-foreground"
        >
          {block.slice(3)}
        </h2>,
      );
    } else {
      nodes.push(
        <p
          key={`p-${nodes.length}`}
          className="mt-5 leading-relaxed text-muted"
        >
          {block}
        </p>,
      );
    }
  });

  flushBullets();
  return nodes;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main className="px-5 pb-24 pt-32 sm:px-8">
        <article className="mx-auto max-w-2xl">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-accent"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            Back to all posts
          </Link>

          <div className="mt-8 flex items-center gap-3 font-mono text-xs text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden>·</span>
            <span>{post.readingTime}</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-muted">
            {post.excerpt}
          </p>

          <hr className="my-8 border-white/5" />

          <div className="text-base">{renderContent(post.content)}</div>

          <div className="mt-14 rounded-2xl card-border bg-card/60 p-6 text-center">
            <p className="text-foreground">
              Got a project like this in mind?
            </p>
            <Link
              href="/#contact"
              className="mt-4 inline-block rounded-xl gradient-cta px-6 py-3 font-semibold text-background glow-cta"
            >
              Let&apos;s talk
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
