import { CATEGORY_ORDER, groupByCategory, techStack } from "@/lib/data/tech-stack";
import { TECH_ICON_MAP } from "@/lib/data/tech-icons";
import Container from "@/components/ui/Container";

export default function TechStackGrid() {
  const groups = groupByCategory(techStack);
  return (
    <Container as="section" className="section">
      <h2 className="mb-12">Technologies and tools</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORY_ORDER.map(group => (
          <div key={group}>
            <h3>{group}</h3>
            <ul className="mt-6 grid gap-3 text-sm text-muted">
              {groups[group].map(({ name }) => (
                <li key={name} className="flex items-center gap-2">
                  {TECH_ICON_MAP[name].map((Icon, index) => <Icon key={index} aria-hidden className="size-4 shrink-0" />)}
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Container>
  );
}
