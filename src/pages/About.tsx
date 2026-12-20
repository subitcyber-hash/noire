import { useSeo } from "@/hooks/useSeo";
import { useReveal } from "@/hooks/useReveal";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/data/images";
import { restaurant } from "@/config/restaurant";
import { ArrowRight, Wheat, HandHeart, Flame } from "lucide-react";

interface PageProps {
  onNavigate: (path: string) => void;
}

const pillars = [
  {
    icon: Wheat,
    title: "Exceptional Ingredients",
    text: "We buy small, buy often and buy the best — working directly with farmers, foragers and day-boat fishermen who share our standards.",
  },
  {
    icon: HandHeart,
    title: "Thoughtful Preparation",
    text: "Classical technique, long ferments and patient stocks. Nothing rushed, nothing arbitrary — every element earns its place on the plate.",
  },
  {
    icon: Flame,
    title: "Memorable Hospitality",
    text: "Attentive but never intrusive. We want the room to feel like a private club you happened to be invited into — every single night.",
  },
];

export default function About({ onNavigate }: PageProps) {
  useSeo({
    title: "Our Story",
    description:
      "The story of NOIRÉ — our philosophy, our approach to ingredients and the people behind a contemporary dining destination.",
    image: images.about.intro,
  });
  const sectionRef = useReveal<HTMLDivElement>();

  return (
    <div ref={sectionRef}>
      {/* Intro */}
      <section className="pt-40 pb-16 md:pt-48 md:pb-24">
        <div className="container-noire grid gap-14 items-center lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow mb-4">Our Story</p>
            <h1 className="font-serif text-4xl md:text-6xl leading-[1.12] text-ink">
              A Restaurant Built on Quiet Obsessions.
            </h1>
            <div className="h-px w-16 bg-gold mt-6" />
            <p className="mt-6 text-stone leading-relaxed">
              NOIRÉ began with a simple conviction: that a great evening out is made
              of hundreds of small decisions made well. The right light. The right
              glass at the right moment. A plate that tastes exactly like the season
              it came from.
            </p>
            <p className="mt-4 text-stone leading-relaxed">
              Founded in a converted printworks in the Arts District, the restaurant
              has grown from a 28-seat dining room into the team's lifelong project —
              yet the ritual has never changed: cook honestly, host warmly, and let
              the details speak.
            </p>
          </div>
          <div className="reveal bg-line">
            <img
              src={images.about.intro}
              alt="Three candles burning in the dark"
              loading="lazy"
              className="w-full aspect-[4/5] max-h-[620px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Philosophy pillars */}
      <section className="py-20 md:py-32 bg-paper border-y border-line">
        <div className="container-noire">
          <SectionHeading
            eyebrow="Philosophy"
            title="More Than Just Dining."
            description="Three commitments shape everything we serve."
          />
          <div className="mt-16 grid gap-12 md:grid-cols-3 text-center">
            {pillars.map((p, i) => (
              <div key={p.title} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="mx-auto w-14 h-14 border border-gold/40 flex items-center justify-center text-gold">
                  <p.icon size={22} strokeWidth={1.25} />
                </div>
                <h3 className="mt-6 font-serif text-xl text-ink">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients approach */}
      <section className="py-20 md:py-32">
        <div className="container-noire grid items-center gap-14 lg:grid-cols-2">
          <div className="order-2 lg:order-1 reveal">
            <p className="eyebrow mb-4">Sourcing</p>
            <h2 className="font-serif text-3xl md:text-5xl leading-[1.15] text-ink">
              The Menu Follows the Season.
            </h2>
            <div className="h-px w-16 bg-gold mt-6" />
            <p className="mt-6 text-stone leading-relaxed">
              Our menu is rewritten with each harvest. In spring, English peas and
              lamb. High summer brings heirloom tomatoes and day-boat fish. Autumn
              belongs to game and wild mushrooms; winter to slow-cooked roots and
              cedar-fired richness.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Produce from four family farms within 60 miles",
                "Line-caught fish, delivered whole each morning",
                "Breads and pastries milled and baked in-house daily",
                "Zero-waste kitchen: trim becomes stock, garum and ferment",
              ].map((line) => (
                <li key={line} className="flex gap-4 text-sm text-ink">
                  <span className="mt-2 h-px w-6 bg-gold shrink-0" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 lg:order-2 reveal">
            <img
              src={images.about.ingredients}
              alt="Fresh salad and warm dishes served at the table"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Chef */}
      <section className="py-20 md:py-32 bg-charcoal text-cream">
        <div className="container-noire grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal">
            <img
              src={images.about.chef}
              alt="A platter prepared by Executive Chef Élise Marchand"
              loading="lazy"
              className="w-full aspect-[3/4] max-h-[640px] object-cover"
            />
          </div>
          <div className="reveal">
            <p className="eyebrow mb-4">The Chef</p>
            <h2 className="font-serif text-3xl md:text-5xl leading-[1.15] text-cream">
              Élise Marchand
            </h2>
            <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-gold">
              Executive Chef & Co-founder
            </p>
            <div className="h-px w-16 bg-gold mt-6" />
            <p className="mt-6 text-cream/70 leading-relaxed">
              Trained in Lyon and Copenhagen before settling in the Pacific
              Northwest, Chef Marchand built her name on cooking that is precise
              without being precious. Her kitchen runs on meticulous prep and a
              steady, generous calm.
            </p>
            <p className="mt-4 text-cream/70 leading-relaxed">
              "I don't want the plate to shout," she says. "I want the guest to look
              up mid-bite and feel that someone understood exactly what tonight
              should be."
            </p>
          </div>
        </div>
      </section>

      {/* Interior gallery */}
      <section className="py-20 md:py-32">
        <div className="container-noire">
          <SectionHeading
            eyebrow="The Room"
            title="Inside NOIRÉ"
            description="Warm woods, soft brass light and tables far enough apart for real conversation."
          />
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {images.about.gallery.map((img, i) => (
              <figure
                key={img.src}
                className={`group overflow-hidden reveal ${i % 2 === 1 ? "sm:mt-12" : ""}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="mt-3 text-xs uppercase tracking-[0.2em] text-stone">
                  {img.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-paper border-t border-line text-center">
        <div className="container-noire reveal">
          <p className="eyebrow mb-5">Visit Us</p>
          <h2 className="font-serif text-3xl md:text-5xl text-ink max-w-2xl mx-auto leading-[1.15]">
            The Best Seat in the House Is Waiting.
          </h2>
          <p className="mt-5 text-stone max-w-lg mx-auto">
            Join us Tuesday through Sunday. Dinner service begins at 5 PM.
          </p>
          <button onClick={() => onNavigate("/reservations")} className="mt-10 btn-gold group">
            Reserve a Table
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>
          <p className="mt-6 text-sm text-stone">{restaurant.address.city}</p>
        </div>
      </section>
    </div>
  );
}
