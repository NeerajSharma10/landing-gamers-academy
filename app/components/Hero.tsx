import { CONTACT } from "../data/pricing";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black scanlines"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Ambient color orbs */}
      <div
        className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(220,38,38,0.25) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-400 text-sm font-semibold tracking-widest uppercase"
          style={{ fontFamily: "var(--font-rajdhani)" }}
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-glow inline-block" />
          Now Open in Shiv Vihar
        </div>

        {/* GA Logo badge */}
        <div className="flex justify-center mb-6">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-black text-white border-2 border-cyan-400"
            style={{
              background: "linear-gradient(135deg, #1d4ed8 0%, #dc2626 100%)",
              boxShadow: "0 0 30px rgba(0,212,255,0.4), 0 0 60px rgba(220,38,38,0.2)",
              fontFamily: "var(--font-orbitron)",
            }}
          >
            GA
          </div>
        </div>

        {/* Main heading */}
        <h1
          style={{ fontFamily: "var(--font-orbitron)" }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-2 leading-[1.05] tracking-tight"
        >
          <span className="text-white">PLAY.</span>{" "}
          <span className="text-cyan-400 neon-blue">TRAIN.</span>{" "}
          <span className="text-red-500 neon-red">REPEAT.</span>
        </h1>

        {/* Subtitle tagline */}
        <p
          className="text-yellow-400 neon-gold text-lg md:text-xl tracking-[0.35em] uppercase mt-4 mb-3"
          style={{ fontFamily: "var(--font-rajdhani)" }}
        >
          &rsaquo;&rsaquo;&rsaquo; Level Up Your Game &lsaquo;&lsaquo;&lsaquo;
        </p>

        {/* Brand name */}
        <p
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "var(--font-orbitron)" }}
        >
          GAMER&apos;S{" "}
          <span className="text-cyan-400">ACADEMY</span>
        </p>

        {/* Description */}
        <p
          className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ fontFamily: "var(--font-rajdhani)" }}
        >
          Your ultimate gaming destination — PS5 · PS4 · PS3 · Arcade · Pool · Foosball · Board Games.
          Professional training, expert coaches & epic tournaments.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold text-lg rounded-xl transition-all duration-200 w-full sm:w-auto justify-center"
            style={{
              fontFamily: "var(--font-rajdhani)",
              boxShadow: "0 0 20px rgba(22,163,74,0.45)",
            }}
          >
            <WhatsAppIcon />
            WhatsApp Us
          </a>

          <a
            href={`tel:${CONTACT.phone}`}
            className="flex items-center gap-3 px-8 py-4 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black font-bold text-lg rounded-xl transition-all duration-200 w-full sm:w-auto justify-center"
            style={{
              fontFamily: "var(--font-rajdhani)",
              boxShadow: "0 0 15px rgba(0,212,255,0.3)",
            }}
          >
            <PhoneIcon />
            Call Now — {CONTACT.phoneDisplay}
          </a>
        </div>

        {/* Games scroll hint */}
        <div className="mt-16 flex flex-wrap justify-center gap-3 text-xs text-zinc-500 font-semibold uppercase tracking-widest"
          style={{ fontFamily: "var(--font-rajdhani)" }}
        >
          {["PS5", "PS4", "PS3", "Coin Games", "Pool", "Foosball", "Board Games"].map((g) => (
            <span key={g} className="px-3 py-1 border border-zinc-700 rounded-full">{g}</span>
          ))}
        </div>

        {/* Scroll down */}
        <div className="mt-10 text-zinc-600 text-sm animate-glow"
          style={{ fontFamily: "var(--font-rajdhani)" }}
        >
          ↓ Scroll to explore
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5 shrink-0">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 01.01 2 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.72 6.72l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}
