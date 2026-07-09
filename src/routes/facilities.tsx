import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal } from "@/components/reveal";
import { Dumbbell, HeartPulse, Waves, Sparkles, Coffee, Music } from "lucide-react";

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Facilities — FORGE" },
      { name: "description", content: "Weight floor, cardio zone, sauna, cold plunge, group studio, fuel bar. Everything you need under one roof." },
      { property: "og:title", content: "Facilities — FORGE" },
      { property: "og:description", content: "10,000 sqft of iron, cardio, recovery, and fuel." },
    ],
  }),
  component: Facilities,
});

const ZONES = [
  {
    icon: Dumbbell,
    tint: "bg-primary",
    title: "The Iron Floor",
    kit: ["Rogue racks (12)", "Eleiko bars", "Dumbbells to 150lb", "GHD & reverse hyper"],
    desc: "10,000 sqft of platforms, plates, and personal records. Chalk allowed.",
  },
  {
    icon: HeartPulse,
    tint: "bg-accent",
    title: "Cardio Bay",
    kit: ["Assault bikes", "Concept2 rowers", "SkiErg", "Curved treadmills"],
    desc: "Zone-2 or full send. Big screens, bigger fans, no waiting.",
  },
  {
    icon: Waves,
    tint: "bg-secondary",
    title: "Recovery Den",
    kit: ["Finnish sauna (12)", "Cold plunge (38°F)", "Percussion massagers", "Compression boots"],
    desc: "Recover harder than you train. Because that's actually the secret.",
  },
  {
    icon: Sparkles,
    tint: "bg-primary",
    title: "Group Studio",
    kit: ["Sprung floor", "Immersive lighting", "Surround sound", "40+ classes / wk"],
    desc: "Yoga at dawn, HIIT at noon, spin after dark. Timetable on the app.",
  },
  {
    icon: Music,
    tint: "bg-accent",
    title: "Boxing Corner",
    kit: ["Heavy bags (10)", "Speed & double-end bags", "Full ring", "Wraps on-site"],
    desc: "Stress leaves through your knuckles. Coaches for pads on request.",
  },
  {
    icon: Coffee,
    tint: "bg-secondary",
    title: "Fuel Bar",
    kit: ["Cold-brew coffee", "Real-food bowls", "Protein shakes", "Electrolytes"],
    desc: "Post-lift refuel that isn't a sad sludge. Members save 15%.",
  },
];

function Facilities() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <Reveal>
          <div className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Facilities</div>
          <h1 className="display text-6xl md:text-9xl">
            Everything <span className="tape tape-lime">under</span> one loud roof.
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Six zones, one membership. Move between them however your workout demands.
          </p>
        </Reveal>

        <div className="mt-16 space-y-16">
          {ZONES.map((z, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={z.title}>
                <div className={`grid gap-8 md:grid-cols-2 md:items-center ${flip ? "md:[direction:rtl]" : ""}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, rotate: flip ? 1 : -1 }}
                    className={`brut-card relative aspect-[4/3] overflow-hidden ${z.tint} [direction:ltr]`}
                  >
                    <div className="absolute inset-0 grid place-items-center">
                      <z.icon className="h-40 w-40 text-primary-foreground/90" strokeWidth={1.5} />
                    </div>
                    <div className="absolute left-4 top-4 border-2 border-foreground bg-background px-2 py-1 text-xs font-bold uppercase tracking-widest">
                      zone {String(i + 1).padStart(2, "0")}
                    </div>
                  </motion.div>
                  <div className="[direction:ltr]">
                    <div className="display text-5xl md:text-6xl">{z.title}</div>
                    <p className="mt-3 text-muted-foreground">{z.desc}</p>
                    <ul className="mt-6 grid grid-cols-2 gap-2">
                      {z.kit.map((k) => (
                        <li
                          key={k}
                          className="border-l-4 border-primary bg-card px-3 py-2 text-sm font-medium"
                        >
                          {k}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
