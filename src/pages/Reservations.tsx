import { useState } from "react";
import { useSeo } from "@/hooks/useSeo";
import { useReveal } from "@/hooks/useReveal";
import Select from "@/components/Select";
import DatePicker from "@/components/DatePicker";
import PhoneInput from "@/components/PhoneInput";
import { isValidPhone } from "@/lib/phone";
import { images } from "@/data/images";
import { restaurant } from "@/config/restaurant";
import { supabase } from "@/lib/supabase";
import { CalendarDays, CheckCircle2, AlertCircle, Info, Wine, Users } from "lucide-react";

const TIME_SLOTS = [
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM",
];
const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const EVENT_TYPES = [
  "Private Celebration",
  "Corporate Dinner",
  "Seated Banquet",
  "Cocktail Reception",
  "Full Restaurant Buyout",
  "Something Else",
];

const BUDGET_BANDS = [
  "$95 – $135 per guest",
  "$135 – $185 per guest",
  "$185+ per guest",
  "Not sure yet",
];

// Shown when a submission could not be saved (network / database failure).
const SAVE_ERROR =
  "We couldn't send your request just now. Please try again in a moment, or contact us directly by phone or email.";

// Parse a YYYY-MM-DD string as a local date (avoids UTC off-by-one).
function dayOfWeek(dateStr: string) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).getDay(); // 0 = Sunday, 1 = Monday
}

// Sunday service ends at 9:00 PM, so the last seating is 8:00 PM.
function slotsFor(dateStr: string) {
  if (dateStr && dayOfWeek(dateStr) === 0) {
    return TIME_SLOTS.filter((t) => !["8:30 PM", "9:00 PM", "9:30 PM"].includes(t));
  }
  return TIME_SLOTS;
}

// ---------------- Table reservation form ----------------

interface TableFormState {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
}
type TableFormErrors = Partial<Record<keyof TableFormState, string>>;

const initialTableForm: TableFormState = {
  fullName: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
  specialRequests: "",
};

// Today's date in local time as YYYY-MM-DD, for the date input's min.
function todayLocal() {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}

