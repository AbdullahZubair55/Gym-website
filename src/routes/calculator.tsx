import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Search, Plus, Trash2, Flame, Target, Activity, LogIn } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/calculator")({
  head: () => ({
    meta: [
      { title: "Calorie Calculator — FORGE" },
      {
        name: "description",
        content:
          "Real BMR/TDEE calorie calculator with a food log of 40+ famous foods. Save custom foods and daily meals to your FORGE account.",
      },
      { property: "og:title", content: "Calorie Calculator — FORGE" },
      {
        property: "og:description",
        content: "Calculate daily calorie needs and log meals from a live food library.",
      },
    ],
  }),
  component: Calculator,
});

type Sex = "male" | "female";
type Activity = "sedentary" | "light" | "moderate" | "active" | "very";
type Goal = "cut" | "maintain" | "bulk";

const ACTIVITY: Record<Activity, { mult: number; label: string }> = {
  sedentary: { mult: 1.2, label: "Sedentary (desk life)" },
  light: { mult: 1.375, label: "Light (1-3 days/wk)" },
  moderate: { mult: 1.55, label: "Moderate (3-5 days/wk)" },
  active: { mult: 1.725, label: "Active (6-7 days/wk)" },
  very: { mult: 1.9, label: "Very active (2× / day)" },
};

const GOAL_ADJ: Record<Goal, number> = { cut: -0.15, maintain: 0, bulk: 0.15 };

type Food = {
  id: string;
  name: string;
  kcal_per_serving: number;
  serving_label: string;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  category: string | null;
  is_public: boolean;
  created_by: string | null;
};

type LogEntry = {
  id: string;
  food_id: string;
  servings: number;
  logged_at: string;
  foods: Food | null;
};

