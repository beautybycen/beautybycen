/**
 * Prijzenlijst Page — Beauty By Cen
 * Design: Soft Organic Luxury
 */
import { useState, useEffect, useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ChevronRight, ChevronDown, Gift } from "lucide-react";

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transitionDelay = `${delay}ms`;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); observer.unobserve(el); } },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return <div ref={ref} className={`fade-up ${className}`}>{children}</div>;
}

const priceCategories = [
  {
    category: "Gezichtsbehandelingen",
    items: [
      { name: "Basisbehandeling", duration: "", price: "€50" },
      { name: "* Met extra masker", duration: "", price: "€60" },
      { name: "* Jelly masker", duration: "", price: "€62,50" },
      { name: "* Peel-off masker", duration: "", price: "€65" },
      { name: "* Peeling met glow", duration: "(met 1x serum naar behoefte en extra masker)", price: "€80" },
      { name: "* Diepte reiniging (onzuiverheden verwijderen)", duration: "", price: "€85" },
    ],
  },
  {
    category: "Acnebehandeling",
    items: [
      { name: "Acnebehandeling", duration: "", price: "€150" },
      { name: "* Studentenkorting", duration: "", price: "€100" },
    ],
  },
  {
    category: "Hydrodermabrasie",
    items: [
      { name: "Silver", duration: "", price: "€120" },
      { name: "Gold", duration: "", price: "€133" },
      { name: "Platinum", duration: "", price: "€145" },
    ],
  },
  {
    category: "Skin active",
    items: [
      { name: "60 min", duration: "", price: "€99,95" },
      { name: "75 min", duration: "", price: "€125" },
      { name: "90 min met masker", duration: "", price: "€145" },
      { name: "90 min met masker + serums", duration: "", price: "€165" },
    ],
  },
  {
    category: "Coldplasma",
    items: [
      { name: "Kaaklijn", duration: "", price: "€125" },
      { name: "Full Face", duration: "", price: "€150" },
    ],
  },
  {
    category: "Pakketten",
    items: [
      { name: "Starterspakket (3 behandelingen + 1 gratis)", duration: "4x 60 min", price: "" },
      { name: "Intensief Pakket (5 behandelingen + 1 gratis)", duration: "6x 75 min", price: "" },
      { name: "Jaarlijks Onderhoud (10 behandelingen + 2 gratis)", duration: "12x 60 min", price: "" },
    ],
  },
];

