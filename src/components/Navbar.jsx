import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { DATA } from "../data/resume";
import { cn } from "../lib/utils";

function NavAvatar() {
  const [errored, setErrored] = useState(false);
  if (errored) {
    return (
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cyan/40 bg-navy-secondary font-mono text-xs text-cyan">
        {DATA.initials}
      </span>
    );
  }
  return (
    <img
      src={DATA.avatarUrl}
      alt={DATA.name}
      onError={() => setErrored(true)}
      className="h-9 w-9 rounded-full object-cover ring-1 ring-cyan/30"
    />
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-navy/85 backdrop-blur-md border-b border-cyan/10 shadow-[0_2px_20px_rgba(0,0,0,0.3)]"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#hero" aria-label="Home" className="flex items-center gap-3">
          <NavAvatar />
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {DATA.navbar.map((item, i) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group inline-flex items-center gap-1 font-mono text-sm text-slate-secondary hover:text-cyan transition-colors"
              >
                <span className="text-cyan">0{i + 1}.</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <a
            href={DATA.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-cyan px-4 py-2 font-mono text-sm text-cyan hover:bg-cyan hover:text-navy transition-colors"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden text-cyan p-2"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-cyan/10 bg-navy/95 backdrop-blur-md">
          <ul className="flex flex-col gap-1 px-6 py-4">
            {DATA.navbar.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 py-3 font-mono text-sm text-slate-secondary hover:text-cyan transition-colors"
                >
                  <span className="text-cyan">0{i + 1}.</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-3 inline-block rounded border border-cyan px-4 py-2 font-mono text-sm text-cyan hover:bg-cyan hover:text-navy transition-colors"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
