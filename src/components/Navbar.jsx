import { useEffect, useState } from "react";
import { Flame, Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#hero" },
  { label: "The Revival", href: "#story" },
  { label: "Why $REVIVE", href: "#why" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Gallery", href: "#gallery" },
  { label: "Community", href: "#community" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-[0_0_30px_rgba(0,0,0,0.5)]" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 group">
          <Flame
            className="w-6 h-6 text-blood-bright group-hover:animate-pulse-glow"
            style={{ color: "var(--color-blood-bright)" }}
          />
          <span
            className="font-[var(--font-display)] tracking-wide text-xl text-glow-cyan"
            style={{ fontFamily: "var(--font-display)" }}
          >
            $REVIVE
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-bone-dim hover:text-cyan transition-colors"
              style={{ color: "var(--color-bone-dim)" }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            className="px-4 py-2 rounded-md text-sm font-semibold border transition-all hover:scale-105"
            style={{
              borderColor: "var(--color-cyan)",
              color: "var(--color-cyan)",
            }}
          >
            Connect Wallet
          </button>
          <a
            href="#tokenomics"
            className="px-4 py-2 rounded-md text-sm font-bold transition-all hover:scale-105"
            style={{
              background:
                "linear-gradient(135deg, var(--color-blood-bright), var(--color-gold))",
              color: "#0a0508",
            }}
          >
            Buy $REVIVE
          </a>
        </div>

        <button
          className="lg:hidden text-bone"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden glass border-t border-white/5 px-5 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-bone-dim text-sm font-medium"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#tokenomics"
            onClick={() => setOpen(false)}
            className="px-4 py-2 rounded-md text-sm font-bold text-center"
            style={{
              background:
                "linear-gradient(135deg, var(--color-blood-bright), var(--color-gold))",
              color: "#0a0508",
            }}
          >
            Buy $REVIVE
          </a>
        </div>
      )}
    </header>
  );
}
