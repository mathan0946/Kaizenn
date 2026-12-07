import { ArrowDown, Download, Flame, Play, Trophy, Droplet } from 'lucide-react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import { EASE, Magnetic } from '../lib/motion';
import { Phone } from './Phone';
import { TodayScreen } from './screens/Screens';

const line = (delay: number) => ({
  initial: { y: '105%' },
  animate: { y: '0%' },
  transition: { duration: 1.1, delay, ease: EASE },
});

export function Hero({ ready, onDownload }: { ready: boolean; onDownload: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const spring = { stiffness: 90, damping: 18, mass: 0.6 };
  const rotY = useSpring(useTransform(mx, [0, 1], [-16, 16]), spring);
  const rotX = useSpring(useTransform(my, [0, 1], [12, -12]), spring);
  const chipX = useSpring(useTransform(mx, [0, 1], [-26, 26]), spring);
  const chipY = useSpring(useTransform(my, [0, 1], [-20, 20]), spring);
  const spotX = useSpring(useTransform(mx, (v) => `${v * 100}%`), { stiffness: 120, damping: 20 });
  const spotY = useSpring(useTransform(my, (v) => `${v * 100}%`), { stiffness: 120, damping: 20 });

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const titleO = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const stageS = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const ringRot = useTransform(scrollYProgress, [0, 1], [0, 140]);

  const go = ready ? 'animate' : 'initial';

  return (
    <section
      id="top"
      ref={ref}
      className="hero"
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
    >
      <div className="hero-bg">
        <div className="hero-grid" />
        <motion.div className="hero-glow" animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className="spot" style={{ left: spotX, top: spotY }} />
      </div>

      <div className="wrap hero-inner">
        <motion.div style={{ y: titleY, opacity: titleO }}>
          <motion.div className="mono eyebrow" initial={{ opacity: 0, x: -20 }} animate={ready ? { opacity: 1, x: 0 } : undefined} transition={{ duration: 0.8, delay: 0.1, ease: EASE }}>
            The all-in-one training log
          </motion.div>
          <h1 className="hero-title" style={{ marginTop: 22 }}>
            <span className="line">
              <motion.span {...line(0.15)} animate={go === 'animate' ? line(0.15).animate : undefined}>
                Get <span className="red-text">1%</span>
              </motion.span>
            </span>
            <span className="line">
              <motion.span {...line(0.27)} animate={go === 'animate' ? line(0.27).animate : undefined} className="grad-text">
                better.
              </motion.span>
            </span>
            <span className="line small">
              <motion.span {...line(0.39)} animate={go === 'animate' ? line(0.39).animate : undefined}>
                Every session.
              </motion.span>
            </span>
          </h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, delay: 0.6, ease: EASE }}>
            Lifting, food, cardio, steps, water and supplements in one beautifully dark app. <b>No account. No cloud. Just progress.</b>
          </motion.p>
          <motion.div className="hero-ctas" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, delay: 0.75, ease: EASE }}>
            <Magnetic>
              <button className="btn btn-red" onClick={onDownload}>
                <span className="shine" />
                <Download size={18} /> Download APK
              </button>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href="#features">
                <Play size={16} fill="currentColor" /> See it in action
              </a>
            </Magnetic>
          </motion.div>
          <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ duration: 1, delay: 0.95 }}>
            {[
              ['50+', 'exercises'],
              ['9', 'cardio types'],
              ['100%', 'on your phone'],
            ].map(([v, l]) => (
              <div key={l}>
                <strong>{v}</strong>
                <span className="mono" style={{ fontSize: 11 }}>
                  {l}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div className="hero-stage" style={{ y: stageY, scale: stageS }}>
          <motion.svg className="hero-ring" viewBox="0 0 620 620" style={{ rotate: ringRot }} aria-hidden>
            <circle cx="310" cy="310" r="282" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
            <circle cx="310" cy="310" r="282" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="2 14" />
            <motion.circle
              cx="310"
              cy="310"
              r="250"
              fill="none"
              stroke="#FF2D3D"
              strokeWidth="26"
              strokeLinecap="round"
              transform="rotate(-90 310 310)"
              initial={{ pathLength: 0 }}
              animate={ready ? { pathLength: 0.75 } : undefined}
              transition={{ duration: 2, delay: 0.3, ease: EASE }}
              style={{ filter: 'drop-shadow(0 0 30px rgba(255,45,61,0.55))' }}
            />
          </motion.svg>

          <motion.div
            initial={{ opacity: 0, y: 120, rotateX: 30 }}
            animate={ready ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
            transition={{ duration: 1.4, delay: 0.35, ease: EASE }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <Phone style={{ rotateX: rotX, rotateY: rotY }}>{ready ? <TodayScreen /> : null}</Phone>
          </motion.div>

          <motion.div
            className="float-chip"
            style={{ top: '16%', left: '-2%', x: chipX, y: chipY }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ delay: 1.6, type: 'spring', stiffness: 200, damping: 16 }}
          >
            <span className="ic red">
              <Trophy size={17} />
            </span>
            <span>
              New PR · Bench 85 kg
              <small>est. 1RM 102 kg</small>
            </span>
          </motion.div>
          <motion.div
            className="float-chip"
            style={{ bottom: '20%', right: '-4%', x: useTransform(chipX, (v) => -v), y: useTransform(chipY, (v) => -v) }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ delay: 1.8, type: 'spring', stiffness: 200, damping: 16 }}
          >
            <span className="ic">
              <Flame size={17} color="#FF2D3D" />
            </span>
            <span>
              6 weeks in a row
              <small>Training streak</small>
            </span>
          </motion.div>
          <motion.div
            className="float-chip"
            style={{ bottom: '6%', left: '4%', x: useTransform(chipX, (v) => v * 0.6), y: useTransform(chipY, (v) => v * 0.6) }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ delay: 2, type: 'spring', stiffness: 200, damping: 16 }}
          >
            <span className="ic">
              <Droplet size={17} />
            </span>
            <span>
              Glass added
              <small>1.5 L of 2.5 L today</small>
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.a href="#features" className="scroll-cue mono" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ delay: 2.2 }}>
        <ArrowDown size={14} />
        <motion.span className="bar" animate={{ scaleY: [0, 1, 0], originY: 0 }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} />
      </motion.a>
    </section>
  );
}
