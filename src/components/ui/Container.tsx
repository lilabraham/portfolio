// src/components/ui/Container.tsx
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "nav" | "ul";
}

export default function Container({ children, className, as = "div" }: ContainerProps) {
  const Tag = as;
  return <Tag className={cn("mx-auto w-full max-w-[1408px] px-5 sm:px-8 xl:px-16", className)}>{children}</Tag>;
}
