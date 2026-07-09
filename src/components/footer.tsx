import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Twitter } from "lucide-react";
import { NAV_LINKS, SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-foreground bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-8">
        <div>
          <div className="display text-4xl">{SITE_NAME}</div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            The gym for people who show up. 24/7 iron, coaches who care, community that hypes you.
          </p>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Explore</div>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Visit</div>
          <p className="text-sm text-muted-foreground">
            420 Iron Way<br />
            Downtown District<br />
            Open 24 / 7
          </p>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Follow</div>
          <div className="flex gap-3">
            {[Instagram, Youtube, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-10 w-10 place-items-center border-2 border-foreground bg-background transition-all hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground hover:shadow-[4px_4px_0_0_var(--color-foreground)]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {SITE_NAME}. Built loud.
      </div>
    </footer>
  );
}
