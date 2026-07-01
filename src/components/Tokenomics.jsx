import { motion } from "framer-motion";
import { Lock, ShieldCheck, FileCheck } from "lucide-react";

const slices = [
  { label: "Liquidity Pool", pct: 55, color: "var(--color-cyan)" },
  { label: "Revival Fund (Marketing)", pct: 25, color: "var(--color-blood-bright)" },
  { label: "Community Airdrops", pct: 15, color: "var(--color-gold)" },
  { label: "Team (Locked 6mo)", pct: 5, color: "var(--color-violet)" },
];

function Donut() {
  const r = 70;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg viewBox="0 0 180 180" className="w-64 h-64 md:w-72 md:h-72 -rotate-90">
      <circle cx="90" cy="90" r={r} fill="none" stroke="rgba(236,230,232,0.06)" strokeWidth="22" />
      {slices.map((s) => {
        const dash = (s.pct / 100) * c;
        const circle = (
          <circle
            key={s.label}
            cx="90"
            cy="90"
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth="22"
            strokeDasharray={`${dash} ${c - dash}`}
            strokeDashoffset={-offset}
            style={{ filter: `drop-shadow(0 0 6px ${s.color})` }}
          />
        );
        offset += dash;
        return circle;
      })}
    </svg>
  );
}

const badges = [
  { icon: Lock, label: "LP Locked" },
  { icon: ShieldCheck, label: "Contract Renounced" },
  { icon: FileCheck, label: "No Team Dump" },
];

export default function Tokenomics() {
  return (
    <section id="tokenomics" className="relative py-28 md:py-36">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(155,92,246,0.08), transparent 70%)",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-5 md:px-8">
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
            Transparent By Design
          </p>
          <h2
            className="font-[var(--font-display)] uppercase text-4xl md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tokenomics
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <Donut />
          </motion.div>

          <div className="flex flex-col gap-4">
            {slices.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-lg px-5 py-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ background: s.color, boxShadow: `0 0 8px ${s.color}` }}
                  />
                  <span className="text-sm font-medium">{s.label}</span>
                </div>
                <span
                  className="font-[var(--font-data)] text-lg"
                  style={{ fontFamily: "var(--font-data)", color: s.color }}
                >
                  {s.pct}%
                </span>
              </motion.div>
            ))}

            <div className="flex flex-wrap gap-3 mt-4">
              {badges.map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.label}
                    className="flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-medium"
                  >
                    <Icon className="w-4 h-4" style={{ color: "var(--color-gold)" }} />
                    {b.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
