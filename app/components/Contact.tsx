import { CONTACT } from "../data/pricing";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-zinc-950 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />

      {/* Background orb */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 80%, rgba(220,38,38,0.08) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <p
            className="text-red-400 text-sm font-bold uppercase tracking-[0.4em] mb-3"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            Get In Touch
          </p>
          <h2
            className="text-4xl md:text-5xl font-black text-white"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            FIND{" "}
            <span className="text-red-500 neon-red">US</span>
          </h2>
          <p
            className="text-zinc-400 mt-4 text-base"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            Ready to level up? Reach out via WhatsApp or give us a call.
          </p>
        </div>

        {/* Big CTA buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-5 p-6 rounded-2xl border border-green-600/40 bg-green-600/10 hover:bg-green-600/20 transition-all duration-200 card-hover"
            style={{ boxShadow: "0 0 20px rgba(22,163,74,0.15)" }}
          >
            <div className="w-14 h-14 rounded-xl bg-green-600 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <div>
              <p
                className="text-green-400 text-xs font-bold uppercase tracking-widest mb-1"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                Chat on WhatsApp
              </p>
              <p
                className="text-white text-xl font-black"
                style={{ fontFamily: "var(--font-orbitron)" }}
              >
                {CONTACT.phoneDisplay}
              </p>
              <p
                className="text-zinc-400 text-sm mt-0.5"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                Tap to open WhatsApp
              </p>
            </div>
          </a>

          <a
            href={`tel:${CONTACT.phone}`}
            className="group flex items-center gap-5 p-6 rounded-2xl border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 transition-all duration-200 card-hover"
            style={{ boxShadow: "0 0 20px rgba(0,212,255,0.1)" }}
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: "#00d4ff22", border: "2px solid #00d4ff55" }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="#00d4ff" strokeWidth={2} className="w-7 h-7">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 01.01 2 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.72 6.72l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
            </div>
            <div>
              <p
                className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-1"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                Call / WhatsApp
              </p>
              <p
                className="text-white text-xl font-black"
                style={{ fontFamily: "var(--font-orbitron)" }}
              >
                {CONTACT.phoneDisplay}
              </p>
              <p
                className="text-zinc-400 text-sm mt-0.5"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                Tap to call us directly
              </p>
            </div>
          </a>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Address */}
          <div className="flex items-start gap-4 p-5 rounded-2xl border border-zinc-800 bg-black/50">
            <div className="w-10 h-10 rounded-lg bg-red-600/20 border border-red-600/30 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth={2} className="w-5 h-5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <p
                className="text-red-400 text-xs font-bold uppercase tracking-widest mb-1"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                Visit Us
              </p>
              <p
                className="text-white font-bold text-base"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                {CONTACT.address}
              </p>
              <p
                className="text-zinc-400 text-sm"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                {CONTACT.landmark}
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4 p-5 rounded-2xl border border-zinc-800 bg-black/50">
            <div className="w-10 h-10 rounded-lg bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth={2} className="w-5 h-5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div>
              <p
                className="text-yellow-400 text-xs font-bold uppercase tracking-widest mb-1"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                Email Us
              </p>
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-white font-bold text-base hover:text-yellow-400 transition-colors break-all"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />
    </section>
  );
}
