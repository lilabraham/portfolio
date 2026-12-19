import { createRoot, useFrame, type RootState } from "@react-three/fiber";
import { AmbientLight, DirectionalLight, Mesh, InstancedMesh, OrthographicCamera, Sprite } from "three";
import { relief } from "./relief";
import { surveyMap } from "./survey-map";
import type { View } from "./Stage";

function Animation({ tick }: { tick: () => void }) {
  useFrame(tick);
  return null;
}

export function mount(canvas: HTMLCanvasElement, context: WebGL2RenderingContext,
  ready: () => void, fail: () => void) {
  const root = createRoot(canvas);
  const camera = new OrthographicCamera(-6,6,4,-4,.1,60);
  Object.assign(camera, { manual: true });
  let state: RootState | undefined;
  let terrain: ReturnType<typeof relief> | undefined;
  let grid: ReturnType<typeof surveyMap> | undefined;
  let view: View = null;
  let active = true, dead = false, first = true;
  let start = 0, duration = 0;
  let next = 0;
  const resize = new ResizeObserver(fit);

  function fit() {
    if (!state || dead) return;
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    const half = view ? 2.63 : 4;
    const extent = half * width/height;
    camera.left = -extent;
    camera.right = extent;
    camera.top = half;
    camera.bottom = -half;
    camera.position.set(0,view ? 16 : 10,view ? 6 : 9);
    camera.lookAt(0,0,0);
    camera.updateProjectionMatrix();
    state.setSize(width,height);
    state.invalidate();
  }

  function settle() {
    duration = 0;
    if (view) grid?.slide(1);
    else terrain?.trace(1);
  }

  function show(value: View) {
    if (value && view && terrain && grid && value.run.moves === view.run.moves) return;
    const previous = view;
    view = value;
    if (!state || !terrain || dead) return;
    if (value && !grid) {
      grid = surveyMap(value.board);
      state.scene.add(grid.group);
    }
    if (grid) grid.group.visible = !!value;
    terrain.group.visible = !value;
    if (!!value !== !!previous) fit();
    const animate = !!(value && previous && active && value.run.moves > previous.run.moves);
    if (value) grid?.update(value.run,animate);
    if (animate) {
      duration = 150;
      start = performance.now();
    } else settle();
    state.invalidate();
  }

  function tick() {
    if (!state || dead || !active) return;
    if (first) {
      first = false;
      next = requestAnimationFrame(() => {
        if (dead) return;
        ready();
        if (active && !view) {
          start = performance.now();
          duration = 650;
          state?.invalidate();
        }
      });
    }
    if (!duration) return;
    const t = Math.min(1,(performance.now()-start)/duration);
    const ease = 1 - (1-t)**2;
    if (view) grid?.slide(ease);
    else terrain?.trace(t * (1 + .35 * (1-t)));
    if (t < 1) state.invalidate();
    else duration = 0;
  }

  function pause(hidden: boolean) {
    if (active === !hidden) return;
    active = !hidden;
    settle();
    state?.setFrameloop(active ? "demand" : "never");
    if (active) state?.invalidate();
  }

  async function init() {
    await root.configure({
      frameloop: "never", flat: true, camera,
      dpr: [1,navigator.hardwareConcurrency <= 4 ? 1 : 1.5],
      gl: { alpha: true, context, antialias: context.getContextAttributes()?.antialias },
      size: { width: canvas.clientWidth, height: canvas.clientHeight, top: 0, left: 0 },
    });
    if (dead) return;
    const store = root.render(<Animation tick={tick} />);
    state = store.getState();
    await new Promise(requestAnimationFrame);
    if (dead) return;
    terrain = relief();
    const sun = new DirectionalLight("#fff3d9",1.9);
    sun.position.set(-4,8,3);
    state.scene.add(terrain.group, sun, new AmbientLight("#ffffff",1.65));
    fit();
    resize.observe(canvas);
    show(view);
    if (!view && active) terrain.trace(0);
    state.setFrameloop(active ? "demand" : "never");
    state.invalidate();
  }
  init().catch(() => { if (!dead) fail(); });

  function dispose() {
    dead = true;
    cancelAnimationFrame(next);
    resize.disconnect();
    state?.setFrameloop("never");
    root.unmount();
    state?.scene.traverse(obj => {
      if (obj instanceof Mesh || obj instanceof Sprite) {
        if (obj instanceof Mesh) obj.geometry.dispose();
        obj.material.map?.dispose();
        obj.material.dispose();
        if (obj instanceof InstancedMesh) obj.dispose();
      }
    });
    state?.gl.dispose();
  }
  return { show, pause, dispose };
}
