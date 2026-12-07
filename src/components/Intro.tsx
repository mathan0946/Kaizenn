import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';
import { EASE } from '../lib/motion';
import { KaizenMark } from './Ring';

/** Opening curtain: the mark draws itself, a counter runs to 100, the word rises, then the curtain lifts. */
export function Intro({ onDone }: { onDone: () => void }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => String(Math.round(v)).padStart(3, '0'));
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = animate(count, 100, { duration: reduce ? 0.2 : 1.6, ease: [0.65, 0, 0.35, 1] });
    const t = setTimeout(() => setLeaving(true), reduce ? 300 : 2000);
    return () => {
      c.stop();
      clearTimeout(t);
    };
  }, [count]);

  return (
    <motion.div
      className="intro"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      animate={leaving ? { clipPath: 'inset(0 0 100% 0)' } : undefined}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => leaving && onDone()}
    >
      <div className="intro-inner">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: EASE }}>
          <KaizenMark size={132} delay={0.15} />
        </motion.div>
        <div className="intro-word">
          {'KAIZEN'.split('').map((ch, i) => (
            <motion.span key={i} initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 0.8, delay: 0.7 + i * 0.05, ease: EASE }}>
              {ch}
            </motion.span>
          ))}
        </div>
        <div className="intro-count">
          <motion.span>{rounded}</motion.span> / 100
        </div>
      </div>
    </motion.div>
  );
}
