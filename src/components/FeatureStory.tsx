import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { EASE } from '../lib/motion';
import { Phone } from './Phone';
import { CardioScreen, FoodScreen, HabitsScreen, ProgressScreen, TodayScreen, WorkoutScreen } from './screens/Screens';

type Chapter = { key: string; title: ReactNode; desc: string; chips: string[]; screen: () => ReactNode };

const CHAPTERS: Chapter[] = [
  {
    key: 'today',
    title: (
      <>
        Your whole day.
        <br />
        <span className="red-text">One glance.</span>
      </>
    ),
    desc: 'Today shows the split you should train next, your calories, steps and water as rings, today’s tablets, and how your week is going.',
    chips: ['Next split suggested', 'Calorie, step and water rings', 'Weekly streak', 'Monday recap'],
    screen: () => <TodayScreen />,
  },
  {
    key: 'workout',
    title: (
      <>
        Every rep counted.
        <br />
        <span className="red-text">Every PR caught.</span>
      </>
    ),
    desc: 'Log kg × reps with big touch targets. Kaizen remembers last session, sets today’s target with double progression, runs your rest timer and flags a PR the moment you hit it.',
    chips: ['Splits and routines', 'Last-session values', 'Progression targets', 'Rest timer + alert', 'Automatic PRs', 'Hevy import'],
    screen: () => <WorkoutScreen />,
  },
  {
    key: 'food',
    title: (
      <>
        Fuel that
        <br />
        <span className="red-text">fits your goal.</span>
      </>
    ),
    desc: 'Targets worked out from your body and goal, or set your own. Scan a barcode, pick from the built-in food library, and watch protein, carbs and fat fill up.',
    chips: ['Calorie + macro targets', 'Barcode scanner', '60+ built-in foods', 'Meals', 'Smart calorie hints'],
    screen: () => <FoodScreen />,
  },
  {
    key: 'progress',
    title: (
      <>
        Proof you’re
        <br />
        <span className="red-text">getting better.</span>
      </>
    ),
    desc: 'A calendar of every session, streaks, a weight trend that ignores daily water swings, and all your records in one place.',
    chips: ['Training calendar', 'Smoothed weight trend', 'All-time records', 'Day summaries'],
    screen: () => <ProgressScreen />,
  },
  {
    key: 'cardio',
    title: (
      <>
        Cardio,
        <br />
        <span className="red-text">properly counted.</span>
      </>
    ),
    desc: 'Nine activities from running to swimming strokes. Calories come from real MET values and get sharper with incline, watts and heart rate.',
    chips: ['Running · Cycling · Swimming', 'Rowing · Stairs · Elliptical', 'MET-based calories', 'Heart rate'],
    screen: () => <CardioScreen />,
  },
  {
    key: 'habits',
    title: (
      <>
        The small stuff.
        <br />
        <span className="red-text">Handled.</span>
      </>
    ),
    desc: 'Water reminders through the day, tablets and supplements on schedule, and your steps counted by the phone. Tick, sip, walk, done.',
    chips: ['Water reminders', 'Tablet + supplement doses', 'Step counter', 'Notifications'],
    screen: () => <HabitsScreen />,
  },
];

function ChapterText({ c, index, onActive }: { c: Chapter; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  return (
    <div className="story-chapter" ref={ref}>
      <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.4 }} transition={{ duration: 0.9, ease: EASE }}>
        <div className="chapter-num">{String(index + 1).padStart(2, '0')} / {String(CHAPTERS.length).padStart(2, '0')}</div>
        <h3 className="chapter-title">{c.title}</h3>
        <p className="chapter-desc">{c.desc}</p>
        <div className="chips">
          {c.chips.map((ch, i) => (
            <motion.span
              key={ch}
              className="chip"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ amount: 0.5 }}
              transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: EASE }}
            >
              {ch}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/** Sticky phone that swaps screens as each feature chapter scrolls past. */
export function FeatureStory() {
  const [active, setActive] = useState(0);
  return (
    <section className="story" id="features">
      <div className="wrap" style={{ paddingTop: 'clamp(80px, 10vw, 140px)' }}>
        <div className="mono eyebrow">Inside the app</div>
        <h2 className="h-xl" style={{ marginTop: 20, maxWidth: 900 }}>
          Six apps’ worth of features. <span className="grad-text">One you’ll actually open.</span>
        </h2>
      </div>
      <div className="wrap story-grid">
        <div style={{ position: 'relative' }}>
          {CHAPTERS.map((c, i) => (
            <ChapterText key={c.key} c={c} index={i} onActive={setActive} />
          ))}
        </div>
        <div className="story-sticky">
          <motion.div className="story-glow" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} />
          <div style={{ position: 'relative', perspective: 1600 }}>
            <div className="story-rail">
              {CHAPTERS.map((c, i) => (
                <span key={c.key} className={i === active ? 'on' : ''} />
              ))}
            </div>
            <Phone>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={CHAPTERS[active].key}
                  style={{ position: 'absolute', inset: 0 }}
                  initial={{ opacity: 0, y: 40, scale: 0.96, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -40, scale: 0.96, filter: 'blur(10px)' }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  {CHAPTERS[active].screen()}
                </motion.div>
              </AnimatePresence>
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
