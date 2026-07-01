import { useState } from "react";
import { Copy, Check, Flame, Send } from "lucide-react";

const CA = "REViVExxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer className="relative pt-24 pb-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(176,20,46,0.2), transparent 70%), var(--color-void-2)",
        }}
      />
      <div className="relative max-w-5xl mx-auto px-5 md:px-8 text-center">
        <Flame
          className="w-10 h-10 mx-auto mb-4 animate-pulse-glow"
          style={{ color: "var(--color-blood-bright)" }}
        />
        <h2
          className="font-[var(--font-display)] uppercase text-3xl md:text-5xl mb-4"
          style={{ fontFamily: "var(--font-display)" }}
        >
          The Trenches Don't Stay Dead
        </h2>
        <p className="text-bone-dim text-sm max-w-md mx-auto mb-8" style={{ color: "var(--color-bone-dim)" }}>
          We are the spark. Be here when it happens.
        </p>

        <button
          onClick={copy}
          className="mx-auto flex items-center gap-3 px-5 py-3 rounded-lg glass font-[var(--font-data)] text-xs md:text-sm mb-10 max-w-full"
          style={{ fontFamily: "var(--font-data)" }}
        >
          <span className="truncate" style={{ color: "var(--color-cyan)" }}>{CA}</span>
          {copied ? (
            <Check className="w-4 h-4 shrink-0" style={{ color: "var(--color-gold)" }} />
          ) : (
            <Copy className="w-4 h-4 shrink-0" style={{ color: "var(--color-bone-dim)" }} />
          )}
        </button>

        <div className="flex items-center justify-center gap-4 mb-10">
          <a href="#" aria-label="X / Twitter" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="var(--color-cyan)">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.26 10.99H16.17l-5.214-6.817L4.99 21.5H1.68l7.73-8.835L1.5 2.25h6.42l4.713 6.231L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
            </svg>
          </a>
          <a href="#" aria-label="Telegram" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform">
            <Send className="w-4 h-4" style={{ color: "var(--color-cyan)" }} />
          </a>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs text-bone-dim mb-8" style={{ color: "var(--color-bone-dim)" }}>
          <a href="#hero" className="hover:text-cyan-300">Home</a>
          <a href="#story" className="hover:text-cyan-300">The Revival</a>
          <a href="#tokenomics" className="hover:text-cyan-300">Tokenomics</a>
          <a href="#roadmap" className="hover:text-cyan-300">Roadmap</a>
          <a href="#gallery" className="hover:text-cyan-300">Gallery</a>
          <a href="#community" className="hover:text-cyan-300">Community</a>
        </nav>

        <p className="text-[11px] text-bone-dim/70 max-w-lg mx-auto leading-relaxed" style={{ color: "var(--color-bone-dim)" }}>
          $REVIVE is a meme coin with no intrinsic value or financial guarantee. It is highly
          speculative and carries significant risk. Nothing on this site is financial advice.
          DYOR before participating.
        </p>
        <p className="text-[11px] text-bone-dim/50 mt-4" style={{ color: "var(--color-bone-dim)" }}>
          © 2026 $REVIVE. Built in the trenches.
        </p>
      </div>
    </footer>
  );
}
