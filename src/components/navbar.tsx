import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X, Dumbbell } from "lucide-react";
import { NAV_LINKS, SITE_NAME } from "@/lib/site";
import { useAuth } from "@/lib/auth-context";
import { supabase } from "@/integrations/supabase/client";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user } = useAuth();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b-2 border-foreground/20"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/" className="group flex items-center gap-2">
          <motion.div
            whileHover={{ rotate: -12, scale: 1.1 }}
            className="grid h-9 w-9 place-items-center border-2 border-foreground bg-primary text-primary-foreground"
          >
            <Dumbbell className="h-5 w-5" strokeWidth={3} />
          </motion.div>
          <span className="display text-2xl tracking-wider">{SITE_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className="group relative rounded-sm px-3 py-2 text-sm font-medium uppercase tracking-wider transition-colors hover:text-primary"
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-2 -bottom-0.5 h-[3px] bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <button
              onClick={async () => {
                await supabase.auth.signOut();
              }}
              className="border-2 border-foreground bg-background px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all hover:bg-accent hover:text-accent-foreground"
            >
              Sign out
            </button>
          ) : (
            <Link
              to="/auth"
              className="border-2 border-foreground bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--color-foreground)]"
            >
              Sign in
            </Link>
          )}
        </div>

        <button
          className="grid h-10 w-10 place-items-center border-2 border-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="border-t-2 border-foreground bg-background md:hidden"
          >
            <div className="flex flex-col p-4">
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    to={l.to}
                    className="block border-b border-border py-3 text-xl font-bold uppercase tracking-wider hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4">
                {user ? (
                  <button
                    onClick={async () => {
                      await supabase.auth.signOut();
                      setOpen(false);
                    }}
                    className="w-full border-2 border-foreground bg-background px-4 py-3 font-bold uppercase"
                  >
                    Sign out
                  </button>
                ) : (
                  <Link
                    to="/auth"
                    className="block w-full border-2 border-foreground bg-primary px-4 py-3 text-center font-bold uppercase text-primary-foreground"
                  >
                    Sign in
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
