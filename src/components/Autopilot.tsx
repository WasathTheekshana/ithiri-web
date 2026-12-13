"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** A bank alert arrives and becomes an entry, and Left moves with it. */
export default function Autopilot() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const show = inView || reduce;
  const [counted, setCounted] = useState(66610);
  // With reduced motion the figure is simply the result.
  const left = reduce ? 61860 : counted;

  useEffect(() => {
    if (!show || reduce) return;
    const controls = animate(66610, 61860, {
      duration: 1.2,
      delay: 1.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setCounted(Math.round(v)),
    });
    return () => controls.stop();
  }, [show, reduce]);

  const step = (delay: number, from: object) => ({
    initial: reduce ? false : { opacity: 0, ...from },
    animate: show ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined,
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <div className="sms-stage" ref={ref} aria-label="A bank SMS for Rs. 4,750 at Keells becomes a Food & Groceries entry">
      <motion.div className="sms" {...step(0.1, { y: 16, scale: 0.96 })}>
        <div className="sms-from">Your bank</div>
        LKR 4,750.00 debited from A/C ending 7710 at KEELLS SUPER on 13/12.
      </motion.div>

      <motion.div className="flow-arrow" {...step(0.8, { y: -6 })}>
        Ithiri reads it on your iPhone
      </motion.div>

      <motion.div className="entry" {...step(1.3, { y: 20 })}>
        <span className="entry-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM1 2v2h2l3.6 7.6-1.4 2.4c-.1.3-.2.6-.2 1 0 1.1.9 2 2 2h12v-2H7.4a.2.2 0 0 1-.2-.2v-.1l.9-1.7h7.4c.8 0 1.4-.4 1.7-1l3.6-6.5A1 1 0 0 0 20 4H5.2l-.9-2H1Z" />
          </svg>
        </span>
        <span>
          <div className="entry-name">Food &amp; Groceries</div>
          <div className="entry-meta">Keells · 13 Dec · ••7710</div>
        </span>
        <span className="entry-amount num">−Rs. 4,750</span>
      </motion.div>

      <motion.div className="left-after" {...step(1.7, { y: 10 })}>
        <span>Left for December</span>
        <strong className="num">Rs. {left.toLocaleString("en-LK")}</strong>
      </motion.div>
    </div>
  );
}
