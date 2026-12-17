'use client';

/**
 * Live 3D hero: the ORVANE factory hall (Blender-scripted, see ~/my-react-app/orvane-concept)
 * with its machines running. Robots weld, CNC spindles turn, the crane travels and crates ride
 * the conveyor. On desktop the camera flies from the aerial view down to the weld cell as the
 * visitor scrolls through the hero; on phones it holds the wide view and drifts.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const MODEL = '/images/manufacturing-websites/models/orvane-facility.glb';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
// Blender (x, y, z; Z up) -> three (x, z, -y)
const b = (x: number, y: number, z: number) => new THREE.Vector3(x, z, -y);

// Camera stops along the scroll: aerial -> over the machining line -> down at the weld cell.
const STOPS = [
  { pos: b(46, -52, 34), tgt: b(-2, 2, 2) },
  { pos: b(14, -30, 15), tgt: b(-4, 4, 2) },
  { pos: b(1.5, -4.5, 6.8), tgt: b(9.6, 9, 1.5) },
];

type Robot = { j: THREE.Object3D[]; tip: THREE.Object3D; rest: THREE.Euler[]; ph: number };

export default function FactoryHero({
  progressRef,
  onReady,
}: {
  /** 0..1 scroll progress through the hero, written by the parent. */
  progressRef: React.MutableRefObject<number>;
  onReady: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mqMobile = matchMedia('(max-width: 900px)');
    const lowPower = mqMobile.matches || matchMedia('(hover: none)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, powerPreference: 'high-performance' });
    } catch {
      return; // no WebGL: the poster image underneath stays
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, lowPower ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.shadowMap.enabled = !lowPower;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    scene.fog = new THREE.Fog(0x0a0a0a, 95, 200);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.3;

    const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 400);
    scene.add(new THREE.HemisphereLight(0xa9bfd6, 0x16171a, 0.35));
    const sun = new THREE.DirectionalLight(0xfff0e0, 2.1);
    sun.position.copy(b(34, -30, 46));
    sun.castShadow = !lowPower;
    sun.shadow.mapSize.setScalar(2048);
    Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 40, bottom: -40, near: 10, far: 140 });
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.04;
    scene.add(sun);

    let composer: EffectComposer | null = null;
    let bloom: UnrealBloomPass | null = null;
    if (!lowPower) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.38, 0.35, 0.97);
      composer.addPass(bloom);
      composer.addPass(new OutputPass());
    }

    // ---------------------------------------------------------------- machines
    const robots: Robot[] = [];
    const cnc: { sp: THREE.Object3D; tb: THREE.Object3D; ph: number }[] = [];
    const beacons: THREE.Mesh[] = [];
    const crates: THREE.Object3D[] = [];
    const crane: Record<string, THREE.Object3D> = {};
    let craneBx = 0, craneTz = 0;
    let ringPivot: THREE.Object3D | undefined, positioner: THREE.Object3D | undefined;
    const crateA = new THREE.Vector3(), crateB = new THREE.Vector3();
    let started = false;
    let disposed = false;

    // weld sparks
    const SP = lowPower ? 40 : 90;
    const spGeo = new THREE.BufferGeometry();
    spGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SP * 2 * 3), 3));
    spGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(SP * 2 * 3), 3));
    const sparks = new THREE.Points(spGeo, new THREE.PointsMaterial({ size: 0.06, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    sparks.frustumCulled = false;
    const spData = Array.from({ length: SP * 2 }, () => ({ p: new THREE.Vector3(0, -99, 0), v: new THREE.Vector3(), life: 0 }));
    const flash: THREE.PointLight[] = [];
    if (!lowPower) for (let i = 0; i < 2; i++) { const l = new THREE.PointLight(0xff8a3a, 0, 9, 2); scene.add(l); flash.push(l); }

    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    loader.load(MODEL, (gltf) => {
      if (disposed) return;
      const facility = gltf.scene;
      facility.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const m = mesh.material as THREE.MeshStandardMaterial;
        const glassy = m.transparent || m.opacity < 1;
        if (glassy) { m.depthWrite = false; mesh.renderOrder = 2; }
        mesh.castShadow = !glassy && !/Ground|Markings|Lamps|Floor/.test(mesh.name);
        mesh.receiveShadow = !glassy;
        if (m.name === 'Lamp') m.emissiveIntensity = lowPower ? 0.9 : 1.15;
        if (m.name === 'Fence') m.opacity = 0.16;
        if (m.name === 'Glass') m.opacity = 0.1;
        else if (m.emissiveIntensity > 1 && lowPower) m.emissiveIntensity *= 0.5;
        if (mesh.name.startsWith('HS_')) mesh.visible = false;
      });
      scene.add(facility);
      facility.updateMatrixWorld(true);
      const N = (n: string) => facility.getObjectByName(n);

      for (const n of [1, 2]) {
        const j = [1, 2, 3, 4].map((k) => N(`Robot_${n}_J${k}`)).filter(Boolean) as THREE.Object3D[];
        const tip = N(`Robot_${n}_Tip`);
        if (j.length === 4 && tip) robots.push({ j, tip, rest: j.map((x) => x.rotation.clone()), ph: n * 1.7 });
      }
      for (const n of [1, 2, 3, 4]) {
        const sp = N(`CNC_${n}_Spindle`), tb = N(`CNC_${n}_Table`);
        if (sp && tb) cnc.push({ sp, tb, ph: n });
        const bc = N(`CNC_${n}_Beacon`) as THREE.Mesh | undefined;
        if (bc?.isMesh) { bc.material = (bc.material as THREE.Material).clone(); beacons.push(bc); }
      }
      const cb = N('Crane_Bridge'), ct = N('Crane_Trolley'), ch = N('Crane_Hook');
      if (cb && ct && ch) { crane.bridge = cb; crane.trolley = ct; crane.hook = ch; craneBx = cb.position.x; craneTz = ct.position.z; }
      ringPivot = N('Bay_RingPivot');
      positioner = N('Positioner');
      N('Conveyor_Path_A')?.getWorldPosition(crateA);
      N('Conveyor_Path_B')?.getWorldPosition(crateB);
      const tpl = N('Crate_Template');
      if (tpl) {
        tpl.visible = false;
        for (let i = 0; i < 16; i++) {
          const c = tpl.clone(); c.visible = true; c.rotation.y = (Math.random() - 0.5) * 0.2;
          scene.add(c); crates.push(c);
        }
      }
      scene.add(sparks);
      started = true;
      // render one frame before revealing so the fade never shows an empty canvas
      tick(0);
      onReady();
    });

    // ---------------------------------------------------------------- camera
    const cur = { pos: STOPS[0].pos.clone().multiplyScalar(1.25), tgt: STOPS[0].tgt.clone() };
    const goalPos = new THREE.Vector3(), goalTgt = new THREE.Vector3();
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
    const right = new THREE.Vector3(), up = new THREE.Vector3();
    const onMove = (e: PointerEvent) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; };
    addEventListener('pointermove', onMove);

    function computeGoal(p: number, t: number) {
      if (mqMobile.matches) {
        // phones: hold the aerial, pulled back for portrait, with a slow drift
        const a = STOPS[0];
        goalTgt.copy(a.tgt);
        goalPos.copy(a.pos).sub(a.tgt).multiplyScalar(innerWidth < innerHeight ? 1.7 : 1.2).add(a.tgt);
      } else {
        const sv = clamp(p) * (STOPS.length - 1);
        const i = Math.min(Math.floor(sv), STOPS.length - 2);
        const e = smooth(clamp(sv - i));
        const A = STOPS[i], B = STOPS[i + 1];
        goalPos.lerpVectors(A.pos, B.pos, e);
        goalTgt.lerpVectors(A.tgt, B.tgt, e);
      }
      if (!reduced) {
        // slow orbit around the target so the hall never looks like a still
        const off = goalPos.clone().sub(goalTgt);
        off.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.sin(t * 0.06) * 0.09);
        goalPos.copy(goalTgt).add(off);
      }
    }

    // ---------------------------------------------------------------- loop
    let elapsed = 0;
    const tipPos = new THREE.Vector3();
    function updateMachines(dt: number, t: number) {
      for (const c of cnc) { c.sp.rotation.y += dt * 28; c.tb.rotation.y = Math.sin(t * 0.35 + c.ph) * 0.9; }
      beacons.forEach((bc, i) => { (bc.material as THREE.MeshStandardMaterial).emissiveIntensity = 2 + Math.max(0, Math.sin(t * 3 + i)) * 4; });
      for (const r of robots) {
        const p = t * 0.8 + r.ph;
        r.j[0].rotation.y = r.rest[0].y + Math.sin(p * 0.5) * 0.55;
        r.j[1].rotation.x = r.rest[1].x + Math.sin(p) * 0.18 - 0.1;
        r.j[2].rotation.x = r.rest[2].x + Math.sin(p * 1.3 + 1) * 0.22 + 0.15;
        r.j[3].rotation.x = r.rest[3].x + Math.sin(p * 1.7) * 0.3;
      }
      if (positioner) positioner.rotation.z = Math.sin(t * 0.25) * 0.7;
      if (ringPivot) ringPivot.rotation.z += dt * 0.06;
      if (crane.bridge) {
        crane.bridge.position.x = craneBx + Math.sin(t * 0.11) * 5;
        crane.trolley.position.z = craneTz + Math.sin(t * 0.17 + 1) * 3.2;
        crane.hook.rotation.x = Math.sin(t * 0.9) * 0.015;
      }
      const n = crates.length;
      crates.forEach((c, i) => {
        const u = ((t * 0.022) + i / n) % 1;
        c.position.lerpVectors(crateA, crateB, u);
        c.visible = u > 0.01 && u < 0.99;
      });
      // sparks
      const pos = spGeo.attributes.position.array as Float32Array;
      const col = spGeo.attributes.color.array as Float32Array;
      robots.forEach((r, ri) => {
        const welding = Math.sin(t * 0.9 + r.ph) > -0.2;
        r.tip.getWorldPosition(tipPos);
        if (flash[ri]) { flash[ri].position.copy(tipPos); flash[ri].intensity = welding ? 6 + Math.random() * 8 : 0; }
        for (let k = 0; k < SP; k++) {
          const d = spData[ri * SP + k];
          if (d.life <= 0 && welding && Math.random() < 0.35) {
            d.p.copy(tipPos); d.life = 0.35 + Math.random() * 0.5;
            d.v.set((Math.random() - 0.5) * 3, Math.random() * 2.2, (Math.random() - 0.5) * 3);
          }
          if (d.life > 0) {
            d.life -= dt; d.v.y -= 9.8 * dt; d.p.addScaledVector(d.v, dt);
            if (d.p.y < 0.02) { d.p.y = 0.02; d.v.y *= -0.3; d.v.x *= 0.5; d.v.z *= 0.5; }
          }
          const i3 = (ri * SP + k) * 3, a = clamp(d.life * 2);
          pos[i3] = d.p.x; pos[i3 + 1] = d.life > 0 ? d.p.y : -99; pos[i3 + 2] = d.p.z;
          col[i3] = a; col[i3 + 1] = a * 0.55; col[i3 + 2] = a * 0.2;
        }
      });
      spGeo.attributes.position.needsUpdate = true;
      spGeo.attributes.color.needsUpdate = true;
    }

    function tick(dt: number) {
      elapsed += dt;
      const t = elapsed;
      if (started && !reduced) updateMachines(dt, t);
      computeGoal(progressRef.current, t);
      const k = dt === 0 || reduced ? 1 : 1 - Math.exp(-dt * 3);
      cur.pos.lerp(goalPos, k); cur.tgt.lerp(goalTgt, k);
      mouse.sx += (mouse.x - mouse.sx) * 0.05; mouse.sy += (mouse.y - mouse.sy) * 0.05;
      camera.position.copy(cur.pos);
      camera.lookAt(cur.tgt);
      if (!reduced && !lowPower) {
        const dist = cur.pos.distanceTo(cur.tgt) * 0.03;
        right.setFromMatrixColumn(camera.matrix, 0); up.setFromMatrixColumn(camera.matrix, 1);
        camera.position.addScaledVector(right, mouse.sx * dist).addScaledVector(up, -mouse.sy * dist * 0.5);
        camera.lookAt(cur.tgt);
      }
      if (composer) composer.render(); else renderer.render(scene, camera);
    }

    function resize() {
      const w = canvas!.clientWidth, h = canvas!.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (composer && bloom) { composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2); }
    }
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    // only render while the hero is on screen
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(canvas);

    let raf = 0, last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible && !document.hidden) tick(dt);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener('pointermove', onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose()); else mat?.dispose();
      });
      pmrem.dispose();
      composer?.dispose();
      renderer.dispose();
    };
  }, [progressRef, onReady]);

  return <canvas ref={canvasRef} className="block w-full h-full" aria-hidden="true" />;
}
