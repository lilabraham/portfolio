import { profile } from "./profile";

interface SocialLink {
  label: string;
  href: string;
  external: boolean;
  icon: "email" | "github" | "linkedin" | "instagram";
}

export const socialLinks: SocialLink[] = [
  { label: "Email", href: "mailto:" + profile.email, external: false, icon: "email" },
  { label: "GitHub", href: profile.githubUrl, external: true, icon: "github" },
  { label: "LinkedIn", href: profile.linkedinUrl, external: true, icon: "linkedin" },
  { label: "Instagram", href: profile.instagramUrl, external: true, icon: "instagram" },
];
