import { profile } from "@/lib/data/profile";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function AboutIntro() {
  return (
    <Container as="section" className="grid gap-6 py-9 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-16">
      <div className="grid max-w-[67ch] gap-5 lg:col-span-7">
        <div className="flex items-center gap-5">
          <h1>I’m Iqra.</h1>
          <a href="#field-note" className="map-fold" aria-label="See how I mapped crime risk in Purbalingga">
            <svg width="84" height="74" viewBox="0 0 96 80" fill="none" aria-hidden>
              <path fill="#dbe0bb" stroke="#245341" strokeWidth="2" d="M5 25 33 17 61 26 90 18V63L61 71 33 62 5 70Z"/>
              <path fill="#98b290" d="M33 18 61 27V70L33 61Z"/>
              <path stroke="#245341" d="M6 52Q20 40 15 22M5 60Q26 45 22 20M34 46Q51 35 67 53T89 45M34 53Q49 40 65 59T89 52"/>
              <path d="M15 58Q27 37 46 44T72 32" stroke="#a43722" strokeWidth="3" strokeDasharray="4 3"/>
              <g stroke="#182822" strokeWidth="1.8" strokeLinejoin="round">
                <path fill="#273a49" d="M6 46Q-5 50-12 42L-8 53Q-4 56 5 50L-4 66 6 62 12 47Z"/>
                <path fill="#273a49" d="M5 39 33 31 61 40 90 32V48L61 56 33 47 5 55Z"/>
                <g transform="translate(48 44) rotate(16)">
                  <rect x="-19" y="-7" width="38" height="14" rx="3" fill="#c9d4cc"/>
                  <path d="M-14 0h.5M14 0h.5" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M-7 4Q-5 0 0 0C4 0 1-4-1-2S-2 4 2 4Q6 4 6-5L2-4Q-5-6-5 1"/>
                </g>
              </g>
              <g className="map-pin">
                <path fill="#a43722" d="M72 37Q58 21 58 15A14 14 0 0 1 86 15Q86 22 72 37Z"/>
                <circle cx="72" cy="15" r="5" fill="#fbf9f2"/>
              </g>
            </svg>
          </a>
        </div>
        <p className="leading-relaxed sm:text-lg">
          I’m a full-stack developer and data analyst based in Central Java, Indonesia. My work ranges from dashboards for managing shipments to research tools for public health education.
        </p>
      </div>
      <div className="grid content-center gap-4 border-l-2 border-accent pl-5 lg:col-span-5 lg:self-center lg:pl-8">
        <p className="font-display text-3xl leading-tight lg:text-4xl">{profile.tagline}</p>
        <p className="max-w-[42ch] text-muted">During my internship at Abhati Group, I maintained the company’s enterprise resource planning (ERP) website and wrote a guide for its users.</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Button href={"mailto:" + profile.email} variant="primary">Email me</Button>
          <a className="py-2 text-sm underline" href={"mailto:" + profile.email + "?subject=CV%20request"}>Request my CV</a>
        </div>
      </div>
    </Container>
  );
}
