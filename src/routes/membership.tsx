import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Check } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership — FORGE" },
      { name: "description", content: "Starter, Pro, and Elite plans. First week free. Cancel anytime." },
      { property: "og:title", content: "Membership — FORGE" },
      { property: "og:description", content: "Three tiers, one goal: get you unignorable." },
    ],
  }),
  component: Membership,
});

const PLANS = [
  {
    name: "Starter",
    monthly: 39,
    annual: 29,
    tag: "Just start.",
    features: ["Off-peak floor access", "1 class / week", "Locker room", "Community app"],
    accent: false,
  },
  {
    name: "Pro",
    monthly: 79,
    annual: 59,
    tag: "Most popular.",
    features: [
      "24/7 access",
      "Unlimited classes",
      "Recovery den (sauna + plunge)",
      "Fuel bar 15% off",
      "Monthly form check",
    ],
    accent: true,
  },
  {
    name: "Elite",
    monthly: 149,
    annual: 119,
    tag: "Go all-in.",
    features: [
      "Everything in Pro",
      "2× 1-on-1 coaching / mo",
      "Personalized programming",
      "Nutrition consult",
      "Guest passes (4/mo)",
    ],
    accent: false,
  },
];

function Membership() {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <Reveal>
        <div className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Membership</div>
        <h1 className="display text-6xl md:text-9xl">
          Pick a <span className="tape tape-magenta">plan</span>.
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          First week is on us. No contracts, no cancellation fees, no gotchas.
        </p>
      </Reveal>

      <div className="mt-10 flex items-center justify-center">
        <div className="relative flex border-2 border-foreground bg-card p-1">
          {(["monthly", "annual"] as const).map((k) => {
            const active = (k === "annual") === annual;
            return (
              <button
                key={k}
                onClick={() => setAnnual(k === "annual")}
                className="relative z-10 px-5 py-2 text-xs font-bold uppercase tracking-widest"
              >
                {active && (
                  <motion.span
                    layoutId="billing"
                    className="absolute inset-0 -z-10 bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={active ? "text-primary-foreground" : ""}>
                  {k}
                  {k === "annual" && <span className="ml-2 text-[10px] text-accent">-25%</span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -6 }}
              className={`brut-card relative h-full p-8 ${p.accent ? "bg-accent text-accent-foreground" : ""}`}
            >
              {p.accent && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 border-2 border-foreground bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                  Most picked
                </div>
              )}
              <div className="display text-4xl">{p.name}</div>
              <div className="mt-1 text-xs font-bold uppercase tracking-widest opacity-70">{p.tag}</div>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="display mono text-6xl">${annual ? p.annual : p.monthly}</span>
                <span className="text-sm opacity-70">/ mo</span>
              </div>
              {annual && <div className="mt-1 text-xs opacity-70">billed annually</div>}
              <ul className="mt-6 space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={3} />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-8 w-full border-2 border-foreground py-3 text-xs font-bold uppercase tracking-widest transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0_0_var(--color-foreground)] ${
                  p.accent ? "bg-background text-foreground" : "bg-primary text-primary-foreground"
                }`}
              >
                Start free week
              </button>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
