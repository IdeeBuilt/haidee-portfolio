export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML / CSS / JS"],
  },
  {
    label: "Backend",
    items: ["Supabase", "PostgreSQL", "REST APIs", "Webhooks"],
  },
  {
    label: "Automation",
    items: [
      "n8n",
      "Resend",
      "Gmail / Calendar",
      "Trello / ClickUp",
      "GoHighLevel",
      "Twilio",
    ],
  },
  {
    label: "AI",
    items: ["Claude Code", "Claude API"],
  },
  {
    label: "Deploy",
    items: ["Vercel", "Cloudflare Pages", "GitHub"],
  },
];
