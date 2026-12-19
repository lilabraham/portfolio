import {
  BufferGeometry, CatmullRomCurve3, Color, DoubleSide, Float32BufferAttribute,
  Group, Mesh, MeshBasicMaterial, ShapeUtils, Sprite, SpriteMaterial, TubeGeometry,
  Vector2, Vector3,
} from "three";
import { paintVillageShadows, village } from "./village";
import { paint, symbol } from "./paint";

type Point = [number, number];
const land: Point[] = [
  [-5.25,0],[-4.6,-1.2],[-4.35,-2.1],[-3.1,-2.6],[-2.3,-3.45],
  [-.6,-3.3],[.6,-3.65],[1.6,-3.3],[2.9,-3.4],[3.9,-2.4],
  [4.7,-2],[4.8,-.95],[5.35,.25],[4.8,1.3],[4.35,2.3],
  [3,2.65],[1.85,3.5],[.8,3.36],[-.45,3.82],[-1.3,3.37],
  [-2.75,3.55],[-3.55,2.55],[-4.85,2.15],[-4.7,1.23],
];
const west: Point[] = [
  [-4,-.55],[-3.6,-1.5],[-2.4,-2.15],[-2.1,-2.58],[-1,-2.4],
  [.1,-1.3],[-.42,-.42],[-.13,.62],[-1.15,1.03],[-1.9,2.18],
  [-2.8,2.3],[-3.14,1.31],[-3.8,.87],
];
const east: Point[] = [
  [.25,-.55],[.6,-1.55],[1.47,-2.52],[2.42,-2.47],[3.28,-1.8],
  [3.7,-.9],[4.02,.27],[3.15,1.58],[2.36,1.67],[1.66,2.37],
  [.53,1.96],[.76,.76],
];

function contour(points: Point[], scale: number, cx: number, cz: number, height: number, color: string) {
  const curve = new CatmullRomCurve3(points.map(([x,z]) =>
    new Vector3(cx + (x-cx)*scale, height, cz + (z-cz)*scale)), true);
  const ring = curve.getPoints(180).slice(0,-1).map(({ x,z }) => {
    const ripple = .035 * Math.sin(7*x + 3*z) + .022 * Math.cos(11*z - x);
    return new Vector2(x + ripple, z - ripple);
  });
  // Offset the two divides to give the western ridge a long descending spur.
  if (points === east) {
    for (const p of ring) {
      p.y = p.y * .76 + .72 - (p.x-2)*.26;
      p.x = (p.x - 2)*.87 + 2.12;
    }
  }
  if (points === west) {
    for (const p of ring) {
      p.x += (p.y+.5)*-.25 + .18;
      p.y -= .13;
    }
  }
  return { height, color, ring };
}

const levels = [
  contour(land, 1, 0, 0, .22, "#ece2c6"),
  contour(land, .91, 0, 0, .45, "#d5d5a9"),
  contour(land, .82, 0, 0, .68, "#adb987"),
  contour(west, .94, -2, -.65, .92, "#819e74"),
  contour(east, .93, 2.25, -.7, .92, "#819e74"),
  contour(west, .71, -2, -.65, 1.16, "#507d60"),
  contour(east, .69, 2.25, -.7, 1.16, "#507d60"),
  contour(west, .43, -2, -.65, 1.42, "#235640"),
  contour(west, .24, -1.9, -.85, 1.68, "#163f35"),
];

function elevation(x: number, z: number) {
  let y = 0;
  for (const { ring, height } of levels) {
    let inside = false;
    ring.forEach((a,i) => {
      const b = ring[(i+1) % ring.length];
      if ((a.y > z) !== (b.y > z) && x < a.x + (z-a.y)*(b.x-a.x)/(b.y-a.y)) inside = !inside;
    });
    if (inside) y = height;
  }
  return y;
}

