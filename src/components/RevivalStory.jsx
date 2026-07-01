import { motion } from "framer-motion";

const beats = [
  {
    tag: "BEFORE",
    title: "The Quiet Trenches",
    body: "Crypto Twitter went cold. Charts flatlined, timelines turned to ghost towns, and the meme coins that defined an era faded into screenshots nobody reposted anymore.",
    glow: "var(--color-bone-dim)",
  },
  {
    tag: "THE SPARK",
    title: "$ANSEM Lit the Fire",
    body: "One call, one timeline, one spark of attention was enough to remind the trenches what alive felt like. The embers were already there — they just needed air.",
    glow: "var(--color-gold)",
  },
  {
    tag: "AFTER",
    title: "$REVIVE Fans the Flames",
    body: "Now we're not waiting for the next spark. $REVIVE is the accelerant — built to drag attention, volume, and degen energy back from the dead, on purpose, every single day.",
    glow: "var(--color-blood-bright)",
  },
];

export default function RevivalStory() {
  return (
    <section id="story" className="relative py-28 md:py-36 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, var(--color-void), var(--color-void-2))",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-5 md:px-8">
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
            The Revival Story
          </p>
          <h2
            className="font-[var(--font-display)] uppercase text-4xl md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            From Ashes, Attention
          </h2>
        </motion.div>

        <div className="relative">
          {/* connecting line */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(0,229,255,0.4), rgba(176,20,46,0.5), transparent)",
            }}
          />

          <div className="flex flex-col gap-10 md:gap-6">
            {beats.map((b, i) => (
              <motion.div
                key={b.tag}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className={`md:w-[46%] ${
                  i % 2 === 0 ? "md:mr-auto md:text-right" : "md:ml-auto"
                }`}
              >
                <div className="glass rounded-xl p-6 md:p-8 relative">
                  <span
                    className="text-[11px] tracking-[0.25em] uppercase font-[var(--font-data)]"
                    style={{ fontFamily: "var(--font-data)", color: b.glow }}
                  >
                    {b.tag}
                  </span>
                  <h3
                    className="font-[var(--font-display)] uppercase text-2xl md:text-3xl mt-2 mb-3"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {b.title}
                  </h3>
                  <p className="text-bone-dim text-sm md:text-[15px] leading-relaxed" style={{ color: "var(--color-bone-dim)" }}>
                    {b.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
