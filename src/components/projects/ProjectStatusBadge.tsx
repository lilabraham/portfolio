import type { ProjectStatus } from "@/lib/types";

const statuses = {
  live: ["Live", "bg-success"],
  completed: ["Completed", "bg-pine"],
  "in-dev": ["In development", "bg-info"],
  "repo-only": ["Source only", "bg-muted"],
  internal: ["Internal", "bg-warning"],
};

export default function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const [label, color] = statuses[status];
  return (
    <span className="flex items-center gap-2 text-sm font-semibold text-muted">
      <span className={"size-2 rounded-full " + color} />{label}
    </span>
  );
}
