import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

interface DatePickerProps {
  id: string;
  value: string; // YYYY-MM-DD or ""
  onChange: (value: string) => void;
  min?: string; // YYYY-MM-DD; earlier days are disabled
  isDisabled?: (date: Date) => boolean; // extra disabled days (e.g. closed days)
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const pad = (n: number) => String(n).padStart(2, "0");
const toStr = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

function todayStr() {
  return toStr(new Date());
}

function formatLong(s: string) {
  return parse(s).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Site-styled replacement for <input type="date">, whose calendar popup is
// drawn by the browser and can't be themed. Value format stays YYYY-MM-DD.
export default function DatePicker({
  id,
  value,
  onChange,
  min,
  isDisabled,
  placeholder = "Select a date",
  invalid,
  describedBy,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => {
    const base = value ? parse(value) : new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const pendingFocus = useRef<string | null>(null);

  const disabled = (d: Date) => {
    const s = toStr(d);
    return (!!min && s < min) || !!isDisabled?.(d);
  };

  const openPicker = () => {
    const base = value ? parse(value) : new Date();
    setView(new Date(base.getFullYear(), base.getMonth(), 1));
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // After a keyboard move that changed the month, focus the target day.
  useEffect(() => {
    if (!pendingFocus.current) return;
    gridRef.current
      ?.querySelector<HTMLButtonElement>(`[data-date="${pendingFocus.current}"]`)
      ?.focus();
    pendingFocus.current = null;
  }, [view]);

  const shiftMonth = (delta: number) =>
    setView((v) => new Date(v.getFullYear(), v.getMonth() + delta, 1));

  const choose = (d: Date) => {
    onChange(toStr(d));
    setOpen(false);
    rootRef.current?.querySelector<HTMLButtonElement>(`#${CSS.escape(id)}`)?.focus();
  };

  const onGridKey = (e: React.KeyboardEvent, d: Date) => {
    const moves: Record<string, number> = {
      ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const target = new Date(d.getFullYear(), d.getMonth(), d.getDate() + moves[e.key]);
    pendingFocus.current = toStr(target);
    if (target.getMonth() !== view.getMonth() || target.getFullYear() !== view.getFullYear()) {
      setView(new Date(target.getFullYear(), target.getMonth(), 1));
    } else {
      gridRef.current
        ?.querySelector<HTMLButtonElement>(`[data-date="${pendingFocus.current}"]`)
        ?.focus();
      pendingFocus.current = null;
    }
  };

  // Build the month grid (leading blanks + days).
  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: first.getDay() }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1)),
  ];

  const today = todayStr();
  const prevMonthEnd = new Date(view.getFullYear(), view.getMonth(), 0);
  const canGoPrev = !min || toStr(prevMonthEnd) >= min;
  const todayDisabled = disabled(new Date());
  const focusable =
    cells.find((d) => d && toStr(d) === value && !disabled(d)) ??
    cells.find((d) => d && !disabled(d)) ??
    null;

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          setOpen(false);
          rootRef.current?.querySelector<HTMLButtonElement>(`#${CSS.escape(id)}`)?.focus();
        }
      }}
    >
      <button
        type="button"
        id={id}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openPicker())}
        className={`input-noire flex items-center justify-between gap-3 text-left ${
          open ? "border-gold ring-1 ring-gold" : ""
        }`}
      >
        <span className={value ? "text-ink" : "text-stone/60"}>
          {value ? formatLong(value) : placeholder}
        </span>
        <CalendarDays size={16} strokeWidth={1.5} className={`shrink-0 ${open ? "text-gold" : "text-stone"}`} />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose a date"
          className="absolute left-0 top-full z-30 mt-1 w-[19rem] max-w-[calc(100vw-3rem)] border border-line bg-paper p-5 shadow-[0_12px_40px_rgba(36,35,31,0.12)]"
        >
          <div className="mb-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              disabled={!canGoPrev}
              aria-label="Previous month"
              className="p-1.5 text-stone transition-colors hover:text-gold disabled:opacity-30 disabled:hover:text-stone"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <p className="font-serif text-lg text-ink" aria-live="polite">
              {MONTHS[view.getMonth()]} {view.getFullYear()}
            </p>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="p-1.5 text-stone transition-colors hover:text-gold"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>

          <div className="grid grid-cols-7 text-center text-[10px] uppercase tracking-[0.2em] text-stone">
            {WEEKDAYS.map((w) => (
              <span key={w} className="py-2">{w}</span>
            ))}
          </div>

          <div ref={gridRef} role="grid" className="grid grid-cols-7 gap-y-1 text-center">
            {cells.map((d, i) => {
              if (!d) return <span key={`b${i}`} />;
              const s = toStr(d);
              const off = disabled(d);
              const isSel = s === value;
              const isToday = s === today;
              return (
                <button
                  key={s}
                  type="button"
                  data-date={s}
                  disabled={off}
                  tabIndex={focusable && toStr(focusable) === s ? 0 : -1}
                  onClick={() => choose(d)}
                  onKeyDown={(e) => onGridKey(e, d)}
                  aria-label={d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                  aria-pressed={isSel}
                  className={`mx-auto flex h-9 w-9 items-center justify-center text-sm transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-gold ${
                    isSel
                      ? "bg-ink text-cream"
                      : off
                      ? "cursor-not-allowed text-stone/35"
                      : "text-ink hover:bg-cream hover:text-gold"
                  } ${isToday && !isSel ? "border border-gold" : ""}`}
                >
                  {d.getDate()}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-[11px] uppercase tracking-[0.2em]">
            <button
              type="button"
              onClick={() => { onChange(""); setOpen(false); }}
              className="text-stone transition-colors hover:text-gold"
            >
              Clear
            </button>
            <button
              type="button"
              disabled={todayDisabled}
              onClick={() => choose(new Date())}
              className="text-gold transition-colors hover:text-goldDark disabled:opacity-30"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}