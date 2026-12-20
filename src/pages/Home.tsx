import { useSeo } from "@/hooks/useSeo";
import { useReveal } from "@/hooks/useReveal";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/data/images";
import { menu } from "@/data/menu";
import { testimonials } from "@/data/testimonials";
import { restaurant } from "@/config/restaurant";
import { ArrowRight, Quote, Star } from "lucide-react";

interface PageProps {
  onNavigate: (path: string) => void;
}

export default function Home({ onNavigate }: PageProps) {
  useSeo({
    title: "NOIRÉ — An Experience Beyond Taste",
    description:
      "NOIRÉ is a premium contemporary restaurant. Thoughtfully crafted cuisine, exceptional ingredients and an atmosphere made for unforgettable moments.",
    image: images.heroDining,
  });
  const sectionRef = useReveal<HTMLDivElement>();

  const featured = menu.filter((m) => m.signature).slice(0, 4);
  const signature = menu.find((m) => m.id === "m1")!;

  return (
    <div ref={sectionRef}>
      {/* ================= HERO ================= */}
      <section className="relative min-h-[600px] h-[100svh] md:h-[92vh] max-h-[960px] flex items-center overflow-hidden bg-charcoal">
        <img
          src={images.heroDining}
          alt="The NOIRÉ dining room glowing under warm pendant lights"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/50 to-ink/75" />
        <div className="container-noire relative z-10 text-center pt-20 pb-10">
          <p className="text-cream/85 text-[10px] sm:text-[11px] md:text-xs uppercase tracking-[0.3em] sm:tracking-[0.4em] reveal is-visible">
            {restaurant.tagline}
          </p>
          <h1 className="mt-6 font-serif text-cream text-[2rem] min-[375px]:text-[2.35rem] sm:text-6xl lg:text-7xl leading-[1.12] reveal is-visible">
            Where Every Detail
            <br />
            Becomes an Experience.
          </h1>
          <p className="mt-5 md:mt-6 max-w-xl mx-auto text-cream/85 text-[15px] sm:text-base md:text-lg leading-relaxed reveal is-visible">
            Discover thoughtfully crafted cuisine, exceptional ingredients and an
            atmosphere made for unforgettable moments.
          </p>
          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-xs sm:max-w-none mx-auto reveal is-visible">
            <button onClick={() => onNavigate("/menu")} className="btn-gold">
              Explore Our Menu
            </button>
            <button onClick={() => onNavigate("/reservations")} className="btn-outline-light">
              Reserve a Table
            </button>
          </div>
        </div>
      </section>

      {/* ================= FEATURED DISHES ================= */}
      <section className="py-20 md:py-32">
        <div className="container-noire">
          <SectionHeading
            eyebrow="Featured Dishes"
            title="A Taste of NOIRÉ"
            description="Discover a selection of dishes created with passion, precision and exceptional ingredients."
          />
          <div className="mt-12 md:mt-16 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-4 lg:gap-x-10">
            {featured.map((dish, i) => (
              <article
                key={dish.id}
                className={`group reveal ${i % 2 === 1 ? "lg:mt-12" : ""}`}
              >
                {dish.image && (
                  <div className="overflow-hidden aspect-[4/5] mb-4 sm:mb-6">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
                <p className="eyebrow mb-1.5 sm:mb-2 capitalize !text-[10px] sm:!text-[11px] !tracking-[0.2em] sm:!tracking-[0.3em]">{dish.category === "mains" ? "Main Course" : dish.category.replace(/s$/, "")}</p>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                  <h3 className="font-serif text-[17px] leading-snug sm:text-xl text-ink">{dish.name}</h3>
                  <span className="font-serif text-base sm:text-lg text-gold shrink-0">${dish.price}</span>
                </div>
                <p className="mt-2 text-[13px] sm:text-sm leading-relaxed text-stone">{dish.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-16 text-center reveal">
            <button onClick={() => onNavigate("/menu")} className="btn-outline group">
              View Full Menu
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= PHILOSOPHY ================= */}
      <section className="py-20 md:py-32 bg-paper border-y border-line">
        <div className="container-noire grid items-center gap-14 lg:grid-cols-2">
          <div className="relative reveal">
            <img
              src={images.philosophyTable}
              alt="A long table laid for a shared evening at NOIRÉ"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 hidden md:block bg-ink text-cream px-10 py-8">
              <p className="font-serif text-4xl text-gold">12+</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-cream/70">
                Years of Craft
              </p>
            </div>
          </div>
          <div className="reveal">
            <p className="eyebrow mb-4">Our Philosophy</p>
            <h2 className="font-serif text-3xl md:text-5xl leading-[1.15] text-ink">
              More Than Just Dining.
            </h2>
            <div className="h-px w-16 bg-gold mt-6" />
            <p className="mt-6 text-stone leading-relaxed">
              Every plate at NOIRÉ begins long before service. We build relationships
              with growers, fishers and artisans who share our obsession with quality,
              then let the seasons dictate the menu.
            </p>
            <p className="mt-4 text-stone leading-relaxed">
              In the kitchen, techniques are classical and patience is an ingredient.
              In the dining room, hospitality is quiet, attentive and genuinely warm —
              because a memorable evening is made of both.
            </p>
            <button onClick={() => onNavigate("/about")} className="mt-10 btn-primary group">
              About Us
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= CHEF'S SELECTION ================= */}
      <section className="py-20 md:py-32">
        <div className="container-noire">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="order-2 lg:order-1 reveal">
              <p className="eyebrow mb-4">Chef's Selection</p>
              <span className="inline-block border border-gold text-gold text-[10px] uppercase tracking-[0.3em] px-4 py-2 mb-6">
                Signature
              </span>
              <h2 className="font-serif text-3xl md:text-5xl leading-[1.15] text-ink">
                {signature.name}
              </h2>
              <div className="h-px w-16 bg-gold mt-6" />
              <p className="mt-6 text-stone leading-relaxed text-lg">
                {signature.description}
              </p>
              <p className="mt-8 font-serif text-3xl text-gold">${signature.price}</p>
              <p className="mt-4 text-sm text-stone italic">
                — Chef Élise Marchand, Executive Chef
              </p>
              <button onClick={() => onNavigate("/reservations")} className="mt-10 btn-gold">
                Reserve to Taste
              </button>
            </div>
            <div className="order-1 lg:order-2 reveal">
              <div className="relative">
                <img
                  src={signature.image}
                  alt={signature.name}
                  loading="lazy"
                  className="w-full aspect-[4/5] max-h-[640px] object-cover"
                />
                <div className="absolute inset-4 border border-cream/30 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ATMOSPHERE GALLERY ================= */}
      <section className="py-20 md:py-32 bg-charcoal text-cream overflow-hidden">
        <div className="container-noire">
          <SectionHeading
            eyebrow="The Atmosphere"
            title="Evenings at NOIRÉ"
            description="Candlelight, open kitchen energy and a room designed for lingering."
            tone="dark"
          />
          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {images.gallery.map((img) => (
              <button
                key={img.src}
                className="group relative overflow-hidden reveal"
                onClick={(e) => {
                  const el = e.currentTarget.querySelector("img");
                  el?.classList.toggle("scale-110");
                }}
                aria-label={`View photo: ${img.alt}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover aspect-square md:aspect-[4/5] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/25 transition-colors duration-500" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-20 md:py-32">
        <div className="container-noire">
          <SectionHeading
            eyebrow="Testimonials"
            title="Words From Our Guests"
            description="A few sample impressions from our template guests. These are illustrative examples, not verified reviews."
          />
          <div className="mt-12 md:mt-16 grid gap-10 md:gap-8 lg:gap-12 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className={`border-t border-line pt-8 md:pt-10 reveal ${i > 0 ? "md:mt-10" : ""}`}
              >
                <Quote size={22} className="text-gold" strokeWidth={1.25} />
                <blockquote className="mt-5 font-serif text-[17px] md:text-lg leading-[1.7] text-ink">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6">
                  <p className="text-sm font-medium text-ink flex items-center gap-1">
                    {t.name}
                    <span className="flex text-gold">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} size={11} fill="currentColor" strokeWidth={0} />
                      ))}
                    </span>
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-stone">{t.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= RESERVATION CTA ================= */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <img
          src={images.reservation}
          alt="Two glasses of white wine on the NOIRÉ bar"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/85" />
        <div className="container-noire relative z-10 text-center reveal">
          <p className="eyebrow mb-5">Reservations</p>
          <h2 className="font-serif text-cream text-4xl md:text-6xl">Your Table Awaits.</h2>
          <p className="mt-5 text-cream/75 max-w-lg mx-auto text-lg">
            Make your next dining experience something memorable.
          </p>
          <button
            onClick={() => onNavigate("/reservations")}
            className="mt-10 btn-gold"
          >
            Reserve Your Table
          </button>
        </div>
      </section>
    </div>
  );
}
