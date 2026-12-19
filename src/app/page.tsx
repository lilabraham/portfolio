import Hero from "@/components/home/Hero";
import SelectedWork from "@/components/home/SelectedWork";
import ExperienceSnapshot from "@/components/home/ExperienceSnapshot";
import ContactSection from "@/components/contact/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ExperienceSnapshot />
      <ContactSection />
    </>
  );
}
