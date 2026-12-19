import Link from "next/link";

type Props = {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  external?: boolean;
};

export default function Button({ children, href, variant, external }: Props) {
  const className = variant === "primary" ? "action primary" : "action";
  if (href.startsWith("/")) return <Link className={className} href={href}>{children}</Link>;
  return <a className={className} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{children}</a>;
}
