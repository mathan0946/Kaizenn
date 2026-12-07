import { Smartphone } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { FeatureStory } from './components/FeatureStory';
import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { Manifesto } from './components/Manifesto';
import { Marquee } from './components/Marquee';
import { Nav } from './components/Nav';
import { DownloadSection, Everything, Footer, Privacy, Science, Stats } from './components/Sections';
import { APK_URL } from './config';
import { EASE, useSmoothScroll } from './lib/motion';

// three.js is big; load the 3D section in its own chunk.
const BodySection = lazy(() => import('./components/BodySection').then((m) => ({ default: m.BodySection })));

export default function App() {
  const [intro, setIntro] = useState(true);
  const [notice, setNotice] = useState(false);
  useSmoothScroll(!intro);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    document.documentElement.style.overflow = intro ? 'hidden' : '';
  }, [intro]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(false), 3600);
    return () => clearTimeout(t);
  }, [notice]);

  /** Starts the APK download, or explains it's coming while there's no build yet. */
  const download = useCallback(() => {
    if (APK_URL) {
      const a = document.createElement('a');
      a.href = APK_URL;
      a.download = 'kaizen.apk';
      a.click();
    } else setNotice(true);
  }, []);

  const toDownload = useCallback(() => {
    document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden />
      <motion.div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 2, background: '#FF2D3D', transformOrigin: '0 0', scaleX: bar, zIndex: 60 }} />
      <AnimatePresence>{intro ? <Intro onDone={() => setIntro(false)} /> : null}</AnimatePresence>
      <Nav onDownload={toDownload} />
      <main>
        <Hero ready={!intro} onDownload={download} />
        <Marquee />
        <Manifesto />
        <FeatureStory />
        <Suspense fallback={<section className="body3d" id="body" />}>
          <BodySection />
        </Suspense>
        <Everything />
        <Stats />
        <Science />
        <Privacy />
        <DownloadSection onDownload={download} />
      </main>
      <Footer />
      <AnimatePresence>
        {notice ? (
          <motion.div
            className="notice"
            role="status"
            initial={{ opacity: 0, y: 30, x: '-50%', scale: 0.95 }}
            animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, y: 20, x: '-50%', scale: 0.95 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <Smartphone size={18} color="#FF2D3D" />
            The Android APK is on its way. Check back soon.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}
