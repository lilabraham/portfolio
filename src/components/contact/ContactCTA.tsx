import Container from "@/components/ui/Container";
import { profile } from "@/lib/data/profile";

export default function ContactCTA() {
  return (
    <Container as="section" className="section">
      <h2>Have a role or project in mind? <a className="inline-block text-accent" href={"mailto:" + profile.email}>Email me →</a></h2>
    </Container>
  );
}
