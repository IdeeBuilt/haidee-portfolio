export type ProjectCategory = "Website" | "Automation & AI";

export type Project = {
  title: string;
  category: ProjectCategory;
  blurb: string;
  description: string;
  tech: string[];
  url: string;
};

// Edit this list to add / remove / reorder projects.
export const projects: Project[] = [
  // ── Websites ──────────────────────────────────────────────
  {
    title: "Ember & Oak",
    category: "Website",
    blurb: "Restaurant brand site",
    description:
      "A warm, appetite-driven brand site for a modern restaurant — story, menu, and reservations in one polished experience.",
    tech: ["Next.js", "Tailwind", "Cloudflare Pages"],
    url: "https://ember-oak-4rx.pages.dev/",
  },
  {
    title: "Maeven Home & Living",
    category: "Website",
    blurb: "Service site + lead funnel",
    description:
      "A service-business site with a built-in lead funnel that captures enquiries and routes them straight to the owner.",
    tech: ["Next.js", "Lead Capture", "Cloudflare Pages"],
    url: "https://meaven-home-living.pages.dev/",
  },
  {
    title: "Fueled Wings",
    category: "Website",
    blurb: "Food brand site",
    description:
      "A bold, high-energy brand site for a wings spot — built to make you hungry and drive walk-ins and orders.",
    tech: ["Next.js", "Tailwind", "Responsive"],
    url: "https://fueledwings.pages.dev/",
  },
  {
    title: "What About Coffee",
    category: "Website",
    blurb: "Cafe site",
    description:
      "A cozy cafe site with menu and location, tuned mobile-first for local discovery and foot traffic.",
    tech: ["Next.js", "SEO", "Mobile-First"],
    url: "https://whataboutcoffee.pages.dev/",
  },
  {
    title: "Bloosom Salon",
    category: "Website",
    blurb: "Salon site",
    description:
      "An elegant salon site showcasing services and bookings with a soft, premium, on-brand feel.",
    tech: ["Next.js", "Tailwind", "Booking"],
    url: "https://bloosom-salon.pages.dev/",
  },

  // ── Automation & AI ───────────────────────────────────────
  {
    title: "Hookline",
    category: "Automation & AI",
    blurb: "TikTok content intelligence suite",
    description:
      "Scrapes TikTok, analyzes what makes content perform, and generates fresh hooks and scripts using the Claude API.",
    tech: ["Claude API", "Web Scraping", "Next.js", "Supabase"],
    url: "https://hookline-lemon.vercel.app/",
  },
  {
    title: "TSC",
    category: "Automation & AI",
    blurb: "AI quotation intake & routing",
    description:
      "Customer quote requests are read by Claude, structured with confidence scores, and auto-routed to the right Trello board via n8n.",
    tech: ["Claude AI", "n8n", "Trello", "Extraction"],
    url: "https://tsc-intake.vercel.app/",
  },
  {
    title: "Ledger",
    category: "Automation & AI",
    blurb: "Invoice tracker SaaS",
    description:
      "A full invoicing SaaS with three production automations: payment reminders, status syncs, and emailed receipts.",
    tech: ["Next.js", "Supabase", "Resend", "n8n"],
    url: "https://invoice-tracker-five.vercel.app/",
  },
];
