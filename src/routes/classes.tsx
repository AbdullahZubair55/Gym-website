import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { Flame, Dumbbell, Heart, Zap, Waves, Target } from "lucide-react";

export const Route = createFileRoute("/classes")({
  head: () => ({
    meta: [
      { title: "Classes — FORGE" },
      { name: "description", content: "HIIT, powerlifting, boxing, yoga, spin, CrossFit. 40+ classes a week at FORGE." },
      { property: "og:title", content: "Classes — FORGE" },
      { property: "og:description", content: "40+ weekly classes led by elite coaches. Find your intensity." },
    ],
  }),
  component: Classes,
});

const CLASSES = [
  { name: "HIIT Blitz", intensity: "high", icon: Flame, len: "45 min", desc: "Fat-melting circuits. Bring a towel.", color: "bg-accent" },
  { name: "Powerlifting 101", intensity: "high", icon: Dumbbell, len: "60 min", desc: "Squat, bench, deadlift — dialed by pros.", color: "bg-primary" },
  { name: "Boxing Bag Work", intensity: "high", icon: Target, len: "50 min", desc: "Combos, footwork, conditioning.", color: "bg-secondary" },
  { name: "Sunrise Yoga", intensity: "low", icon: Heart, len: "60 min", desc: "Mobility, breath, mental reset.", color: "bg-primary" },
  { name: "Rhythm Spin", intensity: "mid", icon: Zap, len: "45 min", desc: "Beat-drop climbs. Lights out.", color: "bg-accent" },
  { name: "Mobility Flow", intensity: "low", icon: Waves, len: "40 min", desc: "Undo desk damage. Get bendy.", color: "bg-secondary" },
  { name: "CrossFit WOD", intensity: "high", icon: Flame, len: "60 min", desc: "Scored workout of the day. Compete.", color: "bg-accent" },
  { name: "Strong Core", intensity: "mid", icon: Target, len: "30 min", desc: "Ab pump without the crunches.", color: "bg-primary" },
];

const FILTERS = ["all", "high", "mid", "low"] as const;

function Classes() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("all");
  const list = CLASSES.filter((c) => f === "all" || c.intensity === f);

  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <Reveal>
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Classes</div>
          <h1 className="display text-6xl md:text-9xl">
            Pick your <span className="tape tape-lime">poison</span>.
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            40+ classes weekly. All levels welcome. Show up, we'll handle the rest.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2">
          {FILTERS.map((x) => (
            <button
              key={x}
              onClick={() => setF(x)}
              className={`border-2 border-foreground px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                f === x
                  ? "bg-primary text-primary-foreground shadow-[4px_4px_0_0_var(--color-foreground)]"
                  : "bg-background hover:-translate-y-0.5"
              }`}
            >
              {x === "all" ? "All" : `${x} intensity`}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((c, i) => (
            <motion.div
              key={c.name}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="brut-card group overflow-hidden"
            >
              <div className={`${c.color} px-6 py-8`}>
                <c.icon className="h-10 w-10 text-primary-foreground" strokeWidth={2.5} />
              </div>
              <div className="p-6">
                <div className="mb-1 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  <span>{c.intensity} intensity</span>
                  <span>{c.len}</span>
                </div>
                <div className="display text-3xl">{c.name}</div>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
