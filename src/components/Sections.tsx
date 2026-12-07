import {
  Activity,
  Bell,
  CalendarDays,
  DatabaseBackup,
  Download,
  Dumbbell,
  Footprints,
  History,
  Layers,
  Lock,
  Pill,
  Repeat,
  Scale,
  ScanBarcode,
  Share2,
  Smartphone,
  Sparkles,
  Timer,
  TrendingUp,
  Trophy,
  Droplet,
} from 'lucide-react';
import { animate, motion, useInView, useMotionValue, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { APK_URL, APP_VERSION, GITHUB_URL } from '../config';
import { EASE, Magnetic, Reveal, SplitWords } from '../lib/motion';
import { KaizenMark } from './Ring';

/* ---------------- Everything (bento) ---------------- */

type TileT = { icon: ReactNode; title: string; text: string; cls?: string; hot?: boolean; art?: ReactNode };

const TILES: TileT[] = [
  {
    icon: <Trophy size={22} />,
    title: 'PRs, detected automatically',
    text: 'Heaviest set or best estimated 1RM. Kaizen flags it the second you lift it.',
    cls: 'w2 h2',
    hot: true,
    art: <PrArt />,
  },
  { icon: <Layers size={22} />, title: 'Splits that rotate', text: 'Push, Pull, Legs or your own. The next one is always ready.' },
  { icon: <TrendingUp size={22} />, title: 'Progression targets', text: 'Double progression tells you exactly what to lift today.' },
  { icon: <Timer size={22} />, title: 'Rest timer', text: '±15 s, with an alert even when your phone is locked.' },
  { icon: <ScanBarcode size={22} />, title: 'Barcode scanner', text: 'Scan a packet, log it, done. Powered by Open Food Facts.' },
  { icon: <Activity size={22} />, title: 'Cardio with real science', text: 'MET-based calories for 9 activities, sharper with heart rate.', cls: 'w2', art: <PulseArt /> },
  { icon: <Footprints size={22} />, title: 'Steps', text: 'Counted by your phone. Goal and 7-day chart.' },
  { icon: <Droplet size={22} />, title: 'Water', text: 'Reminders through the day and a daily goal in litres.' },
  { icon: <Pill size={22} />, title: 'Tablets and supplements', text: 'Scheduled doses you tick off from the home screen.' },
  { icon: <Scale size={22} />, title: 'Weight trend', text: 'Smoothed so one salty dinner doesn’t ruin your week.' },
  { icon: <CalendarDays size={22} />, title: 'Calendar and streaks', text: 'Every session on a calendar, with your best streak.', cls: 'w2' },
  { icon: <Sparkles size={22} />, title: 'Monday recap', text: 'Last week in one card: sessions, volume, PRs, calories, weight.', cls: 'w2' },
  { icon: <History size={22} />, title: 'Import from Hevy', text: 'Bring your whole history across in one go.' },
  { icon: <Share2 size={22} />, title: 'Share your day', text: 'A clean text summary, ready to paste anywhere.' },
  { icon: <DatabaseBackup size={22} />, title: 'Backup and restore', text: 'One file holds everything. Move phones without losing a set.', cls: 'w2' },
  { icon: <Bell size={22} />, title: 'Smart calorie hints', text: 'Trend not matching your goal? It suggests ±150 kcal.', cls: 'w2' },
];

function PrArt() {
  return (
    <svg width="340" height="220" viewBox="0 0 340 220" className="tile-art" style={{ top: 28, right: 20, bottom: "auto" }} aria-hidden>
      {[60, 75, 70, 90, 85, 105, 100, 125, 118, 150].map((h, i) => (
        <motion.rect
          key={i}
          x={i * 32 + 10}
          width="20"
          rx="5"
          fill={i === 9 ? '#FF2D3D' : 'rgba(255,255,255,0.12)'}
          initial={{ height: 0, y: 210 }}
          whileInView={{ height: h, y: 210 - h }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease: EASE }}
          style={i === 9 ? { filter: 'drop-shadow(0 0 16px rgba(255,45,61,0.7))' } : undefined}
        />
      ))}
    </svg>
  );
}

function PulseArt() {
  return (
    <svg width="300" height="100" viewBox="0 0 360 120" className="tile-art" style={{ top: 22, right: 18, bottom: "auto" }} aria-hidden>
      <motion.path
        d="M0 70 H90 L105 40 L120 100 L138 18 L156 92 L170 70 H240 L252 52 L264 82 L276 70 H360"
        fill="none"
        stroke="#FF2D3D"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.2 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: EASE }}
        style={{ filter: 'drop-shadow(0 0 10px rgba(255,45,61,0.6))' }}
      />
    </svg>
  );
}

function Tile({ t, i }: { t: TileT; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      className={`tile ${t.cls ?? ''} ${t.hot ? 'hot' : ''}`}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ duration: 0.8, delay: (i % 4) * 0.07, ease: EASE }}
      whileHover={{ y: -4 }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty('--mx', `${e.clientX - r.left}px`);
        ref.current!.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      {t.art}
      <div className="ti">{t.icon}</div>
      <div style={{ position: 'relative' }}>
        <h3>{t.title}</h3>
        <p>{t.text}</p>
      </div>
    </motion.div>
  );
}

