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

/** The Kaizen mark: open red ring + rising staircase. */
export function KaizenMark({ size = 120, draw = true, delay = 0 }: { size?: number; draw?: boolean; delay?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1024 1024" aria-hidden>
      <circle cx="512" cy="512" r="300" fill="none" stroke="#1E1E21" strokeWidth="92" />
      <motion.path
        d="M 512 212 A 300 300 0 1 1 212 512"
        fill="none"
        stroke="#FF2D3D"
        strokeWidth="92"
        strokeLinecap="round"
        initial={{ pathLength: draw ? 0 : 1 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.3, delay, ease: EASE }}
      />
      {[
        [372, 564],
        [444, 476],
        [516, 388],
      ].map(([x, y], i) => (
        <motion.rect
          key={i}
          x={x}
          y={y}
          width={652 - x}
          height={652 - y}
          rx="8"
          fill="#F5F5F7"
          initial={{ scaleY: draw ? 0 : 1 }}
          animate={{ scaleY: 1 }}
          style={{ originY: 1, transformBox: 'fill-box' }}
          transition={{ duration: 0.6, delay: delay + 0.5 + i * 0.12, ease: EASE }}
        />
      ))}
    </svg>
  );
}
