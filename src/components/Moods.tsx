"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import Reveal from "./Reveal";

// The same rules the app uses (PipMood.swift).
const moods = [
  { key: "cheer", name: "Cheering", when: "You saved this month, or you're well under where the calendar is." },
  { key: "calm", name: "Calm", when: "Spending is right on track for this point in the month." },
  { key: "worried", name: "Worried", when: "Spending is running ahead of the month." },
  { key: "sad", name: "Sad", when: "More went out than came in." },
  { key: "sleepy", name: "Sleepy", when: "No income added yet. She's waiting for payday." },
];

/** Plays only while on screen, so five videos never run at once off screen. */
function MoodVideo({ name }: { name: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <video ref={ref} muted loop playsInline preload="none" poster={`/meadow/${name}.jpg`} aria-hidden="true">
      <source src={`/meadow/${name}.webm`} type="video/webm" />
      <source src={`/meadow/${name}.mp4`} type="video/mp4" />
    </video>
  );
}

export default function Moods() {
  return (
    <div className="moods">
      {moods.map((m, i) => (
        <Reveal key={m.key} className="mood" delay={i * 0.07}>
          <div className="mood-frame">
            <MoodVideo name={m.key} />
          </div>
          <div className="mood-name">{m.name}</div>
          <div className="mood-when">{m.when}</div>
        </Reveal>
      ))}
    </div>
  );
}
