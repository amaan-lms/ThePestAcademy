import { useState, useEffect, useRef, useLayoutEffect } from "react";
import logo from "../assets/logobg.png";

const links = ["Home", "Services", "About", "Contact"];

/* ─── Sliding pill indicator for desktop nav ─── */
function NavIndicator({ activeId }) {
  const [style, setStyle] = useState({});
  const pillRef = useRef(null);

  useLayoutEffect(() => {
    const pill = pillRef.current;
    if (!pill) return;
    const active = pill.querySelector(`[data-id="${activeId}"]`);
    if (!active) return;

    const pr = pill.getBoundingClientRect();
    const ar = active.getBoundingClientRect();

    setStyle({
      left: ar.left - pr.left,
      top: ar.top - pr.top,
      width: ar.width,
      height: ar.height,
    });
  }, [activeId]);

  return (
    <ul
      ref={pillRef}
      role="menubar"
      className="hidden md:flex items-center gap-0 p-1 rounded-full border border-slate-900/[0.06] bg-white/80 backdrop-blur-md relative"
    >
      {/* Sliding red pill */}
      <li
        aria-hidden="true"
        className="absolute rounded-full bg-[#E63946] transition-all duration-[380ms] ease-[cubic-bezier(.16,1,.3,1)] pointer-events-none z-0"
        style={style}
      />

      {links.map((link) => {
        const id = link.toLowerCase();
        return (
          <li key={link} role="none" className="relative z-10">
            <a
              href={`#${id}`}
              role="menuitem"
              data-id={id}
              className={`block px-5 py-2 rounded-full font-bold tracking-widest text-[11px] uppercase transition-colors duration-200 select-none
                ${activeId === id ? "text-white" : "text-slate-600 hover:text-slate-900"}`}
            >
              {link}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/* ─── Animated hamburger icon ─── */
function Hamburger({ open, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className="md:hidden flex flex-col items-center justify-center w-10 h-10 rounded-xl bg-white border border-slate-900/[0.08] shadow-sm hover:bg-slate-50 transition-all duration-200 gap-[5px] flex-shrink-0"
    >
      <span
        className={`block w-5 h-px bg-slate-800 rounded-full transition-all duration-300 ${open ? "rotate-45 translate-y-[3px]" : ""
          }`}
      />
      <span
        className={`block w-5 h-px bg-slate-800 rounded-full transition-all duration-300 ${open ? "-rotate-45 -translate-y-[3px]" : ""
          }`}
      />
    </button>
  );
}

/* ─── Main Navbar ─── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const drawerRef = useRef(null);

  /* scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* active section via IntersectionObserver */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* body scroll lock */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* Escape key */
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* close drawer on outside click */
  useEffect(() => {
    if (!menuOpen) return;
    const onOutside = (e) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [menuOpen]);

  return (
    <>
      {/* ── Navbar ── */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${scrolled
            ? "bg-[#EBF3FA]/95 backdrop-blur-lg border-b border-[#E63946]/20 py-2.5 shadow-[0_4px_20px_rgba(15,32,54,0.08)]"
            : "bg-[#EBF3FA] border-b border-transparent py-4"
          }`}
      >
        {/* Scrolled glowing gradient indicator line */}
        <div
          className={`absolute bottom-0 left-0 right-0 h-px transition-opacity duration-500
            ${scrolled ? "opacity-100" : "opacity-0"}`}
          style={{ background: "linear-gradient(90deg,transparent,rgba(230,57,70,0.3),transparent)" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">

          {/* Brand Logo Container */}
          <a
            href="#home"
            aria-label="The Pest Academy — home"
            className="flex items-center gap-2.5 flex-shrink-0 group"
          >
            <div className="relative overflow-hidden   w-32 h-12   ">
              <img
                src={logo}
                alt="The Pest Academy"
                className="w-full h-full object-contain"
              />
            </div>
          </a>

          {/* Desktop nav pill with sliding indicator */}
          <NavIndicator activeId={activeSection} />

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            {/* Enroll CTA */}
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#c0392b] text-white font-semibold text-[11px] uppercase tracking-widest px-5 py-2.5 rounded-full overflow-hidden transition-all duration-200 hover:-translate-y-px active:scale-95 no-underline shadow-sm"
            >
              Enroll Now
              <i className="ti ti-arrow-right text-[13px] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile hamburger icon */}
          <div className="md:hidden flex items-center gap-2">
            <Hamburger open={menuOpen} onClick={() => setMenuOpen((o) => !o)} />
          </div>
        </div>
      </nav>

      {/* ── Mobile overlay ── */}
      <div
        role="presentation"
        className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm md:hidden transition-opacity duration-300 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* ── Mobile drawer ── */}
      <aside
        ref={drawerRef}
        aria-label="Mobile navigation"
        className={`fixed top-0 bottom-0 right-0 z-50 w-full max-w-[300px] bg-[#EBF3FA] border-l border-slate-900/[0.08] flex flex-col md:hidden transform transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Drawer header */}
        <div className="h-[68px] flex items-center justify-between px-5 border-b border-slate-900/[0.06]">
          <div className="flex items-center gap-2.5">
            <img src={logo} alt="" className="w-8 h-8 object-contain rounded-lg bg-white shadow-sm" />
            <span className="font-['Syne'] font-extrabold text-[13px] text-slate-900">Pest Academy</span>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="w-8 h-8 rounded-lg bg-white hover:bg-slate-100 border border-slate-900/[0.08] flex items-center justify-center text-slate-500 hover:text-slate-800 transition-all shadow-sm"
          >
            <i className="ti ti-x text-[15px]" aria-hidden="true" />
          </button>
        </div>

        {/* Nav section label */}
        <div className="px-5 pt-5 pb-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Navigation
          </span>
        </div>

        {/* Drawer links */}
        <nav className="flex-1 overflow-y-auto px-5">
          {links.map((link, i) => {
            const id = link.toLowerCase();
            const isActive = activeSection === id;
            return (
              <a
                key={link}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                style={{ transitionDelay: menuOpen ? `${i * 40}ms` : "0ms" }}
                className={`flex items-center justify-between py-4 border-b border-slate-900/[0.04] text-[13px] font-bold uppercase tracking-wider transition-all duration-300 group ${isActive
                    ? "text-[#E63946] translate-x-1"
                    : "text-slate-600 hover:text-slate-900"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-1 h-4 rounded-full transition-all duration-300 ${isActive ? "bg-[#E63946] opacity-100" : "bg-transparent opacity-0 group-hover:opacity-40 group-hover:bg-slate-400"
                      }`}
                  />
                  {link}
                </div>
                <i
                  className={`ti ti-arrow-right text-[14px] transition-all duration-200 ${isActive ? "opacity-100 text-[#E63946]" : "opacity-0 group-hover:opacity-50"
                    }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        {/* Drawer footer */}
        <div className="px-5 pt-4 pb-8 border-t border-slate-900/[0.06] flex flex-col gap-3">
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="w-full bg-[#E63946] hover:bg-[#c0392b] text-white font-semibold text-[11px] uppercase tracking-widest py-4 rounded-xl text-center transition-all duration-200 active:scale-[0.98] no-underline flex items-center justify-center gap-2 shadow-sm"
          >
            Enroll Now
            <i className="ti ti-arrow-right text-[13px]" aria-hidden="true" />
          </a>
          <p className="text-center text-[10px] text-slate-400 font-medium italic">
            Professional Pest Management Education
          </p>
        </div>
      </aside>

      {/* Keyframes */}
      <style>{`
        .no-underline { text-decoration: none; }
      `}</style>
    </>
  );
}