import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, Mesh, MeshBasicMaterial } from "three";

type Site = [x: number, z: number, scale: number];
type Point = [x: number, y: number, z: number];
type Ring = [height: number, radius: number, color: string];

const lookout: Site = [.76, -.66, .92];
const homes: Site[] = [
  [-2.45, .81, .87], [-1.61, 1.42, .85], [-2.55, 1.65, .7],
  [3.04, 1.56, .78], [3.74, 1.15, .64],
];
const cedars: Site[] = [
  [-4.37, -.19, .58], [-3.58, -1.38, .63],
  [-2.98, .53, .72], [-3.08, 1.25, .6], [-1.72, .78, .58],
  [-1.16, 1.89, .9], [-1.48, 2.12, .57], [-.91, 2.28, .64],
  [.03, -2.03, .8], [.38, -2.38, .65], [1.26, -2.34, .53],
  [1.49, -1.72, .54], [3.25, -1.13, .58],
  [4.23, .27, .7], [4.05, .67, .54], [2.43, 1.97, .75],
  [1.82, 2.21, .57], [.94, 2.5, .79], [.6, 2.63, .52],
];

// Contact shadows share the terraces' painted texture and map coordinates.
export function paintVillageShadows(ctx: CanvasRenderingContext2D) {
  function shadow([x, z, scale]: Site, radius: number) {
    ctx.save();
    ctx.translate(x, z);
    ctx.scale(scale * radius, scale * radius);
    const shade = ctx.createRadialGradient(0, 0, .23, .15, .22, 1);
    shade.addColorStop(0, "rgba(16,32,28,.65)");
    shade.addColorStop(1, "rgba(16,32,28,0)");
    ctx.fillStyle = shade;
    ctx.fillRect(-1, -1, 2.3, 2.3);
    ctx.restore();
  }
  shadow(lookout, .86);
  homes.forEach(site => shadow(site, .65));
  cedars.forEach(site => shadow(site, .38));
}

