import { useState, useEffect, useRef } from "react";

const pillars = [
  {
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    title: "Bilingual First",
    desc: "Every course engineered simultaneously in English and Spanish.",
    detail: "Breaking language barriers systematically. No learner is left behind due to linguistic limitations — our dual-language model is built into every module from day one.",
    red: false,
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "Career-Focused",
    desc: "Curriculum built for passing state licensing exams.",
    detail: "Gain highly specialized field mastery aligned with the exact competencies your state licensing board tests. Practical, targeted, effective.",
    red: false,
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: "Compliance Driven",
    desc: "State-integrated automated compliance tracking.",
    detail: "Protect your professional credentials over full career cycles. Automated alerts and renewal tracking keep you ahead of deadlines — automatically.",
    red: true,
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "Next-Gen Platform",
    desc: "Cloud-native, mobile-first learning environment.",
    detail: "A responsive modern cloud environment delivers lightning-fast learning modules straight to your device — wherever the job takes you.",
    red: true,
  },
];

const progressData = [
  { label: "General Pest Control", val: 95, red: false },
  { label: "Fumigation & Gas", val: 80, red: false },
  { label: "Structural Termites", val: 88, red: true },
  { label: "Regulatory Compliance", val: 92, red: false },
  { label: "Bilingual Delivery", val: 100, red: true },
];

const statsConfig = [
  { target: 120, suffix: "+", label: "Courses Available" },
  { target: 50, suffix: "+", label: "States Covered" },
  { target: 2, suffix: "", label: "Languages" },
];

function useCountUp(target, duration = 1100, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

function StatCard({ target, suffix, label, animate }) {
  const value = useCountUp(target, 1100, animate);
  return (
    <div className="group bg-white border border-slate-200 rounded-xl p-5 text-center transition-all duration-300 hover:border-sky-500/30 shadow-[0_2px_8px_rgba(15,23,42,0.01)] hover:shadow-md">
      <span className="text-3xl font-bold text-slate-900 block tracking-tight">
        {value}
        <span className="text-sky-600 ml-0.5">{suffix}</span>
      </span>
      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">{label}</div>
    </div>
  );
}

function PillarPanel({ pillar }) {
  return (
    <div
      className={`rounded-2xl p-6 border transition-all duration-300 relative overflow-hidden bg-white shadow-sm
        ${pillar.red ? "border-red-200" : "border-slate-200"}`}
    >
      <div
        className={`absolute top-0 left-0 right-0 h-[3px] ${
          pillar.red
            ? "bg-gradient-to-r from-red-500 via-red-400 to-transparent"
            : "bg-gradient-to-r from-sky-500 via-sky-400 to-transparent"
        }`}
      />
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
            pillar.red
              ? "bg-red-50 border-red-100 text-red-600"
              : "bg-sky-50 border-sky-100 text-sky-600"
          }`}
        >
          {pillar.icon}
        </div>
        <div className="text-lg font-bold text-slate-900 tracking-tight">{pillar.title}</div>
      </div>
      <p className="text-sm text-slate-600 font-medium leading-relaxed mb-4">{pillar.desc}</p>
      <div className="border-t border-slate-100 pt-4">
        <p className="text-sm text-slate-500 font-normal leading-relaxed">{pillar.detail}</p>
      </div>
    </div>
  );
}

function ProgressBar({ label, val, red, animate, delay }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!animate) return;
    const t = setTimeout(() => setWidth(val), delay);
    return () => clearTimeout(t);
  }, [animate, val, delay]);
  return (
    <div className="flex items-center gap-4">
      <div className="text-xs text-slate-600 font-semibold w-36 flex-shrink-0">{label}</div>
      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-[1200ms] ease-out ${
            red ? "bg-gradient-to-r from-red-500 to-rose-400" : "bg-gradient-to-r from-sky-500 to-cyan-400"
          }`}
          style={{ width: `${width}%` }}
        />
      </div>
      <div className="text-xs font-bold text-slate-400 w-8 text-right font-mono">{val}%</div>
    </div>
  );
}

