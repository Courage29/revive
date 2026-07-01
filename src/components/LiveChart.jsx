import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LiveChart() {
  const [meter, setMeter] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setMeter(72), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p
            className="text-xs tracking-[0.3em] uppercase font-[var(--font-data)] mb-3"
            style={{ fontFamily: "var(--font-data)", color: "var(--color-cyan)" }}
          >
            Watch It Happen
          </p>
          <h2
            className="font-[var(--font-display)] uppercase text-4xl md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Live Chart & Revival Meter
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-[1.6fr_1fr] gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="glass rounded-xl p-4 md:p-5 min-h-[360px] flex flex-col"
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-sm font-semibold">REVIVE / SOL</span>
              <span
                className="text-xs font-[var(--font-data)]"
                style={{ fontFamily: "var(--font-data)", color: "var(--color-gold)" }}
              >
                +218.4%
              </span>
            </div>
            <div className="flex-1 rounded-lg overflow-hidden">
              <iframe
                title="Dexscreener chart placeholder"
                src="about:blank"
                className="w-full h-full bg-[#0a0508]"
              />
            </div>
            <p className="text-[11px] text-bone-dim mt-3 px-1" style={{ color: "var(--color-bone-dim)" }}>
              Live DexScreener embed goes here once the pool is seeded.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass rounded-xl p-6 flex flex-col"
          >
            <h3
              className="font-[var(--font-display)] uppercase text-xl mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Revival Meter
            </h3>
            <p className="text-xs text-bone-dim mb-6" style={{ color: "var(--color-bone-dim)" }}>
              Community growth toward full resurrection.
            </p>

            <div className="relative h-4 rounded-full bg-white/5 overflow-hidden mb-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${meter}%` }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(to right, var(--color-blood-bright), var(--color-gold), var(--color-cyan))",
                }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-[var(--font-data)]" style={{ fontFamily: "var(--font-data)", color: "var(--color-bone-dim)" }}>
              <span>DEAD</span>
              <span style={{ color: "var(--color-cyan)" }}>{meter}% REVIVED</span>
              <span>LEGENDARY</span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { l: "Telegram", v: "12,840" },
                { l: "X Followers", v: "31,205" },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <div
                    className="font-[var(--font-data)] text-xl"
                    style={{ fontFamily: "var(--font-data)", color: "var(--color-gold)" }}
                  >
                    {s.v}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-bone-dim" style={{ color: "var(--color-bone-dim)" }}>
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
