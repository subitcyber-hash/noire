import { useState } from "react";
import { useSeo } from "@/hooks/useSeo";
import { useReveal } from "@/hooks/useReveal";
import { menu, menuCategories, type CategoryId } from "@/data/menu";
import { images } from "@/data/images";
import type { MenuItem } from "@/data/menu";
import { Leaf, Search, Sparkles, X } from "lucide-react";

function DishRow({ item }: { item: MenuItem }) {
  return (
    <article className="group flex gap-6 py-8 border-b border-line last:border-0">
      {item.image && (
        <div className="hidden sm:block w-28 h-28 shrink-0 overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex-1">
        <div className="flex items-baseline gap-4">
          <h3 className="font-serif text-xl md:text-2xl text-ink group-hover:text-gold transition-colors">
            {item.name}
          </h3>
          <span className="flex-1 border-b border-dotted border-line -translate-y-1 hidden md:block" />
          <span className="font-serif text-xl text-gold whitespace-nowrap">
            ${item.price}
          </span>
        </div>
        <div className="mt-2 flex items-start gap-3">
          {item.signature && (
            <span className="mt-0.5 shrink-0 border border-gold text-gold text-[9px] uppercase tracking-[0.25em] px-2 py-1">
              Signature
            </span>
          )}
          {item.vegetarian && (
            <Leaf size={14} className="mt-1 shrink-0 text-gold" aria-label="Vegetarian" />
          )}
          <p className="text-sm leading-relaxed text-stone">{item.description}</p>
        </div>
      </div>
    </article>
  );
}

export default function MenuPage() {
  useSeo({
    title: "Our Menu",
    description:
      "Explore the NOIRÉ menu — starters, main courses, desserts and beverages crafted with exceptional seasonal ingredients.",
    image: menu[0].image,
  });
  const sectionRef = useReveal<HTMLDivElement>();
  const [active, setActive] = useState<CategoryId>("all");
  const [query, setQuery] = useState("");
  const [onlyVegetarian, setOnlyVegetarian] = useState(false);
  const [onlySignature, setOnlySignature] = useState(false);

  const q = query.trim().toLowerCase();
  const visible = menu.filter(
    (m) =>
      (active === "all" || m.category === active) &&
      (!onlyVegetarian || m.vegetarian) &&
      (!onlySignature || m.signature) &&
      (!q || `${m.name} ${m.description}`.toLowerCase().includes(q))
  );
  const filtersOn = q !== "" || onlyVegetarian || onlySignature || active !== "all";
  const clearFilters = () => {
    setQuery("");
    setOnlyVegetarian(false);
    setOnlySignature(false);
    setActive("all");
  };

  const chip = (on: boolean) =>
    `inline-flex items-center gap-2 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] border transition-all duration-300 ${
      on ? "bg-gold text-paper border-gold" : "border-line text-stone hover:border-gold hover:text-gold"
    }`;

  return (
    <div ref={sectionRef}>
      {/* Header */}
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-20 bg-charcoal text-cream overflow-hidden">
        <img
          src={images.contact}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="container-noire relative z-10 text-center">
          <p className="eyebrow mb-4">The Menu</p>
          <h1 className="font-serif text-4xl md:text-6xl">Crafted Nightly.</h1>
          <p className="mt-5 max-w-xl mx-auto text-cream/70">
            Seasonal ingredients, classical technique and a menu that changes with
            the market. Pricing in USD; a 20% service charge applies to parties of six or more.
          </p>
        </div>
      </section>

      {/* Filters + list */}
      <section className="py-16 md:py-24">
        <div className="container-noire">
          <div
            className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12 md:mb-16 reveal"
            role="tablist"
            aria-label="Menu categories"
          >
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={active === cat.id}
                onClick={() => setActive(cat.id)}
                className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] border transition-all duration-300 ${
                  active === cat.id
                    ? "bg-ink text-cream border-ink"
                    : "border-line text-stone hover:border-gold hover:text-gold"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="max-w-3xl mx-auto mb-10 flex flex-col gap-4 sm:flex-row sm:items-center reveal">
            <div className="relative flex-1">
              <Search size={16} strokeWidth={1.5} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes or ingredients…"
                aria-label="Search the menu"
                className="input-noire pl-11 pr-10 [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone hover:text-gold"
                >
                  <X size={14} strokeWidth={1.75} />
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <button type="button" aria-pressed={onlyVegetarian} onClick={() => setOnlyVegetarian((v) => !v)} className={chip(onlyVegetarian)}>
                <Leaf size={13} strokeWidth={1.75} /> Vegetarian
              </button>
              <button type="button" aria-pressed={onlySignature} onClick={() => setOnlySignature((v) => !v)} className={chip(onlySignature)}>
                <Sparkles size={13} strokeWidth={1.75} /> Signature
              </button>
            </div>
          </div>

          <p className="max-w-3xl mx-auto mb-2 text-xs uppercase tracking-[0.2em] text-stone" aria-live="polite">
            {visible.length} {visible.length === 1 ? "dish" : "dishes"}
            {filtersOn && (
              <>
                {" · "}
                <button type="button" onClick={clearFilters} className="text-gold underline underline-offset-4">
                  Clear filters
                </button>
              </>
            )}
          </p>

          {visible.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-stone">No dishes match your search.</p>
              <button type="button" onClick={clearFilters} className="mt-6 btn-outline">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto reveal">
              {visible.map((item) => (
                <DishRow key={item.id} item={item} />
              ))}
            </div>
          )}

          <p className="mt-16 text-center text-xs uppercase tracking-[0.25em] text-stone">
            Dietary notes? Mention them in your reservation request — our kitchen
            happily adapts where the season allows.
          </p>
        </div>
      </section>
    </div>
  );
}