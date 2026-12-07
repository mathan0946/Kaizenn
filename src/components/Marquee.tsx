import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from 'motion/react';
import { useRef } from 'react';

const ITEMS = ['Workouts', 'Personal records', 'Progression', 'Food & macros', 'Barcode scan', 'Cardio', 'Steps', 'Water', 'Supplements', '3D muscle map', 'Weight trend', 'Backup'];

/** An endless ticker that speeds up and reverses with your scroll. */
export function Marquee() {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const dir = useRef(1);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    let move = dir.current * -2.2 * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += move * Math.abs(f);
    base.set(base.get() + move);
  });

  const row = (
    <>
      {ITEMS.map((t) => (
        <span className="marquee-item" key={t}>
          {t}
          <span className="sep" />
        </span>
      ))}
    </>
  );
  return (
    <div className="marquee" aria-hidden>
      <motion.div className="marquee-track" style={{ x }}>
        {row}
        {row}
      </motion.div>
    </div>
  );
}
