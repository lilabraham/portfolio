import {
  BoxGeometry, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh,
  MeshBasicMaterial, MeshLambertMaterial, PlaneGeometry, Vector3,
} from "three";
import type { Run } from "../survey-run/rules";
import { paint, symbol } from "./paint";

export function surveyMap(board: string[]) {
  const group = new Group();
  const tiles = new InstancedMesh(new BoxGeometry(.97,.15,.97), new MeshLambertMaterial({ color: "#ccc4a6" }),25);
  const ridges = new InstancedMesh(new BoxGeometry(.96,.24,.96), new MeshLambertMaterial({ color: "#245341" }),5);
  const cells = board.join("");
  let ridge = 0;
  for (let i=0; i<25; i++) {
    const x = i%5-2, z = Math.floor(i/5)-2;
    tiles.setMatrixAt(i,new Matrix4().makeTranslation(x,-.085,z));
    if (cells[i] === "X") ridges.setMatrixAt(ridge++,new Matrix4().makeTranslation(x,.12,z));
  }
  const probe = new Mesh(new CylinderGeometry(.16,.2,.32,24), new MeshLambertMaterial({color:"#ca4826"}));
  const indicator = new Mesh(new CylinderGeometry(.08,.08,.02,20),new MeshBasicMaterial({color:"#fff9e9"}));
  indicator.position.y = .16;
  probe.add(indicator);
  const texture = paint(1000,1000, () => {});
  const sheet = new Mesh(new PlaneGeometry(5,5),new MeshBasicMaterial({map:texture,transparent:true}));
  sheet.rotation.x = -Math.PI/2;
  const crosses = new Mesh(new PlaneGeometry(5,5),new MeshBasicMaterial({
    transparent:true,
    map:paint(1000,1000,ctx => {
      ctx.fillStyle = "#f4f0e6";
      ctx.font = "80px Arial";
      ctx.textAlign = "center";
      [...cells].forEach((cell,i) => {
        if (cell==="X") ctx.fillText("×",i%5*200+100,Math.floor(i/5)*200+125);
      });
    }),
  }));
  crosses.rotation.x = -Math.PI/2;
  crosses.position.y = .25;
  group.add(tiles,ridges,sheet,crosses,probe);

  let shown = "-";
  const from = new Vector3(), to = new Vector3();
  function update(run: Run, animate: boolean) {
    if (shown !== run.collected) {
      shown = run.collected;
      const ctx = texture.image.getContext("2d") as CanvasRenderingContext2D;
      ctx.clearRect(0,0,1000,1000);
      [...cells].forEach((cell,i) => {
        if (cell === "X") return;
        const x = i%5*200, y = Math.floor(i/5)*200;
        ctx.fillStyle = cell === "D" ? "#d5d5a9" : "#fbf9f2";
        ctx.fillRect(x+4,y+4,192,192);
        if ("ABC".includes(cell) && !shown.includes(cell)) symbol(ctx,cell,x+100,y+100,86);
        else if (cell !== ".") {
          ctx.fillStyle = "#182822";
          ctx.font = "bold 46px Arial";
          ctx.fillText(cell === "D" ? "Dock" : "✓ "+cell, x+18,y+155);
        }
      });
      texture.needsUpdate = true;
    }
    from.copy(probe.position);
    to.set(run.col-1.78,.17,run.row-2.16);
    if (!animate) probe.position.copy(to);
  }
  return { group, update, slide: (t: number) => probe.position.lerpVectors(from,to,t) };
}
