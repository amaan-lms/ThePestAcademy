import { useState } from "react";

const navLinks = ["Home", "Services", "About", "Contact"];
const programs = [
  { label: "License prep", href: "#" },
  { label: "Continuing ed", href: "#" },
  { label: "Bundle tracks", href: "#" },
  { label: "Enterprise", href: "#" },
];
const socials = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#040D1A" />
      </svg>
    ),
  },
];

function FooterLink({ href, children }) {
  return (
    <a
      href={href}
      className="group flex items-center gap-2 font-['Outfit'] text-slate-500 hover:text-[#E63946] text-xs py-1 transition-colors duration-200"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#E63946] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0" />
      {children}
    </a>
  );
}

function ContactRow({ icon, children }) {
  return (
    <div className="group flex items-start gap-2.5 mb-2.5">
      <div className="w-7 h-7 rounded-lg bg-white/[0.03] border border-white/[0.07] flex items-center justify-center text-slate-500 group-hover:bg-[#E63946]/10 group-hover:text-[#E63946] group-hover:border-[#E63946]/20 transition-all duration-200 flex-shrink-0">
        {icon}
      </div>
      <div className="font-['Outfit'] text-xs text-slate-500 leading-relaxed pt-1">{children}</div>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.includes("@")) setSubscribed(true);
  };

  return (
    <footer className="bg-[#040D1A] pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10 mb-10">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#E63946] flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="font-['Bebas_Neue'] text-sm text-white tracking-widest leading-tight uppercase">
                The Pest<br />
                <span className="text-[#E63946]">Academy</span>
              </div>
            </div>

            <p className="font-['Outfit'] text-slate-500 text-xs leading-relaxed max-w-[200px] mb-4">
              The leading bilingual education and compliance platform for pest management professionals.
            </p>

            {/* Socials */}
            <div className="flex gap-1.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-slate-500 hover:bg-[#38BDF8]/10 hover:text-[#38BDF8] hover:border-[#38BDF8]/20 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>

            <div className="inline-flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.07] rounded-full px-2.5 py-1 mt-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
              <span className="font-['Outfit'] text-[10px] text-slate-600 tracking-wide">Active platform</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-['Outfit'] text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-3">Navigation</p>
            {navLinks.map((link) => (
              <FooterLink key={link} href={`#${link.toLowerCase()}`}>{link}</FooterLink>
            ))}
          </div>

          {/* Programs */}
          <div>
            <p className="font-['Outfit'] text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-3">Programs</p>
            {programs.map((p) => (
              <FooterLink key={p.label} href={p.href}>{p.label}</FooterLink>
            ))}
          </div>

          {/* Contact + Newsletter */}
          <div>
            <p className="font-['Outfit'] text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-3">Contact</p>

            <ContactRow
              icon={
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
            >
              <a href="mailto:info@thepestacademy.com" className="hover:text-[#E63946] transition-colors">
                info@thepestacademy.com
              </a>
            </ContactRow>

            <ContactRow
              icon={
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              }
            >
              thepestacademy.com
            </ContactRow>

            <ContactRow
              icon={
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              }
            >
              <span className="italic">Hablamos Español · We speak English</span>
            </ContactRow>

            {/* Newsletter */}
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 mt-1">
              <p className="font-['Outfit'] text-[11px] text-slate-600 mb-2 leading-relaxed">
                Get updates on new courses &amp; state requirements.
              </p>
              {subscribed ? (
                <p className="font-['Outfit'] text-xs text-emerald-500 font-semibold">Subscribed — thank you!</p>
              ) : (
                <div className="flex gap-1.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                    placeholder="your@email.com"
                    className="flex-1 min-w-0 bg-white/[0.05] border border-white/[0.09] rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 placeholder-slate-700 font-['Outfit'] focus:outline-none focus:border-[#38BDF8] transition-colors"
                  />
                  <button
                    onClick={handleSubscribe}
                    className="bg-[#E63946] hover:opacity-85 text-white font-['Outfit'] font-bold text-[11px] px-3 py-1.5 rounded-lg transition-opacity whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-['Outfit'] text-slate-700 text-[11px]">
            © {year} The Pest Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {["Bilingual education", "License prep", "Continuing education"].map((tag) => (
              <span
                key={tag}
                className="font-['Outfit'] text-[10px] text-slate-700 border border-white/[0.06] rounded-full px-2.5 py-0.5 tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}