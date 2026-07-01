import { motion } from "framer-motion";
import { ArrowRight, Send } from "lucide-react";
import EmberField from "./EmberField";

const stats = [
  { label: "PRICE", value: "$0.000412" },
  { label: "MARKET CAP", value: "$4.1M" },
  { label: "24H VOLUME", value: "$892K" },
  { label: "HOLDERS", value: "6,204" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* layered background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 20%, rgba(176,20,46,0.25), transparent 60%), radial-gradient(ellipse 60% 50% at 50% 100%, rgba(0,229,255,0.12), transparent 70%), var(--color-void)",
        }}
      />
      <div className="absolute inset-0 grain" />
      <EmberField density={60} />

      {/* horizon glow line */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-[28%] w-[140%] h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(212,175,55,0.5), rgba(0,229,255,0.6), rgba(212,175,55,0.5), transparent)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 pt-32 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 text-xs font-[var(--font-data)] tracking-widest uppercase"
          style={{ fontFamily: "var(--font-data)", color: "var(--color-cyan)" }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "var(--color-blood-bright)" }}
          />
          The Resurrection Event Is Live On Solana
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-[var(--font-display)] uppercase leading-[0.9] text-[16vw] md:text-[9vw] lg:text-[8vw]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="block text-glow-blood" style={{ color: "var(--color-blood-bright)" }}>
            $REVIVE
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="font-[var(--font-display)] uppercase mt-4 text-2xl md:text-4xl lg:text-5xl text-glow-cyan leading-tight"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-bone)" }}
        >
          We Bring the Dead Back to Life.
          <br />
          <span style={{ color: "var(--color-cyan)" }}>
            The Trenches Are Awakening.
          </span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-6 text-sm md:text-base tracking-[0.2em] uppercase text-bone-dim font-[var(--font-data)]"
          style={{ fontFamily: "var(--font-data)", color: "var(--color-bone-dim)" }}
        >
          Reviving Crypto Twitter • Solana Volume • Meme Culture • On-Chain Degens
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#tokenomics"
            className="group flex items-center gap-2 px-8 py-4 rounded-md font-bold text-base transition-transform hover:scale-105"
            style={{
              background:
                "linear-gradient(135deg, var(--color-blood-bright), var(--color-gold))",
              color: "#0a0508",
            }}
          >
            BUY $REVIVE NOW
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#community"
            className="flex items-center gap-2 px-8 py-4 rounded-md font-bold text-base border transition-transform hover:scale-105"
            style={{ borderColor: "var(--color-cyan)", color: "var(--color-cyan)" }}
          >
            <Send className="w-4 h-4" />
            JOIN THE REVIVAL
          </a>
        </motion.div>

        {/* live ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass rounded-lg py-4 px-2"
            >
              <div
                className="text-[10px] tracking-widest uppercase text-bone-dim"
                style={{ color: "var(--color-bone-dim)" }}
              >
                {s.label}
              </div>
              <div
                className="font-[var(--font-data)] text-lg md:text-xl mt-1"
                style={{ fontFamily: "var(--font-data)", color: "var(--color-gold)" }}
              >
                {s.value}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="relative z-10 mx-auto mb-6 flex flex-col items-center gap-2 text-bone-dim">
        <span className="text-[10px] uppercase tracking-widest font-[var(--font-data)]" style={{ fontFamily: "var(--font-data)" }}>
          Descend Into the Revival
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-cyan-300/60 to-transparent" />
      </div>
    </section>
  );
}
