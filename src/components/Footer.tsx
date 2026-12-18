import { Instagram, Facebook, Pin, MapPin, Phone, Mail, Clock } from "lucide-react";
import { creator, navLinks, restaurant } from "@/config/restaurant";

interface FooterProps {
  onNavigate: (path: string) => void;
}

const socialIcons = [Instagram, Facebook, Pin];

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-charcoal text-cream/70">
      <div className="container-noire py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl tracking-[0.18em] text-cream">NOIRÉ</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-gold">
              {restaurant.tagline}
            </p>
            <p className="mt-6 text-sm leading-relaxed">{restaurant.shortDescription}</p>
            <div className="mt-6 flex gap-3">
              {restaurant.socials.map((s, i) => {
                const Icon = socialIcons[i] ?? Instagram;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="p-2.5 border border-cream/20 text-cream/70 hover:text-ink hover:bg-cream transition-colors duration-300"
                  >
                    <Icon size={16} strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6">Explore</h3>
            <ul className="space-y-3">
              {[...navLinks, { label: "Reservations", href: "/reservations" }].map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => onNavigate(l.href)}
                    className="text-sm hover:text-gold transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.5} />
                <span>
                  {restaurant.address.line1}, {restaurant.address.line2}
                  <br />
                  {restaurant.address.city}
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={16} className="shrink-0 text-gold" strokeWidth={1.5} />
                <a href={`tel:${restaurant.phoneHref}`} className="hover:text-gold transition-colors">
                  {restaurant.phone}
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={16} className="shrink-0 text-gold" strokeWidth={1.5} />
                <a href={`mailto:${restaurant.email}`} className="hover:text-gold transition-colors">
                  {restaurant.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.3em] text-gold mb-6">Opening Hours</h3>
            <ul className="space-y-3 text-sm">
              {restaurant.hours.map((h) => (
                <li key={h.days} className="flex gap-3">
                  <Clock size={16} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.5} />
                  <span>
                    <span className="block text-cream/90">{h.days}</span>
                    <span className="text-cream/60">{h.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/50">
          <p>
            {restaurant.name} is a fictional concept project — design &amp; development by{" "}
            {creator.href ? (
              <a href={creator.href} target="_blank" rel="noopener noreferrer" className="text-cream/80 underline underline-offset-2 hover:text-gold transition-colors">
                {creator.name}
              </a>
            ) : (
              <span className="text-cream/80">{creator.name}</span>
            )}
            .
          </p>
          <p className="uppercase tracking-[0.25em]">{restaurant.statement}</p>
        </div>
      </div>
    </footer>
  );
}