export function Everything() {
  return (
    <section className="section" id="everything">
      <div className="wrap">
        <div className="mono eyebrow">Everything included</div>
        <h2 className="h-xl" style={{ marginTop: 20, maxWidth: 1000 }}>
          <SplitWords text="Built for people who" /> <span className="red-text"><SplitWords text="keep score." delay={0.25} /></span>
        </h2>
        <div className="bento">
          {TILES.map((t, i) => (
            <Tile key={t.title} t={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stats ---------------- */

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => `${Math.round(n).toLocaleString()}${suffix}`);
  useEffect(() => {
    if (inView) animate(v, to, { duration: 2, ease: [0.16, 1, 0.3, 1] });
  }, [inView, to, v]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

export function Stats() {
  const items: [number, string, string][] = [
    [50, '+', 'exercises, ready to log'],
    [60, '+', 'foods built in'],
    [9, '', 'cardio activities'],
    [15, '', 'muscle groups mapped'],
    [0, '', 'accounts needed'],
  ];
  return (
    <section style={{ padding: '0 0 clamp(80px, 10vw, 140px)' }}>
      <div className="wrap">
        <div className="stats">
          {items.map(([n, s, l], i) => (
            <Reveal key={l} delay={i * 0.08} className="stat">
              <div className={`stat-num ${i === 4 ? 'red-text' : ''}`}>
                <Counter to={n} suffix={s} />
              </div>
              <div className="stat-lbl">{l}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Science ---------------- */

function StepsArt() {
  const pts = [8, 9, 10, 11, 12, 8, 9, 10, 11, 12, 8, 9];
  return (
    <svg viewBox="0 0 360 130" width="100%" height="130" aria-hidden>
      {pts.map((r, i) => {
        const block = Math.floor(i / 5);
        const h = (r - 6) * 9 + block * 22;
        return (
          <motion.rect
            key={i}
            x={i * 30 + 2}
            width="22"
            rx="5"
            fill={r === 12 ? '#FF2D3D' : 'rgba(255,255,255,0.16)'}
            initial={{ height: 0, y: 128 }}
            whileInView={{ height: h, y: 128 - h }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.07, ease: EASE }}
          />
        );
      })}
    </svg>
  );
}

function TrendArt() {
  const raw = [70, 40, 64, 30, 58, 72, 36, 50, 28, 46, 22, 40, 18, 30];
  const tr: number[] = [];
  raw.forEach((v, i) => tr.push(i ? tr[i - 1] + 0.25 * (v - tr[i - 1]) : 56));
  const x = (i: number) => (i / (raw.length - 1)) * 350 + 5;
  const d = tr.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${v + 20}`).join(' ');
  return (
    <svg viewBox="0 0 360 130" width="100%" height="130" aria-hidden>
      {raw.map((v, i) => (
        <motion.circle key={i} cx={x(i)} cy={v + 20} r="3.5" fill="rgba(255,255,255,0.3)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} />
      ))}
      <motion.path d={d} fill="none" stroke="#FF2D3D" strokeWidth="3.5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: EASE }} style={{ filter: 'drop-shadow(0 0 8px rgba(255,45,61,0.6))' }} />
    </svg>
  );
}

export function Science() {
  const cards = [
    {
      tag: 'Strength',
      title: 'Estimated one-rep max',
      text: 'Every set becomes a comparable number, so 80 kg × 8 and 90 kg × 4 can be ranked fairly.',
      formula: (
        <>
          1RM = <em>weight</em> × (1 + <em>reps</em> / 30)
        </>
      ),
      foot: 'Epley formula',
    },
    {
      tag: 'Progress',
      title: 'Double progression',
      text: 'Add a rep each session until 12, then add weight and drop back to 8. Simple, proven, automatic.',
      art: <StepsArt />,
      foot: '8 → 12 reps, then +weight',
    },
    {
      tag: 'Nutrition',
      title: 'Your calorie target',
      text: 'Basal metabolic rate from your body, multiplied by how active you are, adjusted for your goal.',
      formula: (
        <>
          BMR = 10·<em>kg</em> + 6.25·<em>cm</em> − 5·<em>age</em> + s
        </>
      ),
      foot: 'Mifflin–St Jeor',
    },
    {
      tag: 'Body',
      title: 'A weight trend you can trust',
      text: 'Each weigh-in moves the trend just 10% of the way, so water and salt swings stop lying to you.',
      art: <TrendArt />,
      foot: 'Exponential smoothing',
    },
  ];
  return (
    <section className="section" id="science" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="mono eyebrow">Built on real science</div>
        <h2 className="h-xl" style={{ marginTop: 20, maxWidth: 1000 }}>
          <SplitWords text="Numbers you can" /> <span className="grad-text"><SplitWords text="actually trust." delay={0.2} /></span>
        </h2>
        <div className="science">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.1} className="sci">
              <div>
                <div className="mono red" style={{ marginBottom: 14 }}>
                  {c.tag}
                </div>
                <h3 className="h-md">{c.title}</h3>
                <p style={{ color: 'var(--muted)', marginTop: 10, maxWidth: 440 }}>{c.text}</p>
                {c.formula ? <div className="formula">{c.formula}</div> : null}
              </div>
              <div style={{ marginTop: 20 }}>
                {c.art}
                <div className="mono" style={{ marginTop: 12, fontSize: 11 }}>
                  {c.foot}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Privacy ---------------- */

export function Privacy() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
  const items = ['No account', 'No cloud', 'No ads', 'No tracking'];
  return (
    <section className="section privacy" id="privacy" ref={ref}>
      <div className="wrap">
        <motion.div className="lock-ring" style={{ scale }}>
          <svg width="180" height="180" viewBox="0 0 180 180" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }} aria-hidden>
            <circle cx="90" cy="90" r="80" fill="none" stroke="#1c1c1f" strokeWidth="10" />
            <motion.circle cx="90" cy="90" r="80" fill="none" stroke="#FF2D3D" strokeWidth="10" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} style={{ filter: 'drop-shadow(0 0 18px rgba(255,45,61,0.6))' }} />
          </svg>
          <motion.div initial={{ scale: 0, rotate: -20 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: 1.2, type: 'spring', stiffness: 220, damping: 14 }}>
            <Lock size={56} strokeWidth={1.8} />
          </motion.div>
        </motion.div>
        <div className="mono eyebrow" style={{ justifyContent: 'center' }}>
          Privacy
        </div>
        <h2 className="h-xl" style={{ marginTop: 20 }}>
          <SplitWords text="Your data never" />
          <br />
          <span className="red-text">
            <SplitWords text="leaves your phone." delay={0.2} />
          </span>
        </h2>
        <Reveal delay={0.3}>
          <p className="lead" style={{ margin: '24px auto 0' }}>
            Everything lives in a database on your device. The only time Kaizen touches the internet is to look up a food. Export a backup whenever you want.
          </p>
        </Reveal>
        <div className="nope">
          {items.map((t, i) => (
            <span key={t}>
              {t}
              <motion.i className="strike" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.6, delay: 0.5 + i * 0.18, ease: EASE }} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Download ---------------- */

export function DownloadSection({ onDownload }: { onDownload: () => void }) {
  return (
    <section className="download" id="download">
      <div className="download-bg" />
      <div className="wrap" style={{ position: 'relative' }}>
        <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -30 }} whileInView={{ scale: 1, opacity: 1, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }} style={{ display: 'inline-block', marginBottom: 32 }}>
          <div style={{ width: 120, height: 120, borderRadius: 28, background: '#0b0b0c', display: 'grid', placeItems: 'center', boxShadow: '0 30px 80px -20px rgba(255,45,61,0.6), inset 0 0 0 1px rgba(255,255,255,0.1)' }}>
            <KaizenMark size={110} draw={false} />
          </div>
        </motion.div>
        <h2 className="download-title">
          <SplitWords text="Start your" />
          <br />
          <span className="red-text">
            <SplitWords text="Kaizen." delay={0.15} />
          </span>
        </h2>
        <Reveal delay={0.25}>
          <p className="lead" style={{ margin: '24px auto 0' }}>
            Free. No sign-up. Install it, log your first set, and get 1% better from today.
          </p>
        </Reveal>
        <Reveal delay={0.35}>
          <div className="dl-card">
            <div className="dl-row">
              <Magnetic>
                <button className="btn btn-red" onClick={onDownload} style={{ height: 62, padding: '0 34px', fontSize: 17 }}>
                  <span className="shine" />
                  <Download size={20} /> Download APK
                  {APK_URL ? null : <span className="soon">Soon</span>}
                </button>
              </Magnetic>
              <Magnetic>
                <a className="btn btn-ghost" href={GITHUB_URL} target="_blank" rel="noreferrer" style={{ height: 62, padding: '0 30px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
                  </svg>
                  View on GitHub
                </a>
              </Magnetic>
            </div>
            <div className="dl-note" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
              <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <Smartphone size={14} /> Android · v{APP_VERSION}
              </span>
              <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <Dumbbell size={14} /> iPhone via Expo Go
              </span>
              <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <Repeat size={14} /> Free updates
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */

export function Footer() {
  const [year] = useState(() => new Date().getFullYear());
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-inner">
          <a href="#top" className="brand">
            <img src="/kaizen-icon.png" alt="" />
            Kaizen
          </a>
          <div className="mono" style={{ fontSize: 11 }}>
            Get 1% better. Every session.
          </div>
          <div className="mono" style={{ fontSize: 11 }}>
            © {year} Kaizen
          </div>
        </div>
        <div className="footer-word" aria-hidden>
          KAIZEN
        </div>
      </div>
    </footer>
  );
}
