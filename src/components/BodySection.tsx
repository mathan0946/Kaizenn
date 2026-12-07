import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { decodeBody } from '../body/decodeBody';
import { addLights, buildBody, paintBody, type BodyPart, type BodyRig } from '../body/model';
import { EASE, SplitWords } from '../lib/motion';

/** A week of training: sets per muscle (10+ hard sets = fully trained). Lights up in this order as you scroll. */
const WEEK: [BodyPart, string, number][] = [
  ['chest', 'Chest', 14],
  ['delts', 'Shoulders', 12],
  ['triceps', 'Triceps', 10],
  ['lats', 'Lats', 13],
  ['biceps', 'Biceps', 9],
  ['quads', 'Quads', 11],
  ['glutes', 'Glutes', 8],
  ['hamstrings', 'Hamstrings', 7],
  ['abs', 'Abs', 6],
  ['calves', 'Calves', 5],
];
const EXTRA: Partial<Record<BodyPart, number>> = { traps: 0.55, forearms: 0.4, obliques: 0.35, lowerBack: 0.45, adductors: 0.3 };

function heatAt(p: number): Partial<Record<BodyPart, number>> {
  const heat: Partial<Record<BodyPart, number>> = {};
  WEEK.forEach(([part, , sets], i) => {
    const start = (i / WEEK.length) * 0.75;
    const t = Math.min(1, Math.max(0, (p - start) / 0.18));
    heat[part] = t * (0.25 + 0.75 * Math.min(1, sets / 14));
  });
  const tail = Math.min(1, Math.max(0, (p - 0.75) / 0.2));
  for (const [k, v] of Object.entries(EXTRA)) heat[k as BodyPart] = v * tail;
  return heat;
}

/** The app's real 3D anatomy model, spinning, lighting up muscle by muscle as you scroll. */
export function BodySection() {
  const section = useRef<HTMLElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const near = useInView(section, { margin: '600px 0px' });
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const rigRef = useRef<BodyRig | null>(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const local = useTransform(scrollYProgress, [0.04, 0.85], [0, 1], { clamp: true });
  useMotionValueEvent(local, 'change', (v) => {
    progressRef.current = v;
    setProgress(v);
  });

  useEffect(() => {
    if (!near || !holder.current) return;
    const el = holder.current;
    let disposed = false;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    addLights(scene);
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    const pivot = new THREE.Group();
    scene.add(pivot);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      camera.aspect = w / h;
      const mobile = w < 900;
      if (mobile) {
        camera.position.set(0, 1.1, 12.5);
        camera.lookAt(0, 1.6, 0);
      } else {
        camera.position.set(0, 0.2, 8.4);
        camera.lookAt(0, 0.1, 0);
      }
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let drag = 0;
    let dragging = false;
    let lastX = 0;
    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      drag += (e.clientX - lastX) * 0.01;
      lastX = e.clientX;
    };
    const up = () => (dragging = false);
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);

    fetch('/models/body.bin')
      .then((r) => {
        if (!r.ok) throw new Error('model');
        return r.arrayBuffer();
      })
      .then((buf) => {
        if (disposed) return;
        const rig = buildBody(decodeBody(buf));
        rigRef.current = rig;
        pivot.add(rig.root);
        setLoaded(true);
      })
      .catch(() => setFailed(true));

    let id = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      const rig = rigRef.current;
      if (rig) {
        const p = progressRef.current;
        pivot.rotation.y = t * 0.35 + p * Math.PI * 2 + drag;
        paintBody(rig, heatAt(p));
        (rig.floor.material as THREE.MeshBasicMaterial).opacity = 0.25 + Math.sin(t * 2) * 0.12;
        rig.floor.scale.setScalar(1 + Math.sin(t * 2) * 0.04);
      }
      renderer.render(scene, camera);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(id);
      ro.disconnect();
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      rigRef.current?.dispose();
      rigRef.current = null;
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [near]);

  const heat = heatAt(progress);
  const sets = Math.round(WEEK.reduce((n, [part, , s]) => n + s * ((heat[part] ?? 0) / (0.25 + 0.75 * Math.min(1, s / 14))), 0));

  return (
    <section className="body3d" id="body" ref={section}>
      <div className="body3d-pin">
      <div className="body3d-canvas" ref={holder} style={{ cursor: 'grab' }} />
      {!loaded ? (
        <div className="body3d-loading mono">{failed ? '' : 'Loading 3D model…'}</div>
      ) : null}
      <div className="wrap body3d-copy">
        <div style={{ maxWidth: 520 }}>
          <div className="mono eyebrow">3D muscle map</div>
          <h2 className="h-xl" style={{ marginTop: 20 }}>
            <SplitWords text="See every muscle" />
            <br />
            <span className="red-text">
              <SplitWords text="you trained." delay={0.2} />
            </span>
          </h2>
          <motion.p className="lead" style={{ marginTop: 24 }} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1, ease: EASE }}>
            A real anatomical model turns your sets into heat. Spin it, see what’s lagging, and fix it next session. Drag to rotate.
          </motion.p>
          <div style={{ marginTop: 28, display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span style={{ fontSize: 64, fontWeight: 800, letterSpacing: '-0.05em', fontVariantNumeric: 'tabular-nums' }}>{sets}</span>
            <span className="mono">hard sets this week</span>
          </div>
        </div>
        <div className="body3d-list">
          {WEEK.map(([part, label, s]) => {
            const h = (heat[part] ?? 0) / (0.25 + 0.75 * Math.min(1, s / 14));
            return (
              <div className="mrow" key={part} style={{ opacity: 0.35 + Math.min(1, h) * 0.65 }}>
                <span>{label}</span>
                <span className="t">
                  <span className="f" style={{ display: 'block', width: `${Math.min(1, h) * Math.min(1, s / 14) * 100}%` }} />
                </span>
                <b>{Math.round(s * Math.min(1, h))}</b>
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
