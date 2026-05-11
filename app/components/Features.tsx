"use client";

const features = [
  {
    icon: "🎓",
    title: "Professional Training",
    desc: "Structured coaching programs designed to sharpen your skills and elevate your gameplay.",
    color: "#00d4ff",
  },
  {
    icon: "🏆",
    title: "Expert Coaches",
    desc: "Learn from seasoned players and coaches who know what it takes to compete at the top level.",
    color: "#ffd700",
  },
  {
    icon: "⚔️",
    title: "Team Play & Tournaments",
    desc: "Regular in-house tournaments and team match-ups to test your skills against real competition.",
    color: "#ff2040",
  },
  {
    icon: "📈",
    title: "Skill Development",
    desc: "Track your progress with personalised feedback and strategies to hit the next rank.",
    color: "#a855f7",
  },
  {
    icon: "❄️",
    title: "Full AC & Comfort",
    desc: "Game in a fully air-conditioned, comfortable environment so you can focus on what matters.",
    color: "#22c55e",
  },
  {
    icon: "🍕",
    title: "Snacks & Entertainment",
    desc: "Grab a snack, kick back, and enjoy the full gaming experience with friends.",
    color: "#f97316",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 bg-zinc-950 overflow-hidden">
      {/* Top divider glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-16">
          <p
            className="text-cyan-400 text-sm font-bold uppercase tracking-[0.4em] mb-3"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            Why Choose Us
          </p>
          <h2
            className="text-4xl md:text-5xl font-black text-white"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            THE{" "}
            <span className="text-red-500 neon-red">ULTIMATE</span>{" "}
            ARENA
          </h2>
          <p
            className="text-zinc-400 mt-4 max-w-xl mx-auto text-base md:text-lg"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            Everything you need to game harder, compete smarter, and level up faster.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="group relative bg-black rounded-2xl p-6 border border-zinc-800 card-hover cursor-default"
              style={{
                boxShadow: `0 0 0 1px ${f.color}22`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 20px ${f.color}44, 0 0 0 1px ${f.color}66`;
                (e.currentTarget as HTMLDivElement).style.borderColor = `${f.color}66`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 1px ${f.color}22`;
                (e.currentTarget as HTMLDivElement).style.borderColor = "#27272a";
              }}
            >
              {/* Icon */}
              <div
                className="text-4xl mb-4 w-14 h-14 rounded-xl flex items-center justify-center"
                style={{ background: `${f.color}15`, border: `1px solid ${f.color}44` }}
              >
                {f.icon}
              </div>

              {/* Title */}
              <h3
                className="text-white text-lg font-bold mb-2"
                style={{ fontFamily: "var(--font-orbitron)", color: f.color }}
              >
                {f.title}
              </h3>

              {/* Description */}
              <p
                className="text-zinc-400 text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />
    </section>
  );
}
