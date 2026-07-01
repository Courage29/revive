import { motion } from "framer-motion";
import { Share2 } from "lucide-react";

const memes = [
  { cap: "When the chart wakes up at 3AM", h: "h-56", grad: "from-[#e0193a]/40 to-[#0a0508]" },
  { cap: "POV: you never left the trenches", h: "h-72", grad: "from-[#00e5ff]/35 to-[#0a0508]" },
  { cap: "Dead wallet, alive again", h: "h-44", grad: "from-[#d4af37]/35 to-[#0a0508]" },
  { cap: "Ser, the candles are breathing", h: "h-64", grad: "from-[#9b5cf6]/40 to-[#0a0508]" },
  { cap: "Resurrection arc loading...", h: "h-52", grad: "from-[#e0193a]/30 to-[#0a0508]" },
  { cap: "This is the revival they warned you about", h: "h-72", grad: "from-[#00e5ff]/30 to-[#0a0508]" },
  { cap: "Phoenix don't miss", h: "h-48", grad: "from-[#d4af37]/30 to-[#0a0508]" },
  { cap: "Trenches: undefeated", h: "h-60", grad: "from-[#9b5cf6]/30 to-[#0a0508]" },
];

export default function MemeGallery() {
  return (
    <section id="gallery" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p
            className="text-xs tracking-[0.3em] uppercase font-[var(--font-data)] mb-3"
            style={{ fontFamily: "var(--font-data)", color: "var(--color-cyan)" }}
          >
            A Living Museum
          </p>
          <h2
            className="font-[var(--font-display)] uppercase text-4xl md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Hall of Revival
          </h2>
          <p className="text-bone-dim text-sm mt-3" style={{ color: "var(--color-bone-dim)" }}>
            Submit your own. The best revivals get pinned by the team.
          </p>
        </motion.div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {memes.map((m, i) => (
            <motion.div
              key={m.cap}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className={`mb-4 rounded-xl overflow-hidden relative group break-inside-avoid ${m.h} bg-gradient-to-br ${m.grad} border border-white/5`}
            >
              <div className="absolute inset-0 flex items-end p-4">
                <p className="text-sm font-medium leading-snug">{m.cap}</p>
              </div>
              <button
                className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Share meme"
              >
                <Share2 className="w-4 h-4" style={{ color: "var(--color-cyan)" }} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
