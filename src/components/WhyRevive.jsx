import { motion } from "framer-motion";
import { Eye, TrendingUp, Skull, Users } from "lucide-react";
import { useState } from "react";

const cards = [
  {
    icon: Eye,
    title: "Revives Attention",
    dead: "Dead timelines. Zero engagement. Tumbleweeds on the FYP.",
    alive: "Coordinated raids, daily hooks, and a community that posts on command.",
  },
  {
    icon: TrendingUp,
    title: "Revives Volume",
    dead: "Flatlined charts. Liquidity that left the building months ago.",
    alive: "Buy pressure campaigns and milestone-triggered marketing pushes.",
  },
  {
    icon: Skull,
    title: "Revives Memes",
    dead: "Stale formats nobody's reposted since the last bull run.",
    alive: "A living meme factory — fresh drops, remixes, and a gallery built for screenshots.",
  },
  {
    icon: Users,
    title: "Revives Degens",
    dead: "Faded conviction. Wallets gathering dust in cold storage.",
    alive: "A trench reunion — old degens, new blood, one shared resurrection.",
  },
];

function Card({ c, i }) {
  const [hover, setHover] = useState(false);
  const Icon = c.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="glass rounded-xl p-7 relative overflow-hidden group cursor-default transition-transform hover:-translate-y-1"
    >
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 transition-all duration-500"
        style={{
          background: hover
            ? "linear-gradient(135deg, var(--color-blood-bright), var(--color-gold))"
            : "rgba(236,230,232,0.06)",
        }}
      >
        <Icon
          className="w-6 h-6 transition-colors duration-500"
          style={{ color: hover ? "#0a0508" : "var(--color-cyan)" }}
        />
      </div>
      <h3
        className="font-[var(--font-display)] uppercase text-xl mb-3"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {c.title}
      </h3>
      <p
        className="text-sm leading-relaxed transition-opacity duration-300"
        style={{
          color: hover ? "var(--color-bone)" : "var(--color-bone-dim)",
        }}
      >
        {hover ? c.alive : c.dead}
      </p>
      <span
        className="absolute bottom-3 right-4 text-[10px] uppercase tracking-widest font-[var(--font-data)]"
        style={{
          fontFamily: "var(--font-data)",
          color: hover ? "var(--color-gold)" : "var(--color-bone-dim)",
          opacity: 0.7,
        }}
      >
        {hover ? "REVIVED" : "DEAD"}
      </span>
    </motion.div>
  );
}

export default function WhyRevive() {
  return (
    <section id="why" className="relative py-28 md:py-36">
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
            Why $REVIVE
          </p>
          <h2
            className="font-[var(--font-display)] uppercase text-4xl md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Hover To Resurrect
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((c, i) => (
            <Card key={c.title} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
