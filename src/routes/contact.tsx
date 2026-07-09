import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Reveal } from "@/components/reveal";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — FORGE" },
      { name: "description", content: "Visit FORGE at 420 Iron Way. Open 24/7. Say hi, book a tour, or ask anything." },
      { property: "og:title", content: "Contact — FORGE" },
      { property: "og:description", content: "Visit us. Book a tour. Get loud." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(80),
  email: z.string().trim().email("Invalid email").max(160),
  message: z.string().trim().min(5, "Say a bit more").max(1000),
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSending(true);
    await new Promise((r) => setTimeout(r, 700));
    setSending(false);
    setForm({ name: "", email: "", message: "" });
    toast.success("Message sent. We'll hit you back within 24h.");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
      <Reveal>
        <div className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Contact</div>
        <h1 className="display text-6xl md:text-9xl">
          Come <span className="tape tape-lime">say hi</span>.
        </h1>
      </Reveal>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <Reveal>
          <form onSubmit={submit} className="brut-card space-y-4 p-6 md:p-8">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-widest">Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border-2 border-foreground bg-background px-3 py-2.5 outline-none focus:bg-input"
                maxLength={80}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-widest">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border-2 border-foreground bg-background px-3 py-2.5 outline-none focus:bg-input"
                maxLength={160}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-widest">Message</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none border-2 border-foreground bg-background px-3 py-2.5 outline-none focus:bg-input"
                maxLength={1000}
              />
            </div>
            <motion.button
              whileHover={{ y: -3 }}
              disabled={sending}
              className="w-full border-2 border-foreground bg-primary py-3 font-bold uppercase tracking-widest text-primary-foreground shadow-[4px_4px_0_0_var(--color-foreground)] disabled:opacity-60"
            >
              {sending ? "Sending..." : "Send it"}
            </motion.button>
          </form>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-4">
            {[
              { i: MapPin, l: "Location", v: "420 Iron Way, Downtown District" },
              { i: Clock, l: "Hours", v: "Open 24 / 7 · 365" },
              { i: Phone, l: "Phone", v: "(555) 010-LIFT" },
              { i: Mail, l: "Email", v: "hey@forge.gym" },
            ].map((it) => (
              <div key={it.l} className="brut-card flex items-center gap-4 p-5">
                <div className="grid h-12 w-12 shrink-0 place-items-center border-2 border-foreground bg-primary text-primary-foreground">
                  <it.i className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{it.l}</div>
                  <div className="font-medium">{it.v}</div>
                </div>
              </div>
            ))}
            <div className="brut-card relative aspect-video overflow-hidden bg-secondary">
              <div className="absolute inset-0 grid place-items-center">
                <MapPin className="h-16 w-16 text-primary-foreground" strokeWidth={2} />
              </div>
              <div className="absolute bottom-3 left-3 border-2 border-foreground bg-background px-2 py-1 text-xs font-bold uppercase tracking-widest">
                downtown · iron way
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
