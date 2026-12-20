import { experience } from "@/lib/data/experience";
import Container from "@/components/ui/Container";
import SunEye from "./SunEye";

export default function ExperienceSection() {
  return (
    <Container as="section" className="border-t border-border py-10 lg:py-14">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h2 id="experience">Experience</h2>
        <SunEye />
      </div>
      {experience.map(({ role, org, period, description }) => (
        <article key={role} className="grid gap-3 border-t border-border py-6 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h3>{role}</h3>
            <p className="mt-2 font-semibold text-pine">{org}</p>
            <p className="meta mt-1">{period}</p>
          </div>
          <p className="max-w-[64ch] lg:col-span-7">{description}</p>
        </article>
      ))}
    </Container>
  );
}
