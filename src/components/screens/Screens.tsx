import {
  Bike,
  Check,
  ChartLine,
  Droplet,
  Dumbbell,
  Flame,
  Footprints,
  Minus,
  Moon,
  Pill,
  Plus,
  ScanBarcode,
  Settings,
  Sun,
  Timer,
  Trophy,
  UtensilsCrossed,
  Waves,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { EASE } from '../../lib/motion';
import { Ring } from '../Ring';

const enter = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.08 * i, ease: EASE },
});

export function TabBar({ active }: { active: 'today' | 'food' | 'progress' }) {
  return (
    <div className="tabbar">
      <div className={`tab ${active === 'today' ? 'on' : ''}`}>
        <Sun size={19} />
        Today
      </div>
      <div className={`tab ${active === 'food' ? 'on' : ''}`}>
        <UtensilsCrossed size={19} />
        Food
      </div>
      <div className="tab-plus">
        <Plus size={22} strokeWidth={2.6} />
      </div>
      <div className={`tab ${active === 'progress' ? 'on' : ''}`}>
        <ChartLine size={19} />
        Progress
      </div>
      <div className="tab" style={{ opacity: 0 }}>
        <Sun size={19} />.
      </div>
    </div>
  );
}

function Head({ eyebrow, title, right = true }: { eyebrow: string; title: string; right?: boolean }) {
  return (
    <motion.div className="scr-head" {...enter(0)}>
      <div>
        <div className="scr-eyebrow">{eyebrow}</div>
        <div className="scr-title">{title}</div>
      </div>
      {right ? (
        <div className="scr-gear">
          <Settings size={15} />
        </div>
      ) : null}
    </motion.div>
  );
}

