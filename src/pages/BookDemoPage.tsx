import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { CalendarCheck, Check, ClipboardList, MailCheck, MonitorPlay } from "lucide-react";
import { Breadcrumbs } from "../components/page/Breadcrumbs";
import {
  Field,
  Select,
  ConsentField,
  SubmitError,
  BUSINESS_TYPE_OPTIONS,
  getInputCls,
} from "../components/page/Form";
import { Reveal } from "../components/motion/Reveal";
import { Badge } from "../components/ui/Badge";
import { submitLead } from "../utils/submitLead";
import { track } from "../utils/analytics";

const PRIMARY_GOALS = ["Showcase collections", "Enquiries", "Ecommerce", "B2B catalogue", "Upgrade website"];

/** ?type=retail|wholesale|manufacturer (from solution pages) preselects the business type. */
const TYPE_PARAM: Record<string, string> = { retail: "Retailer", wholesale: "Wholesaler", manufacturer: "Manufacturer" };

const NEXT = [
  { Icon: ClipboardList, title: "Tell us about your business", text: "Your business type and goals help us prepare." },
  { Icon: MailCheck, title: "Receive an acknowledgement", text: "We confirm we have your request and get in touch to arrange a time." },
  { Icon: MonitorPlay, title: "A focused walkthrough", text: "We focus on the workflows and capabilities most relevant to you." },
];

type Status = "idle" | "sending" | "sent" | "error";

interface FormFields {
  businessType: string;
  goal: string;
  name: string;
  business: string;
  email: string;
  phone: string;
  website: string;
}

type FormErrors = Partial<Record<keyof FormFields | "consent", string>>;
type TouchedFields = Partial<Record<keyof FormFields | "consent", boolean>>;

