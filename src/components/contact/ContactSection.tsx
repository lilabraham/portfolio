import { profile } from "@/lib/data/profile";
import { socialLinks } from "@/lib/data/social";
import WindStar from "./WindStar";
import Container from "@/components/ui/Container";
import CopyEmailButton from "./CopyEmailButton";
import Button from "@/components/ui/Button";

export default function ContactSection() {
  return (
    <Container as="section" className="section grid items-center gap-6 md:grid-cols-[3fr_2fr]">
      <div className="grid gap-6">
        <h2 id="contact">Let&apos;s talk.</h2>
        <p className="text-muted">Email is the fastest way to reach me.</p>
        <a className="w-fit text-[clamp(1.4rem,5vw,4rem)] font-semibold tracking-tight text-accent" href={"mailto:" + profile.email}>{profile.email}</a>
        <div className="flex flex-wrap items-center gap-3">
          <CopyEmailButton />
          {profile.whatsapp && <Button external href={"https://wa.me/" + profile.whatsapp.replace(/\D/g, "")}>WhatsApp</Button>}
        </div>
        <div className="flex flex-wrap gap-5 text-sm">
          {socialLinks.filter(item => item.external).map(({ label, href }) => <a key={href} href={href}>{label} ↗</a>)}
        </div>
      </div>
      <WindStar />
    </Container>
  );
}
