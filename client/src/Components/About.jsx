import { useState, useEffect, useRef } from "react";

const pillars = [
  {
    icon: "ti-world",
    title: "Bilingual first",
    desc: "Every course engineered simultaneously in English and Spanish.",
    detail:
      "Breaking language barriers systematically across the pest management industry. No learner is left behind due to linguistic limitations.",
  },
  {
    icon: "ti-certificate",
    title: "Career-focused",
    desc: "Curriculum built for passing state licensing exams.",
    detail:
      "Gain highly specialized field mastery aligned with the exact competencies your state licensing board tests. Practical, targeted, effective.",
  },
  {
    icon: "ti-clipboard-check",
    title: "Compliance driven",
    desc: "State-integrated automated compliance tracking.",
    detail:
      "Protect your professional credentials over full career cycles. Automated alerts and renewal tracking keep you ahead of deadlines — automatically.",
  },
  {
    icon: "ti-device-mobile",
    title: "Next-gen platform",
    desc: "Cloud-native, mobile-first learning environment.",
    detail:
      "A responsive modern cloud environment delivers lightning-fast learning modules straight to your device — wherever the job takes you.",
  },
];

const stats = [
  { target: 120, suffix: "+", label: "Courses available" },
  { target: 50, suffix: "+", label: "States covered" },
  { target: 2, suffix: "", label: "Languages supported" },
];

function useCountUp(target, duration = 1200, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

function StatCard({ target, suffix, label, animate }) {
  const value = useCountUp(target, 1000, animate);
  return (
    <div className="bg-slate-900/50 rounded-xl p-4 text-center">
      <div className="font-['Outfit'] text-3xl font-extrabold text-white">
        {value}
        {suffix}
      </div>
      <div className="font-['Outfit'] text-[11px] text-slate-500 uppercase tracking-wider mt-1">
        {label}
      </div>
    </div>
  );
}

function PillarCard({ pillar, isActive, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-slate-900/40 border rounded-2xl p-5 cursor-pointer transition-all duration-300 overflow-hidden group ${
        isActive
          ? "border-slate-600 bg-slate-900/70"
          : "border-slate-800/80 hover:border-slate-700"
      }`}
    >
      <div
        className={`w-9 h-9 rounded-xl border flex items-center justify-center mb-4 transition-all duration-300 text-lg ${
          isActive
            ? "bg-[#38BDF8]/10 border-[#38BDF8]/40 text-[#38BDF8]"
            : "bg-slate-950/80 border-slate-800 text-slate-400 group-hover:bg-slate-800"
        }`}
      >
        <i className={`ti ${pillar.icon}`} aria-hidden="true" />
      </div>

      <h3
        className={`font-['Outfit'] font-bold text-[13px] mb-1 transition-colors duration-300 ${
          isActive ? "text-[#38BDF8]" : "text-white group-hover:text-slate-200"
        }`}
      >
        {pillar.title}
      </h3>

      <p className="font-['Outfit'] text-slate-400 text-[12px] leading-relaxed">
        {pillar.desc}
      </p>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isActive ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-slate-700/60 pt-3">
          <p className="font-['Outfit'] text-slate-400 text-[12px] leading-relaxed">
            {pillar.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const [activePillar, setActivePillar] = useState(null);
  const [selectedLang, setSelectedLang] = useState("en");
  const [animateStats, setAnimateStats] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateStats(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handlePillarClick = (idx) => {
    setActivePillar((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#0A1428] text-slate-100 py-24 relative overflow-hidden"
    >
      {/* Ambient top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Mission badge */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-full px-4 py-1.5">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
            <span className="font-['Outfit'] text-[#38BDF8] text-[11px] font-bold uppercase tracking-widest">
              Our Mission
            </span>
          </div>
        </div>

        {/* Main two-column grid */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">

          {/* Left: Editorial */}
          <div className="space-y-5">
            <h2 className="font-['Outfit'] font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-[1.2]">
              Built for the next <br />
              <span className="bg-gradient-to-r from-[#EF4444] to-[#ff6b6b] bg-clip-text text-transparent">
                generation
              </span>{" "}
              of pros
            </h2>

            <p className="font-['Outfit'] text-slate-300 text-base leading-relaxed">
              The Pest Academy bridges a critical gap — delivering world-class,
              multilingual commercial education to ambitious field management
              operators.
            </p>

            <p className="font-['Outfit'] text-slate-400 text-sm leading-relaxed">
              Technical or linguistic barriers shouldn't limit commercial
              potential. Whether you're pursuing your first licensing course or
              managing corporate compliance, our platform is your long-term
              growth partner.
            </p>

            {/* Vision quote */}
            <div className="border-l-2 border-[#EF4444] bg-slate-900/40 backdrop-blur-sm rounded-r-2xl pl-5 pr-4 py-4 mt-4 border-t border-b border-r border-slate-800/60">
              <p className="font-['Outfit'] text-slate-200 font-semibold italic text-sm leading-relaxed">
                "To build the ultimate centralized multilingual resource where
                education, testing verification, and industry updates converge
                seamlessly."
              </p>
              <p className="font-['Outfit'] text-[#38BDF8] text-[11px] font-bold uppercase tracking-wider mt-3">
                — The Pest Academy Core Directive
              </p>
            </div>
          </div>

          {/* Right: Pillar grid */}
          <div className="grid grid-cols-2 gap-3">
            {pillars.map((pillar, idx) => (
              <PillarCard
                key={pillar.title}
                pillar={pillar}
                isActive={activePillar === idx}
                onClick={() => handlePillarClick(idx)}
              />
            ))}
          </div>
        </div>

        {/* Language architecture banner */}
        <div className="bg-slate-900/30 backdrop-blur-sm border border-slate-800/80 rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1">
            <h3 className="font-['Outfit'] font-extrabold text-xl text-white tracking-tight">
              Synchronous Language Architecture
            </h3>
            <p className="font-['Outfit'] text-slate-400 text-sm max-w-lg leading-relaxed">
              Switch instantly between English and Spanish. All notes, audio
              files, and exam logs support dual-language native pathways.
            </p>
          </div>

          <div className="flex gap-3 flex-shrink-0">
            {[
              { code: "EN", label: "English", key: "en", accent: "#38BDF8" },
              { code: "ES", label: "Español", key: "es", accent: "#EF4444" },
            ].map(({ code, label, key, accent }) => (
              <button
                key={key}
                onClick={() => setSelectedLang(key)}
                className="bg-slate-950/60 backdrop-blur-md border rounded-2xl px-6 py-3 text-center min-w-[80px] transition-all duration-300 cursor-pointer"
                style={{
                  borderColor:
                    selectedLang === key ? accent : "rgb(51 65 85 / 0.8)",
                  boxShadow:
                    selectedLang === key
                      ? `0 0 16px ${accent}22`
                      : "none",
                }}
              >
                <div
                  className="font-['Outfit'] font-extrabold text-xl transition-colors duration-300"
                  style={{
                    color: selectedLang === key ? accent : "white",
                  }}
                >
                  {code}
                </div>
                <div className="font-['Outfit'] text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                  {label}
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}