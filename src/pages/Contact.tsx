import { useState } from "react";
import { useSeo } from "@/hooks/useSeo";
import { useReveal } from "@/hooks/useReveal";
import { restaurant } from "@/config/restaurant";
import { images } from "@/data/images";
import { supabase } from "@/lib/supabase";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, AlertCircle, CheckCircle2 } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}
type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  useSeo({
    title: "Contact",
    description:
      "Find NOIRÉ — address, opening hours, phone and email, plus a contact form and WhatsApp for quick questions.",
    image: images.contact,
  });
  const sectionRef = useReveal<HTMLDivElement>();

  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedRemotely, setSavedRemotely] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      errs.email = "Please enter a valid email address.";
    if (!form.subject.trim()) errs.subject = "Please enter a subject.";
    if (form.message.trim().length < 10)
      errs.message = "Please write a message of at least 10 characters.";
    return errs;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).some((k) => errs[k as keyof FormErrors])) return;

    setSubmitting(true);
    setSubmitError("");
    let saved = false;
    if (supabase) {
      try {
        const { error } = await supabase.from("contact_messages").insert({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        });
        if (error) throw error;
        saved = true;
      } catch {
        setSubmitError(
          "We couldn't send your message just now. Please try again, or reach us by phone, email or WhatsApp."
        );
        setSubmitting(false);
        return;
      }
    }
    setSavedRemotely(saved);
    setSubmitting(false);
    setSubmitted(true);
  };

  const whatsappHref = `https://wa.me/${restaurant.whatsappNumber}?text=${encodeURIComponent(
    restaurant.whatsappMessage
  )}`;

  const inputId = (key: string) => `contact-${key}`;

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
          <p className="eyebrow mb-4">Contact</p>
          <h1 className="font-serif text-4xl md:text-6xl">Come Say Hello.</h1>
          <p className="mt-5 max-w-xl mx-auto text-cream/70">
            Questions, private events or press — we would love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-noire grid grid-cols-1 gap-12 lg:gap-14 lg:grid-cols-5">
          {/* Details */}
          <aside className="min-w-0 lg:col-span-2 space-y-10 reveal">
            <div>
              <h2 className="font-serif text-2xl text-ink mb-6">Details</h2>
              <ul className="space-y-6 text-sm">
                <li className="flex gap-4">
                  <MapPin size={18} className="shrink-0 text-gold" strokeWidth={1.5} />
                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.2em] text-stone mb-1">Address</span>
                    {restaurant.address.line1}, {restaurant.address.line2}<br />
                    {restaurant.address.city}, {restaurant.address.country}
                  </span>
                </li>
                <li className="flex gap-4">
                  <Phone size={18} className="shrink-0 text-gold" strokeWidth={1.5} />
                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.2em] text-stone mb-1">Phone</span>
                    <a href={`tel:${restaurant.phoneHref}`} className="inline-block py-2 -my-2 hover:text-gold transition-colors">
                      {restaurant.phone}
                    </a>
                  </span>
                </li>
                <li className="flex gap-4">
                  <Mail size={18} className="shrink-0 text-gold" strokeWidth={1.5} />
                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.2em] text-stone mb-1">Email</span>
                    <a href={`mailto:${restaurant.email}`} className="inline-block py-2 -my-2 hover:text-gold transition-colors [overflow-wrap:anywhere]">
                      {restaurant.email}
                    </a>
                  </span>
                </li>
                <li className="flex gap-4">
                  <Clock size={18} className="shrink-0 text-gold" strokeWidth={1.5} />
                  <span className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.2em] text-stone mb-1">Opening Hours</span>
                    {restaurant.hours.map((h) => (
                      <span key={h.days} className="block">
                        <span className="text-ink">{h.days}:</span>{" "}
                        <span className="text-stone">{h.time}</span>
                      </span>
                    ))}
                  </span>
                </li>
              </ul>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border border-line bg-paper p-5 group hover:border-gold transition-colors"
            >
              <span className="w-11 h-11 shrink-0 flex items-center justify-center bg-[#25D366]/10 text-[#128C4A]">
                <MessageCircle size={20} strokeWidth={1.5} />
              </span>
              <span>
                <span className="block text-sm font-medium text-ink">Chat on WhatsApp</span>
                <span className="block text-xs text-stone mt-0.5">
                  Quickest way to reach us during service hours
                </span>
              </span>
            </a>

            <div className="flex flex-wrap gap-3">
              {restaurant.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.2em] text-stone border border-line px-4 py-3.5 hover:border-gold hover:text-gold transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </aside>

          {/* Form */}
          <div className="min-w-0 lg:col-span-3 reveal">
            {submitted ? (
              <div className="border border-line bg-paper px-8 py-14 text-center h-full flex flex-col items-center justify-center">
                <CheckCircle2 size={52} strokeWidth={1} className="text-gold" />
                <h2 className="mt-6 font-serif text-3xl text-ink">Message Received.</h2>
                <div className="h-px w-16 bg-gold my-6" />
                <p className="text-sm text-stone max-w-sm leading-relaxed">
                  {savedRemotely
                    ? "Thank you for reaching out. We typically reply within one business day."
                    : "Thank you for reaching out. This site is running in demonstration mode, so your note was captured locally and not delivered — connect a mail service to activate it."}
                </p>
                <button
                  onClick={() => {
                    setForm(initialForm);
                    setSubmitted(false);
                    setSavedRemotely(false);
                  }}
                  className="mt-8 btn-outline"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor={inputId("name")} className="label-noire">Name</label>
                    <input
                      id={inputId("name")}
                      type="text"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      placeholder="Your name"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? `${inputId("name")}-error` : undefined}
                      className="input-noire"
                    />
                    {errors.name && (
                      <p id={`${inputId("name")}-error`} role="alert" className="mt-2 text-xs text-red-700 flex items-center gap-1.5">
                        <AlertCircle size={12} /> {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor={inputId("email")} className="label-noire">Email</label>
                    <input
                      id={inputId("email")}
                      type="email"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? `${inputId("email")}-error` : undefined}
                      className="input-noire"
                    />
                    {errors.email && (
                      <p id={`${inputId("email")}-error`} role="alert" className="mt-2 text-xs text-red-700 flex items-center gap-1.5">
                        <AlertCircle size={12} /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor={inputId("subject")} className="label-noire">Subject</label>
                  <input
                    id={inputId("subject")}
                    type="text"
                    value={form.subject}
                    onChange={(e) => set("subject", e.target.value)}
                    placeholder="What is this about?"
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? `${inputId("subject")}-error` : undefined}
                    className="input-noire"
                  />
                  {errors.subject && (
                    <p id={`${inputId("subject")}-error`} role="alert" className="mt-2 text-xs text-red-700 flex items-center gap-1.5">
                      <AlertCircle size={12} /> {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={inputId("message")} className="label-noire">Message</label>
                  <textarea
                    id={inputId("message")}
                    rows={6}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    placeholder="Tell us a little more…"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? `${inputId("message")}-error` : undefined}
                    className="input-noire resize-none"
                  />
                  {errors.message && (
                    <p id={`${inputId("message")}-error`} role="alert" className="mt-2 text-xs text-red-700 flex items-center gap-1.5">
                      <AlertCircle size={12} /> {errors.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p role="alert" className="text-sm text-red-700 flex gap-2 items-start">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" /> {submitError}
                  </p>
                )}
                <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed">
                  {submitting ? (
                    <>
                      <span className="inline-block h-4 w-4 border-2 border-cream/40 border-t-cream rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send size={14} strokeWidth={1.75} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="pb-24 md:pb-32">
        <div className="container-noire">
          <div className="border border-line">
            <iframe
              title={`Map showing ${restaurant.name}`}
              src={restaurant.mapEmbedUrl}
              className="w-full h-[360px] md:h-[440px] grayscale-[35%]"
              loading="lazy"
            />
          </div>
          <p className="mt-3 text-xs text-stone text-center">
            Map preview — replace with a live Google Maps embed in the configuration file.
          </p>
        </div>
      </section>
    </div>
  );
}
