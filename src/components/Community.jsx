import { motion } from "framer-motion";
import { MessageCircle, Users2, Megaphone } from "lucide-react";

const posts = [
  { handle: "@trenchghost", text: "Hadn't checked CT in weeks. $REVIVE dragged me back in within a day." },
  { handle: "@solana_lurker", text: "First time a roadmap phase actually felt finished on time. Phase I done, no excuses." },
  { handle: "@degenrev0", text: "The Hall of Revival is the most active meme thread I've seen since last cycle." },
];

export default function Community() {
  return (
    <section id="community" className="relative py-28 md:py-36 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(176,20,46,0.12), transparent 70%)",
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
            Join The Army of the Revived
          </p>
          <h2
            className="font-[var(--font-display)] uppercase text-4xl md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Community & Social Proof
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {posts.map((p, i) => (
            <motion.div
              key={p.handle}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-xl p-6"
            >
              <p className="text-sm leading-relaxed mb-4">{p.text}</p>
              <span
                className="text-xs font-[var(--font-data)]"
                style={{ fontFamily: "var(--font-data)", color: "var(--color-cyan)" }}
              >
                {p.handle}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" style={{ color: "var(--color-gold)" }} />
              <span className="font-[var(--font-data)]" style={{ fontFamily: "var(--font-data)" }}>
                12,840 in Telegram
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Users2 className="w-5 h-5" style={{ color: "var(--color-cyan)" }} />
              <span className="font-[var(--font-data)]" style={{ fontFamily: "var(--font-data)" }}>
                31,205 on X
              </span>
            </div>
          </div>
          <a
            href="#"
            className="flex items-center gap-2 px-6 py-3 rounded-md font-bold text-sm transition-transform hover:scale-105 shrink-0"
            style={{
              background:
                "linear-gradient(135deg, var(--color-blood-bright), var(--color-gold))",
              color: "#0a0508",
            }}
          >
            <Megaphone className="w-4 h-4" />
            Join the Next Raid
          </a>
        </motion.div>
      </div>
    </section>
  );
}
