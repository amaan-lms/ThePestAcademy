import { useState, useEffect, useRef } from "react";
import logo from "../assets/logo.png";

const links = ["Home", "Services", "About", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [lang, setLang] = useState("en"); // "en" | "es"
  const drawerRef = useRef(null);

  // Scroll threshold
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Section tracker
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Close drawer on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enrollLabel = lang === "es" ? "Inscribirse" : "Enroll Now";

  return (
    <>
      {/* ── Main nav bar ── */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          scrolled
            ? "bg-[#0B1C3D]/95 backdrop-blur-md border-b border-white/[0.08] py-3 shadow-lg shadow-black/20"
            : "bg-[#0B1C3D] border-b border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between gap-6">

          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group relative z-50 select-none outline-none flex-shrink-0"
            aria-label="The Pest Academy — home"
          >
            
            <img
              src={logo}
              alt=""
              aria-hidden="true"
              className="h-10 w-auto object-contain hidden sm:block"
            />
          </a>

          {/* Desktop pill nav */}
          <ul
            className={`hidden md:flex items-center gap-1 p-1 rounded-full border transition-all duration-300 ${
              scrolled ? "bg-[#040D1A]/60 border-white/[0.1]" : "bg-white/[0.05] border-white/[0.1]"
            }`}
            role="menubar"
          >
            {links.map((link) => {
              const id = link.toLowerCase();
              const isActive = activeSection === id;
              return (
                <li key={link} role="none">
                  <a
                    href={`#${id}`}
                    role="menuitem"
                    className={`relative px-5 py-2 rounded-full font-['Outfit'] font-semibold tracking-wider text-[11px] uppercase transition-all duration-300 block select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-1 focus-visible:ring-offset-transparent ${
                      isActive
                        ? "bg-[#E63946] text-white shadow-md shadow-red-600/20"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {link}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop right cluster */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            {/* EN / ES toggle */}
            {/* <button
              onClick={() => setLang((l) => (l === "en" ? "es" : "en"))}
              className="flex items-center gap-1.5 bg-white/[0.05] border border-white/[0.1] rounded-full px-3 py-1.5 font-['Outfit'] text-[10px] font-bold text-slate-400 hover:text-white hover:border-white/20 transition-all uppercase tracking-wider"
              aria-label={`Switch to ${lang === "en" ? "Spanish" : "English"}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full transition-colors ${lang === "es" ? "bg-[#38BDF8]" : "bg-slate-600"}`} />
              {lang === "en" ? "EN" : "ES"}
            </button> */}

            {/* Enroll CTA */}
            <a
              href="#contact"
              className="group relative inline-flex items-center justify-center bg-white text-[#0B1C3D] font-['Outfit'] font-bold px-6 py-2.5 rounded-full text-[11px] uppercase tracking-widest overflow-hidden transition-all duration-300 shadow-md hover:shadow-[#E63946]/30 hover:shadow-lg hover:-translate-y-px active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span className="absolute inset-0 bg-[#E63946] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              <span className="relative z-10 flex items-center gap-2">
                {enrollLabel}
                <svg
                  className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] z-50 relative gap-[4.5px]"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
          >
            <span
              className={`w-4 h-px bg-white transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[2.5px]" : ""
              }`}
            />
            <span
              className={`w-4 h-px bg-white transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[2.5px]" : ""
              }`}
            />
          </button>
        </div>

        {/* Scrolled progress underline */}
        {scrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/20 to-transparent" />
        )}
      </nav>

      {/* ── Mobile overlay ── */}
      <div
        className={`fixed inset-0 z-40 bg-[#040D1A]/70 backdrop-blur-sm md:hidden transition-opacity duration-400 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* ── Mobile drawer ── */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed top-0 bottom-0 right-0 w-full max-w-[320px] bg-[#0B1C3D] z-40 md:hidden border-l border-white/[0.07] flex flex-col transform transition-transform duration-500 ease-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer top spacer (clears navbar height) */}
        <div className="h-[72px] flex-shrink-0 border-b border-white/[0.06] flex items-center px-6">
          <p className="font-['Outfit'] text-[9px] font-bold text-slate-600 uppercase tracking-widest">Navigation</p>
        </div>

        {/* Links */}
        <nav className="flex-1 overflow-y-auto px-6 pt-4 pb-2">
          {links.map((link) => {
            const id = link.toLowerCase();
            const isActive = activeSection === id;
            return (
              <a
                key={link}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between py-4 border-b border-white/[0.06] font-['Outfit'] font-semibold text-base uppercase tracking-wide transition-all duration-300 group ${
                  isActive
                    ? "text-[#E63946] translate-x-1"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <span>{link}</span>
                <span
                  className={`w-2 h-2 rounded-full bg-[#E63946] transition-transform duration-300 ${
                    isActive ? "scale-100" : "scale-0 group-hover:scale-75"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Drawer footer */}
        <div className="px-6 pb-8 pt-4 flex flex-col gap-3 border-t border-white/[0.06]">
          {/* Language toggle in drawer */}
          <button
            onClick={() => setLang((l) => (l === "en" ? "es" : "en"))}
            className="w-full flex items-center justify-center gap-2 bg-white/[0.05] border border-white/[0.1] rounded-xl py-2.5 font-['Outfit'] text-[11px] font-bold text-slate-400 hover:text-white transition-all uppercase tracking-wider"
          >
            <span className={`w-1.5 h-1.5 rounded-full ${lang === "es" ? "bg-[#38BDF8]" : "bg-slate-600"}`} />
            {lang === "en" ? "Switch to Español" : "Switch to English"}
          </button>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="w-full bg-[#E63946] hover:bg-red-600 text-white font-['Outfit'] font-bold py-4 rounded-xl text-[11px] uppercase tracking-widest text-center transition-all duration-200 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            {enrollLabel}
          </a>

          <p className="text-center font-['Outfit'] text-[10px] text-slate-600 italic">
            Hablamos Español · We speak English
          </p>
        </div>
      </div>
    </>
  );
}