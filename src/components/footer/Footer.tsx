import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import ContactIcon from "./ContactIcon";
import SoundSwitch from "@/features/sound/SoundSwitch";
import Horizon from "./Horizon";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";
import { socialLinks } from "@/lib/data/social";
import Container from "@/components/ui/Container";
import CopyEmailButton from "@/components/contact/CopyEmailButton";
import ScrollToTopButton from "./ScrollToTopButton";
import LocalTimeBadge from "./LocalTimeBadge";

const icons = { email: FiMail, github: FaGithub, linkedin: FaLinkedin, instagram: FaInstagram };

export default function Footer() {
  return (
    <footer className="atlas-footer text-sm">
      <Horizon />
      <Container className="footer-layout">
        <div className="footer-signature">
          <strong className="font-display text-4xl font-normal">{profile.name}</strong>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-muted">
            <span>{profile.location}</span>
            <LocalTimeBadge />
          </div>
        </div>
        <nav aria-label="Contact" className="contact-strip">
          {socialLinks.map(({ href, label, icon }) => {
            const Icon = icons[icon];
            return <ContactIcon key={href} href={href} label={label}><Icon size={23} /></ContactIcon>;
          })}
          {profile.whatsapp && (
            <ContactIcon href={"https://wa.me/" + profile.whatsapp.replace(/\D/g, "")} label="WhatsApp">
              <FaWhatsapp size={25} />
            </ContactIcon>
          )}
        </nav>
        <nav aria-label="Footer" className="footer-links">
          {NAV_LINKS.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="footer-tools">
          <SoundSwitch />
          <CopyEmailButton />
          <ScrollToTopButton />
        </div>
      </Container>
    </footer>
  );
}
