export type Post = {
  slug: string;
  title: string;
  date: string; // ISO date, e.g. "2026-05-20"
  readingTime: string;
  excerpt: string;
  /**
   * Each string is a block. Prefix rules for light formatting:
   *   "## "  -> subheading
   *   "- "   -> bullet item
   *   otherwise -> paragraph
   */
  content: string[];
};

// To add a post, copy one of these objects and edit the fields.
export const posts: Post[] = [
  {
    slug: "ai-quotation-system-5-days",
    title: "How I Built an AI Quotation System in 5 Days",
    date: "2026-05-20",
    readingTime: "5 min read",
    excerpt:
      "A walkthrough of TSC — an intake system that reads messy customer quote requests, structures them with Claude, and routes them automatically. From idea to live in under a week.",
    content: [
      "Most small businesses lose hours every week turning messy enquiries into actual quotes. Someone reads an email, copies details into a spreadsheet, decides who should handle it, and pastes it into a board. It's slow, and it's exactly the kind of work software should do.",
      "TSC was my answer to that — an AI quotation intake and routing system I took from idea to production in five days. Here's how the week actually went.",
      "## Day 1 — Find the real bottleneck",
      "Before writing any code, I mapped the existing flow. The slow part wasn't sending quotes — it was reading and sorting requests. That told me where the AI should sit: at intake, not at output.",
      "## Day 2 — A working intake form",
      "I shipped a simple Next.js form that accepts a request and stores it. Nothing fancy — but it was live and capturing real data on day two, which beats a perfect plan on paper.",
      "## Day 3 — Let Claude do the reading",
      "This is where it got interesting. I used the Claude API to read each raw request and extract structured fields: customer, service type, quantity, urgency, and budget signals. Claude returns clean JSON I can trust.",
      "## Day 4 — Routing with n8n",
      "Structured data is only useful if it goes somewhere. An n8n workflow takes each parsed request and drops it onto the correct Trello board based on service type — no human triage needed.",
      "## Day 5 — Harden and hand off",
      "My QA background kicked in here: I tested empty fields, weird formatting, and requests in different tones. Then I documented the whole thing so the team could run it without me.",
      "The result: requests that used to sit in an inbox now arrive sorted, scored, and on the right board within seconds. The lesson — ship the boring version first, then let AI replace the slow human step.",
    ],
  },
  {
    slug: "confidence-scoring-ai-workflows",
    title: "Why I Add Confidence Scoring to Every AI Workflow",
    date: "2026-05-12",
    readingTime: "4 min read",
    excerpt:
      "AI extraction is powerful, but blind trust is dangerous. Here's the simple pattern I add to every automation so a confident guess never gets treated as a fact.",
    content: [
      "AI is great at reading messy input and giving you clean output. The problem is it sounds equally sure whether it's right or guessing. In an automation that runs without a human watching, that's a recipe for silent mistakes.",
      "So I add one thing to every AI workflow I build: a confidence score.",
      "## What confidence scoring actually means",
      "When Claude extracts data, I also ask it to rate how certain it is about each important field. A clear, well-written request scores high. A vague one-liner scores low.",
      "## Why it matters",
      "That single number lets the workflow make smart decisions instead of blindly trusting the AI:",
      "- High confidence: process it automatically, no human needed.",
      "- Medium confidence: process it, but flag it for a quick review.",
      "- Low confidence: stop and route it to a person before anything happens.",
      "## The QA mindset behind it",
      "After eight years in QA, I don't trust anything that can fail quietly. Confidence scoring turns an invisible risk into a visible signal — you always know which results to double-check.",
      "It costs almost nothing to add, and it's the difference between an automation you can trust and one you have to babysit. If you're building AI into a real business process, start here.",
    ],
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
