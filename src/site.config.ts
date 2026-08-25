// Central site config. Update the placeholders below once brand name and domain are decided.

export const SITE = {
  // TODO: replace with your chosen brand name (shows in header, footer, page titles, meta tags)
  name: "[SITE NAME]",
  // TODO: replace with your registered domain (used later for canonical URLs, sitemap, RSS, JobPosting schema)
  domain: "https://example.com",
  tagline: "Job alerts and market context for tech, analyst, and AI/ML roles",
  description:
    "Independent job-alert blog covering software engineering, analyst, and AI/ML roles at major tech companies and beyond, with direct links to official applications.",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "All Jobs", href: "/jobs" },
  { label: "Software Engineer Jobs", href: "/category/software-engineer" },
  { label: "Analyst Jobs", href: "/category/analyst" },
  { label: "AI/ML Jobs", href: "/category/ai-ml" },
  { label: "Jobs By Industries", href: "/jobs-by-industry" },
];

export const FOOTER_LINKS = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Disclaimer", href: "/disclaimer" },
];

// Starter sector list for the Jobs By Industries page (PRD §14 suggests 6-8 to start).
export const INDUSTRIES = [
  "Tech",
  "Finance",
  "Healthcare",
  "Retail",
  "Manufacturing",
  "Government",
  "Non-Profit",
  "Hospitality",
];

// Pinned on the homepage per PRD §6 "Company hub pages as SEO anchors" — only the ones
// with at least one live post actually render as links (see index.astro).
export const FEATURED_COMPANIES = ["Apple", "Amazon", "Google", "Meta", "Netflix", "Microsoft"];

export const CATEGORY_LABELS: Record<string, string> = {
  "software-engineer": "Software Engineer Jobs",
  analyst: "Analyst Jobs",
  "ai-ml": "AI/ML Jobs",
  other: "Other Jobs",
};
