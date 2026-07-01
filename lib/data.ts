export type NavLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
};

export type Skill = {
  name: string;
  category: string;
};

// ─── Brand constants ───────────────────────────────────────────────────────────
export const BRAND_NAME = "Alex Mercer";
export const BRAND_TAGLINE = "Creative Developer";
export const BRAND_EMAIL = "hello@alexmercer.dev";

// ─── Navigation (single source of truth) ──────────────────────────────────────
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const navCTA = {
  label: "Let's Talk",
  href: "#contact",
};