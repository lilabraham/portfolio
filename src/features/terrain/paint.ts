import { CanvasTexture, SRGBColorSpace } from "three";

export function paint(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error("Missing drawing context");
  draw(ctx);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  return map;
}

export function symbol(ctx: CanvasRenderingContext2D, label: string, x: number, y: number, size: number) {
  ctx.save();
  ctx.translate(x,y);
  ctx.beginPath();
  if (label === "C") ctx.arc(0,0,size*.82,0,Math.PI*2);
  else {
    const n = label === "A" ? 3 : 4;
    for (let i = 0; i < n; i++) {
      const angle = i*Math.PI*2/n;
      ctx.lineTo(size*Math.sin(angle),-size*Math.cos(angle));
    }
  }
  ctx.closePath();
  ctx.lineWidth = size*.08;
  ctx.strokeStyle = "#fff9e9";
  ctx.fillStyle = "#a43722";
  ctx.fill();
  ctx.stroke();
  ctx.font = "bold " + size*.83 + "px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff9e9";
  ctx.fillText(label,0,label === "A" ? size*.07 : 0);
  ctx.restore();
}
