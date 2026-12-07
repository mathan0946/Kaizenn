import { motion } from 'motion/react';
import { EASE } from '../lib/motion';

/** Progress ring like the app's: a dark track and a round-capped arc that draws itself in. */
export function Ring({
  size,
  stroke,
  progress,
  color = '#f5f5f7',
  track = '#1c1c1f',
  delay = 0,
  duration = 1.4,
  animate = true,
}: {
  size: number;
  stroke: number;
  progress: number;
  color?: string;
  track?: string;
  delay?: number;
  duration?: number;
  animate?: boolean;
}) {
  const r = (size - stroke) / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        initial={{ pathLength: animate ? 0 : progress }}
        whileInView={{ pathLength: progress }}
        viewport={{ once: true }}
        transition={{ duration, delay, ease: EASE }}
      />
    </svg>
  );
}

/** The Kaizen mark ("Plate"): a red outer ring with the Kaizen gap at the top, a white inner ring and hub, like a weight plate. */
export function KaizenMark({ size = 120, draw = true, delay = 0 }: { size?: number; draw?: boolean; delay?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1024 1024" aria-hidden>
      <motion.path
        d="M662.0,252.2 A300,300 0 1 1 409.4,230.1"
        fill="none"
        stroke="#FF2D3D"
        strokeWidth="84"
        strokeLinecap="round"
        initial={{ pathLength: draw ? 0 : 1 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.3, delay, ease: EASE }}
      />
      {[
        { r: 186, w: 30 },
        { r: 70, w: 34 },
      ].map((c, i) => (
        <motion.circle
          key={c.r}
          cx="512"
          cy="512"
          r={c.r}
          fill="none"
          stroke="#F5F5F7"
          strokeWidth={c.w}
          initial={{ scale: draw ? 0 : 1, opacity: draw ? 0 : 1 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: delay + 0.45 + i * 0.15, ease: EASE }}
        />
      ))}
    </svg>
  );
}
