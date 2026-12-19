import Link from "next/link";
import { featuredProjects } from "@/lib/data/projects";
import Container from "@/components/ui/Container";
import ProjectCard from "@/components/projects/ProjectCard";

export default function SelectedWork() {
  return (
    <Container as="section" className="section grid gap-16 lg:gap-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="work">Selected work</h2>
        <Link href="/projects" className="py-2 text-sm">All projects →</Link>
      </div>
      {featuredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
    </Container>
  );
}