export default function Prijzenlijst() {
  const [giftcardOpen, setGiftcardOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[oklch(0.97_0.015_75)]">
      <Navigation />

      {/* Page header */}
      <section className="relative pt-36 pb-20 bg-[oklch(0.22_0.04_50)] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-[oklch(0.78_0.06_15)] mb-3">
            Transparante Prijzen
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-300 text-white leading-[1.1]">
            Prijzenlijst
          </h1>
          <p className="font-body text-base text-white/65 mt-4 max-w-lg">
            Duidelijke, eerlijke prijzen voor alle behandelingen. Geen verborgen kosten.
          </p>
        </div>
      </section>

      {/* Note */}
      <section className="py-10 bg-[oklch(0.94_0.018_75)] border-b border-[oklch(0.88_0.02_75)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="font-body text-sm text-[oklch(0.45_0.04_50)] leading-relaxed max-w-2xl">
            <strong className="text-[oklch(0.22_0.04_50)]">Let op:</strong> Bovenstaande prijzen zijn indicatief. De definitieve prijs wordt bepaald na een persoonlijk consult, waarbij uw huidtype en behandelwensen worden besproken. Neem contact op voor een exacte prijsopgave.
          </p>
        </div>
      </section>

      {/* Price list */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="space-y-14">
            {priceCategories.map((category, ci) => (
              <FadeUp key={ci} delay={ci * 80}>
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <h2 className="font-display text-3xl font-400 text-[oklch(0.22_0.04_50)] whitespace-nowrap">
                      {category.category}
                    </h2>
                    <div className="flex-1 hairline" />
                  </div>
                  <div className="bg-white rounded-2xl shadow-sm border border-[oklch(0.92_0.018_75)] overflow-hidden">
                    {category.items.map((item, ii) => (
                      <div
                        key={ii}
                        className={`flex items-center justify-between px-7 py-5 ${
                          ii < category.items.length - 1 ? "border-b border-[oklch(0.94_0.018_75)]" : ""
                        } hover:bg-[oklch(0.97_0.015_75)] transition-colors duration-200`}
                      >
                        <div className="flex-1">
                          <h3 className="font-body font-600 text-sm text-[oklch(0.22_0.04_50)]">
                            {item.name}
                          </h3>
                          <p className="font-body text-xs text-[oklch(0.62_0.04_50)] mt-0.5">
                            {item.duration}
                          </p>
                        </div>
                        <span className="font-display text-xl font-500 text-[oklch(0.62_0.09_50)] ml-8">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}

            {/* Giftkaarten */}
            <FadeUp delay={priceCategories.length * 80}>
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="font-display text-3xl font-400 text-[oklch(0.22_0.04_50)] whitespace-nowrap">
                    Giftkaarten
                  </h2>
                  <div className="flex-1 hairline" />
                </div>
                <div className={`bg-white rounded-2xl shadow-sm border border-[oklch(0.92_0.018_75)] p-7 transition-all duration-300 ${giftcardOpen ? "ring-2 ring-[oklch(0.62_0.09_50)]/30" : ""}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2.5 max-w-3xl">
                      <h3 className="font-display text-xl font-600 text-[oklch(0.22_0.04_50)] leading-snug">
                        Verwen je familie of vrienden met de perfecte cadeaubon
                      </h3>
                      <p className="font-body text-sm text-[oklch(0.48_0.04_50)] leading-relaxed">
                        Op zoek naar een bijzonder en persoonlijk cadeau? Met de <strong className="font-bold text-[oklch(0.22_0.04_50)]">Beauty by Cen Giftcard</strong> geef je een heerlijk moment van pure ontspanning en professionele huidverzorging cadeau. Je kunt de kaart naar wens opwaarderen met elk gewenst bedrag óf er iedere behandeling naar keuze op laten plaatsen — van een verfrissende basisbehandeling tot een luxe hydrodermabrasie of Coldplasma-sessie. De ontvanger kiest zelf het ideale verwenmoment!
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1.5 font-body text-xs font-600 text-[oklch(0.62_0.09_50)] bg-[oklch(0.92_0.022_75)] px-3 py-1.5 rounded-full whitespace-nowrap shrink-0">
                      <Gift size={14} />
                      Op maat
                    </span>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[oklch(0.94_0.015_75)]">
                    <button
                      type="button"
                      onClick={() => setGiftcardOpen(!giftcardOpen)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-body text-xs font-600 tracking-wide transition-all duration-300 group cursor-pointer ${
                        giftcardOpen
                          ? "bg-[oklch(0.62_0.09_50)] text-white"
                          : "bg-[oklch(0.95_0.02_75)] text-[oklch(0.35_0.04_50)] hover:bg-[oklch(0.62_0.09_50)] hover:text-white"
                      }`}
                      aria-expanded={giftcardOpen}
                    >
                      <Gift size={14} className={giftcardOpen ? "text-white" : "text-[oklch(0.62_0.09_50)] group-hover:text-white"} />
                      <span>{giftcardOpen ? "Giftkaart verbergen" : "Bekijk de giftkaart"}</span>
                      <ChevronDown size={14} className={`transition-transform duration-300 ${giftcardOpen ? "rotate-180" : ""}`} />
                    </button>

                    {giftcardOpen && (
                      <div className="mt-5 pt-5 border-t border-[oklch(0.92_0.018_75)] animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="max-w-xl rounded-2xl overflow-hidden border border-[oklch(0.90_0.02_75)] shadow-sm bg-[oklch(0.985_0.008_75)]">
                          <img
                            src="/images/giftcard.jpg"
                            alt="Beauty by Cen Gift Card"
                            className="w-full h-auto block"
                          />
                          <p className="font-body text-xs text-[oklch(0.45_0.04_50)] text-center py-3 px-4">
                            Verkrijgbaar in de salon — vrij op te waarderen of te voorzien van elke gewenste behandeling.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* CTA */}
          <FadeUp delay={200} className="mt-16 text-center">
            <p className="font-body text-base text-[oklch(0.45_0.04_50)] mb-6">
              Klaar om te beginnen? Boek uw behandeling online of neem contact op.
            </p>
            <a
              href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ3ZXpxwvB8QfAG-hZaafXgJb0HpAYOPSPyGHvbxHcpc2-UEFB95mXLmrso54Ow2W457FLTzBJxs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-body font-600 text-sm tracking-wide bg-[oklch(0.62_0.09_50)] text-white hover:bg-[oklch(0.55_0.09_50)] transition-all duration-300"
            >
              Boek Nu <ChevronRight size={16} />
            </a>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </div>
  );
}
