import { useState, useRef } from "react";

const services = [
  {
    id: "license",
    num: "01",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "License Prep",
    tag: "Active Track",
    accentColor: "#0284c7",
    description: "Comprehensive bilingual exam prep designed to help you pass your state pest management licensing exam on the first try.",
    features: [
      {
        label: "State-specific content",
        icon: (
          <svg className="w-4 h-4 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        )
      },
      {
        label: "Immersive practice exams",
        icon: (
          <svg className="w-4 h-4 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
        )
      },
      {
        label: "English & Spanish support",
        icon: (
          <svg className="w-4 h-4 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 0A18.015 18.015 0 0110 14.582M10 14.582c-.51.51-1.07.933-1.652 1.259M10 14.582c.51.51 1.07.933 1.652 1.259M19 21l-3-3m0 0l3-3m-3 3h12" />
          </svg>
        )
      },
    ],
    comingSoon: false,
    stat: { value: "94%", label: "Pass rate" },
  },
  {
    id: "ce",
    num: "02",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "Continuing Education",
    tag: "Active Track",
    accentColor: "#E63946",
    description: "Stay current with industry-approved CE credits to maintain your license and stay ahead of evolving regulations.",
    features: [
      {
        label: "Approved CE credits",
        icon: (
          <svg className="w-4 h-4 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        )
      },
      {
        label: "Flexible online scheduling",
        icon: (
          <svg className="w-4 h-4 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        )
      },
      {
        label: "Track your compliance",
        icon: (
          <svg className="w-4 h-4 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        )
      },
    ],
    comingSoon: false,
    stat: { value: "200+", label: "CE hours available" },
  },
  {
    id: "tracking",
    num: "03",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: "Compliance Tracking",
    tag: "Coming Soon",
    accentColor: "#7c3aed",
    description: "Auto-calculate earned credits and receive smart alerts before critical state credential renewal windows.",
    features: [
      {
        label: "Auto credit auditing",
        icon: (
          <svg className="w-4 h-4 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        )
      },
      {
        label: "Renewal countdowns",
        icon: (
          <svg className="w-4 h-4 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        )
      },
      {
        label: "Digital credential vault",
        icon: (
          <svg className="w-4 h-4 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8m-5 5h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293h3.172a1 1 0 00.707-.293l2.414-2.414a1 1 0 01.707-.293H20" />
          </svg>
        )
      },
    ],
    comingSoon: true,
    stat: { value: "Automated", label: "Peace of mind" },
  },
];

export default function Services() {
  const [activeCard, setActiveCard] = useState(null);
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notified, setNotified] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const sectionRef = useRef(null);

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768 || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleNotify = (e) => {
    e.preventDefault();
    if (notifyEmail.trim()) {
      setNotified(true);
      setTimeout(() => {
        setNotified(false);
        setNotifyEmail("");
      }, 3000);
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-slate-100 py-24 text-slate-800 font-sans"
    >
      {/* Precision Dynamic Lighting Overlay */}
      <div
        className="pointer-events-none absolute h-[700px] w-[700px] rounded-full transition-opacity duration-300 pointer-events-none mix-blend-multiply"
        style={{
          left: `${mousePos.x}%`,
          top: `${mousePos.y}%`,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(15, 23, 42, 0.015) 0%, transparent 70%)",
        }}
      />

      {/* Modern Minimal Grid Backing */}
      <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:3rem_3rem]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mx-auto mb-20 flex max-w-3xl flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-[0_2px_6px_rgba(0,0,0,0.02)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Our Curriculum Ecosystem
            </span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Professional Development{" "}
            <span className="text-[#E63946] block sm:inline">Frameworks</span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-500">
            Tailored programs crafted for aspiring field operators and experienced technicians to obtain licenses and manage complex compliance parameters.
          </p>
        </div>

        {/* Services Structural Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((svc) => {
            const isActive = activeCard === svc.id;

            return (
              <div
                key={svc.id}
                onClick={() => setActiveCard(isActive ? null : svc.id)}
                className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-300 bg-white/80 backdrop-blur-md
                ${
                  isActive
                    ? "translate-y-[-4px] border-slate-300 shadow-[0_16px_36px_rgba(15,23,42,0.05)] bg-white"
                    : "border-slate-200/80 hover:-translate-y-1 hover:border-slate-300 shadow-sm hover:shadow-md"
                }`}
              >
                {/* Dynamic Card Top Accent Edge */}
                <div
                  className="absolute left-0 top-0 h-[3px] w-full opacity-70 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${svc.accentColor}, transparent)`,
                  }}
                />

                {/* Card Contextual Header */}
                <div className="relative z-10 flex items-start justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background: `${svc.accentColor}0a`,
                      borderColor: `${svc.accentColor}18`,
                      color: svc.accentColor,
                    }}
                  >
                    {svc.icon}
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-xs font-bold tracking-widest text-slate-300 font-mono">
                      {svc.num}
                    </span>
                    <span
                      className="rounded-md border px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase"
                      style={{
                        background: `${svc.accentColor}0a`,
                        borderColor: `${svc.accentColor}18`,
                        color: svc.accentColor,
                      }}
                    >
                      {svc.tag}
                    </span>
                  </div>
                </div>

                {/* Main Content Node */}
                <div className="relative z-10 mt-6">
                  <h3 className="mb-2 text-lg font-bold tracking-tight text-slate-900">
                    {svc.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-500 font-normal">
                    {svc.description}
                  </p>
                </div>

                {/* Dynamic Statistical Preview Box */}
                <div
                  className="relative z-10 mt-5 flex items-center gap-3.5 rounded-xl border p-3.5 transition-colors"
                  style={{
                    background: `${svc.accentColor}03`,
                    borderColor: `${svc.accentColor}10`,
                  }}
                >
                  <span className="text-2xl font-bold tracking-tight" style={{ color: svc.accentColor }}>
                    {svc.stat.value}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {svc.stat.label}
                  </span>
                </div>

                {/* Features Checklist Grid */}
                <div className="relative z-10 mt-5 flex flex-col gap-1 border-t border-slate-100 pt-4">
                  {svc.features.map((f, fi) => {
                    const featureKey = `${svc.id}-${fi}`;
                    const isHovered = hoveredFeature === featureKey;
                    return (
                      <div
                        key={fi}
                        onMouseEnter={() => setHoveredFeature(featureKey)}
                        onMouseLeave={() => setHoveredFeature(null)}
                        className={`flex items-center gap-3 rounded-lg px-2 py-2 transition-colors duration-150 ${
                          isHovered ? "bg-slate-50" : ""
                        }`}
                      >
                        <div className="flex-shrink-0">{f.icon}</div>
                        <span className={`text-xs font-medium transition-colors duration-150 ${
                          isHovered ? "text-slate-900" : "text-slate-600"
                        }`}>
                          {f.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Program Dynamic Call To Action Block */}
                <div className="relative z-10 mt-6 pt-2">
                  {!svc.comingSoon ? (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider transition-all duration-200 group-hover:gap-2"
                      style={{ color: svc.accentColor }}
                    >
                      Enroll Now
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  ) : (
                    <div onClick={(e) => e.stopPropagation()}>
                      {!notified ? (
                        <form onSubmit={handleNotify} className="flex gap-2 w-full">
                          <input
                            type="email"
                            required
                            value={notifyEmail}
                            onChange={(e) => setNotifyEmail(e.target.value)}
                            placeholder="Get launch updates"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-xs text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-violet-500/30 focus:bg-white"
                          />
                          <button
                            type="submit"
                            className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-slate-800 active:scale-[0.98]"
                          >
                            Join
                          </button>
                        </form>
                      ) : (
                        <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2 w-full">
                          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          Added to early access updates!
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Structural Metrics Strip */}
        <div className="mt-16 grid grid-cols-2 gap-y-6 gap-x-4 border border-slate-200 bg-white px-6 py-6 shadow-[0_2px_12px_rgba(0,0,0,0.01)] rounded-xl sm:flex sm:flex-wrap sm:items-center sm:justify-around">
          {[
            { icon: "🏆", val: "500+", label: "Certified alumni" },
            { icon: "⭐", val: "4.9 / 5", label: "Student satisfaction" },
            { icon: "📍", val: "35+", label: "State frameworks" },
            { icon: "🌐", val: "100%", label: "Bilingual delivery" },
          ].map((t, i) => (
            <div key={i} className="flex items-center gap-3.5 min-w-[160px] justify-center sm:justify-start">
              <span className="text-xl filter grayscale contrast-125 group-hover:grayscale-0 transition-all">{t.icon}</span>
              <div>
                <div className="text-lg font-bold tracking-tight text-slate-900 leading-none">
                  {t.val}
                </div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {t.label}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}