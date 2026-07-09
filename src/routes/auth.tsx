import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { useAuth } from "@/lib/auth-context";
import { Dumbbell } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — FORGE" },
      { name: "description", content: "Sign in to FORGE to save your calorie log and progress." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Auth,
});

function Auth() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate({ to: "/calculator" });
  }, [user, navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        toast.success("Account created. You're in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back.");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    const res = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (res.error) toast.error("Google sign-in failed");
  }

  return (
    <section className="mx-auto grid min-h-[80vh] max-w-md place-items-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="brut-card w-full p-8"
      >
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center border-2 border-foreground bg-primary text-primary-foreground">
            <Dumbbell className="h-5 w-5" strokeWidth={3} />
          </div>
          <div>
            <div className="display text-3xl">{mode === "signin" ? "Welcome back" : "Join FORGE"}</div>
            <div className="text-xs text-muted-foreground">
              {mode === "signin" ? "Sign in to save your log." : "Create an account to log meals."}
            </div>
          </div>
        </div>

        <button
          onClick={google}
          className="mb-4 w-full border-2 border-foreground bg-background py-3 text-sm font-bold uppercase tracking-widest transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--color-foreground)]"
        >
          Continue with Google
        </button>

        <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground">
          <div className="h-px flex-1 bg-border" />
          or email
          <div className="h-px flex-1 bg-border" />
        </div>

        <form onSubmit={submit} className="space-y-3">
          <input
            type="email"
            required
            placeholder="you@fire.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border-2 border-foreground bg-background px-3 py-2.5 outline-none focus:bg-input"
          />
          <input
            type="password"
            required
            minLength={6}
            placeholder="password (6+ chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border-2 border-foreground bg-background px-3 py-2.5 outline-none focus:bg-input"
          />
          <button
            disabled={busy}
            className="w-full border-2 border-foreground bg-primary py-3 font-bold uppercase tracking-widest text-primary-foreground disabled:opacity-60"
          >
            {busy ? "..." : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        <button
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="mt-5 w-full text-center text-xs uppercase tracking-widest text-muted-foreground hover:text-primary"
        >
          {mode === "signin" ? "No account? Sign up →" : "Already a member? Sign in →"}
        </button>
      </motion.div>
    </section>
  );
}