function Calculator() {
  const { user } = useAuth();
  const [tab, setTab] = useState<"needs" | "log">("needs");

  // Needs inputs
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState(25);
  const [heightCm, setHeightCm] = useState(178);
  const [weightKg, setWeightKg] = useState(75);
  const [activity, setActivity] = useState<Activity>("moderate");
  const [goal, setGoal] = useState<Goal>("maintain");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");

  const bmr = useMemo(() => {
    const raw =
      10 * weightKg + 6.25 * heightCm - 5 * age + (sex === "male" ? 5 : -161);
    return Math.max(0, Math.round(raw));
  }, [sex, age, heightCm, weightKg]);

  const tdee = useMemo(() => Math.round(bmr * ACTIVITY[activity].mult), [bmr, activity]);
  const target = useMemo(() => Math.round(tdee * (1 + GOAL_ADJ[goal])), [tdee, goal]);

  // Macro split: cut 40/30/30, maintain 30/40/30, bulk 25/50/25 (P/C/F)
  const macros = useMemo(() => {
    const split =
      goal === "cut" ? [0.4, 0.3, 0.3] : goal === "bulk" ? [0.25, 0.5, 0.25] : [0.3, 0.4, 0.3];
    return {
      protein: Math.round((target * split[0]) / 4),
      carbs: Math.round((target * split[1]) / 4),
      fat: Math.round((target * split[2]) / 9),
    };
  }, [target, goal]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <Reveal>
        <div className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
          Calorie Calculator
        </div>
        <h1 className="display text-6xl md:text-9xl">
          Know the <span className="tape tape-lime">numbers</span>.
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Real Mifflin–St Jeor math for your daily calorie needs, plus a food log
          powered by our library of famous meals.
        </p>
      </Reveal>

      <div className="mt-8 inline-flex border-2 border-foreground bg-card p-1">
        {(["needs", "log"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`relative px-5 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
              tab === t ? "text-primary-foreground" : ""
            }`}
          >
            {tab === t && (
              <motion.span
                layoutId="calc-tab"
                className="absolute inset-0 -z-10 bg-primary"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {t === "needs" ? "Daily Needs" : "Food Log"}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "needs" ? (
          <motion.div
            key="needs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-8 grid gap-6 lg:grid-cols-2"
          >
            <div className="brut-card p-6 md:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div className="display text-2xl">Your stats</div>
                <div className="flex border-2 border-foreground bg-background p-0.5 text-xs">
                  {(["metric", "imperial"] as const).map((u) => (
                    <button
                      key={u}
                      onClick={() => setUnit(u)}
                      className={`px-2 py-1 font-bold uppercase ${
                        unit === u ? "bg-foreground text-background" : ""
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Sex">
                  <div className="flex border-2 border-foreground">
                    {(["male", "female"] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setSex(s)}
                        className={`flex-1 py-2 text-xs font-bold uppercase ${
                          sex === s ? "bg-primary text-primary-foreground" : ""
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label="Age">
                  <input
                    type="number"
                    value={age}
                    min={13}
                    max={100}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full border-2 border-foreground bg-background px-3 py-2 outline-none"
                  />
                </Field>
                <Field label={unit === "metric" ? "Height (cm)" : "Height (in)"}>
                  <input
                    type="number"
                    value={unit === "metric" ? heightCm : Math.round(heightCm / 2.54)}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setHeightCm(unit === "metric" ? v : Math.round(v * 2.54));
                    }}
                    className="w-full border-2 border-foreground bg-background px-3 py-2 outline-none"
                  />
                </Field>
                <Field label={unit === "metric" ? "Weight (kg)" : "Weight (lb)"}>
                  <input
                    type="number"
                    value={unit === "metric" ? weightKg : Math.round(weightKg * 2.2046)}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setWeightKg(unit === "metric" ? v : Math.round((v / 2.2046) * 10) / 10);
                    }}
                    className="w-full border-2 border-foreground bg-background px-3 py-2 outline-none"
                  />
                </Field>
                <Field label="Activity" className="sm:col-span-2">
                  <select
                    value={activity}
                    onChange={(e) => setActivity(e.target.value as Activity)}
                    className="w-full border-2 border-foreground bg-background px-3 py-2 outline-none"
                  >
                    {Object.entries(ACTIVITY).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Goal" className="sm:col-span-2">
                  <div className="flex border-2 border-foreground">
                    {(["cut", "maintain", "bulk"] as const).map((g) => (
                      <button
                        key={g}
                        onClick={() => setGoal(g)}
                        className={`flex-1 py-2 text-xs font-bold uppercase ${
                          goal === g ? "bg-accent text-accent-foreground" : ""
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </Field>
              </div>
            </div>

            <div className="brut-card bg-primary p-6 text-primary-foreground md:p-8">
              <div className="text-xs font-bold uppercase tracking-widest opacity-70">
                Your daily target
              </div>
              <div className="mono display text-[9rem] leading-none">
                <AnimatedNumber value={target} />
              </div>
              <div className="text-lg font-bold uppercase tracking-widest">kcal / day</div>

              <div className="mt-8 grid gap-4">
                <Stat icon={Activity} label="BMR (Mifflin–St Jeor)" value={`${bmr} kcal`} />
                <Stat icon={Flame} label="TDEE (with activity)" value={`${tdee} kcal`} />
                <Stat
                  icon={Target}
                  label={`Goal (${goal})`}
                  value={
                    goal === "maintain"
                      ? "±0 kcal"
                      : `${goal === "cut" ? "-15%" : "+15%"} of TDEE`
                  }
                />
              </div>

              <div className="mt-8">
                <div className="mb-2 text-xs font-bold uppercase tracking-widest opacity-70">
                  Macro split
                </div>
                <div className="space-y-2">
                  <MacroBar label="Protein" grams={macros.protein} kcal={macros.protein * 4} target={target} />
                  <MacroBar label="Carbs" grams={macros.carbs} kcal={macros.carbs * 4} target={target} />
                  <MacroBar label="Fat" grams={macros.fat} kcal={macros.fat * 9} target={target} />
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <FoodLog key="log" user={user} target={target} />
        )}
      </AnimatePresence>
    </section>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 border-2 border-primary-foreground/20 bg-primary-foreground/10 px-4 py-3">
      <Icon className="h-4 w-4" strokeWidth={2.5} />
      <div className="flex-1 text-xs font-bold uppercase tracking-widest opacity-80">{label}</div>
      <div className="mono font-bold">{value}</div>
    </div>
  );
}

function MacroBar({
  label,
  grams,
  kcal,
  target,
}: {
  label: string;
  grams: number;
  kcal: number;
  target: number;
}) {
  const pct = Math.min(100, (kcal / target) * 100);
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs font-bold uppercase tracking-widest">
        <span>{label}</span>
        <span className="mono">
          {grams}g · {kcal} kcal
        </span>
      </div>
      <div className="h-3 border-2 border-primary-foreground/40 bg-primary-foreground/10">
        <motion.div
          className="h-full bg-primary-foreground"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </div>
  );
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const start = display;
    const delta = value - start;
    const dur = 500;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setDisplay(Math.round(start + delta * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <>{display.toLocaleString()}</>;
}

/* ------------------------------- FOOD LOG ------------------------------- */

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function FoodLog({ user, target }: { user: ReturnType<typeof useAuth>["user"]; target: number }) {
  const [foods, setFoods] = useState<Food[]>([]);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [log, setLog] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [addOpen, setAddOpen] = useState(false);
  const [newFood, setNewFood] = useState({ name: "", kcal: "", serving: "1 serving", protein: "", carbs: "", fat: "" });

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data, error } = await supabase.from("foods").select("*").order("name");
      if (error) toast.error("Couldn't load foods");
      setFoods((data as Food[]) ?? []);
      if (user) {
        const { data: entries } = await supabase
          .from("food_log")
          .select("id, food_id, servings, logged_at, foods(*)")
          .eq("logged_at", todayStr())
          .order("created_at", { ascending: false });
        setLog((entries as unknown as LogEntry[]) ?? []);
      }
      setLoading(false);
    })();
  }, [user]);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(foods.map((f) => f.category).filter(Boolean) as string[]))],
    [foods]
  );

  const filtered = useMemo(() => {
    return foods.filter(
      (f) =>
        (category === "all" || f.category === category) &&
        f.name.toLowerCase().includes(q.toLowerCase())
    );
  }, [foods, q, category]);

  const totals = useMemo(() => {
    return log.reduce(
      (acc, e) => {
        if (!e.foods) return acc;
        acc.kcal += e.foods.kcal_per_serving * e.servings;
        acc.protein += e.foods.protein_g * e.servings;
        acc.carbs += e.foods.carbs_g * e.servings;
        acc.fat += e.foods.fat_g * e.servings;
        return acc;
      },
      { kcal: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [log]);

  async function addToLog(food: Food, servings = 1) {
    if (!user) {
      toast.info("Sign in to save your log");
      return;
    }
    const { data, error } = await supabase
      .from("food_log")
      .insert({ user_id: user.id, food_id: food.id, servings, logged_at: todayStr() })
      .select("id, food_id, servings, logged_at, foods(*)")
      .single();
    if (error) return toast.error(error.message);
    setLog((prev) => [data as unknown as LogEntry, ...prev]);
    toast.success(`Added ${food.name}`);
  }

  async function removeEntry(id: string) {
    const { error } = await supabase.from("food_log").delete().eq("id", id);
    if (error) return toast.error(error.message);
    setLog((prev) => prev.filter((e) => e.id !== id));
  }

  async function saveCustomFood(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return toast.info("Sign in first");
    const kcal = Number(newFood.kcal);
    if (!newFood.name.trim() || !kcal) return toast.error("Name and kcal required");
    const { data, error } = await supabase
      .from("foods")
      .insert({
        name: newFood.name.trim(),
        kcal_per_serving: kcal,
        serving_label: newFood.serving || "1 serving",
        protein_g: Number(newFood.protein) || 0,
        carbs_g: Number(newFood.carbs) || 0,
        fat_g: Number(newFood.fat) || 0,
        category: "custom",
        is_public: false,
        created_by: user.id,
      })
      .select()
      .single();
    if (error) return toast.error(error.message);
    setFoods((prev) => [...prev, data as Food].sort((a, b) => a.name.localeCompare(b.name)));
    setAddOpen(false);
    setNewFood({ name: "", kcal: "", serving: "1 serving", protein: "", carbs: "", fat: "" });
    toast.success("Food added to your library");
  }

  const pct = target > 0 ? Math.min(100, (totals.kcal / target) * 100) : 0;
  const ringColor = pct < 80 ? "text-primary" : pct < 100 ? "text-warn" : "text-accent";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]"
    >
      {/* Foods search + list */}
      <div className="brut-card p-6 md:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search 40+ foods…"
              className="w-full border-2 border-foreground bg-background py-2.5 pl-10 pr-3 outline-none"
            />
          </div>
          <button
            onClick={() => setAddOpen((v) => !v)}
            className="inline-flex items-center gap-2 border-2 border-foreground bg-accent px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-accent-foreground"
          >
            <Plus className="h-4 w-4" strokeWidth={3} /> Add custom
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`border-2 border-foreground px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
                category === c ? "bg-foreground text-background" : "bg-background"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <AnimatePresence>
          {addOpen && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={saveCustomFood}
              className="mt-4 grid gap-2 border-2 border-accent bg-card p-4 sm:grid-cols-3"
            >
              <input
                placeholder="Food name"
                value={newFood.name}
                onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
                className="border-2 border-foreground bg-background px-2 py-2 outline-none sm:col-span-2"
              />
              <input
                placeholder="kcal / serving"
                type="number"
                value={newFood.kcal}
                onChange={(e) => setNewFood({ ...newFood, kcal: e.target.value })}
                className="border-2 border-foreground bg-background px-2 py-2 outline-none"
              />
              <input
                placeholder="Serving label"
                value={newFood.serving}
                onChange={(e) => setNewFood({ ...newFood, serving: e.target.value })}
                className="border-2 border-foreground bg-background px-2 py-2 outline-none sm:col-span-3"
              />
              <input
                placeholder="Protein g"
                type="number"
                value={newFood.protein}
                onChange={(e) => setNewFood({ ...newFood, protein: e.target.value })}
                className="border-2 border-foreground bg-background px-2 py-2 outline-none"
              />
              <input
                placeholder="Carbs g"
                type="number"
                value={newFood.carbs}
                onChange={(e) => setNewFood({ ...newFood, carbs: e.target.value })}
                className="border-2 border-foreground bg-background px-2 py-2 outline-none"
              />
              <input
                placeholder="Fat g"
                type="number"
                value={newFood.fat}
                onChange={(e) => setNewFood({ ...newFood, fat: e.target.value })}
                className="border-2 border-foreground bg-background px-2 py-2 outline-none"
              />
              <button className="border-2 border-foreground bg-primary py-2 font-bold uppercase text-primary-foreground sm:col-span-3">
                Save food
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="mt-6 max-h-[560px] space-y-2 overflow-y-auto pr-1">
          {loading ? (
            <div className="text-sm text-muted-foreground">Loading foods…</div>
          ) : filtered.length === 0 ? (
            <div className="text-sm text-muted-foreground">No matches. Try a different search.</div>
          ) : (
            filtered.map((f) => (
              <motion.div
                key={f.id}
                layout
                className="flex items-center gap-3 border-2 border-border bg-background p-3 transition-colors hover:border-primary"
              >
                <div className="flex-1">
                  <div className="font-bold">
                    {f.name}
                    {!f.is_public && (
                      <span className="ml-2 border border-accent px-1 text-[10px] uppercase text-accent">
                        yours
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {f.serving_label} · P {f.protein_g}g · C {f.carbs_g}g · F {f.fat_g}g
                  </div>
                </div>
                <div className="mono text-lg font-bold text-primary">
                  {Math.round(f.kcal_per_serving)}
                  <span className="ml-1 text-[10px] text-muted-foreground">kcal</span>
                </div>
                <button
                  onClick={() => addToLog(f)}
                  className="grid h-9 w-9 place-items-center border-2 border-foreground bg-primary text-primary-foreground transition-transform hover:scale-110"
                  aria-label={`Add ${f.name}`}
                >
                  <Plus className="h-4 w-4" strokeWidth={3} />
                </button>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Today's log */}
      <div className="space-y-4">
        <div className="brut-card p-6">
          <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Today
          </div>
          <div className={`mono display text-7xl leading-none ${ringColor}`}>
            <AnimatedNumber value={Math.round(totals.kcal)} />
          </div>
          <div className="mt-1 text-xs font-bold uppercase tracking-widest">
            / {target.toLocaleString()} kcal target
          </div>
          <div className="mt-4 h-3 border-2 border-foreground bg-background">
            <motion.div
              className={pct < 80 ? "h-full bg-primary" : pct < 100 ? "h-full bg-warn" : "h-full bg-accent"}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            {[
              { l: "P", v: totals.protein },
              { l: "C", v: totals.carbs },
              { l: "F", v: totals.fat },
            ].map((m) => (
              <div key={m.l} className="border-2 border-border p-2">
                <div className="mono text-xl font-bold">{Math.round(m.v)}g</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  {m.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {!user ? (
          <div className="brut-card border-accent bg-card p-6">
            <div className="display text-2xl">Save your log</div>
            <p className="mt-1 text-sm text-muted-foreground">
              Sign in to save meals across days and add your own foods.
            </p>
            <Link
              to="/auth"
              className="mt-4 inline-flex items-center gap-2 border-2 border-foreground bg-primary px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary-foreground"
            >
              <LogIn className="h-4 w-4" strokeWidth={3} /> Sign in
            </Link>
          </div>
        ) : (
          <div className="brut-card p-6">
            <div className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Today's entries
            </div>
            {log.length === 0 ? (
              <div className="text-sm text-muted-foreground">
                Nothing logged yet. Add a food from the left.
              </div>
            ) : (
              <ul className="max-h-80 space-y-2 overflow-y-auto pr-1">
                <AnimatePresence>
                  {log.map((e) => (
                    <motion.li
                      key={e.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex items-center gap-2 border-l-4 border-primary bg-background p-2"
                    >
                      <div className="flex-1 text-sm">
                        <div className="font-bold">{e.foods?.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {e.servings}× {e.foods?.serving_label}
                        </div>
                      </div>
                      <div className="mono text-sm font-bold">
                        {Math.round((e.foods?.kcal_per_serving ?? 0) * e.servings)}
                      </div>
                      <button
                        onClick={() => removeEntry(e.id)}
                        className="grid h-7 w-7 place-items-center text-muted-foreground hover:text-accent"
                        aria-label="Remove"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
