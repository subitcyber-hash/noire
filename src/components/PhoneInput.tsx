import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import {
  COUNTRIES,
  detectCountry,
  findCountry,
  nationalDigits,
  toE164,
} from "@/lib/phone";

interface PhoneInputProps {
  id: string;
  value: string; // full international number, e.g. "+8801712345678", or ""
  onChange: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
}

// Phone field with a searchable country-code picker. Emits "+<dial><digits>".
export default function PhoneInput({ id, value, onChange, invalid, describedBy }: PhoneInputProps) {
  const [iso, setIso] = useState(detectCountry);
  const [national, setNational] = useState("");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const country = findCountry(iso);

  // Clear the field when the parent resets the form.
  useEffect(() => {
    if (value === "") setNational("");
  }, [value]);

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, "");
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.iso.toLowerCase() === q || c.dial.startsWith(q)
    );
  }, [query]);

  const emit = (c = country, n = national) => onChange(toE164(c, nationalDigits(n, c)));

  const pickCountry = (c: (typeof COUNTRIES)[number]) => {
    setIso(c.iso);
    setOpen(false);
    setQuery("");
    emit(c, national);
  };

  return (
    <div ref={rootRef} className="relative flex gap-2">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`Country code: ${country.name} +${country.dial}`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className={`input-noire !w-auto shrink-0 flex items-center gap-2 ${open ? "border-gold ring-1 ring-gold" : ""}`}
      >
        <span className="text-[11px] tracking-[0.15em] text-stone">{country.iso}</span>
        <span className="text-ink">+{country.dial}</span>
        <ChevronDown size={14} strokeWidth={1.5} className={`text-stone transition-transform duration-300 ${open ? "rotate-180 text-gold" : ""}`} />
      </button>

      <input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        value={national}
        placeholder={country.example ?? "Phone number"}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onChange={(e) => {
          const v = e.target.value.replace(/[^\d\s\-()]/g, "");
          setNational(v);
          emit(country, v);
        }}
        className="input-noire min-w-0 flex-1"
      />

      {open && (
        <div className="absolute left-0 top-full z-30 mt-1 w-[19rem] max-w-[calc(100vw-3rem)] border border-line bg-paper shadow-[0_12px_40px_rgba(36,35,31,0.12)]">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <Search size={14} strokeWidth={1.5} className="text-stone" />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setOpen(false);
                if (e.key === "Enter" && filtered[0]) { e.preventDefault(); pickCountry(filtered[0]); }
              }}
              placeholder="Search country or code"
              aria-label="Search countries"
              className="w-full bg-transparent text-sm text-ink placeholder:text-stone/60 focus:outline-none"
            />
          </div>
          <ul id={listId} role="listbox" className="max-h-60 overflow-auto py-1">
            {filtered.length === 0 && <li className="px-4 py-3 text-sm text-stone">No match</li>}
            {filtered.map((c) => {
              const sel = c.iso === iso;
              return (
                <li
                  key={c.iso}
                  role="option"
                  aria-selected={sel}
                  onClick={() => pickCountry(c)}
                  className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-cream ${sel ? "text-gold" : "text-ink"}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 text-[11px] tracking-[0.1em] text-stone">{c.iso}</span>
                    {c.name}
                  </span>
                  <span className="flex items-center gap-2 text-stone">
                    +{c.dial}
                    {sel && <Check size={14} strokeWidth={1.75} className="text-gold" />}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}