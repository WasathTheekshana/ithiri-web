"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Phone from "./Phone";

const steps = [
  {
    screen: "home",
    title: "Everything starts with Left.",
    body: "What came in, minus what's gone. One number that tells you what you can still spend this month, and Ithiri in her meadow showing how it's going.",
    alt: "Home: Rs. 61,860 left for December",
  },
  {
    screen: "activity",
    title: "See where it went.",
    body: "Every month broken down into categories, with what came in, what went out and what you saved. No spreadsheets, no guessing.",
    alt: "Activity: spending for December by category",
  },
  {
    screen: "budgets",
    title: "Budgets that speak up early.",
    body: "Give food, fuel or eating out a limit. Ithiri shows what's left and what you can spend a day, so you can slow down before you go over.",
    alt: "Budgets: Rs. 11.7K left, Rs. 615 a day for 19 days",
  },
  {
    screen: "subscriptions",
    title: "Every subscription, in any currency.",
    body: "Netflix in dollars, Spotify in rupees. Each renewal is added on its day at that day's rate, and you hear about a free trial before it turns paid.",
    alt: "Subscriptions: Rs. 5,139 a month, two free trials ending soon",
  },
  {
    screen: "split",
    title: "Split bills without the awkward maths.",
    body: "Trips, the flat, a dinner out. Ithiri keeps track of who paid and who owes, so settling up is easy and nobody keeps a list.",
    alt: "Split bills: you're owed Rs. 7,215 across two groups",
  },
];

export default function Story() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    // The step crossing the middle of the screen is the one on the phone.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const step = steps[active];

  return (
    <div className="page story">
      <div className="story-steps">
        {steps.map((s, i) => (
          <div
            key={s.screen}
            className="story-step"
            data-index={i}
            data-active={i === active}
            ref={(el) => {
              refs.current[i] = el;
            }}
          >
            <span className="count">0{i + 1} / 0{steps.length}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <Phone screen={s.screen} darkScreen={`${s.screen}-dark`} alt={s.alt} className="inline-phone" />
          </div>
        ))}
      </div>

      <div className="story-pin" aria-hidden="true">
        <div className="phone">
          <div className="phone-screen">
            <AnimatePresence initial={false}>
              <motion.div
                key={step.screen}
                className="story-shot"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image src={`/screens/${step.screen}.png`} alt="" fill sizes="330px" className="only-light" />
                <Image src={`/screens/${step.screen}-dark.png`} alt="" fill sizes="330px" className="only-dark" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="story-dots">
          {steps.map((s, i) => (
            <span key={s.screen} data-on={i === active} />
          ))}
        </div>
      </div>
    </div>
  );
}
