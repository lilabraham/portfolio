import Link from "next/link";
import Container from "@/components/ui/Container";
import styles from "./FieldNote.module.css";

const samples = [[58, 105], [118, 61], [169, 134], [230, 92], [290, 177], [360, 129], [410, 65], [451, 155]];

const bands = [
  { id: "estimate-0", color: "#d2d9ae", d: "M27 132C5 76 84 10 149 23S243 66 297 49S438 -5 464 75S487 216 397 211S303 251 203 216S53 198 27 132Z" },
  { id: "estimate-1", color: "#adbf91", d: "M52 139C17 100 86 29 131 38S200 67 244 71S315 58 356 78S439 92 438 139S409 190 372 191S291 229 225 194S88 185 52 139Z" },
  { id: "estimate-2", color: "#799c76", d: "M83 132C59 110 91 52 136 60S205 89 247 86S272 134 225 150S117 165 83 132ZM275 168C271 138 331 83 376 99S426 163 378 170S282 210 275 168Z" },
  { id: "estimate-3", color: "#426e56", d: "M115 120C107 94 142 79 171 90S226 99 202 123S126 142 115 120ZM318 147C327 119 366 99 382 126S309 176 318 147Z" },
];

export default function FieldNote() {
  return (
    <Container as="section" className="section grid items-center gap-7 lg:grid-cols-2 lg:gap-16">
      <div className="grid justify-items-start gap-4">
        <h2 id="field-note">Mapping crime risk in Purbalingga</h2>
        <p className="max-w-[60ch]">My study covered 34 incidents across 28 villages. How could I estimate risk between the recorded locations?</p>
        <p className="max-w-[60ch]">I used inverse distance weighting (IDW). At each point on a grid, nearby observations carry more weight than distant ones. Together, the estimates form a surface.</p>
        <Link href="/projects#purbalingga-idw" className="out font-semibold">Explore the Purbalingga project</Link>
      </div>
      <figure className={styles.sheet}>
        <figcaption>Illustration using fictional data</figcaption>
        <label>
          <input type="checkbox" defaultChecked />
          Show estimated surface
        </label>
        <svg viewBox="0 0 500 250" role="img" aria-label="Eight fictional sample points on a grid. Turn on the estimated surface to see how the values vary between points.">
          <defs>
            <pattern id="survey-grid" width="25" height="25" patternUnits="userSpaceOnUse">
              <path d="M25 0H0V25" fill="none" stroke="#65766b" strokeOpacity=".38" />
            </pattern>
            {bands.map(({ id, d }) => <path key={id} id={id} d={d} />)}
          </defs>
          <rect width="500" height="250" fill="url(#survey-grid)" />
          <g className={styles.surface}>
            {bands.map(({ id, color }, index) => (
              <g key={id} className={styles.band} transform={`translate(0 ${-3 * index})`}>
                <use href={"#" + id} x="1" y="6" fill="var(--color-foreground)" opacity=".18" />
                <use href={"#" + id} y="4" fill="var(--color-pine)" />
                <use href={"#" + id} fill={color} stroke="var(--color-surface)" strokeOpacity=".8" />
              </g>
            ))}
          </g>
          {samples.map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="7" fill="#a43722" stroke="#fbf9f2" strokeWidth="3" />
          ))}
        </svg>
      </figure>
    </Container>
  );
}
