import KeyStudy from "./KeyStudy";
import Image from "next/image";
import Container from "@/components/ui/Container";

const SPECS = [
  { label: "Keyboard", value: "75% layout, gasket mount, tri-mode connectivity" },
  { label: "Keycaps", value: "Dye-sublimated PBT, Cherry profile (FBB)" },
  { label: "Switches", value: "Jwick T1 (5-pin, hot-swappable)" },
];

export default function SetupCard() {
  return (
    <Container as="section" className="section grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="relative aspect-[4/3]">
        <Image fill sizes="(min-width:1024px) 50vw, 100vw" className="object-contain bg-stage" src="/images/hero/keyboard-photo.webp" alt="My keyboard setup" />
      </div>
      <div className="grid gap-6">
        <h2 id="setup">My keyboard</h2>
        <p>I take my keyboard with me wherever I work. It supports Bluetooth, 2.4 GHz wireless, and wired connections.</p>
        <dl>
          {SPECS.map(({ label, value }) => (
            <div key={label} className="grid items-baseline gap-2 border-t border-border py-4 sm:grid-cols-[7rem_1fr]">
              <dt className="meta">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <KeyStudy />
      </div>
    </Container>
  );
}