function terraces() {
  // Bake contact shadows and etched edges once in map coordinates.
  const size = 1536;
  const map = paint(size, size, ctx => {
    ctx.scale(size/14, size/14);
    ctx.translate(7,7);
    for (const { ring, color } of levels) {
      ctx.beginPath();
      ring.forEach(p => ctx.lineTo(p.x,p.y));
      ctx.closePath();
      ctx.shadowColor = "rgba(22,45,28,.5)";
      ctx.shadowOffsetX = 11;
      ctx.shadowOffsetY = 22;
      ctx.shadowBlur = 28;
      ctx.fillStyle = color;
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "rgba(255,253,224,.66)";
      ctx.lineWidth = .03;
      ctx.stroke();
      ctx.strokeStyle = "rgba(28,62,46,.24)";
      ctx.lineWidth = .018;
      ctx.save();
      ctx.clip();
      for (const offset of [.16,.23]) {
        ctx.beginPath();
        ring.forEach((p,i) => {
          const a = ring[(i+ring.length-2)%ring.length];
          const b = ring[(i+2)%ring.length];
          const d = a.distanceTo(b);
          ctx.lineTo(p.x-(b.y-a.y)*offset/d,p.y+(b.x-a.x)*offset/d);
        });
        ctx.stroke();
      }
      ctx.restore();
    }
    paintVillageShadows(ctx);
  });
  const top: number[] = [], uv: number[] = [], walls: number[] = [], shades: number[] = [];
  function surface(p: Vector2, y: number) {
    top.push(p.x,y,p.y);
    uv.push(.5+p.x/14,.5-p.y/14);
  }
  const corners = [[-7,-7],[7,-7],[7,7],[-7,7]].map(([x,z]) => new Vector2(x,z));
  for (const i of [0,1,2,0,2,3]) surface(corners[i], -.01);
  const paper = new Color("#fff3d9");
  function vertex(p: Vector2, y: number, tint: Color) {
    walls.push(p.x,y,p.y);
    shades.push(tint.r,tint.g,tint.b);
  }
  for (const { ring, height, color } of levels) {
    for (const face of ShapeUtils.triangulateShape(ring, [])) {
      face.forEach(i => surface(ring[i], height));
    }
    const base = Math.max(0, height - .26);
    ring.forEach((p,i) => {
      const q = ring[(i+1)%ring.length];
      const light = .45 - .21*(q.y-p.y)/p.distanceTo(q);
      const shade = new Color(color).multiplyScalar(light);
      // A narrow cut edge catches the warm light above the shaded wall.
      const lip = height - .045;
      const rim = new Color(color).lerp(paper, light * .65);
      const foot = shade.clone().multiplyScalar(.42);
      function strip(low: number, high: number, bottom: Color, upper: Color) {
        vertex(p, low, bottom);
        vertex(p, high, upper);
        vertex(q, high, upper);
        vertex(p, low, bottom);
        vertex(q, high, upper);
        vertex(q, low, bottom);
      }
      strip(base, lip, foot, shade);
      strip(lip, height, rim, rim);
    });
  }
  const faces = new BufferGeometry();
  faces.setAttribute("position", new Float32BufferAttribute(top,3));
  faces.setAttribute("uv",new Float32BufferAttribute(uv,2));
  const sides = new BufferGeometry();
  sides.setAttribute("position",new Float32BufferAttribute(walls,3));
  sides.setAttribute("color",new Float32BufferAttribute(shades,3));
  const group = new Group();
  group.add(new Mesh(faces,new MeshBasicMaterial({ map, side: DoubleSide, transparent: true, forceSinglePass: true })));
  group.add(new Mesh(sides,new MeshBasicMaterial({ vertexColors: true, side: DoubleSide })));
  return group;
}

export function relief() {
  const group = terraces();
  group.add(village(elevation));
  group.position.y = -.55;
  const itinerary: Point[] = [
    [-3.83,1.47],[-3.70,.56],[-3.1,-.46],[-2.44,-.7],[-1.54,-1.02],
    [-.55,-1.62],[.14,-1.06],[-.3,.75],[.4,1.63],[1.42,1.06],
    [2.17,.42],[3.01,.65],[3.55,.09],[3.96,-.66],
  ];
  const path = new CatmullRomCurve3(itinerary.map(([x,z]) => new Vector3(x,0,z)));
  const samples = path.getPoints(300);
  const heights = samples.map(p => elevation(p.x,p.z));
  // Bridge the exposed edge of each step with a continuous narrow ribbon.
  samples.forEach((p,i) => p.setY(Math.max(...heights.slice(Math.max(0,i-2),i+3))+.055));
  const geometry = new TubeGeometry(new CatmullRomCurve3(samples), 480, .047, 6);
  const route = new Mesh(geometry, new MeshBasicMaterial({ color: "#b7371b" }));
  group.add(route);
  const distances = path.getLengths(itinerary.length - 1);
  const flags: { flag: Sprite; at: number }[] = [];
  for (const [i,label] of [[1,"A"],[4,"B"],[10,"C"]] as const) {
    const [x,z] = itinerary[i];
    const map = paint(192,288, ctx => {
      ctx.fillStyle = "#182822";
      ctx.fillRect(92,130,8,150);
      ctx.beginPath();
      ctx.arc(96,278,10,0,Math.PI*2);
      ctx.fill();
      symbol(ctx,label,96,93,86);
    });
    const flag = new Sprite(new SpriteMaterial({ map, depthTest: false }));
    flag.scale.set(.78,1.17,1);
    flag.center.set(.5,.035);
    flag.position.set(x,elevation(x,z)+.05,z);
    flag.renderOrder = 3;
    group.add(flag);
    // TubeGeometry advances by arc length, independent of control point spacing.
    flags.push({ flag, at: distances[i] / distances[itinerary.length - 1] });
  }
  function trace(t: number) {
    geometry.setDrawRange(0, Math.floor(480*t)*36);
    for (const { flag, at } of flags) {
      const proximity = Math.max(0, 1 - Math.abs(t - at) / .15);
      const scale = t === 0 || t === 1 ? 1 : 1 + .12 * proximity ** 2;
      flag.scale.set(.78 * scale, 1.17 * scale, 1);
    }
  }
  return { group, trace };
}