function TableReservationForm() {
  const [form, setForm] = useState<TableFormState>(initialTableForm);
  const [errors, setErrors] = useState<TableFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedRemotely, setSavedRemotely] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const set = (key: keyof TableFormState, value: string) => {
    setForm((f) => {
      const next = { ...f, [key]: value };
      // Drop a chosen time that isn't offered on the newly selected day.
      if (key === "date" && next.time && !slotsFor(value).includes(next.time)) next.time = "";
      return next;
    });
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): TableFormErrors => {
    const errs: TableFormErrors = {};
    if (form.fullName.trim().length < 2) errs.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      errs.email = "Please enter a valid email address.";
    if (!isValidPhone(form.phone))
      errs.phone = "Please enter a valid phone number for the selected country.";
    if (!form.date) errs.date = "Please choose a date.";
    else if (form.date < todayLocal()) errs.date = "Please choose today or a future date.";
    else if (dayOfWeek(form.date) === 1) errs.date = "We are closed on Mondays — please choose another day.";
    if (!form.time) errs.time = "Please choose a time.";
    return errs;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).some((k) => errs[k as keyof TableFormErrors])) return;

    setSubmitting(true);
    setSubmitError("");
    let saved = false;
    if (supabase) {
      try {
        const { error } = await supabase.from("reservations").insert({
          full_name: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          date: form.date,
          time: form.time,
          guests: Number(form.guests),
          special_requests: form.specialRequests.trim() || null,
        });
        if (error) throw error;
        saved = true;
      } catch {
        // Keep the form (and what the guest typed) so they can retry.
        setSubmitError(SAVE_ERROR);
        setSubmitting(false);
        return;
      }
    }
    setSavedRemotely(saved);
    setSubmitting(false);
    setSubmitted(true);
  };

  const reset = () => {
    setForm(initialTableForm);
    setSubmitted(false);
    setSavedRemotely(false);
    setSubmitError("");
  };

  const inputId = (key: string) => `reservation-${key}`;

  const renderInput = (
    key: keyof TableFormState,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement>,
    optional = false
  ) => (
    <div>
      <label htmlFor={inputId(key)} className="label-noire">
        {label} {optional && <span className="normal-case tracking-normal text-stone/60">(optional)</span>}
      </label>
      <input
        id={inputId(key)}
        value={form[key]}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `${inputId(key)}-error` : undefined}
        onChange={(e) => set(key, e.target.value)}
        className="input-noire"
        {...props}
      />
      {errors[key] && (
        <p id={`${inputId(key)}-error`} role="alert" className="mt-2 text-xs text-red-700 flex items-center gap-1.5">
          <AlertCircle size={12} /> {errors[key]}
        </p>
      )}
    </div>
  );

  if (submitted) {
    return (
      <div className="text-center py-10">
        <CheckCircle2 size={56} strokeWidth={1} className="mx-auto text-gold" />
        <h2 className="mt-6 font-serif text-3xl md:text-4xl text-ink">
          Thank You, {form.fullName.split(" ")[0]}.
        </h2>
        <div className="h-px w-16 bg-gold mx-auto mt-6" />
        <div className="mt-8 max-w-md mx-auto border border-line bg-paper px-8 py-8 text-left">
          <dl className="space-y-3 text-sm">
            {[
              ["Date", form.date],
              ["Time", form.time],
              ["Guests", `${form.guests} ${Number(form.guests) === 1 ? "guest" : "guests"}`],
              ["Name", form.fullName],
              ["Email", form.email],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6">
                <dt className="text-stone uppercase text-[11px] tracking-[0.2em]">{k}</dt>
                <dd className="text-ink text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 pt-6 border-t border-line flex gap-3">
            <Info size={16} className="shrink-0 text-gold mt-0.5" />
            <p className="text-xs leading-relaxed text-stone">
              {savedRemotely
                ? "Your request has been received. Our team will confirm your table by email or phone — a request is not a guaranteed booking until confirmed."
                : "This site is running in demonstration mode: your request was captured locally and has not been sent to the restaurant. Connect a reservation service to activate live bookings."}
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={reset} className="btn-outline">New Request</button>
          <a href={`tel:${restaurant.phoneHref}`} className="btn-primary">
            Call {restaurant.phone}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        {renderInput("fullName", "Full Name", { type: "text", placeholder: "Jane Doe", autoComplete: "name" })}
        {renderInput("email", "Email Address", { type: "email", placeholder: "jane@example.com", autoComplete: "email" })}
        <div>
          <label htmlFor={inputId("phone")} className="label-noire">Phone Number</label>
          <PhoneInput
            id={inputId("phone")}
            value={form.phone}
            onChange={(v) => set("phone", v)}
            invalid={!!errors.phone}
            describedBy={errors.phone ? `${inputId("phone")}-error` : undefined}
          />
          {errors.phone && (
            <p id={`${inputId("phone")}-error`} role="alert" className="mt-2 text-xs text-red-700 flex items-center gap-1.5">
              <AlertCircle size={12} /> {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={inputId("date")} className="label-noire">Reservation Date</label>
          <DatePicker
            id={inputId("date")}
            value={form.date}
            min={todayLocal()}
            isDisabled={(d) => d.getDay() === 1}
            onChange={(v) => set("date", v)}
            invalid={!!errors.date}
            describedBy={errors.date ? `${inputId("date")}-error` : undefined}
          />
          <p className="mt-2 text-xs text-stone">Closed on Mondays.</p>
          {errors.date && (
            <p id={`${inputId("date")}-error`} role="alert" className="mt-2 text-xs text-red-700 flex items-center gap-1.5">
              <AlertCircle size={12} /> {errors.date}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={inputId("time")} className="label-noire">Reservation Time</label>
          <Select
            id={inputId("time")}
            value={form.time}
            onChange={(v) => set("time", v)}
            placeholder="Select a time"
            options={slotsFor(form.date).map((t) => ({ value: t, label: t }))}
            invalid={!!errors.time}
            describedBy={errors.time ? `${inputId("time")}-error` : undefined}
          />
          {errors.time && (
            <p id={`${inputId("time")}-error`} role="alert" className="mt-2 text-xs text-red-700 flex items-center gap-1.5">
              <AlertCircle size={12} /> {errors.time}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={inputId("guests")} className="label-noire">Number of Guests</label>
          <Select
            id={inputId("guests")}
            value={form.guests}
            onChange={(v) => set("guests", v)}
            options={GUEST_OPTIONS.map((n) => ({ value: String(n), label: `${n} ${n === 1 ? "Guest" : "Guests"}` }))}
          />
          <p className="mt-2 text-xs text-stone">
            For parties larger than 12, please use our{" "}
            <button type="button" className="inline-block py-2 -my-2 text-goldDark underline underline-offset-2 hover:text-ink" onClick={() => {
              const tabs = document.getElementById("events-tab");
              tabs?.click();
            }}>
              private dining & events form
            </button>.
          </p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={inputId("specialRequests")} className="label-noire">
            Special Requests <span className="normal-case tracking-normal text-stone/60">(optional)</span>
          </label>
          <textarea
            id={inputId("specialRequests")}
            rows={4}
            value={form.specialRequests}
            onChange={(e) => set("specialRequests", e.target.value)}
            placeholder="Allergies, celebrations, seating preferences…"
            className="input-noire resize-none"
          />
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-4">
        {submitError && (
          <p role="alert" className="max-w-md text-sm text-red-700 flex gap-2 items-start">
            <AlertCircle size={16} className="shrink-0 mt-0.5" /> {submitError}
          </p>
        )}
        <button type="submit" disabled={submitting} className="btn-gold w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed">
          {submitting ? (
            <>
              <span className="inline-block h-4 w-4 border-2 border-paper/40 border-t-paper rounded-full animate-spin" />
              Sending Request…
            </>
          ) : (
            <>
              <CalendarDays size={14} strokeWidth={1.75} />
              Request Reservation
            </>
          )}
        </button>
        <p className="text-xs text-stone text-center max-w-md">
          Requests are confirmed by our team — a submission does not
          guarantee a table until we confirm it with you.
        </p>
      </div>
    </form>
  );
}

// ---------------- Private dining & events form ----------------

interface EventFormState {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string;
  guests: string;
  budget: string;
  details: string;
}
type EventFormErrors = Partial<Record<keyof EventFormState, string>>;

const initialEventForm: EventFormState = {
  fullName: "",
  email: "",
  phone: "",
  eventType: "",
  preferredDate: "",
  guests: "",
  budget: "",
  details: "",
};

function EventInquiryForm() {
  const [form, setForm] = useState<EventFormState>(initialEventForm);
  const [errors, setErrors] = useState<EventFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedRemotely, setSavedRemotely] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const set = (key: keyof EventFormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): EventFormErrors => {
    const errs: EventFormErrors = {};
    if (form.fullName.trim().length < 2) errs.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      errs.email = "Please enter a valid email address.";
    if (!isValidPhone(form.phone))
      errs.phone = "Please enter a valid phone number for the selected country.";
    if (!form.eventType) errs.eventType = "Please choose an event type.";
    if (form.preferredDate && form.preferredDate < todayLocal())
      errs.preferredDate = "Please choose today or a future date.";
    if (!form.guests || Number(form.guests) < 1) errs.guests = "Please estimate your guest count.";
    else if (Number(form.guests) > 500) errs.guests = "For gatherings above 500, please call us directly.";
    else if (!/^\d+$/.test(form.guests)) errs.guests = "Please enter a whole number of guests.";
    if (form.details.trim().length < 20)
      errs.details = "Please describe your event in at least 20 characters.";
    return errs;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).some((k) => errs[k as keyof EventFormErrors])) return;

    setSubmitting(true);
    setSubmitError("");
    let saved = false;
    if (supabase) {
      try {
        const { error } = await supabase.from("event_inquiries").insert({
          full_name: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          event_type: form.eventType,
          preferred_date: form.preferredDate || null,
          guests: Number(form.guests),
          budget: form.budget || null,
          details: form.details.trim(),
        });
        if (error) throw error;
        saved = true;
      } catch {
        setSubmitError(SAVE_ERROR);
        setSubmitting(false);
        return;
      }
    }
    setSavedRemotely(saved);
    setSubmitting(false);
    setSubmitted(true);
  };

  const reset = () => {
    setForm(initialEventForm);
    setSubmitted(false);
    setSavedRemotely(false);
    setSubmitError("");
  };

  const inputId = (key: string) => `event-${key}`;
  const err = (key: keyof EventFormState) =>
    errors[key] ? (
      <p id={`${inputId(key)}-error`} role="alert" className="mt-2 text-xs text-red-700 flex items-center gap-1.5">
        <AlertCircle size={12} /> {errors[key]}
      </p>
    ) : null;

  if (submitted) {
    return (
      <div className="text-center py-10">
        <CheckCircle2 size={56} strokeWidth={1} className="mx-auto text-gold" />
        <h2 className="mt-6 font-serif text-3xl md:text-4xl text-ink">
          Thank You, {form.fullName.split(" ")[0]}.
        </h2>
        <div className="h-px w-16 bg-gold mx-auto mt-6" />
        <p className="mt-6 max-w-md mx-auto text-stone leading-relaxed text-sm">
          {savedRemotely
            ? `Your ${form.eventType.toLowerCase()} inquiry for ${form.guests} guests has been received. Our events manager will reply within two business days with availability and proposed menus.`
            : `Here is a summary of your ${form.eventType.toLowerCase()} inquiry for ${form.guests} guests.`}
        </p>
        <div className="mt-8 max-w-md mx-auto border border-line bg-paper px-8 py-8 text-left">
          <dl className="space-y-3 text-sm">
            {[
              ["Event", form.eventType],
              ["Guests", form.guests],
              ...(form.preferredDate ? [["Preferred Date", form.preferredDate] as const] : []),
              ...(form.budget ? [["Budget", form.budget] as const] : []),
              ["Email", form.email],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6">
                <dt className="text-stone uppercase text-[11px] tracking-[0.2em]">{k}</dt>
                <dd className="text-ink text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 pt-6 border-t border-line flex gap-3">
            <Info size={16} className="shrink-0 text-gold mt-0.5" />
            <p className="text-xs leading-relaxed text-stone">
              {savedRemotely
                ? "Your inquiry has been logged for our events team. This is a request only — dates are held exclusively once confirmed by contract."
                : "This site is running in demonstration mode: your inquiry was captured locally and has not been sent to the restaurant."}
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={reset} className="btn-outline">New Inquiry</button>
          <a href={`mailto:${restaurant.email}`} className="btn-primary">Email Events Team</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={inputId("fullName")} className="label-noire">Full Name</label>
          <input
            id={inputId("fullName")}
            type="text"
            value={form.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            placeholder="Jane Doe"
            autoComplete="name"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? `${inputId("fullName")}-error` : undefined}
            className="input-noire"
          />
          {err("fullName")}
        </div>
        <div>
          <label htmlFor={inputId("email")} className="label-noire">Email Address</label>
          <input
            id={inputId("email")}
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="jane@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${inputId("email")}-error` : undefined}
            className="input-noire"
          />
          {err("email")}
        </div>
        <div>
          <label htmlFor={inputId("phone")} className="label-noire">Phone Number</label>
          <PhoneInput
            id={inputId("phone")}
            value={form.phone}
            onChange={(v) => set("phone", v)}
            invalid={!!errors.phone}
            describedBy={errors.phone ? `${inputId("phone")}-error` : undefined}
          />
          {err("phone")}
        </div>
        <div>
          <label htmlFor={inputId("eventType")} className="label-noire">Event Type</label>
          <Select
            id={inputId("eventType")}
            value={form.eventType}
            onChange={(v) => set("eventType", v)}
            placeholder="Select an event type"
            options={EVENT_TYPES.map((t) => ({ value: t, label: t }))}
            invalid={!!errors.eventType}
            describedBy={errors.eventType ? `${inputId("eventType")}-error` : undefined}
          />
          {err("eventType")}
        </div>
        <div>
          <label htmlFor={inputId("preferredDate")} className="label-noire">
            Preferred Date <span className="normal-case tracking-normal text-stone/60">(optional)</span>
          </label>
          <DatePicker
            id={inputId("preferredDate")}
            value={form.preferredDate}
            min={todayLocal()}
            onChange={(v) => set("preferredDate", v)}
            invalid={!!errors.preferredDate}
            describedBy={errors.preferredDate ? `${inputId("preferredDate")}-error` : undefined}
          />
          {err("preferredDate")}
          <p className="mt-2 text-xs text-stone">Leave blank if your date is flexible.</p>
        </div>
        <div>
          <label htmlFor={inputId("guests")} className="label-noire">Estimated Guests</label>
          <input
            id={inputId("guests")}
            type="number"
            min={1}
            max={500}
            value={form.guests}
            onChange={(e) => set("guests", e.target.value)}
            placeholder="e.g. 30"
            aria-invalid={!!errors.guests}
            aria-describedby={errors.guests ? `${inputId("guests")}-error` : undefined}
            className="input-noire"
          />
          {err("guests")}
        </div>
        <div>
          <label htmlFor={inputId("budget")} className="label-noire">
            Budget per Guest <span className="normal-case tracking-normal text-stone/60">(optional)</span>
          </label>
          <Select
            id={inputId("budget")}
            value={form.budget}
            onChange={(v) => set("budget", v)}
            placeholder="Select a range"
            options={BUDGET_BANDS.map((b) => ({ value: b, label: b }))}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={inputId("details")} className="label-noire">Tell Us About Your Event</label>
          <textarea
            id={inputId("details")}
            rows={5}
            value={form.details}
            onChange={(e) => set("details", e.target.value)}
            placeholder="Occasion, preferred format (seated or reception), dietary needs, AV requirements, timing…"
            aria-invalid={!!errors.details}
            aria-describedby={errors.details ? `${inputId("details")}-error` : undefined}
            className="input-noire resize-none"
          />
          {err("details")}
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-4">
        {submitError && (
          <p role="alert" className="max-w-md text-sm text-red-700 flex gap-2 items-start">
            <AlertCircle size={16} className="shrink-0 mt-0.5" /> {submitError}
          </p>
        )}
        <button type="submit" disabled={submitting} className="btn-gold w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed">
          {submitting ? (
            <>
              <span className="inline-block h-4 w-4 border-2 border-paper/40 border-t-paper rounded-full animate-spin" />
              Sending Inquiry…
            </>
          ) : (
            <>
              <Wine size={14} strokeWidth={1.75} />
              Send Event Inquiry
            </>
          )}
        </button>
        <p className="text-xs text-stone text-center max-w-md">
          Our events manager reviews every inquiry personally and replies within
          two business days. Dates are held exclusively once confirmed by contract.
        </p>
      </div>
    </form>
  );
}

// ---------------- Page ----------------

type Tab = "table" | "events";

export default function Reservations() {
  useSeo({
    title: "Reservations",
    description:
      "Request a table at NOIRÉ or inquire about private dining, group bookings and full restaurant buyouts. We confirm every request personally.",
    image: images.reservation,
  });
  const sectionRef = useReveal<HTMLDivElement>();
  const [tab, setTab] = useState<Tab>("table");

  return (
    <div ref={sectionRef}>
      {/* Header */}
      <section className="relative pt-40 pb-16 md:pt-48 md:pb-20 bg-charcoal text-cream overflow-hidden">
        <img
          src={images.reservation}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="container-noire relative z-10 text-center">
          <p className="eyebrow mb-4">Reservations & Events</p>
          <h1 className="font-serif text-4xl md:text-6xl">Your Table Awaits.</h1>
          <p className="mt-5 max-w-xl mx-auto text-cream/70">
            Reserve an evening à la carte, or let our events team craft a private
            celebration for your group.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-noire max-w-3xl">
          {/* Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-12 reveal" role="tablist" aria-label="Booking type">
            <button
              id="table-tab"
              role="tab"
              aria-selected={tab === "table"}
              onClick={() => setTab("table")}
              className={`flex items-center justify-center gap-3 px-6 py-4 border text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                tab === "table"
                  ? "bg-ink text-cream border-ink"
                  : "border-line text-stone hover:border-gold hover:text-gold"
              }`}
            >
              <CalendarDays size={15} strokeWidth={1.75} />
              Table Reservation
            </button>
            <button
              id="events-tab"
              role="tab"
              aria-selected={tab === "events"}
              onClick={() => setTab("events")}
              className={`flex items-center justify-center gap-3 px-6 py-4 border text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                tab === "events"
                  ? "bg-ink text-cream border-ink"
                  : "border-line text-stone hover:border-gold hover:text-gold"
              }`}
            >
              <Users size={15} strokeWidth={1.75} />
              Private Dining & Events
            </button>
          </div>

          {tab === "events" && (
            <div className="mb-10 border border-gold/30 bg-paper px-6 py-5 text-sm leading-relaxed text-stone">
              <span className="font-medium text-ink">Private dining at NOIRÉ — </span>
              our salon seats up to 24 for seated dinners, receptions accommodate
              60, and full buyouts welcome 90 guests. Every event includes a
              bespoke menu designed with our executive chef.
            </div>
          )}

          <div key={tab}>
            {tab === "table" ? <TableReservationForm /> : <EventInquiryForm />}
          </div>
        </div>
      </section>
    </div>
  );
}
