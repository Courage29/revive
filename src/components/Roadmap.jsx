import { motion } from "framer-motion";

const phases = [
  {
    n: "I",
    title: "Ignite the Spark",
    body: "Fair launch on Solana, liquidity locked, contract renounced, and the first wave of trench raids begin.",
    status: "COMPLETE",
  },
  {
    n: "II",
    title: "Community Takeover",
    body: "Meme gallery goes live, holder-driven marketing fund activates, and the first raid leaderboard crowns its champions.",
    status: "IN PROGRESS",
  },
  {
    n: "III",
    title: "Mass Revival",
    body: "Major CT influencer pushes, CEX listing applications, and a cross-chain awareness campaign aimed straight at the dead timelines.",
    status: "UPCOMING",
  },
  {
    n: "IV",
    title: "Legendary Status",
    body: "$REVIVE becomes shorthand for the comeback — the coin every dead project wishes it had launched as.",
    status: "UPCOMING",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-28 md:py-36 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, var(--color-void-2), var(--color-void))",
        }}
      />
      <div className="relative max-w-5xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p
            className="text-xs tracking-[0.3em] uppercase font-[var(--font-data)] mb-3"
            style={{ fontFamily: "var(--font-data)", color: "var(--color-cyan)" }}
          >
            The Path Forward
          </p>
          <h2
            className="font-[var(--font-display)] uppercase text-4xl md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Roadmap to Resurrection
          </h2>
        </motion.div>

        <div className="flex flex-col gap-5">
          {phases.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-xl p-6 md:p-7 flex items-start gap-5 md:gap-7"
            >
              <span
                className="font-[var(--font-display)] text-4xl md:text-5xl shrink-0"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-blood-bright)",
                  textShadow: "0 0 16px rgba(224,25,58,0.45)",
                }}
              >
                {p.n}
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3
                    className="font-[var(--font-display)] uppercase text-xl md:text-2xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {p.title}
                  </h3>
                  <span
                    className="text-[10px] font-[var(--font-data)] tracking-widest uppercase px-2.5 py-1 rounded-full"
                    style={{
                      fontFamily: "var(--font-data)",
                      color:
                        p.status === "COMPLETE"
                          ? "var(--color-gold)"
                          : p.status === "IN PROGRESS"
                          ? "var(--color-cyan)"
                          : "var(--color-bone-dim)",
                      background: "rgba(236,230,232,0.05)",
                    }}
                  >
                    {p.status}
                  </span>
                </div>
                <p className="text-sm md:text-[15px] leading-relaxed" style={{ color: "var(--color-bone-dim)" }}>
                  {p.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