export function village(elevation: (x: number, z: number) => number) {
  const positions: number[] = [], colors: number[] = [];
  const timber = "#49342a", plaster = "#ffdf9d", jade = "#24483f";
  const tile = "#b13419", gold = "#ffad44";

  // Join closed rings into one mesh. Each course has a flat, sunlit face.
  function model([x, z, scale]: Site) {
    const base = elevation(x, z);
    function face(a: Point, b: Point, c: Point, d: Point, tint: Color) {
      for (const [u, v, w] of [a,b,c,a,c,d]) {
        positions.push(x + u * scale, base + v * scale, z + w * scale);
        colors.push(tint.r, tint.g, tint.b);
      }
    }
    function courses(sides: number, rings: Ring[], turn = 0, depth = 1) {
      const step = Math.PI * 2 / sides;
      function point(i: number, [h, r]: Ring): Point {
        const angle = turn + (i - .5) * step;
        return [r * Math.sin(angle), h, r * Math.cos(angle) * depth];
      }
      for (let i = 0; i < sides; i++) {
        const light = .73 + .14 * Math.cos(turn + step * i) - .32 * Math.sin(turn + step * i);
        for (let j = 1; j < rings.length; j++) {
          const lower = rings[j - 1], upper = rings[j];
          const slope = lower[1] > upper[1] ? .23 : 0;
          face(point(i, lower), point(i + 1, lower), point(i + 1, upper), point(i, upper),
            new Color(upper[2]).multiplyScalar(light + slope));
        }
      }
    }
    return { courses, face };
  }

  const tower = model(lookout);
  tower.courses(20, [
    [-.24,.51,timber], [.13,.51,timber], [.16,.47,gold], [.49,.47,plaster], [.53,.47,timber], [.62,.47,jade],
    [.64,.61,timber], [.72,.61,tile], [.82,.45,"#f46b2e"],
    [1.18,.45,jade], [1.21,.48,gold], [1.24,.63,timber],
    [1.29,.64,tile], [1.32,.61,"#f69645"], [1.44,.4,"#d04421"], [1.58,.29,tile],
    [1.62,.27,gold], [1.83,.27,jade], [1.86,.38,timber],
    [1.9,.39,tile], [2.04,.15,"#eb6329"], [2.1,.09,tile],
    [2.14,.09,gold], [2.32,0,timber],
  ]);
  // Timber mullions between the windows of the observation deck.
  for (let i = 0; i < 16; i++) {
    const angle = i * Math.PI / 8;
    const post = (offset: number, h: number): Point =>
      [.457 * Math.sin(angle + offset), h, .457 * Math.cos(angle + offset)];
    tower.face(post(-.04,.81), post(.04,.81), post(.04,1.19), post(-.04,1.19), new Color(plaster));
  }

  // A sloped enamel plaque on the tower carries a hand-drawn fire seal.
  const plaque = (u: number, v: number): Point => [u, .65 + v * .74, .71 - v * .67];
  const seal = new Color("#a43722");
  tower.face(plaque(-.2,-.2), plaque(.2,-.2), plaque(.2,.2), plaque(-.2,.2), seal);
  const ink = new Color("#fff3cf");
  function stroke(x: number, y: number, endX: number, endY: number) {
    const dx = endX - x, dy = endY - y;
    const k = .024 / Math.hypot(dx, dy);
    const mark = (u: number, v: number): Point => {
      const p = plaque(u, v);
      p[2] += .01;
      return p;
    };
    tower.face(mark(x - dy*k,y + dx*k), mark(x + dy*k,y - dx*k),
      mark(endX + dy*k,endY - dx*k), mark(endX - dy*k,endY + dx*k), ink);
  }
  stroke(0,.15,0,.01);
  stroke(0,.025,-.06,-.09);
  stroke(-.05,-.075,-.15,-.14);
  stroke(0,.02,.06,-.08);
  stroke(.05,-.075,.15,-.14);
  stroke(-.1,.09,-.13,0);
  stroke(.13,.1,.07,.025);

  // A vermilion gateway straddles the southern end of the trail.
  const gate = model([-3.82, 1.59, 1]);
  const gateBase = elevation(-3.82, 1.59);
  function beam(x: number, y: number, width: number, height: number, color: string) {
    const center = gateBase + y;
    const part = model([x, 1.59, 1]);
    const bottom = center - elevation(x, 1.59);
    part.courses(4, [[bottom,width,color], [bottom + height,width,color],
      [bottom + height,0,color]], 0, .08 / width);
  }
  for (const x of [-4.11, -3.53]) {
    beam(x, -.36, .066, 1.11, tile);
    beam(x, -.33, .091, .48, timber);
  }
  beam(-3.82, .52, .65, .065, tile);
  beam(-3.82, .71, .74, .08, tile);
  beam(-3.82, .79, .8, .065, jade);
  gate.face([-.075,.55,.07], [.075,.55,.07], [.075,.75,.07], [-.075,.75,.07], new Color(gold));

  homes.forEach((site, i) => {
    const { courses, face } = model(site);
    const turn = i % 2 ? .35 : -.28;
    const roof = i % 3 === 1 ? "#346071" : tile;
    courses(4, [
      [-.32,.43,timber], [.09,.43,timber], [.33,.43,plaster], [.41,.43,jade],
      [.47,.43,plaster], [.48,.61,timber], [.53,.62,roof], [.55,.6,gold],
      [.67,.35,roof], [.82,.14,roof], [.83,0,timber],
    ], turn, .82);
    const front = (u: number, h: number): Point => [
      u * Math.cos(turn) + .31 * Math.sin(turn), h,
      (.31 * Math.cos(turn) - u * Math.sin(turn)) * .82,
    ];
    for (const u of [-.21, 0, .21]) {
      const sill = u ? .17 : .08;
      face(front(u-.055,sill), front(u+.055,sill), front(u+.055,.3), front(u-.055,.3), new Color(timber));
    }
  });
  cedars.forEach((site, i) => {
    const { courses } = model(site);
    const foliage = i % 3 ? "#246350" : "#497746";
    courses(7, [
      [-.16,.055,timber], [.23,.055,timber], [.21,.29,jade], [.57,.12,foliage],
      [.49,.23,jade], [.78,.09,foliage], [.72,.16,jade], [1.09,0,foliage],
    ], i);
  });

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return new Mesh(geometry, new MeshBasicMaterial({ vertexColors: true, side: DoubleSide }));
}
