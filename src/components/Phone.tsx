import { motion, type MotionStyle } from 'motion/react';
import type { ReactNode } from 'react';

/** iPhone-style device frame with a status bar; the screen content is whatever you pass in. */
export function Phone({ children, style, className }: { children: ReactNode; style?: MotionStyle; className?: string }) {
  return (
    <motion.div className={`phone ${className ?? ''}`} style={style}>
      <div className="phone-screen">
        <div className="island" />
        <div className="status">
          <span>9:41</span>
          <span className="bars">
            <svg width="17" height="11" viewBox="0 0 17 11" fill="#fff">
              <rect x="0" y="7" width="3" height="4" rx="1" />
              <rect x="4.5" y="5" width="3" height="6" rx="1" />
              <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
              <rect x="13.5" y="0" width="3" height="11" rx="1" />
            </svg>
            <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
              <rect x="0.5" y="0.5" width="20" height="10" rx="3" stroke="#fff" strokeOpacity="0.5" />
              <rect x="2" y="2" width="15" height="7" rx="1.6" fill="#fff" />
              <rect x="21.5" y="3.5" width="1.5" height="4" rx="0.7" fill="#fff" fillOpacity="0.5" />
            </svg>
          </span>
        </div>
        <div style={{ position: 'absolute', inset: '44px 0 0 0' }}>{children}</div>
      </div>
      <div className="phone-glare" />
    </motion.div>
  );
}