export function TodayScreen() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const state = ['lift', 'cardio', 'lift', 'rest', 'lift', 'today', '13'];
  return (
    <div className="scr">
      <Head eyebrow="Saturday, 6 December" title="Today" />
      <motion.div className="card" {...enter(1)}>
        <div className="card-h">
          <span>
            <span style={{ color: 'var(--muted)', fontWeight: 500 }}>Next up · </span>Push
          </span>
          <span className="link">6 exercises</span>
        </div>
        <div style={{ color: 'var(--muted)', fontSize: 11.5, marginBottom: 10 }}>Bench Press · Incline DB Press · Shoulder Press +3</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 8 }}>
          <div className="sbtn red">Start workout</div>
          <div className="sbtn ghost">All workouts</div>
        </div>
      </motion.div>
      <motion.div className="card" {...enter(2)}>
        <div className="card-h">
          <span>Daily goals</span>
          <span className="link">Edit</span>
        </div>
        <div className="rings">
          {[
            { icon: <Flame size={18} />, p: 0.76, v: '1,640', l: 'of 2,170 kcal', c: '#FF2D3D' },
            { icon: <Footprints size={18} />, p: 0.84, v: '8,412', l: 'of 10k steps', c: '#f5f5f7' },
            { icon: <Droplet size={18} />, p: 0.62, v: '1.5 L', l: 'of 2.5 L', c: '#f5f5f7' },
          ].map((r, i) => (
            <div className="ring-tile" key={i}>
              <div className="ring-wrap">
                <Ring size={66} stroke={7} progress={r.p} color={r.c} delay={0.3 + i * 0.12} />
                <div className="ic">{r.icon}</div>
              </div>
              <div className="ring-val">{r.v}</div>
              <div className="ring-lbl">{r.l}</div>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div className="card" {...enter(3)}>
        <div className="card-h">
          <span>This week</span>
          <span className="link" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            <Flame size={11} /> 6 weeks in a row
          </span>
        </div>
        <div className="week">
          {days.map((d, i) => (
            <div className="wd" key={i}>
              <div className={`dot ${state[i] === 'lift' ? 'lift' : ''} ${state[i] === 'today' ? 'today' : ''}`}>
                {state[i] === 'lift' ? <Dumbbell size={13} /> : state[i] === 'cardio' ? <Bike size={13} color="#f5f5f7" /> : state[i] === 'rest' ? <Moon size={12} /> : state[i] === 'today' ? <Zap size={12} /> : <span style={{ fontSize: 11 }}>13</span>}
              </div>
              <span style={i === 5 ? { color: '#fff' } : undefined}>{d}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 18, marginTop: 10, fontSize: 11.5, color: 'var(--muted)' }}>
          <span>
            <b style={{ color: '#fff' }}>3</b> sessions
          </span>
          <span>
            <b style={{ color: '#fff' }}>14.2k</b> kg lifted
          </span>
        </div>
      </motion.div>
      <TabBar active="today" />
    </div>
  );
}

export function WorkoutScreen({ showToast = true }: { showToast?: boolean }) {
  const sets = [
    { prev: '80 × 8', kg: '82.5', reps: '8', done: true },
    { prev: '80 × 8', kg: '82.5', reps: '7', done: true },
    { prev: '80 × 7', kg: '85', reps: '6', done: true, pr: true },
    { prev: '75 × 10', kg: '75', reps: '10', done: false },
  ];
  return (
    <div className="scr">
      {showToast ? (
        <motion.div className="toast" initial={{ y: -80, opacity: 0, scale: 0.9 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ delay: 1.1, type: 'spring', stiffness: 260, damping: 18 }}>
          <div className="ic">
            <Trophy size={16} />
          </div>
          <div style={{ fontSize: 12 }}>
            <b>New PR · Bench Press</b>
            <div style={{ color: 'var(--muted)', fontSize: 11 }}>85 kg × 6 · est. 1RM 102 kg</div>
          </div>
        </motion.div>
      ) : null}
      <motion.div className="scr-head" {...enter(0)}>
        <div>
          <div className="scr-eyebrow">Push · in progress</div>
          <div className="scr-title" style={{ fontVariantNumeric: 'tabular-nums' }}>32:14</div>
        </div>
        <div className="sbtn red" style={{ padding: '0 14px', height: 30 }}>
          Finish
        </div>
      </motion.div>
      <motion.div className="card" {...enter(1)}>
        <div className="card-h">
          <span>Bench Press (Barbell)</span>
          <span className="link">Chest</span>
        </div>
        <div style={{ fontSize: 10.5, color: 'var(--muted)', marginBottom: 6 }}>Target today: 82.5 kg × 8 → add a rep each set</div>
        <div className="set-row head">
          <span>SET</span>
          <span>PREVIOUS</span>
          <span style={{ textAlign: 'center' }}>KG</span>
          <span style={{ textAlign: 'center' }}>REPS</span>
          <span />
        </div>
        {sets.map((s, i) => (
          <motion.div key={i} className={`set-row ${s.done ? 'done' : ''}`} {...enter(2 + i)}>
            <span style={{ fontWeight: 600 }}>{i + 1}</span>
            <span style={{ color: 'var(--muted)' }}>
              {s.prev}
              {s.pr ? <span className="prbadge">PR</span> : null}
            </span>
            <span className="cell">{s.kg}</span>
            <span className="cell">{s.reps}</span>
            <span className="chk">{s.done ? <Check size={13} strokeWidth={3} /> : null}</span>
          </motion.div>
        ))}
      </motion.div>
      <motion.div className="rest" {...enter(6)}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Timer size={16} color="#FF2D3D" />
          <div>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>Rest</div>
            <b style={{ fontVariantNumeric: 'tabular-nums' }}>1:24</b>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <span className="scr-gear" style={{ width: 28, height: 28 }}>
            <Minus size={13} />
          </span>
          <span className="scr-gear" style={{ width: 28, height: 28 }}>
            <Plus size={13} />
          </span>
        </div>
      </motion.div>
      <motion.div className="card" style={{ marginTop: 10 }} {...enter(7)}>
        <div className="card-h" style={{ marginBottom: 0 }}>
          <span>Incline Dumbbell Press</span>
          <span className="link">3 sets</span>
        </div>
      </motion.div>
    </div>
  );
}

export function FoodScreen() {
  const macros = [
    { l: 'Protein', v: 124, t: 150 },
    { l: 'Carbs', v: 168, t: 258 },
    { l: 'Fat', v: 44, t: 60 },
  ];
  return (
    <div className="scr">
      <Head eyebrow="Today" title="Food" />
      <motion.div className="card" {...enter(1)}>
        <div style={{ fontSize: 11, color: 'var(--muted)' }}>Remaining</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontSize: 40, fontWeight: 750, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>530</span>
          <span style={{ color: 'var(--muted)' }}>kcal of 2,170</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginTop: 10 }}>
          {macros.map((m, i) => (
            <div key={m.l}>
              <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>{m.l}</div>
              <div style={{ fontWeight: 650, fontSize: 12, margin: '2px 0 5px' }}>
                {m.v}
                <span style={{ color: 'var(--muted)', fontWeight: 400 }}> / {m.t} g</span>
              </div>
              <div className="bar-track">
                <motion.div className="bar-fill" initial={{ width: 0 }} animate={{ width: `${(m.v / m.t) * 100}%` }} transition={{ duration: 1.2, delay: 0.4 + i * 0.1, ease: EASE }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }} {...enter(2)}>
        <div className="sbtn ghost" style={{ display: 'flex', gap: 6, justifyContent: 'center', alignItems: 'center' }}>
          <ScanBarcode size={15} /> Scan
        </div>
        <div className="sbtn ghost" style={{ display: 'flex', gap: 6, justifyContent: 'center', alignItems: 'center' }}>
          <Plus size={15} /> Add food
        </div>
      </motion.div>
      {[
        { meal: 'Breakfast', kcal: 520, items: [['Oats with milk', '1 bowl · 380 kcal'], ['Banana', '1 medium · 105 kcal']] },
        { meal: 'Lunch', kcal: 690, items: [['Chicken rice', '350 g · 610 kcal'], ['Greek yogurt', '1 cup · 80 kcal']] },
        { meal: 'Snacks', kcal: 430, items: [['Whey protein', '1 scoop · 120 kcal']] },
      ].map((m, i) => (
        <motion.div className="card" key={m.meal} style={{ padding: '8px 12px' }} {...enter(3 + i)}>
          <div className="card-h" style={{ marginBottom: 2 }}>
            <span>{m.meal}</span>
            <span className="link">{m.kcal} kcal</span>
          </div>
          {m.items.map(([n, s]) => (
            <div className="row" key={n}>
              <span>
                {n}
                <small>{s}</small>
              </span>
            </div>
          ))}
        </motion.div>
      ))}
      <TabBar active="food" />
    </div>
  );
}

export function ProgressScreen() {
  const pts = [82.4, 82.9, 82.1, 82.6, 81.8, 82.2, 81.5, 81.9, 81.2, 81.6, 80.9, 81.1, 80.6, 80.8, 80.3];
  const trend: number[] = [];
  pts.forEach((p, i) => trend.push(i === 0 ? p : trend[i - 1] + 0.3 * (p - trend[i - 1])));
  const W = 244, H = 120, min = 79.8, max = 83.2;
  const x = (i: number) => (i / (pts.length - 1)) * W;
  const y = (v: number) => H - ((v - min) / (max - min)) * H;
  const line = trend.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const cal = Array.from({ length: 35 }, (_, i) => [1, 3, 5, 8, 9, 12, 15, 17, 19, 22, 24, 26, 29, 31].includes(i));
  return (
    <div className="scr">
      <Head eyebrow="Your training" title="Progress" />
      <motion.div className="seg" {...enter(1)}>
        <span>Calendar</span>
        <span>Body</span>
        <span className="on">Weight</span>
        <span>Records</span>
      </motion.div>
      <motion.div className="card" {...enter(2)}>
        <div style={{ fontSize: 11, color: 'var(--muted)' }}>Trend weight</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 30, fontWeight: 750, letterSpacing: '-0.03em' }}>80.7</span>
          <span style={{ color: 'var(--muted)' }}>kg</span>
          <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--muted)' }}>−0.4 kg this week</span>
        </div>
        <svg width={W} height={H + 8} style={{ marginTop: 8, overflow: 'visible' }}>
          <defs>
            <linearGradient id="wfill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#FF2D3D" stopOpacity="0.3" />
              <stop offset="1" stopColor="#FF2D3D" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path d={`${line} L${W},${H} L0,${H} Z`} fill="url(#wfill)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }} />
          {pts.map((p, i) => (
            <motion.circle key={i} cx={x(i)} cy={y(p)} r={2.2} fill="rgba(255,255,255,0.35)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.04 }} />
          ))}
          <motion.path d={line} fill="none" stroke="#FF2D3D" strokeWidth={2.5} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: 0.3, ease: EASE }} />
          <motion.circle cx={x(pts.length - 1)} cy={y(trend[trend.length - 1])} r={5} fill="#FF2D3D" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.8, type: 'spring' }} />
        </svg>
      </motion.div>
      <motion.div className="card" {...enter(3)}>
        <div className="card-h">
          <span>December</span>
          <span className="link">Best streak · 9 weeks</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 5 }}>
          {cal.map((on, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 + i * 0.015, type: 'spring', stiffness: 300, damping: 20 }}
              style={{
                aspectRatio: '1',
                borderRadius: 7,
                background: on ? '#f5f5f7' : i === 33 ? 'transparent' : '#1c1c1f',
                boxShadow: i === 33 ? 'inset 0 0 0 1.5px #FF2D3D' : undefined,
              }}
            />
          ))}
        </div>
      </motion.div>
      <TabBar active="progress" />
    </div>
  );
}

