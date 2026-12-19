import AboutIntro from "@/components/about/AboutIntro";
import FieldNote from "@/components/about/FieldNote";
import ExperienceSection from "@/components/about/ExperienceSection";
import EducationSection from "@/components/about/EducationSection";
import TechStackGrid from "@/components/about/TechStackGrid";
import PullQuote from "@/components/about/PullQuote";
import SetupCard from "@/components/about/SetupCard";
import ContactCTA from "@/components/contact/ContactCTA";

export const metadata = {
  title: "About",
  description: "Learn about Iqra Manaqibal Atqiya’s experience, education, and work as a full-stack developer and data analyst in Central Java, Indonesia.",
};

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <ExperienceSection />
      <FieldNote />
      <EducationSection />
      <TechStackGrid />
      <SetupCard />
      <PullQuote />
      <ContactCTA />
    </>
  );
}
