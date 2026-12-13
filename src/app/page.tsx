import Image from "next/image";
import Link from "next/link";
import Autopilot from "@/components/Autopilot";
import Features from "@/components/Features";
import Footer, { supportEmail } from "@/components/Footer";
import Hero from "@/components/Hero";
import Moods from "@/components/Moods";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Story from "@/components/Story";
import Together from "@/components/Together";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />

        <section className="section" id="features" aria-labelledby="features-title">
          <Features />
        </section>

        <section className="chapter" id="together" aria-labelledby="together-title">
          <Together />
        </section>

        <section className="section" id="how" aria-labelledby="how-title">
          <Reveal className="page section-head">
            <span className="kicker">How it works</span>
            <h2 className="title" id="how-title">
              Your whole month,
              <br />
              in one calm place.
            </h2>
          </Reveal>
          <Story />
        </section>

        <section className="section" aria-labelledby="moods-title">
          <div className="page">
            <Reveal className="section-head center">
              <span className="kicker">Ithiri</span>
              <h2 className="title" id="moods-title">
                She feels your month.
              </h2>
              <p className="lede">
                Ithiri lives in a little meadow on your Home screen. Her mood follows your spending, so a glance tells you
                how the month is going.
              </p>
            </Reveal>
            <Moods />
          </div>
        </section>

        <section className="section" aria-labelledby="autopilot-title">
          <div className="page autopilot">
            <Reveal className="autopilot-copy">
              <span className="kicker">Bank SMS autopilot</span>
              <h2 className="title" id="autopilot-title">
                Let Ithiri do the typing.
              </h2>
              <p className="lede">
                Set it up once with Apple&rsquo;s Shortcuts app, and every bank alert adds itself, sorted and counted.
              </p>
              <ol className="steps">
                <li>
                  <span>
                    <b>Add the shortcut</b> from Ithiri with one tap.
                  </span>
                </li>
                <li>
                  <span>
                    <b>Switch the automation on</b> in Shortcuts, since iOS adds it switched off.
                  </span>
                </li>
                <li>
                  <span>
                    <b>Run it once</b> and Ithiri shows Connected. That&rsquo;s it.
                  </span>
                </li>
              </ol>
            </Reveal>
            <Reveal delay={0.1}>
              <Autopilot />
            </Reveal>
          </div>
        </section>

        <section className="section" id="privacy" aria-labelledby="privacy-title">
          <div className="page">
            <Reveal className="privacy-band">
              <div className="privacy-head">
                <span className="kicker">Private by design</span>
                <h2 className="title" id="privacy-title">
                  Your money stays on your iPhone.
                </h2>
                <p className="lede">
                  There is no Ithiri server holding your records, and nothing in the app watches what you do.
                </p>
                <Link className="link-volt" href="/privacy">
                  Read the privacy policy
                </Link>
              </div>
              <ul className="facts">
                <li>
                  <b>No account needed</b>
                  <span>Signing in is only for sharing with other people, and it&rsquo;s optional.</span>
                </li>
                <li>
                  <b>No ads, trackers or analytics</b>
                  <span>Nothing about you is sold or shared for marketing. Ever.</span>
                </li>
                <li>
                  <b>SMS text is never kept</b>
                  <span>Only the amount, merchant, date and card are saved from a bank alert.</span>
                </li>
                <li>
                  <b>Shared spaces are sealed</b>
                  <span>What you share is encrypted on your iPhone before it leaves it.</span>
                </li>
                <li>
                  <b>Locked when you want it</b>
                  <span>Face ID or your passcode, and balances hidden in the app switcher.</span>
                </li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="section" id="maker" aria-labelledby="maker-title">
          <div className="page maker">
            <Reveal className="maker-art">
              <Image src="/brand/ithiri.png" alt="Ithiri, the mascot" width={400} height={330} className="float" />
            </Reveal>
            <Reveal className="maker-copy" delay={0.1}>
              <span className="kicker">Why Ithiri exists</span>
              <h2 className="title" id="maker-title">
                Money doesn&rsquo;t have to be boring.
              </h2>
              <p>
                <strong>Hi, I&rsquo;m Wasath.</strong> I make Ithiri on my own, here in Sri Lanka. Most of us were never
                taught how to handle money, and the apps that try to help feel like homework.
              </p>
              <p>
                I wanted something that feels good to open: honest numbers, a friend who reacts to your month, and the best
                security I can give it. For young people with a first salary, and for everyone trying to make a month&rsquo;s
                money last.
              </p>
              <div className="signature">
                <b>Wasath Theekshana</b>
                Maker of Ithiri
              </div>
              <div>
                <a className="btn btn-ghost" href={`mailto:${supportEmail}?subject=Ithiri`}>
                  Email me
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section">
          <Reveal className="page closing">
            <Image src="/brand/ithiri.png" alt="" width={400} height={330} className="float" />
            <h2 className="display">
              Meet <span className="mark">Ithiri</span>.
            </h2>
            <p className="lede">For iPhone and Apple Watch. Coming soon to the App Store.</p>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
