import Link from "next/link";
import { experience } from "@/lib/data/experience";
import Container from "@/components/ui/Container";

export default function ExperienceSnapshot() {
  return (
    <Container as="section" className="section">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <h2>Experience</h2>
        <Link href="/about" className="py-2 text-sm">View my experience →</Link>
      </div>
      {experience.map(({ role, org, period }) => (
        <div key={role} className="grid items-baseline gap-2 border-t border-border py-6 lg:grid-cols-12 lg:gap-6">
          <strong className="font-semibold lg:col-span-4">{role}</strong>
          <p className="text-muted lg:col-span-5">{org}</p>
          <p className="meta lg:col-span-3 lg:text-right">{period}</p>
        </div>
      ))}
    </Container>
  );
}
