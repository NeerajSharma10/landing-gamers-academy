import { pricingData } from "../data/pricing";
import { CONTACT } from "../data/pricing";

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <p
            className="text-yellow-400 text-sm font-bold uppercase tracking-[0.4em] mb-3"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            Transparent Pricing
          </p>
          <h2
            className="text-4xl md:text-5xl font-black text-white"
            style={{ fontFamily: "var(--font-orbitron)" }}
          >
            🎯 GAME{" "}
            <span className="text-yellow-400 neon-gold">MENU</span>
          </h2>
          <p
            className="text-zinc-400 mt-4 max-w-lg mx-auto text-base"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            Pick your game, pick your time — fair prices for everyone.
          </p>
        </div>

        {/* Pricing grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {pricingData.map((card) => (
            <div
              key={card.id}
              className="relative bg-zinc-950 rounded-2xl overflow-hidden border card-hover"
              style={{
                borderColor: `${card.accentColor}44`,
                boxShadow: `0 0 20px ${card.accentColor}18`,
              }}
            >
              {/* Top color stripe */}
              <div
                className="h-1 w-full"
                style={{ background: card.accentColor }}
              />

              <div className="p-5">
                {/* Icon + title */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{card.icon}</span>
                  <h3
                    className="font-black text-lg uppercase tracking-wide"
                    style={{
                      fontFamily: "var(--font-orbitron)",
                      color: card.accentColor,
                    }}
                  >
                    {card.title}
                  </h3>
                </div>

                {/* Price rows */}
                <div className="flex flex-col gap-2">
                  {card.items.map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between items-center py-2 px-3 rounded-lg"
                      style={{ background: `${card.accentColor}0d` }}
                    >
                      <span
                        className="text-zinc-300 text-sm font-semibold"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                      >
                        {item.label}
                      </span>
                      {item.price && (
                        <span
                          className="font-black text-base"
                          style={{
                            fontFamily: "var(--font-orbitron)",
                            color: card.accentColor,
                          }}
                        >
                          {item.price}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Important Notice */}
        <div className="mt-10 rounded-2xl border border-yellow-500/40 bg-yellow-500/5 p-6">
          <div className="flex items-start gap-3">
            <span className="text-2xl shrink-0">⚠️</span>
            <div>
              <h4
                className="text-yellow-400 font-black text-base uppercase tracking-wide mb-2"
                style={{ fontFamily: "var(--font-orbitron)" }}
              >
                Important Notice
              </h4>
              <ul
                className="text-zinc-400 text-sm space-y-1 list-disc list-inside"
                style={{ fontFamily: "var(--font-rajdhani)" }}
              >
                <li>Extra controller charges apply for all PlayStation sessions</li>
                <li>Please handle all equipment carefully</li>
                <li>Any damage to equipment will be chargeable</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Book CTA */}
        <div className="mt-10 text-center">
          <p
            className="text-zinc-400 mb-4 text-base"
            style={{ fontFamily: "var(--font-rajdhani)" }}
          >
            Ready to play? Book your slot now!
          </p>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold text-lg rounded-xl transition-all duration-200"
            style={{
              fontFamily: "var(--font-rajdhani)",
              boxShadow: "0 0 20px rgba(22,163,74,0.4)",
            }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Scan to Book via WhatsApp
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
    </section>
  );
}
