import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ContactCTA from "@/components/contact/ContactCTA";
import { allProjects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Iqra Manaqibal Atqiya’s software projects, including business dashboards, educational platforms, and an interactive crime risk map.",
};

export default function ProjectsPage() {
  const live = allProjects.filter(p => p.status === "live").length;
  return (
    <>
      <Container className="py-10 lg:py-16">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="scroll-title">Projects</h1>
          <p className="meta mt-4">{allProjects.length} projects · {live} live</p>
        </div>
        <ProjectGrid />
      </Container>
      <ContactCTA />
    </>
  );
}
