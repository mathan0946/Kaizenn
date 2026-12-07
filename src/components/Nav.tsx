import { Download } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { EASE } from '../lib/motion';

const LINKS: [string, string][] = [
  ['#features', 'Features'],
  ['#body', 'Muscle map'],
  ['#everything', 'Everything'],
  ['#science', 'Science'],
  ['#privacy', 'Privacy'],
];

/**
 * Full navbar at the top of the page. Once you scroll, it folds into a single button in the top-left
 * corner (the logo flies into it); tapping the button opens a menu with the same links.
 */
export function Nav({ onDownload }: { onDownload: () => void }) {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  // Read the real scroll position on every scroll, and once more just after scrolling stops
  // (smooth scrolling can land on its final position without a last event being handled).
  useEffect(() => {
    let t = 0;
    const check = () => {
      const c = window.scrollY > 80;
      setCompact(c);
      if (!c) setOpen(false);
    };
    const onScroll = () => {
      check();
      clearTimeout(t);
      t = window.setTimeout(check, 140);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    check();
    return () => {
      clearTimeout(t);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {!compact ? (
          <motion.nav
            key="full"
            className="nav"
            initial={{ y: -40, x: '-50%', opacity: 0 }}
            animate={{ y: 0, x: '-50%', opacity: 1 }}
            exit={{ y: -30, x: '-50%', opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <a href="#top" className="brand">
              <motion.img layoutId="brand-logo" src="/kaizen-icon.png" alt="" transition={{ duration: 0.6, ease: EASE }} />
              Kaizen
            </a>
            <div className="nav-links">
              {LINKS.map(([href, label]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </div>
            <button className="btn btn-red btn-sm" onClick={onDownload}>
              <Download size={16} /> Get the app
            </button>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {compact ? (
          <motion.div
            key="fab"
            ref={wrap}
            className="nav-fab-wrap"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          >
            <motion.button
              className={`nav-fab ${open ? 'open' : ''}`}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
            >
              <motion.img layoutId="brand-logo" src="/kaizen-icon.png" alt="" transition={{ duration: 0.6, ease: EASE }} />
              <span className="fab-lines" aria-hidden>
                <motion.i animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} transition={{ duration: 0.3, ease: EASE }} />
                <motion.i animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} transition={{ duration: 0.3, ease: EASE }} />
              </span>
            </motion.button>

            <AnimatePresence>
              {open ? (
                <motion.div
                  className="nav-menu"
                  initial={{ opacity: 0, scale: 0.92, y: -10, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.94, y: -8, filter: 'blur(6px)' }}
                  transition={{ duration: 0.35, ease: EASE }}
                  style={{ originX: 0, originY: 0 }}
                >
                  <a href="#top" className="nav-menu-brand" onClick={() => setOpen(false)}>
                    Kaizen
                    <span className="mono" style={{ fontSize: 10 }}>
                      Back to top
                    </span>
                  </a>
                  {LINKS.map(([href, label], i) => (
                    <motion.a
                      key={href}
                      href={href}
                      className="nav-menu-link"
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04, duration: 0.4, ease: EASE }}
                    >
                      <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                      {label}
                    </motion.a>
                  ))}
                  <button
                    className="btn btn-red btn-sm"
                    style={{ marginTop: 10, justifyContent: 'center' }}
                    onClick={() => {
                      setOpen(false);
                      onDownload();
                    }}
                  >
                    <Download size={16} /> Get the app
                  </button>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
