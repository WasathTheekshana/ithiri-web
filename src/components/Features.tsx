import Image from "next/image";
import Reveal from "./Reveal";

/** What Ithiri does beyond counting: a grid of honest, checkable things. */
export default function Features() {
  return (
    <div className="page">
      <Reveal className="section-head center">
        <span className="kicker">More than a tracker</span>
        <h2 className="title" id="features-title">
          Counting is the easy part.
        </h2>
        <p className="lede">
          Bank SMS tracking, budgets and subscriptions are all here. Then Ithiri goes further, so money feels less like
          homework.
        </p>
      </Reveal>

      <div className="bento">
        <Reveal className="tile tile-volt tile-wide">
          <a href="#together" className="tile-link">
            <span className="tile-tag">Save together</span>
            <h3>Goals you share with your people.</h3>
            <p>A wedding, a trip, a new sofa. Everyone adds their part from their own iPhone and sees it fill up.</p>
            <span className="tile-more">See how</span>
          </a>
        </Reveal>

        <Reveal className="tile tile-mascot" delay={0.05}>
          <span className="tile-tag">Ithiri</span>
          <h3>A friend who feels your month.</h3>
          <p>Her mood follows your spending, so one glance tells you how it&rsquo;s going.</p>
          <Image src="/brand/ithiri.png" alt="" width={400} height={330} className="tile-art float" />
        </Reveal>

        <Reveal className="tile" delay={0.05}>
          <span className="tile-tag">Split bills</span>
          <h3>Who owes whom, worked out.</h3>
          <p>Trips, flats and dinners, settled in as few payments as it can. Only your share counts as spent.</p>
        </Reveal>

        <Reveal className="tile" delay={0.1}>
          <span className="tile-tag">Any currency</span>
          <h3>Netflix in dollars, counted in rupees.</h3>
          <p>With your card&rsquo;s fee, added on the day it renews. The bank SMS then swaps in the exact figure.</p>
        </Reveal>

        <Reveal className="tile" delay={0.15}>
          <span className="tile-tag">Apple Watch and widgets</span>
          <h3>What&rsquo;s left, without opening the app.</h3>
          <p>On your wrist and your Home Screen, with budgets, bills due soon and a one-tap add.</p>
        </Reveal>

        <Reveal className="tile tile-ink tile-full" delay={0.05}>
          <span className="tile-tag">Nothing watching you</span>
          <h3>No ads. No trackers. No account needed.</h3>
          <p>
            Your records live on your iPhone. Signing in is only for sharing, and what you share is sealed before it
            leaves.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
