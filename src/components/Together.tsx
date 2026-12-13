"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import Phone from "./Phone";

const modes = [
  {
    id: "goal",
    chip: "Save for a goal",
    screen: "goal",
    alt: "A shared goal for a new sofa: Rs. 90,000 of Rs. 180,000 saved, with what you and Dilini each put in",
    text: "A wedding, a trip, a new sofa. Make a goal with your partner, family or friends. Each of you adds your part from your own iPhone, and everyone watches it fill up.",
    facts: [
      ["Everyone adds their part", "From their own iPhone, whenever they put money aside."],
      ["Always in step", "Each iPhone picks up new parts when Ithiri opens."],
      ["Your part counts as saved", "It comes off what you have left, like your own goals."],
    ],
  },
  {
    id: "split",
    chip: "Split the bills",
    screen: "split",
    alt: "Bill splitting for an Ella trip with three friends, showing who owes whom",
    text: "Trips, a shared flat, dinners out. Add each bill once, split it equally, by amount, percent or shares, and Ithiri works out who pays whom.",
    facts: [
      ["Fewest payments", "Ithiri settles everyone up in as few transfers as it can."],
      ["Only your share counts", "Your part of each bill goes into your spending."],
      ["A statement to share", "Send a PDF or image of the group when it's time to pay."],
    ],
  },
] as const;

export default function Together() {
  const [active, setActive] = useState<(typeof modes)[number]["id"]>("goal");
  const reduce = useReducedMotion();
  const mode = modes.find((m) => m.id === active) ?? modes[0];

  return (
    <div className="together">
      <div className="together-head">
        <span className="kicker">Only in Ithiri</span>
        <h2 className="title" id="together-title">
          Save with the people
          <br />
          you love.
        </h2>
        <div className="chips" role="tablist" aria-label="Sharing">
          {modes.map((m) => (
            <button
              key={m.id}
              role="tab"
              id={`tab-${m.id}`}
              aria-selected={m.id === active}
              aria-controls="together-panel"
              className="chip"
              onClick={() => setActive(m.id)}
            >
              {m.chip}
            </button>
          ))}
        </div>
      </div>

      <div className="together-body" id="together-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={`${mode.id}-text`}
            className="lede together-text"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {mode.text}
          </motion.p>
        </AnimatePresence>

        <div className="together-stage">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={mode.id}
              initial={reduce ? false : { opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <Phone screen={mode.screen} darkScreen={`${mode.screen}-dark`} alt={mode.alt} />
            </motion.div>
          </AnimatePresence>
        </div>

        <ul className="together-facts">
          {mode.facts.map(([title, body]) => (
            <li key={title}>
              <b>{title}</b>
              <span>{body}</span>
            </li>
          ))}
        </ul>
        <p className="together-seal">
          <LockIcon /> Sealed on your iPhone before it leaves. Only the people in it can read it.
        </p>
      </div>
    </div>
  );
}

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1Zm2 0h6V7a3 3 0 0 0-6 0v3Z"
      />
    </svg>
  );
}
