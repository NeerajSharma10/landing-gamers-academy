import { CONTACT } from "../data/pricing";

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-zinc-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-black text-white border-2 border-cyan-400"
                style={{
                  background: "linear-gradient(135deg, #1d4ed8 0%, #dc2626 100%)",
                  boxShadow: "0 0 12px rgba(0,212,255,0.3)",
                  fontFamily: "var(--font-orbitron)",
                }}
              >
                GA
              </div>
              <div>
                <p className="font-black text-white text-sm leading-none" style={{ fontFamily: "var(--font-orbitron)" }}>
                  GAMER&apos;S
                </p>
                <p className="font-black text-cyan-400 text-xs leading-none tracking-widest" style={{ fontFamily: "var(--font-orbitron)" }}>
                  ACADEMY
                </p>
              </div>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs" style={{ fontFamily: "var(--font-rajdhani)" }}>
              Your ultimate gaming destination. Play hard, train smart, repeat forever.
            </p>
            <p className="text-yellow-400 text-xs mt-3 font-bold tracking-widest uppercase" style={{ fontFamily: "var(--font-rajdhani)" }}>
              PLAY • TRAIN • REPEAT
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-4" style={{ fontFamily: "var(--font-orbitron)" }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "#home" },
                { label: "Features", href: "#features" },
                { label: "Pricing", href: "#pricing" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-cyan-400 transition-colors text-sm font-semibold"
                    style={{ fontFamily: "var(--font-rajdhani)" }}
                  >
                    › {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-4" style={{ fontFamily: "var(--font-orbitron)" }}>
              Contact
            </h4>
            <ul className="space-y-3" style={{ fontFamily: "var(--font-rajdhani)" }}>
              <li>
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="text-zinc-400 hover:text-cyan-400 transition-colors text-sm font-semibold flex items-center gap-2"
                >
                  📞 {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-green-400 transition-colors text-sm font-semibold flex items-center gap-2"
                >
                  💬 WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-zinc-400 hover:text-yellow-400 transition-colors text-sm font-semibold flex items-center gap-2 break-all"
                >
                  ✉️ {CONTACT.email}
                </a>
              </li>
              <li className="text-zinc-500 text-sm flex items-start gap-2">
                <span className="shrink-0">📍</span>
                <span>
                  {CONTACT.address}<br />{CONTACT.landmark}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-zinc-600 text-xs" style={{ fontFamily: "var(--font-rajdhani)" }}>
            © 2026 Gamer&apos;s Academy. All rights reserved.
          </p>
          <p className="text-zinc-700 text-xs" style={{ fontFamily: "var(--font-rajdhani)" }}>
            Built with ❤️ for gamers, by gamers.
          </p>
        </div>
      </div>
    </footer>
  );
}
