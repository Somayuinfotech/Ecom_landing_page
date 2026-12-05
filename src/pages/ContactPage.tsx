import React, { useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  Clock,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Breadcrumbs } from "../components/page/Breadcrumbs";
import { ConsentField, SubmitError, BUSINESS_TYPE_OPTIONS } from "../components/page/Form";
import { RiseAccent, RiseWords, riseDelay } from "../components/motion/RiseText";
import { Magnetic } from "../components/motion/Magnetic";
import { SpinBadge } from "../components/ui/SpinBadge";
import { CONTACT } from "../seo/site";
import { submitLead } from "../utils/submitLead";
import { track } from "../utils/analytics";
import { cn } from "../utils/cn";

const ENQUIRY_TYPES = ["The platform", "Integrations", "Onboarding", "A specific workflow", "Something else"];

/** How each option reads inside the sentence. The submitted value stays the plain option. */
const BUSINESS_PHRASE: Record<string, string> = {
  Retailer: "retail jeweller",
  Wholesaler: "jewellery wholesaler",
  Manufacturer: "jewellery manufacturer",
  Other: "different kind of business",
};

type Status = "idle" | "sending" | "sent" | "error";

interface FormFields {
  name: string;
  business: string;
  businessType: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormFields | "consent", string>>;
type TouchedFields = Partial<Record<keyof FormFields | "consent", boolean>>;

/** Width that fits `chars` letters of the italic serif, plus room for padding (and a chevron). */
const fit = (chars: number, extra = "0.6rem") => `calc(${(chars * 0.47).toFixed(2)}em + ${extra})`;

/** An input that sits inside the sentence and grows with what is typed, with error directly below. */
const Blank: React.FC<
  React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    suffix?: string;
    error?: string;
    touched?: boolean;
  }
> = ({ label, id, placeholder = "", value, suffix, error, touched, ...props }) => {
  const hasError = Boolean(touched && error);

  return (
    <span className="relative inline-flex flex-col align-top mx-1 mb-1">
      <span className="inline-flex items-baseline whitespace-nowrap">
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
        <input
          id={id}
          placeholder={placeholder}
          value={value}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
          style={{ width: fit(Math.max(placeholder.length, String(value ?? "").length)) }}
          className={cn(
            "bg-transparent border-b-2 outline-none px-1 italic placeholder:italic transition-all duration-200 min-w-0 max-w-full align-baseline",
            hasError
              ? "border-rose-500 text-rose-700 bg-rose-50/60 placeholder:text-rose-300 focus:border-rose-600 focus:ring-1 focus:ring-rose-400/40 rounded-t-sm"
              : "border-[#E2CFAF] focus:border-[#B8741A] text-[#B8741A] placeholder:text-[#C9B697]"
          )}
          {...props}
        />
        {suffix && <span className="not-italic text-[#16130F]">{suffix}</span>}
      </span>
      {hasError && (
        <span
          id={`${id}-error`}
          role="alert"
          className="text-[11.5px] font-sans font-medium text-rose-600 not-italic tracking-normal leading-tight mt-1 whitespace-normal max-w-[240px]"
        >
          {error}
        </span>
      )}
    </span>
  );
};

