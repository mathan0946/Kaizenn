import * as THREE from 'three';
import type { DecodedPart } from './decodeBody';

/** Same anatomy model and colours as the app's Body view. */
export const BODY_PARTS = ['chest', 'delts', 'biceps', 'triceps', 'forearms', 'abs', 'obliques', 'traps', 'lats', 'lowerBack', 'glutes', 'quads', 'adductors', 'hamstrings', 'calves'] as const;
export type BodyPart = (typeof BODY_PARTS)[number];

const COLD = new THREE.Color('#4a4245');
const HOT = new THREE.Color('#FF2D3D');
const BONE = new THREE.Color('#d9d0bf');
const SCALE = 2.06;
const FLOOR_Y = -1.53;

const isPart = (n: string): n is BodyPart => (BODY_PARTS as readonly string[]).includes(n);

export type BodyRig = { root: THREE.Group; muscles: THREE.Mesh[]; floor: THREE.Mesh; dispose: () => void };

export function buildBody(parts: DecodedPart[]): BodyRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.scale.setScalar(SCALE);
  body.position.y = FLOOR_Y;
  root.add(body);
  const muscles: THREE.Mesh[] = [];
  const disposables: { dispose: () => void }[] = [];
  for (const p of parts) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(p.positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(p.normals, 3));
    geo.setIndex(new THREE.BufferAttribute(p.indices, 1));
    const bone = p.name === 'bone';
    const mat = new THREE.MeshStandardMaterial({ color: bone ? BONE.clone() : COLD.clone(), roughness: bone ? 0.6 : 0.42, metalness: 0.05, emissive: new THREE.Color(0, 0, 0) });
    const mesh = new THREE.Mesh(geo, mat);
    if (isPart(p.name)) {
      mesh.userData.part = p.name;
      muscles.push(mesh);
    }
    body.add(mesh);
    disposables.push(geo, mat);
  }
  const floor = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.78, 96), new THREE.MeshBasicMaterial({ color: HOT, transparent: true, opacity: 0.4, side: THREE.DoubleSide }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR_Y - 0.005;
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.62, 64), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.7 }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = FLOOR_Y;
  root.add(shadow, floor);
  disposables.push(floor.geometry, floor.material as THREE.Material, shadow.geometry, shadow.material as THREE.Material);
  return { root, muscles, floor, dispose: () => disposables.forEach((d) => d.dispose()) };
}

export function paintBody(rig: BodyRig, heat: Partial<Record<BodyPart, number>>) {
  for (const m of rig.muscles) {
    const h = heat[m.userData.part as BodyPart] ?? 0;
    const mat = m.material as THREE.MeshStandardMaterial;
    mat.color.copy(COLD).lerp(HOT, h);
    mat.emissive.copy(HOT).multiplyScalar(h * 0.35);
  }
}

export function addLights(scene: THREE.Scene) {
  scene.add(new THREE.HemisphereLight(0xffffff, 0x120406, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(2.5, 3.5, 4);
  const fill = new THREE.DirectionalLight(0xdfe3ff, 0.5);
  fill.position.set(-3.5, 1, 2.5);
  const rim = new THREE.DirectionalLight(HOT, 4.5);
  rim.position.set(-2.5, 2.5, -4);
  const rim2 = new THREE.DirectionalLight(HOT, 3);
  rim2.position.set(3, 0, -3.5);
  scene.add(key, fill, rim, rim2);
}
