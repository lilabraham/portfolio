import { credentials } from "@/lib/data/experience";
import Container from "@/components/ui/Container";

export default function EducationSection() {
  return (
    <Container as="section" className="section grid gap-8">
      <h2>Education &amp; credentials</h2>
      <ul className="grid gap-4">
        {credentials.map(item => <li key={item} className="border-t border-border pt-4">{item}</li>)}
      </ul>
    </Container>
  );
}
