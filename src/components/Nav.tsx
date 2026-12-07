import { Download } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';
import { EASE } from '../lib/motion';

export function Nav({ onDownload }: { onDownload: () => void }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 600 && y > prev + 4);
    if (y < prev - 4) setHidden(false);
  });
  return (
    <motion.nav
      className={`nav ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, x: '-50%', opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, x: '-50%', opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <a href="#top" className="brand">
        <img src="/kaizen-icon.png" alt="" />
        Kaizen
      </a>
      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#body">Muscle map</a>
        <a href="#everything">Everything</a>
        <a href="#science">Science</a>
        <a href="#privacy">Privacy</a>
      </div>
      <button className="btn btn-red btn-sm" onClick={onDownload}>
        <Download size={16} /> Get the app
      </button>
    </motion.nav>
  );
}
