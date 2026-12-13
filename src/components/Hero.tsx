"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Phone from "./Phone";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);
  const waveY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -150]);

  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } };

  return (
    <section className="hero" ref={ref}>
      <div className="page hero-grid">
        <div className="hero-copy">
          <motion.span className="kicker" {...rise(0)}>
            A money tracker made in Sri Lanka
          </motion.span>
          <motion.h1 className="display" {...rise(0.08)}>
            Know what&rsquo;s <span className="mark">left</span> this month.
          </motion.h1>
          <motion.p className="lede" {...rise(0.16)}>
            Meet Ithiri. She keeps an eye on every rupee that comes in and goes out, so you always know what you can still
            spend.
          </motion.p>
          <motion.div className="hero-actions" {...rise(0.24)}>
            <a className="btn btn-volt" href="#how">
              See how it works
            </a>
            <span className="store-note">For iPhone and Apple Watch. Coming soon to the App Store.</span>
          </motion.div>
        </div>

        <motion.div className="hero-visual" style={{ y: phoneY }}>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 60, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.1, ease }}
          >
            <Phone
              screen="home"
              darkScreen="home-dark"
              alt="Ithiri's Home screen: Rs. 61,860 left for December, with Ithiri cheering in her meadow"
              preload
            />
          </motion.div>
          <motion.div className="hero-wave" style={{ y: waveY }}>
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.6, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.7 }}
            >
              <Image src="/brand/ithiri.png" alt="Ithiri, the mascot, smiling" width={400} height={330} className="float" preload />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
