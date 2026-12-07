import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';

const TEXT =
  'Kaizen means continuous improvement. Not overnight transformations. One more rep. Half a kilo heavier. One extra glass of water. Small steps that compound into something you can see.';
const HOT = new Set(['continuous', 'improvement.', 'rep.', 'heavier.', 'compound']);

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span className="w" style={{ opacity, y, color: HOT.has(word) ? '#FF2D3D' : undefined }}>
      {word}
    </motion.span>
  );
}

/** The meaning of the name, lighting up word by word as you scroll. */
export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.45'] });
  const kanjiY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const words = TEXT.split(' ');
  return (
    <section className="section manifesto" id="why">
      <motion.div className="kanji" style={{ y: kanjiY }} aria-hidden>
        改善
      </motion.div>
      <div className="wrap" ref={ref}>
        <div className="mono eyebrow" style={{ marginBottom: 32 }}>
          Why “Kaizen” · 改善
        </div>
        <p className="manifesto-text">
          {words.map((w, i) => (
            <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
        </p>
      </div>
    </section>
  );
}
