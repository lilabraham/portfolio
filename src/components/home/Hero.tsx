import { profile } from "@/lib/data/profile";
import { featuredProjects } from "@/lib/data/projects";
import styles from "./Waypoints.module.css";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Atlas from "@/features/terrain/Atlas";

export default function Hero() {
  const lastWord = profile.name.lastIndexOf(" ") + 1;
  return (
    <Container as="section" className="opening grid gap-7 py-8 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-9 lg:py-16">
      <div className="lg:col-span-5">
        <p className="flex flex-wrap items-center gap-x-3 text-sm font-semibold text-pine">
          Software Engineer <span aria-hidden className="text-accent">/</span> {profile.location}
        </p>
        <h1 className="my-5 text-[clamp(3.375rem,6.6vw,6.25rem)] leading-[.98]">
          {profile.name.slice(0, lastWord)}<span className="ramen-title whitespace-nowrap">{profile.name.slice(lastWord)}</span>
        </h1>
        <p className="max-w-[42ch] text-muted sm:text-lg lg:pr-6">
          I build full-stack web apps and internal tools with Next.js, PHP, and Flutter, and I analyze data with Python. At Abhati Group, I maintained the ERP website and documented its workflows.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/projects" variant="primary">View projects <span aria-hidden>→</span></Button>
          <Button href={"mailto:" + profile.email}>Email me</Button>
        </div>
      </div>
      <Atlas>
        <nav className={styles.waypoints} aria-label="Featured projects on the map">
          {featuredProjects.slice(0, 3).map(({ slug, title }, index) => (
            <a key={slug} href={`#${slug}`} aria-label={`${title}, marker ${"ABC"[index]}`}>
              <span>{title.replace(/^Abhati /, "")} <span aria-hidden>↓</span></span>
            </a>
          ))}
        </nav>
      </Atlas>
    </Container>
  );
}