export function CardioScreen() {
  const items = [
    { icon: <Footprints size={16} />, n: 'Running', s: '5.2 km · 28 min · 5:23 /km', k: 412 },
    { icon: <Waves size={16} />, n: 'Swimming · Freestyle', s: '1,500 m · 35 min', k: 386 },
    { icon: <Bike size={16} />, n: 'Cycling', s: '18.4 km · 45 min · 180 W', k: 520 },
    { icon: <ChartLine size={16} />, n: 'Stair climber', s: '20 min · hard', k: 236 },
  ];
  return (
    <div className="scr">
      <Head eyebrow="Workouts" title="Cardio" right={false} />
      <motion.div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 10 }} {...enter(1)}>
        {[
          ['128', 'min this week'],
          ['24.1', 'km'],
          ['1,554', 'kcal'],
        ].map(([v, l]) => (
          <div className="card" key={l} style={{ marginBottom: 0, padding: 10 }}>
            <div style={{ fontWeight: 750, fontSize: 18, letterSpacing: '-0.02em' }}>{v}</div>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>{l}</div>
          </div>
        ))}
      </motion.div>
      <motion.div className="card" {...enter(2)}>
        {items.map((it, i) => (
          <motion.div className="row" key={it.n} {...enter(3 + i)}>
            <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span className="scr-gear" style={{ background: i === 0 ? '#FF2D3D' : undefined, color: '#fff' }}>
                {it.icon}
              </span>
              <span>
                {it.n}
                <small>{it.s}</small>
              </span>
            </span>
            <b style={{ fontSize: 12 }}>{it.k}</b>
          </motion.div>
        ))}
      </motion.div>
      <motion.div className="card" {...enter(7)}>
        <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6 }}>Calories from effort, incline, watts and heart rate</div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['Easy', 'Moderate', 'Hard'].map((e, i) => (
            <span key={e} className="sbtn" style={{ flex: 1, height: 28, fontSize: 11, background: i === 1 ? '#f5f5f7' : '#1c1c1f', color: i === 1 ? '#000' : 'var(--muted)' }}>
              {e}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function HabitsScreen() {
  const steps = [6200, 9100, 7400, 11200, 8800, 10400, 8412];
  return (
    <div className="scr">
      <Head eyebrow="Daily habits" title="Today" />
      <motion.div className="card" {...enter(1)}>
        <div className="card-h">
          <span>Doses</span>
          <span className="link">2 of 3</span>
        </div>
        {[
          ['Vitamin D3', '1 tablet · 8:00', true],
          ['Creatine', '5 g · after workout', true],
          ['Omega-3', '2 capsules · 21:00', false],
        ].map(([n, s, done], i) => (
          <motion.div className="row" key={n as string} {...enter(2 + i)}>
            <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <Pill size={15} color={done ? '#fff' : '#8e8e93'} />
              <span>
                {n}
                <small>{s}</small>
              </span>
            </span>
            <span className="chk" style={{ width: 22, height: 22, borderRadius: 7, display: 'grid', placeItems: 'center', background: done ? '#f5f5f7' : '#1c1c1f', color: '#000' }}>
              {done ? <Check size={13} strokeWidth={3} /> : null}
            </span>
          </motion.div>
        ))}
      </motion.div>
      <motion.div className="card" {...enter(4)}>
        <div className="card-h">
          <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <Droplet size={14} /> Water
          </span>
          <span className="link">1.5 of 2.5 L</span>
        </div>
        <div style={{ display: 'flex', gap: 5 }}>
          {Array.from({ length: 10 }, (_, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.5 + i * 0.05, ease: EASE, duration: 0.5 }}
              style={{ flex: 1, height: 26, borderRadius: 6, originY: 1, background: i < 6 ? '#f5f5f7' : '#1c1c1f' }}
            />
          ))}
        </div>
        <div style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 6 }}>Next reminder at 15:00 · every 60 min</div>
      </motion.div>
      <motion.div className="card" {...enter(5)}>
        <div className="card-h">
          <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <Footprints size={14} /> Steps
          </span>
          <span className="link">goal 10,000</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 84 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ flex: 1, display: 'grid', justifyItems: 'center', gap: 4 }}>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: (s / 11200) * 66 }}
                transition={{ delay: 0.6 + i * 0.06, duration: 0.8, ease: EASE }}
                style={{ width: '100%', borderRadius: 5, background: i === 6 ? '#FF2D3D' : s >= 10000 ? '#f5f5f7' : '#3a3a3e' }}
              />
              <span style={{ fontSize: 9, color: 'var(--muted)' }}>{'MTWTFSS'[i]}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