export default function About() {
  const [activeTab, setActiveTab] = useState(0);
  const [animateStats, setAnimateStats] = useState(false);
  const [animateBars, setAnimateBars] = useState(false);
  const [panelKey, setPanelKey] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateStats(true);
          setAnimateBars(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleTabClick = (idx) => {
    setActiveTab(idx);
    setPanelKey((k) => k + 1);
  };

  return (
    <>
      <section
        id="about"
        ref={sectionRef}
        className="relative bg-slate-50 text-slate-800 py-24 overflow-hidden font-sans"
      >
        {/* Fine Architectural Layout Grid Lines */}
        <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:3rem_3rem]" />

        {/* Soft atmospheric glow elements */}
        <div
          className="absolute pointer-events-none mix-blend-multiply"
          style={{
            width: 600, height: 600, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 75%)",
            top: -150, right: -150,
          }}
        />
        <div
          className="absolute pointer-events-none mix-blend-multiply"
          style={{
            width: 500, height: 500, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(239,68,68,0.03) 0%, transparent 75%)",
            bottom: -100, left: -150,
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">

          {/* Contextual Badge */}
          <div className="mb-5">
            <div className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-[0_2px_6px_rgba(0,0,0,0.01)] rounded-full px-3.5 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
              <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                Our Foundational Mission
              </span>
            </div>
          </div>

          {/* Primary Section Typography */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Built for the <span className="text-red-500">next generation</span>
            <br />
            of commercial <span className="text-sky-600">field operators</span>
          </h2>

          <p className="text-slate-500 text-base leading-relaxed font-normal max-w-2xl mb-12">
            The Pest Academy bridges structural industry knowledge gaps — delivering elite, bilingual commercial safety and scientific management methodologies to scaling operations across all 50 states.
          </p>

          {/* High Impact Analytics Cards */}
          {/* <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12 max-w-2xl">
            {statsConfig.map((s) => (
              <StatCard key={s.label} {...s} animate={animateStats} />
            ))}
          </div> */}

          <div className="h-px bg-slate-200 mb-12" />

          {/* Double Column Control Grid Layout */}
          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* Left Module Controls and Navigation */}
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4">
                Core Ecosystem Platforms
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {pillars.map((p, i) => (
                  <button
                    key={p.title}
                    onClick={() => handleTabClick(i)}
                    className={`flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200 cursor-pointer shadow-sm
                      ${activeTab === i
                        ? p.red
                          ? "bg-red-50 border-red-200 text-red-700"
                          : "bg-sky-50 border-sky-200 text-sky-700"
                        : "bg-white border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                  >
                    <span className={activeTab === i ? (p.red ? "text-red-600" : "text-sky-600") : "text-slate-400"}>
                      {p.icon}
                    </span>
                    {p.title}
                  </button>
                ))}
              </div>

              {/* Mounted Selection Component Viewport */}
              <div
                key={panelKey}
                style={{ animation: "fadeInUp 0.3c ease forwards" }}
                className="animate-[fadeInUp_0.4s_ease-out_forwards]"
              >
                <PillarPanel pillar={pillars[activeTab]} />
              </div>
            </div>

            {/* Right Side Program Visualizations */}
            <div className="flex flex-col gap-8 h-full justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4">
                  Curriculum Depth Breakdown
                </div>
                
                <div className="flex flex-col gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-[0_2px_12px_rgba(15,23,42,0.01)]">
                  {progressData.map((d, i) => (
                    <ProgressBar
                      key={d.label}
                      {...d}
                      animate={animateBars}
                      delay={i * 120}
                    />
                  ))}
                </div>
              </div>

              {/* Core Corporate Directive Anchor */}
              <div className="border-l-4 border-red-500 bg-white rounded-r-2xl pl-6 pr-5 py-5 border border-slate-200 shadow-sm">
                <p className="text-slate-600 font-medium italic text-sm leading-relaxed">
                  "To design the modern centralized framework where academic safety metrics, state testing credentials, and multilingual accessibility strategies coordinate seamlessly."
                </p>
                <span className="text-sky-600 text-[10px] font-bold uppercase tracking-wider mt-3.5 block">
                  — The Pest Academy Core Executive Strategy
                </span>
              </div>
            </div>

          </div>
          
        </div>

        {/* Local Micro-Animation View Frame Controllers */}
        <style>{`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(8px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>
    </>
  );
}