import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Zap, Users, Sparkles, Flame, Clock, Trophy } from "lucide-react";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/")({
  component: Home,
});

const STATS = [
  { n: "2K+", l: "Members" },
  { n: "40+", l: "Classes / week" },
  { n: "24/7", l: "Access" },
  { n: "12", l: "Elite coaches" },
];

const HIGHLIGHTS = [
  { icon: Clock, t: "24/7 Access", d: "Iron never sleeps. Neither do you." },
  { icon: Users, t: "Elite Coaches", d: "Certified, hungry, in your corner." },
  { icon: Sparkles, t: "Recovery Zone", d: "Sauna, cold plunge, mobility den." },
  { icon: Flame, t: "Fuel Bar", d: "Real food. No shakes we wouldn't drink." },
];

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section ref={heroRef} className="relative grain min-h-[92vh] overflow-hidden">
        {/* animated blobs */}
        <motion.div
          animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/30 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity }}
          className="absolute -right-40 top-60 h-96 w-96 rounded-full bg-accent/30 blur-3xl"
        />

        <motion.div
          style={{ y, opacity }}
          className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-16 md:px-8 md:pt-32"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 border-2 border-foreground bg-card px-3 py-1.5 text-xs font-bold uppercase tracking-widest"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            Open now · 47 lifting
          </motion.div>

          <h1 className="display text-[18vw] leading-[0.85] md:text-[11rem]">
            <motion.span
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="block"
            >
              TRAIN
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="block text-primary"
            >
              LOUD.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="block"
            >
              LIVE <span className="tape tape-magenta">DIFFERENT.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 max-w-xl text-lg text-muted-foreground md:text-xl"
          >
            The gym for people who show up. No mirrors selfies required. Just iron,
            sweat, and a crew that hypes every rep.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to="/membership"
              className="group inline-flex items-center gap-2 border-2 border-foreground bg-primary px-6 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--color-foreground)]"
            >
              Claim your spot
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={3} />
            </Link>
            <Link
              to="/calculator"
              className="inline-flex items-center gap-2 border-2 border-foreground bg-background px-6 py-4 text-sm font-bold uppercase tracking-widest transition-all hover:-translate-y-1 hover:bg-accent hover:text-accent-foreground hover:shadow-[6px_6px_0_0_var(--color-foreground)]"
            >
              <Zap className="h-4 w-4" strokeWidth={3} />
              Try the calorie calc
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* MARQUEE */}
      <section className="border-y-2 border-foreground bg-primary py-4 text-primary-foreground">
        <Marquee items={["SWEAT", "LIFT", "REPEAT", "NO EXCUSES", "24/7"]} />
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-4 py-24 md:px-8">
        <div className="grid gap-6 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08}>
              <div className="brut-card brut-card-hover p-6">
                <div className="display text-6xl text-primary">{s.n}</div>
                <div className="mt-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {s.l}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-4 pb-24 md:px-8">
        <Reveal>
          <h2 className="display text-6xl md:text-8xl">
            Built for <span className="tape tape-lime">savages</span>.
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Everything under one loud roof. Membership includes all of it.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal key={h.t} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                className="brut-card group h-full p-6"
              >
                <div className="mb-4 grid h-12 w-12 place-items-center border-2 border-foreground bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <h.icon className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <div className="display text-2xl">{h.t}</div>
                <p className="mt-2 text-sm text-muted-foreground">{h.d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <section className="border-y-2 border-foreground bg-accent py-20 text-accent-foreground">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
          <Reveal>
            <Trophy className="mx-auto mb-4 h-10 w-10" strokeWidth={2.5} />
            <h2 className="display text-5xl md:text-7xl">Ready to be unignorable?</h2>
            <p className="mx-auto mt-4 max-w-lg">
              First week is free. Show up, try everything, keep it if you love it.
            </p>
            <Link
              to="/membership"
              className="mt-8 inline-block border-2 border-foreground bg-background px-8 py-4 font-bold uppercase tracking-widest text-foreground transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--color-foreground)]"
            >
              Start your free week →
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
