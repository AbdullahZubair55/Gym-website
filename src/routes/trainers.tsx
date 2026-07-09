import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal } from "@/components/reveal";
import { Instagram } from "lucide-react";

export const Route = createFileRoute("/trainers")({
  head: () => ({
    meta: [
      { title: "Trainers — FORGE" },
      { name: "description", content: "Meet the FORGE coaching team — powerlifters, olympians, and hype specialists." },
      { property: "og:title", content: "Trainers — FORGE" },
      { property: "og:description", content: "Certified, hungry coaches in your corner." },
    ],
  }),
  component: Trainers,
});

const T = [
  { name: "Marcus 'Iron' Ochoa", spec: "Powerlifting · 800lb deadlift", vibe: "Yells softly." , tint: "bg-primary" },
  { name: "Zora Kim", spec: "HIIT · Ex-track athlete", vibe: "Will find your last rep." , tint: "bg-accent" },
  { name: "Deven Rao", spec: "Boxing · Golden Gloves", vibe: "Pads hit like brick." , tint: "bg-secondary" },
  { name: "Luna Vidal", spec: "Yoga & Mobility", vibe: "Chill until she isn't." , tint: "bg-primary" },
  { name: "Tomas Bright", spec: "CrossFit · L3", vibe: "Timer never lies." , tint: "bg-accent" },
  { name: "Nia Okafor", spec: "Nutrition & Prep", vibe: "Reads your food log." , tint: "bg-secondary" },
];

function Trainers() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <Reveal>
        <div className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Coaches</div>
        <h1 className="display text-6xl md:text-9xl">
          The <span className="tape tape-magenta">corner</span> crew.
        </h1>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {T.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06}>
            <motion.div whileHover={{ y: -6, rotate: -1 }} className="brut-card overflow-hidden">
              <div className={`${t.tint} relative aspect-[4/5]`}>
                {/* stylized initial avatar */}
                <div className="absolute inset-0 grid place-items-center">
                  <span className="display text-[9rem] text-primary-foreground/90">
                    {t.name.split(" ")[0][0]}
                  </span>
                </div>
                <div className="absolute right-3 top-3 grid h-9 w-9 place-items-center border-2 border-foreground bg-background">
                  <Instagram className="h-4 w-4" />
                </div>
              </div>
              <div className="p-5">
                <div className="display text-2xl">{t.name}</div>
                <div className="mt-1 text-xs font-bold uppercase tracking-widest text-primary">
                  {t.spec}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">"{t.vibe}"</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
