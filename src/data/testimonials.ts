export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number; // 1–5
  /** Set true while it's a placeholder; shows a subtle "Sample" tag. */
  placeholder?: boolean;
};

// Replace these placeholders with real client reviews as they come in.
// The section looks great with just one card and scales up to a grid.
export const testimonials: Testimonial[] = [
  {
    name: "Add your first client review here",
    role: "Founder, Their Company",
    quote:
      "What did Haidee build, how fast did it ship, and what changed for the business afterward? Drop that story here.",
    rating: 5,
    placeholder: true,
  },
  {
    name: "Your Next Happy Client",
    role: "Operations Lead, Their Company",
    quote:
      "Great spot for an automation win — e.g. 'We went from hours of manual data entry to a workflow that just runs itself.'",
    rating: 5,
    placeholder: true,
  },
  {
    name: "Another Review Goes Here",
    role: "Owner, Their Company",
    quote:
      "Use this one for a website result — speed, design, conversions, or how easy it was to work together.",
    rating: 5,
    placeholder: true,
  },
];
