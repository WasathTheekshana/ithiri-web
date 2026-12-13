"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Phone from "./Phone";

const ease = [0.22, 1, 0.36, 1] as const;

/** A centred headline over a big Volt stage. As you scroll, the stage
 *  settles into a card and the phone rises out of it. */
export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start end", "end start"] });
  const inset = useTransform(scrollYProgress, [0.35, 0.75], reduce ? [0, 0] : [0, 28]);
  const radius = useTransform(scrollYProgress, [0.35, 0.75], reduce ? [40, 40] : [40, 64]);
  const phoneY = useTransform(scrollYProgress, [0.2, 0.8], reduce ? [0, 0] : [90, -40]);
  const mascotY = useTransform(scrollYProgress, [0.2, 0.8], reduce ? [0, 0] : [30, -30]);

  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } };

  return (
    <section className="hero">
      <div className="page hero-copy">
        <motion.span className="kicker" {...rise(0)}>
          A money tracker made in Sri Lanka
        </motion.span>
        <motion.h1 className="display" {...rise(0.08)}>
          Know what&rsquo;s <span className="mark">left</span> this&nbsp;month.
        </motion.h1>
        <motion.p className="lede" {...rise(0.16)}>
          Meet Ithiri. She keeps an eye on every rupee that comes in and goes out, so you always know what you can still
          spend.
        </motion.p>
        <motion.div className="hero-actions" {...rise(0.24)}>
          <a className="btn btn-ink" href="#together">
            See what she can do
          </a>
          <span className="store-note">For iPhone and Apple Watch. Coming soon to the App Store.</span>
        </motion.div>
      </div>

      <motion.div className="stage-wrap" ref={stageRef} style={{ paddingInline: inset }}>
        <motion.div className="stage" style={{ borderRadius: radius }}>
          <motion.div
            className="stage-phone"
            style={{ y: phoneY }}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
          >
            <Phone
              screen="home"
              darkScreen="home-dark"
              alt="Ithiri's Home screen: what's left for December, with Ithiri cheering in her meadow"
              preload
            />
          </motion.div>
          <motion.div className="stage-mascot" style={{ y: mascotY }}>
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.6, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.8 }}
            >
              <Image src="/brand/ithiri.png" alt="Ithiri, the mascot, waving" width={400} height={330} className="float" preload />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
