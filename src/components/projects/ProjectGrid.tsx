import { allProjects } from "@/lib/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return allProjects.map(project => <ProjectCard key={project.slug} project={project} />);
}