/** A select that sits inside the sentence, showing a readable phrase for each option, with error directly below. */
const BlankSelect: React.FC<{
  id: string;
  label: string;
  value: string;
  options: string[];
  phrase: (o: string) => string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  suffix?: string;
  placeholder?: string;
  error?: string;
  touched?: boolean;
}> = ({
  id,
  label,
  value,
  options,
  phrase,
  onChange,
  onBlur,
  suffix,
  placeholder,
  error,
  touched,
}) => {
  const hasError = Boolean(touched && error);

  return (
    <span className="relative inline-flex flex-col align-top mx-1 mb-1">
      <span className="inline-flex items-baseline whitespace-nowrap">
        <span className="relative inline-block">
          <label htmlFor={id} className="sr-only">
            {label}
          </label>
          <select
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${id}-error` : undefined}
            style={{ width: fit((value ? phrase(value) : placeholder ?? "").length, "1.8rem") }}
            className={cn(
              "bg-transparent border-b-2 outline-none px-1 italic appearance-none cursor-pointer pr-7 transition-all duration-200 align-baseline",
              hasError
                ? "border-rose-500 text-rose-700 bg-rose-50/60 focus:border-rose-600 focus:ring-1 focus:ring-rose-400/40 rounded-t-sm"
                : "border-[#E2CFAF] focus:border-[#B8741A] text-[#B8741A]",
              !value && (hasError ? "text-rose-400" : "text-[#C9B697]")
            )}
          >
            {placeholder && (
              <option value="" disabled hidden>
                {placeholder}
              </option>
            )}
            {options.map((o) => (
              <option key={o} value={o} className="not-italic text-[#16130F] text-base font-sans">
                {phrase(o)}
              </option>
            ))}
          </select>
          <ChevronDown
            className={cn(
              "absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none transition-colors",
              hasError ? "text-rose-500" : "text-[#B8741A]"
            )}
          />
        </span>
        {suffix && <span className="not-italic text-[#16130F]">{suffix}</span>}
      </span>
      {hasError && (
        <span
          id={`${id}-error`}
          role="alert"
          className="text-[11.5px] font-sans font-medium text-rose-600 not-italic tracking-normal leading-tight mt-1 whitespace-normal max-w-[240px]"
        >
          {error}
        </span>
      )}
    </span>
  );
};

export const ContactPage: React.FC = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [consent, setConsent] = useState(false);
  const started = useRef(false);

  const onFormFocus = () => {
    if (started.current) return;
    started.current = true;
    track("contact_form_start");
  };

  const [form, setForm] = useState<FormFields>({
    name: "",
    business: "",
    businessType: "",
    email: "",
    phone: "",
    enquiryType: ENQUIRY_TYPES[0],
    message: "",
  });

  const [touched, setTouched] = useState<TouchedFields>({});

  const validate = (f: FormFields, isConsent: boolean): FormErrors => {
    const errs: FormErrors = {};

    const trimmedName = f.name.trim();
    if (!trimmedName) {
      errs.name = "Please enter your name";
    } else if (trimmedName.length < 2) {
      errs.name = "Name must be at least 2 characters";
    }

    const trimmedBiz = f.business.trim();
    if (!trimmedBiz) {
      errs.business = "Please enter your business name";
    } else if (trimmedBiz.length < 2) {
      errs.business = "Business name must be at least 2 characters";
    }

    if (!f.businessType) {
      errs.businessType = "Please select your business type";
    }

    const trimmedEmail = f.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!trimmedEmail) {
      errs.email = "Please enter your email address";
    } else if (!emailRegex.test(trimmedEmail)) {
      errs.email = "Please enter a valid email address";
    }

    // Phone validation: optional, but if entered must be exactly 10 digits
    if (f.phone.trim()) {
      if (f.phone.length !== 10) {
        errs.phone = "Phone number must be exactly 10 digits";
      }
    }

    const trimmedMsg = f.message.trim();
    if (!trimmedMsg) {
      errs.message = "Please write a few lines about what you are trying to achieve";
    } else if (trimmedMsg.length < 10) {
      errs.message = "Please enter at least 10 characters";
    }

    if (!isConsent) {
      errs.consent = "Please agree to the privacy statement";
    }

    return errs;
  };

  const errors = validate(form, consent);

  const touch = (field: keyof FormFields | "consent") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const set =
    (k: keyof FormFields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (status === "error") setStatus("idle");
      setForm((f) => ({ ...f, [k]: e.target.value }));
    };

  /** Handles strictly 10-digit phone number input. */
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (status === "error") setStatus("idle");
    let digits = e.target.value.replace(/\D/g, "");
    // If pasted with country code +91
    if (digits.length === 12 && digits.startsWith("91")) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.startsWith("0")) {
      digits = digits.slice(1);
    }
    // Hard cap at exactly 10 digits
    const phone = digits.slice(0, 10);
    setForm((f) => ({ ...f, phone }));
  };

  // Share of the required answers filled in, shown as a gold line above the form.
  const requiredCount =
    [form.name, form.business, form.businessType, form.email, form.message].filter((v) =>
      v.trim()
    ).length + (consent ? 1 : 0);
  const progress = requiredCount / 6;

  const fieldIdMap: Record<keyof FormFields | "consent", string> = {
    name: "c-name",
    business: "c-business",
    businessType: "c-type",
    email: "c-email",
    phone: "c-phone",
    enquiryType: "c-enquiry",
    message: "c-message",
    consent: "c-consent",
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all as touched on submit attempt so errors show under each invalid field
    const allTouched: TouchedFields = {
      name: true,
      business: true,
      businessType: true,
      email: true,
      phone: true,
      message: true,
      consent: true,
    };
    setTouched(allTouched);

    const currentErrors = validate(form, consent);
    const errorKeys = Object.keys(currentErrors) as (keyof FormFields | "consent")[];

    if (errorKeys.length > 0) {
      const firstFieldId = fieldIdMap[errorKeys[0]];
      const el = document.getElementById(firstFieldId);
      if (el) {
        el.focus();
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (status === "sending") return;
    setStatus("sending");
    try {
      await submitLead("contact", { ...form, consent });
      setStatus("sent");
      track("contact_form_success", { business_type: form.businessType });
    } catch {
      setStatus("error");
    }
  };

  const details = [
    CONTACT.email && {
      Icon: Mail,
      label: "Email",
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    CONTACT.phone && {
      Icon: Phone,
      label: "Phone",
      value: CONTACT.phone,
      href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    },
    CONTACT.whatsapp && {
      Icon: MessageCircle,
      label: "WhatsApp",
      value: CONTACT.whatsapp,
      href: `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`,
    },
    CONTACT.address && { Icon: MapPin, label: "Office", value: CONTACT.address },
    CONTACT.hours && { Icon: Clock, label: "Hours", value: CONTACT.hours },
  ].filter(Boolean) as {
    Icon: typeof Mail;
    label: string;
    value: string;
    href?: string;
  }[];

  const shortcuts = [
    {
      Icon: CalendarCheck,
      title: "Book a demo",
      text: "A walkthrough focused on your business.",
      to: "/book-a-demo",
    },
    {
      Icon: HelpCircle,
      title: "Browse FAQs",
      text: "Quick answers to common questions.",
      to: "/faqs",
    },
  ];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[100svh] bg-[#FBF7F1]">
      {/* Left: dark, sticky introduction */}
      <div className="lg:col-span-5 relative bg-[#16130F] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -left-32 -bottom-32 w-[480px] h-[480px] rounded-full bg-[#C99A4E]/20 blur-[110px] animate-pulse motion-reduce:animate-none"
        />
        <div className="relative lg:sticky lg:top-0 lg:min-h-[100svh] flex flex-col px-4 sm:px-10 lg:px-12 xl:px-16 pt-28 sm:pt-32 pb-12">
          <Breadcrumbs tone="dark" />
          <span
            className="animate-rise mt-8 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F0C878]"
            style={riseDelay(0)}
          >
            Get In Touch
          </span>
          <h1 className="font-serif text-[clamp(2.4rem,4.5vw,4.25rem)] leading-[1.08] font-medium tracking-tight mt-4">
            <RiseWords text="Let's build your jewellery business online." start={1} />{" "}
            <RiseAccent text="Together." start={8} />
          </h1>
          <p
            className="animate-rise text-[15px] sm:text-[16px] text-white/70 leading-relaxed mt-6 max-w-md"
            style={riseDelay(0.45)}
          >
            Have a question about the platform, migration, or pricing? Tell us about your business
            and we'll route your enquiry to the right specialist.
          </p>

          {/* Details list */}
          {details.length > 0 && (
            <dl className="mt-10 sm:mt-12 space-y-4 text-[14px]">
              {details.map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-3.5">
                  <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#F0C878]">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <dt className="sr-only">{label}</dt>
                    <dd className="truncate">
                      {href ? (
                        <a
                          href={href}
                          className="text-white/90 hover:text-[#F0C878] transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="text-white/80">{value}</span>
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          )}

          {/* Alternative routes */}
          <ul className="mt-12 pt-8 border-t border-white/10 space-y-3">
            {shortcuts.map(({ Icon, title, text, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#F0C878] shrink-0 transition-transform group-hover:scale-105">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-xl transition-colors group-hover:text-[#F0C878]">
                      {title}
                    </span>
                    <span className="block text-[13px] text-white/50">{text}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-white/40 transition-all duration-300 group-hover:text-[#F0C878] group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
          <SpinBadge
            dark
            className="hidden lg:block absolute right-10 top-28 w-28 h-28 sm:w-28 sm:h-28"
          />
        </div>
      </div>

      {/* Right: the form, written as a sentence */}
      <div className="lg:col-span-7 relative px-4 sm:px-10 lg:px-14 xl:px-20 pt-14 lg:pt-36 pb-20 lg:pb-24">
        <AnimatePresence mode="wait">
          {status !== "sent" ? (
            <motion.form
              key="form"
              noValidate
              onSubmit={onSubmit}
              onFocus={onFormFocus}
              exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
              transition={{ duration: 0.4 }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-4">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A6A3E] shrink-0">
                  Send us a message
                </h2>
                <span
                  className="relative flex-1 h-px bg-[#E6D8C3] overflow-hidden"
                  aria-hidden="true"
                >
                  <motion.span
                    className="absolute inset-y-0 left-0 w-full bg-[#B8741A] origin-left"
                    animate={{ scaleX: progress }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  />
                </span>
              </div>

              {/* Sentence-style Form Body */}
              <div className="font-serif text-[clamp(1.45rem,2.5vw,2.25rem)] leading-[1.9] text-[#16130F] tracking-tight mt-8">
                Hello, my name is{" "}
                <Blank
                  id="c-name"
                  label="Name"
                  autoComplete="name"
                  placeholder="your name"
                  value={form.name}
                  onChange={set("name")}
                  onBlur={() => touch("name")}
                  error={errors.name}
                  touched={touched.name}
                />{" "}
                and I run{" "}
                <Blank
                  id="c-business"
                  label="Business name"
                  autoComplete="organization"
                  placeholder="business name"
                  value={form.business}
                  onChange={set("business")}
                  onBlur={() => touch("business")}
                  error={errors.business}
                  touched={touched.business}
                />{" "}
                - we are a{" "}
                <BlankSelect
                  id="c-type"
                  label="Business type"
                  value={form.businessType}
                  placeholder="type of business"
                  options={BUSINESS_TYPE_OPTIONS}
                  phrase={(o) => BUSINESS_PHRASE[o] ?? o.toLowerCase()}
                  onChange={(v) => {
                    setForm((f) => ({ ...f, businessType: v }));
                    touch("businessType");
                  }}
                  onBlur={() => touch("businessType")}
                  error={errors.businessType}
                  touched={touched.businessType}
                  suffix="."
                />{" "}
                You can reach me at{" "}
                <Blank
                  id="c-email"
                  label="Email"
                  type="email"
                  autoComplete="email"
                  placeholder="email address"
                  value={form.email}
                  onChange={set("email")}
                  onBlur={() => touch("email")}
                  error={errors.email}
                  touched={touched.email}
                />{" "}
                or{" "}
                <Blank
                  id="c-phone"
                  label="Phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  autoComplete="tel"
                  placeholder="10-digit phone"
                  value={form.phone}
                  onChange={handlePhoneChange}
                  onBlur={() => touch("phone")}
                  error={errors.phone}
                  touched={touched.phone}
                  suffix="."
                />{" "}
                I would like to talk about{" "}
                <BlankSelect
                  id="c-enquiry"
                  label="Enquiry type"
                  value={form.enquiryType}
                  options={ENQUIRY_TYPES}
                  phrase={(o) =>
                    o === "A specific workflow"
                      ? "a specific workflow"
                      : o.charAt(0).toLowerCase() + o.slice(1)
                  }
                  onChange={(v) => setForm((f) => ({ ...f, enquiryType: v }))}
                  suffix="."
                />
              </div>

              {/* Message field */}
              <div className="mt-10">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="c-message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8A6A3E]"
                  >
                    What are you trying to achieve?{" "}
                    <span className="text-rose-500">*</span>
                  </label>
                  {form.message.length > 0 && (
                    <span
                      className={cn(
                        "text-[12px] font-sans font-medium transition-colors",
                        form.message.trim().length < 10
                          ? "text-amber-600"
                          : "text-emerald-600"
                      )}
                    >
                      {form.message.trim().length} chars (min 10)
                    </span>
                  )}
                </div>

                <textarea
                  id="c-message"
                  rows={4}
                  value={form.message}
                  onChange={set("message")}
                  onBlur={() => touch("message")}
                  aria-invalid={Boolean(touched.message && errors.message)}
                  placeholder="A few lines about your collections, catalogue or goals…"
                  className={cn(
                    "mt-3 w-full bg-transparent border-b-2 outline-none py-2 font-serif text-xl placeholder:italic resize-none transition-all duration-200",
                    touched.message && errors.message
                      ? "border-rose-500 text-rose-800 bg-rose-50/40 placeholder:text-rose-300"
                      : "border-[#E2CFAF] focus:border-[#B8741A] text-[#16130F] placeholder:text-[#C9B697]"
                  )}
                />
                {touched.message && errors.message && (
                  <p
                    id="c-message-error"
                    className="mt-2 text-[12.5px] font-sans text-rose-600 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Consent checkbox */}
              <div
                className={cn(
                  "mt-8 p-3.5 -mx-3.5 rounded-2xl transition-all duration-200",
                  touched.consent && errors.consent
                    ? "bg-rose-50/70 ring-1 ring-rose-300"
                    : ""
                )}
              >
                <ConsentField
                  id="c-consent"
                  checked={consent}
                  onChange={(val) => {
                    setConsent(val);
                    if (status === "error") setStatus("idle");
                    if (touched.consent) touch("consent");
                  }}
                />
                {touched.consent && errors.consent && (
                  <p className="mt-2 text-[12.5px] font-sans text-rose-600 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.consent}
                  </p>
                )}
              </div>

              {status === "error" && <SubmitError />}

              {/* Send Button & Note */}
              <div className="mt-10 flex items-center gap-6">
                <Magnetic>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group relative w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#16130F] text-[#F0C878] flex flex-col items-center justify-center gap-1 shadow-[0_25px_50px_-20px_rgba(22,19,15,0.7)] overflow-hidden cursor-pointer disabled:cursor-wait"
                  >
                    <span className="absolute inset-0 rounded-full bg-[#F0C878] scale-0 transition-transform duration-500 ease-out group-hover:scale-100" />
                    <span className="relative font-serif text-xl transition-colors duration-300 group-hover:text-[#16130F]">
                      {status === "sending"
                        ? "Sending…"
                        : status === "error"
                        ? "Try again"
                        : "Send"}
                    </span>
                    <ArrowRight className="relative w-5 h-5 transition-all duration-300 group-hover:text-[#16130F] group-hover:translate-x-1" />
                  </button>
                </Magnetic>
                <p className="text-[13px] text-slate-500 max-w-[16rem]">
                  We will reply to the email you share above.
                </p>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="sent"
              role="status"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <svg viewBox="0 0 80 80" className="w-20 h-20" aria-hidden="true">
                <motion.circle
                  cx="40"
                  cy="40"
                  r="37"
                  fill="none"
                  stroke="#B8741A"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8 }}
                />
                <motion.path
                  d="M25 41 L36 52 L56 30"
                  fill="none"
                  stroke="#B8741A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                />
              </svg>
              <h2 className="font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05] tracking-tight text-[#16130F] mt-8">
                Thank you,{" "}
                <span className="italic text-[#B8741A]">
                  {form.name.split(" ")[0]}.
                </span>
              </h2>
              <p className="text-[16px] text-slate-600 leading-relaxed mt-5">
                Your message has been received. We will route your enquiry to the appropriate
                team and reply to{" "}
                <span className="font-medium text-[#16130F]">{form.email}</span>.
              </p>
              <div className="flex flex-wrap gap-6 mt-10 text-[14px] font-medium">
                <Link
                  to="/showcase"
                  className="group inline-flex items-center gap-2 text-[#16130F] hover:text-[#B8741A]"
                >
                  Browse the showcase{" "}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/faqs"
                  className="group inline-flex items-center gap-2 text-[#16130F] hover:text-[#B8741A]"
                >
                  Read the FAQs{" "}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
