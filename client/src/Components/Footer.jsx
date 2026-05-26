import { useState } from "react";
import logo from "../assets/logobg.png";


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
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#020617" />
      </svg>
    ),
  },
];

function FooterLink({ href, children }) {
  return (
    <a
      href={href}
      className="group flex items-center gap-2 text-slate-400 hover:text-white text-xs py-1.5 transition-colors duration-200 no-underline"
    >
      <span className="w-1 h-1 rounded-full bg-slate-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0" />
      {children}
    </a>
  );
}

function ContactRow({ icon, children }) {
  return (
    <div className="group flex items-start gap-3 mb-3">
      <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800/60 flex items-center justify-center text-slate-500 group-hover:text-slate-300 group-hover:border-slate-700 transition-all duration-200 flex-shrink-0">
        {icon}
      </div>
      <div className="text-xs text-slate-400 leading-relaxed pt-1 w-full">{children}</div>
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
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900 font-sans">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 lg:gap-12 mb-12">

          {/* Section 1: Brand & Bio */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">


              <div className="relative overflow-hidden bg-white  w-50 h-22   ">
                <img
                  src={logo}
                  alt="The Pest Academy"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
              The leading bilingual education and compliance platform for pest management professionals.
            </p>

            {/* Social Grid */}
            <div className="flex gap-2 pt-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800/80 flex items-center justify-center text-slate-500 hover:bg-slate-800 hover:text-white hover:border-slate-700 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>

            <div className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-800/60 rounded-full px-2.5 py-1">
              <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] text-slate-400 tracking-wide font-medium">Active Platform Status</span>
            </div>
          </div>

          {/* Section 2: Navigation Links */}
          <div className="md:col-span-2">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-4">Navigation</p>
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <FooterLink key={link} href={`#${link.toLowerCase()}`}>{link}</FooterLink>
              ))}
            </div>
          </div>

          {/* Section 3: Programs Links */}
          <div className="md:col-span-2">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-4">Programs</p>
            <div className="flex flex-col">
              {programs.map((p) => (
                <FooterLink key={p.label} href={p.href}>{p.label}</FooterLink>
              ))}
            </div>
          </div>

          {/* Section 4: Contact Matrix & Newsletter */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-4">Contact & support</p>

              <ContactRow
                icon={
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                }
              >
                <a href="mailto:info@thepestacademy.com" className="text-slate-400 hover:text-white transition-colors no-underline">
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
                <span className="font-medium tracking-tight">Hablamos Español · We speak English</span>
              </ContactRow>
            </div>

            {/* Newsletter Dispatch Component */}
            <div className="bg-slate-900 border border-slate-800/40 rounded-xl p-3.5">
              <p className="text-[11px] text-slate-400 mb-2.5 leading-relaxed font-medium">
                Get updates on new courses &amp; state requirements.
              </p>
              {subscribed ? (
                <p className="text-xs text-emerald-400 font-bold py-1 animate-[fadeIn_0.2s_ease-out_forwards]">Subscribed — thank you!</p>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                    placeholder="your@email.com"
                    className="flex-1 min-w-0 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-slate-600 transition-colors"
                  />
                  <button
                    onClick={handleSubscribe}
                    className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Structural Bottom Metadata Bar */}
        <div className="border-t border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            &copy; {year} The Pest Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            {["Bilingual Education", "License Prep", "Continuing Education"].map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-semibold text-slate-500 bg-slate-900 border border-slate-800/40 rounded-full px-2.5 py-0.5 tracking-tight"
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