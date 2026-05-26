import { useEffect, useState, useRef } from "react";

const WORDS = ["License.", "Excel.", "Lead.", "Succeed."];

const MODULES = [
  {
    id: 0,
    icon: (
      <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    label: "State Law & Regulations",
    labelEs: "Leyes y Regulaciones",
    done: true,
    detail: "Master federal & state compliance frameworks, safety data sheets, and regulatory agency structures.",
    detailEs: "Domina marcos de cumplimiento y estructuras de agencias reguladoras.",
  },
  {
    id: 1,
    icon: (
      <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    label: "Pest ID & Biology",
    labelEs: "ID de Plagas y Biología",
    done: true,
    detail: "Identify 200+ pest species by behavior, lifecycle, and habitat to deploy targeted solutions.",
    detailEs: "Identifica más de 200 especies de plagas por comportamiento y ciclo de vida.",
  },
  {
    id: 2,
    icon: (
      <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    label: "Pesticide Safety & Handling",
    labelEs: "Seguridad y Manejo",
    done: false,
    detail: "PPE protocols, chemical storage, spill response, and toxicology fundamentals for safe field work.",
    detailEs: "Protocolos de EPP, almacenamiento químico y respuesta a derrames.",
  },
  {
    id: 3,
    icon: (
      <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
    label: "Integrated Pest Mgmt",
    labelEs: "Manejo Integrado (MIP)",
    done: false,
    detail: "Holistic IPM strategy — prevention, monitoring, and intervention with minimal environmental impact.",
    detailEs: "Estrategia MIP holística con mínimo impacto ambiental.",
  },
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeModule, setActiveModule] = useState(null);
  const [bilingual, setBilingual] = useState(false);
  const [hoveredStat, setHoveredStat] = useState(null);
  const [particles, setParticles] = useState([]);

  const animFrame = useRef(null);

  // Typing animation
  useEffect(() => {
    const word = WORDS[wordIndex];
    let timeout;

    if (!isDeleting) {
      if (displayed.length < word.length) {
        timeout = setTimeout(() => {
          setDisplayed(word.slice(0, displayed.length + 1));
        }, 90);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 50);
      } else {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % WORDS.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIndex]);

  // Progress animation
  useEffect(() => {
    const t = setTimeout(() => {
      let p = 0;
      const iv = setInterval(() => {
        p += 1;
        setProgress(p);
        if (p >= 55) clearInterval(iv);
      }, 20);
      return () => clearInterval(iv);
    }, 400);

    return () => clearTimeout(t);
  }, []);

  // Generate particles
  useEffect(() => {
    const pts = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 2,
      speed: Math.random() * 0.2 + 0.05,
      drift: (Math.random() - 0.5) * 0.1,
      opacity: Math.random() * 0.2 + 0.1,
    }));
    setParticles(pts);
  }, []);

  // Animate particles
  useEffect(() => {
    let pts = [...particles];
    const tick = () => {
      pts = pts.map((p) => ({
        ...p,
        y: p.y - p.speed * 0.05 < -5 ? 105 : p.y - p.speed * 0.05,
        x: (p.x + p.drift + 100) % 100,
      }));
      setParticles([...pts]);
      animFrame.current = requestAnimationFrame(tick);
    };

    if (particles.length > 0) {
      animFrame.current = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(animFrame.current);
  }, [particles.length]);

  const completedCount = MODULES.filter((m) => m.done).length;

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-slate-50 font-sans flex items-center pt-24 pb-14">
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-slate-400"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* Modern Radial Glow Blur */}
      <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-crimson-500/5 bg-[radial-gradient(circle,rgba(230,57,70,0.05)_0%,transparent_65%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-blue-500/5 bg-[radial-gradient(circle,rgba(59,130,246,0.04)_0%,transparent_65%)] blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* LEFT SECTION */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left lg:items-start items-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-500">
              Bilingual Learning Excellence
            </span>
          </div>

          {/* Clean Semantic Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
            Train to{" "}
            <span className="text-[#E63946] block sm:inline-block min-w-[7ch]">
              {displayed}
              <span className="inline-block w-[2px] h-[0.8em] bg-[#E63946] ml-1 align-middle animate-[pulse_1s_infinite]" />
            </span>
          </h1>

          {/* Premium Body Font Styling */}
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
            The Pest Academy is the next-generation bilingual hub for pest
            management professionals. Access license prep, compliance training, and
            expert strategies engineered to accelerate your career trajectory.
          </p>

          {/* Clean Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-2">
            <a
              href="#services"
              className="group inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#E63946] hover:bg-[#d62837] text-white text-sm font-semibold tracking-wide transition-all shadow-[0_4px_14px_rgba(230,57,70,0.3)] hover:shadow-[0_6px_20px_rgba(230,57,70,0.4)] active:scale-[0.98]"
            >
              Explore Courses
              <svg className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <a
              href="#study-guide"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold tracking-wide transition-all duration-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm active:scale-[0.98]"
            >
              <svg className="w-4 h-4 mr-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Free Study Guide
            </a>
          </div>

          {/* Minimalist Grid Metrics */}
          <div className="w-full border-t border-slate-200 mt-6 pt-6 flex flex-wrap justify-center lg:justify-start gap-10">
            {[
              { num: "100%", label: "Bilingual Hub" },
              { num: "CE Approved", label: "Compliance Ready" },
              { num: "Pro Grade", label: "License Prep" },
            ].map((s) => (
              <div
                key={s.label}
                onMouseEnter={() => setHoveredStat(s.label)}
                onMouseLeave={() => setHoveredStat(null)}
                className="transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div
                  className={`text-2xl font-bold tracking-tight transition-colors duration-200 ${
                    hoveredStat === s.label ? "text-[#E63946]" : "text-slate-900"
                  }`}
                >
                  {s.num}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-400">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SECTION (Dashboard Preview Panel) */}
        <div className="lg:col-span-5 flex justify-center w-full">
          <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_20px_40px_rgba(15,23,42,0.04)] relative">
            
            {/* Card Header */}
            <div className="flex justify-between items-start pb-5 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {bilingual ? "Curso de Licencia" : "License Prep Course"}
                </h3>
                <p className="text-xs font-medium text-slate-400 mt-0.5">
                  {bilingual ? "Módulos de instrucción interactivos" : "Interactive study modules"}
                </p>
              </div>
              <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                {completedCount}/{MODULES.length} Done
              </span>
            </div>

            {/* Modules List Accordion */}
            <div className="mt-4 flex flex-col gap-2.5">
              {MODULES.map((mod) => {
                const isSelected = activeModule === mod.id;
                return (
                  <div 
                    key={mod.id} 
                    className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                      isSelected 
                        ? "border-slate-300 bg-slate-50/50 shadow-sm" 
                        : "border-slate-100 hover:border-slate-200 hover:bg-slate-50/30"
                    }`}
                  >
                    <button
                      onClick={() => {
                        setActiveModule(isSelected ? null : mod.id);
                        // Dynamically updates context display language on toggle item selection
                        setBilingual(mod.id % 2 === 1);
                      }}
                      className="w-full flex items-center gap-3.5 p-3.5 text-left transition-colors"
                    >
                      <div className={`p-1.5 rounded-lg transition-colors ${mod.done && !isSelected ? "bg-emerald-50" : "bg-slate-100"}`}>
                        {mod.icon}
                      </div>

                      <span className={`text-sm font-semibold flex-1 transition-colors ${
                        mod.done ? "text-slate-800" : "text-slate-400 line-through decoration-slate-300/60"
                      }`}>
                        {bilingual ? mod.labelEs : mod.label}
                      </span>
                      
                      <svg 
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isSelected ? "rotate-180" : ""}`} 
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    <div
                      className={`transition-all duration-300 ease-in-out ${
                        isSelected ? "max-h-32 opacity-100 border-t border-slate-100" : "max-h-0 opacity-0 pointer-events-none"
                      }`}
                    >
                      <p className="p-4 text-xs leading-relaxed text-slate-500 font-normal bg-white">
                        {bilingual ? mod.detailEs : mod.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Progress Bar Container */}
            <div className="mt-5 pt-5 border-t border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-slate-400">
                  {bilingual ? "Progreso del Curso" : "Overall Progress"}
                </span>
                <span className="text-sm font-bold text-slate-900">
                  {progress}%
                </span>
              </div>

              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-slate-900 transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Inner Dashboard Action Button */}
            <button className="w-full mt-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold tracking-wide transition-all duration-150 shadow-sm">
              {bilingual ? "Continuar Aprendiendo" : "Resume Modules"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}