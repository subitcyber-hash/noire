import { useEffect, useState } from "react";
import { navLinks, restaurant } from "@/config/restaurant";

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Pages that start with a light section (no dark hero) need the solid bar.
  const lightTop = currentPath === "/about";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open || lightTop;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    onNavigate(href);
  };

  const isActive = (href: string) =>
    href === "/" ? currentPath === "/" : currentPath.startsWith(href);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-cream/95 backdrop-blur-md border-b border-line shadow-[0_1px_20px_rgba(36,35,31,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-noire flex items-center justify-between h-20">
        {/* Logo */}
        <button
          onClick={() => go("/")}
          className={`font-serif text-2xl tracking-[0.18em] transition-colors py-3 -my-3 ${
            solid ? "text-ink" : "text-cream"
          }`}
          aria-label="NOIRÉ home"
        >
          NOIRÉ
        </button>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-10" aria-label="Primary">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => go(link.href)}
              className={`relative py-3 text-[12px] uppercase tracking-[0.22em] transition-colors after:absolute after:bottom-1.5 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300 ${
                solid
                  ? "text-ink/80 hover:text-ink"
                  : "text-cream/85 hover:text-cream"
              } ${
                isActive(link.href)
                  ? `after:w-full ${solid ? "text-ink" : "text-cream"}`
                  : "after:w-0"
              }`}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop reserve */}
        <div className="hidden md:block">
          <button
            onClick={() => go("/reservations")}
            className={`px-7 py-3 text-[11px] uppercase tracking-[0.25em] transition-all duration-300 ${
              solid
                ? "bg-ink text-cream hover:bg-gold"
                : "border border-cream/60 text-cream hover:bg-cream hover:text-ink"
            }`}
          >
            Reserve a Table
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden relative z-50 flex flex-col justify-center items-end gap-1.5 w-11 h-11 -mr-1.5 pr-1.5 ${
            solid ? "text-ink" : "text-cream"
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span
            className={`block h-px w-6 bg-current transition-transform duration-300 ${
              open ? "rotate-45 translate-y-[3px]" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-current transition-transform duration-300 ${
              open ? "-rotate-45 -translate-y-[3px]" : ""
            }`}
          />
        </button>
      </div>
    </header>

      {/* Mobile menu — kept outside <header>: the header's backdrop blur would
          otherwise become the containing block and shrink this overlay to 80px. */}
      <div
        className={`md:hidden fixed inset-x-0 bottom-0 top-20 overflow-y-auto bg-cream z-40 transition-all duration-500 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <nav className="container-noire pt-12 pb-10 flex flex-col gap-2" aria-label="Mobile">
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => go(link.href)}
              className={`text-left font-serif text-3xl py-4 border-b border-line text-ink transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => go("/reservations")}
            className="mt-8 btn-primary w-full"
          >
            Reserve a Table
          </button>
          <p className="mt-10 text-center text-xs tracking-widest text-stone uppercase">
            {restaurant.tagline}
          </p>
        </nav>
      </div>
    </>
  );
}
