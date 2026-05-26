import { useState } from "react";

const tracks = [
  { value: "license-prep", icon: "certificate", name: "License Prep", sub: "State exam curriculum" },
  { value: "continuing-ed", icon: "school", name: "Continuing Ed", sub: "CE credits" },
  { value: "bundle", icon: "package", name: "Bundle Tracks", sub: "Comprehensive training" },
  { value: "enterprise", icon: "building", name: "Enterprise", sub: "Corporate consultation" },
];

const channels = [
  { icon: "mail", title: "info@thepestacademy.com", sub: "Primary email — EN / ES", href: "mailto:info@thepestacademy.com" },
  { icon: "phone", title: "Hotline launching soon", sub: "Direct callback coming shortly" },
  { icon: "world", title: "thepestacademy.com", sub: "Cloud-based · fully responsive" },
];

const stepLabels = ["Your details", "Academic track", "Your message"];

function StepBar({ current }) {
  return (
    <div className="flex items-center w-full mb-8">
      {[1, 2, 3].map((n, i) => (
        <div key={n} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col sm:flex-row items-center gap-2 relative">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all duration-300 border
                ${n < current
                  ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                  : n === current
                  ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                  : "bg-white border-slate-200 text-slate-400"}`}
            >
              {n < current ? (
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : n}
            </div>
            <span className={`hidden sm:inline text-xs font-semibold tracking-tight transition-colors duration-300 ${n === current ? "text-slate-900" : "text-slate-400"}`}>
              {stepLabels[i]}
            </span>
          </div>
          {i < 2 && (
            <div className={`flex-1 h-0.5 mx-4 transition-colors duration-500 rounded-full ${n < current ? "bg-emerald-500" : "bg-slate-100"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function FieldInput({ label, id, type = "text", placeholder, value, onChange, error }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full bg-white border rounded-xl px-4 py-3 text-slate-800 text-sm placeholder-slate-400 focus:outline-none transition-all shadow-[0_2px_4px_rgba(0,0,0,0.01)]
          ${error 
            ? "border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-500/5" 
            : "border-slate-200 focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5"
          }`}
      />
      {error && <p className="text-xs text-red-500 font-medium pt-0.5">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", track: "", message: "", lang: "" });
  const [errors, setErrors] = useState({});

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate1 = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email address";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const validate2 = () => {
    if (!form.track) { setErrors({ track: "Please select an academic track" }); return false; }
    return true;
  };

  const validate3 = () => {
    if (!form.message.trim()) { setErrors({ message: "Please enter a brief message describing your goals" }); return false; }
    return true;
  };

  const next = () => {
    setErrors({});
    if (step === 1 && !validate1()) return;
    if (step === 2 && !validate2()) return;
    if (step === 3) { if (!validate3()) return; setSubmitted(true); return; }
    setStep((s) => s + 1);
  };

  const back = () => { setErrors({}); setStep((s) => s - 1); };

  const reset = () => {
    setSubmitted(false);
    setStep(1);
    setForm({ name: "", email: "", phone: "", track: "", message: "", lang: "" });
    setErrors({});
  };

  return (
    <section id="contact" className="bg-slate-100 text-slate-800 py-18 relative overflow-hidden font-sans">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Header Block */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-[0_2px_6px_rgba(0,0,0,0.01)] rounded-full px-3.5 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            Connect with our <span className="text-red-500">admissions</span> team
          </h2>
          <p className="text-slate-500 text-base leading-relaxed font-normal max-w-xl">
            Ready to enroll or clear upcoming licensing targets? Our bilingual support staff responds within one business day.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column: Communication Grid Channels */}
          <div className="md:col-span-4 space-y-4">
            {channels.map((ch) => (
              <a
                key={ch.title}
                href={ch.href || undefined}
                className="flex items-center gap-4 bg-white border border-slate-200 rounded-2xl p-4 group hover:border-slate-300 shadow-[0_2px_8px_rgba(15,23,42,0.01)] hover:shadow-md transition-all duration-300 no-underline"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-red-50 group-hover:text-red-600 group-hover:border-red-100 transition-all duration-300 flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    {ch.icon === "mail" && <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />}
                    {ch.icon === "phone" && <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />}
                    {ch.icon === "world" && <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />}
                  </svg>
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-sm mb-0.5 tracking-tight">{ch.title}</p>
                  <p className="text-slate-400 font-medium text-xs">{ch.sub}</p>
                </div>
              </a>
            ))}

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-[0_2px_8px_rgba(15,23,42,0.01)]">
              <p className="text-slate-600 font-medium text-xs leading-relaxed">
                <span className="text-sky-600 font-bold block mb-1">Atención en su idioma.</span>
                Siéntase libre de comunicarse en Español o Inglés. Estamos listos para resolver sus inquietudes con la mayor brevedad.
              </p>
            </div>
          </div>

          {/* Right Column: Multi-step Application Container */}
          <div className="md:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(15,23,42,0.02)]">

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center animate-[fadeIn_0.4s_ease-out_forwards]">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-6 text-emerald-600">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-extrabold text-2xl text-slate-900 tracking-tight mb-2">Message deployed!</h3>
                <p className="text-slate-500 font-normal text-sm max-w-sm leading-relaxed mb-8">
                  An admissions coordinator will be in touch shortly.<br />¡Muchas gracias por contactarnos!
                </p>
                <button
                  onClick={reset}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl px-5 py-3 transition-all cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <StepBar current={step} />
                
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-6 pb-4 border-b border-slate-100">
                  <span className="text-slate-900 font-extrabold">Step {step} of 3</span> — {stepLabels[step - 1]}
                </div>

                {/* Step 1 Content */}
                {step === 1 && (
                  <div className="space-y-5 animate-[fadeIn_0.3s_ease-out_forwards]">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <FieldInput label="Full name" id="name" placeholder="Jane Smith" value={form.name} onChange={set("name")} error={errors.name} />
                      <FieldInput label="Phone (Optional)" id="phone" placeholder="(555) 000-0000" value={form.phone} onChange={set("phone")} />
                    </div>
                    <FieldInput label="Email address" id="email" type="email" placeholder="you@company.com" value={form.email} onChange={set("email")} error={errors.email} />
                  </div>
                )}

                {/* Step 2 Content */}
                {step === 2 && (
                  <div className="animate-[fadeIn_0.3s_ease-out_forwards]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {tracks.map((t) => (
                        <button
                          key={t.value}
                          type="button"
                          onClick={() => { setForm((f) => ({ ...f, track: t.value })); setErrors({}); }}
                          className={`text-left bg-white border rounded-2xl p-4 shadow-sm transition-all duration-200 cursor-pointer flex flex-col justify-between
                            ${form.track === t.value
                              ? "border-slate-900 ring-1 ring-slate-900 bg-slate-50/50"
                              : "border-slate-200 hover:border-slate-300"}`}
                        >
                          <div className={`mb-4 ${form.track === t.value ? "text-slate-900" : "text-slate-400"}`}>
                            {t.icon === "certificate" && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}> <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /> </svg>}
                            {t.icon === "school" && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}> <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" /> <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /> </svg>}
                            {t.icon === "package" && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}> <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /> </svg>}
                            {t.icon === "building" && <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}> <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /> </svg>}
                          </div>
                          <div>
                            <p className="font-bold text-[13px] text-slate-900 tracking-tight">{t.name}</p>
                            <p className="text-[11px] font-medium text-slate-400 mt-0.5">{t.sub}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                    {errors.track && <p className="text-xs text-red-500 font-medium mt-3">{errors.track}</p>}
                  </div>
                )}

                {/* Step 3 Content */}
                {step === 3 && (
                  <div className="space-y-5 animate-[fadeIn_0.3s_ease-out_forwards]">
                    <div className="space-y-1.5">
                      <label className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold">Your message</label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={set("message")}
                        placeholder="Detail specific regional testing guidelines or account goals…"
                        className={`w-full bg-white border rounded-xl px-4 py-3 text-slate-800 text-sm placeholder-slate-400 focus:outline-none resize-none transition-all shadow-[0_2px_4px_rgba(0,0,0,0.01)]
                          ${errors.message 
                            ? "border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-500/5" 
                            : "border-slate-200 focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5"
                          }`}
                      />
                      {errors.message && <p className="text-xs text-red-500 font-medium pt-0.5">{errors.message}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold">Preferred language</label>
                      <div className="relative">
                        <select
                          value={form.lang}
                          onChange={set("lang")}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-700 text-sm focus:outline-none focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 transition-all appearance-none shadow-[0_2px_4px_rgba(0,0,0,0.01)] cursor-pointer"
                        >
                          <option value="">Select language…</option>
                          <option value="en">English</option>
                          <option value="es">Español</option>
                          <option value="both">Both (bilingual response)</option>
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Actions Footer */}
                <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-100">
                  {step > 1 ? (
                    <button
                      onClick={back}
                      className="text-xs font-bold text-slate-500 hover:text-slate-800 bg-white border border-slate-200 hover:border-slate-300 rounded-xl px-4 py-2.5 shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                      </svg>
                      Back
                    </button>
                  ) : <span />}
                  <button
                    onClick={next}
                    className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 px-5 rounded-xl text-xs shadow-sm transition-all cursor-pointer"
                  >
                    {step === 3 ? "Send Message" : "Continue"}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      {step === 3
                        ? <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        : <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />}
                    </svg>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}