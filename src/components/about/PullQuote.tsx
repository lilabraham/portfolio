import Container from "@/components/ui/Container";

export default function PullQuote() {
  return (
    <Container className="pb-20 lg:pb-32">
      <blockquote className="max-w-4xl font-display text-4xl leading-tight lg:text-6xl">
        Half of what I build <span className="text-accent">starts with me wondering whether it’s possible.</span>
      </blockquote>
    </Container>
  );
}