export const BookDemoPage: React.FC = () => {
  const [params] = useSearchParams();
  const [status, setStatus] = useState<Status>("idle");
  const [consent, setConsent] = useState(false);
  const started = useRef(false);

  const onFormFocus = () => {
    if (started.current) return;
    started.current = true;
    track("demo_form_start");
  };

  const [form, setForm] = useState<FormFields>({
    businessType: BUSINESS_TYPE_OPTIONS[0],
    goal: PRIMARY_GOALS[0],
    name: "",
    business: "",
    email: "",
    phone: "",
    website: "",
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
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      if (status === "error") setStatus("idle");
      setForm((f) => ({ ...f, [k]: e.target.value }));
    };

  /** Handles strictly 10-digit phone number input. */
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (status === "error") setStatus("idle");
    let digits = e.target.value.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.startsWith("0")) {
      digits = digits.slice(1);
    }
    const phone = digits.slice(0, 10);
    setForm((f) => ({ ...f, phone }));
  };

  const fieldIdMap: Record<keyof FormFields | "consent", string> = {
    name: "demo-name",
    business: "demo-business",
    email: "demo-email",
    phone: "demo-phone",
    website: "demo-website",
    businessType: "demo-type",
    goal: "demo-goal",
    consent: "demo-consent",
  };

  // Applied after mount so the prerendered HTML and the first client render match.
  useEffect(() => {
    const type = TYPE_PARAM[params.get("type") ?? ""];
    if (type) setForm((f) => ({ ...f, businessType: type }));
  }, [params]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all as touched on submit attempt
    const allTouched: TouchedFields = {
      name: true,
      business: true,
      email: true,
      phone: true,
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
      await submitLead("book-a-demo", { ...form, consent });
      setStatus("sent");
      track("demo_form_success", { business_type: form.businessType });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-24 bg-gradient-to-br from-[#FCFCFD] via-[#FAF7F3] to-[#F3EAE0]">
      <div className="absolute -left-40 top-10 w-[480px] h-[480px] bg-[#EEF1F8]/80 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-[520px] h-[400px] bg-[#E9E3FA]/60 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: pitch */}
          <div className="lg:col-span-5">
            <Reveal direction="down">
              <Breadcrumbs />
            </Reveal>
            <Reveal direction="down" delay={0.05} className="mt-6">
              <Badge variant="hero">Personalised demo</Badge>
            </Reveal>
            <Reveal direction="up" delay={0.1}>
              <h1 className="font-serif text-[2.1rem] sm:text-5xl font-medium text-[#0F172A] tracking-tight leading-[1.12] mt-5">
                Let Us Show You What Aristocarat Could Look Like for Your Business.
              </h1>
              <p className="text-[15px] sm:text-base text-slate-500 leading-relaxed mt-5">
                Tell us a little about your jewellery business and your goals. We will focus the walkthrough on the workflows and capabilities most relevant to you.
              </p>
            </Reveal>

            <ol className="mt-9 space-y-5">
              {NEXT.map(({ Icon, title, text }, i) => (
                <li key={title}>
                  <Reveal direction="up" delay={0.15 + i * 0.06} className="flex gap-4">
                    <span className="w-11 h-11 rounded-xl bg-white shadow-[0_4px_14px_rgba(15,23,42,0.06)] text-[#B8741A] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span>
                      <span className="block text-[15px] font-semibold text-slate-900">{title}</span>
                      <span className="block text-[14px] text-slate-500 mt-0.5 leading-relaxed">{text}</span>
                    </span>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal direction="up" delay={0.35}>
              <p className="text-[13px] text-slate-500 mt-9">
                Prefer to explore on your own?{" "}
                <Link to="/showcase" className="font-medium text-slate-900 underline underline-offset-2 hover:text-[#B8741A]">
                  Visit the showcase
                </Link>
                .
              </p>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal direction="up" delay={0.15} className="lg:col-span-7">
            <div className="rounded-[1.75rem] bg-white p-6 sm:p-9 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5">
              {status !== "sent" ? (
                <form noValidate onSubmit={onSubmit} onFocus={onFormFocus}>
                  <h2 className="font-serif text-2xl font-medium text-slate-900">Request your demo</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">
                    <Field id="demo-type" label="I am">
                      <Select id="demo-type" value={form.businessType} onChange={set("businessType")} options={BUSINESS_TYPE_OPTIONS} />
                    </Field>
                    <Field id="demo-goal" label="Primary goal">
                      <Select id="demo-goal" value={form.goal} onChange={set("goal")} options={PRIMARY_GOALS} />
                    </Field>
                    <Field id="demo-name" label="Name" error={touched.name ? errors.name : undefined}>
                      <input
                        id="demo-name"
                        autoComplete="name"
                        value={form.name}
                        onChange={set("name")}
                        onBlur={() => touch("name")}
                        className={getInputCls(Boolean(touched.name && errors.name))}
                      />
                    </Field>
                    <Field id="demo-business" label="Business name" error={touched.business ? errors.business : undefined}>
                      <input
                        id="demo-business"
                        autoComplete="organization"
                        value={form.business}
                        onChange={set("business")}
                        onBlur={() => touch("business")}
                        className={getInputCls(Boolean(touched.business && errors.business))}
                      />
                    </Field>
                    <Field id="demo-email" label="Business email" error={touched.email ? errors.email : undefined}>
                      <input
                        id="demo-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={set("email")}
                        onBlur={() => touch("email")}
                        className={getInputCls(Boolean(touched.email && errors.email))}
                      />
                    </Field>
                    <Field id="demo-phone" label="Phone / WhatsApp" error={touched.phone ? errors.phone : undefined}>
                      <input
                        id="demo-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        autoComplete="tel"
                        placeholder="10-digit mobile number"
                        value={form.phone}
                        onChange={handlePhoneChange}
                        onBlur={() => touch("phone")}
                        className={getInputCls(Boolean(touched.phone && errors.phone))}
                      />
                    </Field>
                    {/* <Field id="demo-website" label="Current website" className="sm:col-span-2">
                      <input
                        id="demo-website"
                        type="text"
                        inputMode="url"
                        autoComplete="url"
                        placeholder="yourwebsite.com"
                        value={form.website}
                        onChange={set("website")}
                        className={getInputCls()}
                      />
                    </Field> */}
                  </div>

                  <div className="mt-6">
                    <ConsentField
                      id="demo-consent"
                      checked={consent}
                      error={touched.consent ? errors.consent : undefined}
                      onChange={(val) => {
                        setConsent(val);
                        if (status === "error") setStatus("idle");
                        if (touched.consent) touch("consent");
                      }}
                    />
                  </div>
                  {status === "error" && <SubmitError />}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="mt-7 w-full h-12 rounded-xl bg-[#0F172A] text-white text-[15px] font-medium hover:bg-slate-800 transition-colors cursor-pointer inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-wait"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    {status === "sending" ? "Sending…" : status === "error" ? "Try again" : "Request my demo"}
                  </button>
                </form>
              ) : (
                <div className="py-10 text-center" role="status">
                  <span className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <Check className="w-7 h-7" />
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 mt-6">Request received</h2>
                  <p className="text-[15px] text-slate-600 mt-3 max-w-md mx-auto leading-relaxed">
                    Thanks, {form.name.split(" ")[0]}. We have your demo request and will contact you at{" "}
                    <span className="font-medium text-slate-900">{form.email}</span> to arrange a time.
                  </p>
                  <Link to="/showcase" className="inline-flex mt-8 px-6 py-3 rounded-full bg-[#0F172A] text-white text-[13px] font-medium hover:bg-slate-800">
                    Explore the showcase meanwhile
                  </Link>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
