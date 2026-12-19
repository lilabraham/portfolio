import Image from "next/image";
import type { Project } from "@/lib/types";
import ProjectStatusBadge from "./ProjectStatusBadge";

type Props = { project: Project; index?: number };

export default function ProjectCard({ project, index }: Props) {
  const featured = index !== undefined;
  const Heading = featured ? "h3" : "h2";
  const { title, image, slug, status, liveUrl, repoUrl } = project;
  const media = image && (
    <div className="evidence">
      <Image fill src={image} alt={title + " screenshot"} className="object-contain"
        sizes={featured ? "(min-width:1024px) 56vw, 100vw" : "(min-width:1024px) 42vw, 100vw"}
        style={{ objectPosition: project.imagePosition }} />
    </div>
  );
  const heading = (
    <div className="grid gap-2">
      <Heading className={featured ? "text-[clamp(2.25rem,4vw,3.6rem)]" : "text-[clamp(2.25rem,3vw,3rem)]"}>{title}</Heading>
      <ProjectStatusBadge status={status} />
    </div>
  );
  return (
    <article id={slug} className={featured ? "feature" : "archive"}>
      {!featured && heading}
      {media}
      <div className="grid content-start gap-3">
        {featured && heading}
        <p className="max-w-[64ch]">{project.description}</p>
        <p className="text-sm text-muted">{project.techStack.join(" · ")}</p>
        <div className="flex flex-wrap gap-x-6 border-t border-border pt-1 text-sm font-semibold">
          {status === "live" && liveUrl && <a className="out" href={liveUrl} target="_blank" rel="noopener noreferrer">Live demo</a>}
          {repoUrl && <a className="out" href={repoUrl} target="_blank" rel="noopener noreferrer">Source code</a>}
        </div>
      </div>
    </article>
  );
}
