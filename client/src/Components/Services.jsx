import { useState, useRef, useEffect } from "react";

const services = [
  {
    id: "license",
    num: "01",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "License Prep",
    titleEs: "Prep de Licencia",
    tag: "Active Track",
    tagEs: "Disponible Ahora",
    accentColor: "#38BDF8",
    description: "Comprehensive, bilingual exam prep designed to help you pass your state pest management licensing exam on the first try.",
    descriptionEs: "Preparación bilingüe para que pases tu examen estatal a la primera.",
    features: [
      { label: "State-specific content", labelEs: "Contenido por estado", icon: "🗺️" },
      { label: "Immersive practice exams", labelEs: "Exámenes de práctica", icon: "📝" },
      { label: "En Español available", labelEs: "Disponible en Español", icon: "🌐" },
    ],
    comingSoon: false,
    stat: { value: "94%", label: "Pass rate", labelEs: "Tasa de aprobación" },
  },
  {
    id: "ce",
    num: "02",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "Continuing Education",
    titleEs: "Educación Continua",
    tag: "Active Track",
    tagEs: "Disponible Ahora",
    accentColor: "#E63946",
    description: "Stay current with industry-approved CE credits to maintain your license and stay ahead of evolving regulations and application techniques.",
    descriptionEs: "Mantente actualizado con créditos CE aprobados por la industria.",
    features: [
      { label: "Approved CE credits", labelEs: "Créditos CE aprobados", icon: "✅" },
      { label: "Flexible online scheduling", labelEs: "Horario flexible online", icon: "🗓️" },
      { label: "Track your compliance", labelEs: "Rastrea tu cumplimiento", icon: "📊" },
    ],
    comingSoon: false,
    stat: { value: "200+", label: "CE hours available", labelEs: "Horas CE disponibles" },
  },
  {
    id: "tracking",
    num: "03",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: "CE Compliance Tracking",
    titleEs: "Seguimiento de Cumplimiento",
    tag: "Coming Soon",
    tagEs: "Próximamente",
    accentColor: "#a78bfa",
    description: "Auto-calculate earned credits and receive smart alerts before critical state credential renewal windows. Set and forget compliance.",
    descriptionEs: "Calcula automáticamente créditos y recibe alertas antes de renovaciones.",
    features: [
      { label: "Auto credit auditing", labelEs: "Auditoría automática", icon: "🤖" },
      { label: "Renewal countdown alerts", labelEs: "Alertas de renovación", icon: "🔔" },
      { label: "Digital certificate vault", labelEs: "Bóveda de certificados", icon: "🏦" },
    ],
    comingSoon: true,
    stat: { value: "∞", label: "Peace of mind", labelEs: "Tranquilidad total" },
  },
];

export default function Services() {
  const [activeCard, setActiveCard] = useState(null);
  const [bilingual, setBilingual] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notified, setNotified] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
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
      setTimeout(() => { setNotified(false); setNotifyEmail(""); }, 3000);
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      style={{
        position: "relative",
        background: "#070D1A",
        color: "#f1f5f9",
        padding: "6rem 0 7rem",
        overflow: "hidden",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes pulseGlow { 0%,100%{opacity:0.6} 50%{opacity:1} }
      `}</style>

      {/* Ambient cursor glow */}
      <div style={{
        position: "absolute",
        width: 600,
        height: 600,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(56,189,248,0.04) 0%, transparent 70%)",
        left: `${mousePos.x}%`,
        top: `${mousePos.y}%`,
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        transition: "left 0.4s ease, top 0.4s ease",
      }} />

      {/* Top separator line */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(56,189,248,0.2), transparent)" }} />

      {/* Decorative hex grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.025, pointerEvents: "none",
        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      }} />

      <div style={{ maxWidth: 1260, margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 10 }}>

        {/* ── SECTION HEADER ── */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: "5rem", gap: "1.25rem" }}>

          {/* pill badge row */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 999, background: "rgba(56,189,248,0.07)", border: "1px solid rgba(56,189,248,0.2)" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#E63946", animation: "pulseGlow 2s ease infinite" }} />
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#38BDF8" }}>
                What We Offer
              </span>
            </div>
            {/* bilingual toggle */}
            <button
              onClick={() => setBilingual(b => !b)}
              style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "6px 14px", borderRadius: 999,
                background: bilingual ? "rgba(230,57,70,0.1)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${bilingual ? "rgba(230,57,70,0.4)" : "rgba(255,255,255,0.1)"}`,
                color: bilingual ? "#E63946" : "#64748b",
                fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
                cursor: "pointer", transition: "all 0.25s", fontFamily: "'Outfit', sans-serif",
              }}
            >
              🌐 {bilingual ? "EN / ES ✓" : "Toggle Español"}
            </button>
          </div>

          <h2 style={{
            fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
            fontWeight: 900,
            color: "#fff",
            letterSpacing: "-0.025em",
            lineHeight: 1.1,
            margin: 0,
          }}>
            {bilingual ? "Ecosistema de" : "Comprehensive"}{" "}
            <span style={{
              background: "linear-gradient(90deg, #38BDF8, #fff, #38BDF8)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 4s linear infinite",
            }}>
              {bilingual ? "Entrenamiento" : "Training"}
            </span>
          </h2>

          <p style={{ fontSize: "1.05rem", color: "#64748b", lineHeight: 1.75, maxWidth: 560, margin: 0 }}>
            {bilingual
              ? "Todo lo que un profesional de control de plagas necesita para obtener su licencia y mantenerse al día."
              : "Everything an aspiring or veteran pest management professional needs to license up and stay compliant."}
          </p>
        </div>

        {/* ── SERVICE CARDS ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
          {services.map((svc, idx) => {
            const isActive = activeCard === svc.id;
            return (
              <div
                key={svc.id}
                onClick={() => setActiveCard(isActive ? null : svc.id)}
                style={{
                  position: "relative",
                  background: isActive
                    ? `linear-gradient(145deg, rgba(${svc.accentColor === "#38BDF8" ? "56,189,248" : svc.accentColor === "#E63946" ? "230,57,70" : "167,139,250"},0.08) 0%, rgba(15,23,42,0.95) 60%)`
                    : "rgba(13, 20, 38, 0.8)",
                  border: `1px solid ${isActive ? svc.accentColor + "50" : "rgba(255,255,255,0.06)"}`,
                  borderRadius: 20,
                  padding: "2rem",
                  cursor: "pointer",
                  transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
                  transform: isActive ? "translateY(-6px)" : "translateY(0)",
                  boxShadow: isActive
                    ? `0 20px 60px rgba(0,0,0,0.4), 0 0 40px ${svc.accentColor}15`
                    : "0 4px 20px rgba(0,0,0,0.2)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                  animation: `fadeIn 0.5s ease ${idx * 0.12}s both`,
                  overflow: "hidden",
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.border = `1px solid ${svc.accentColor}30`;
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.border = "1px solid rgba(255,255,255,0.06)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }
                }}
              >
                {/* Top accent line */}
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 2,
                  background: `linear-gradient(90deg, transparent, ${svc.accentColor}, transparent)`,
                  opacity: isActive ? 1 : 0,
                  transition: "opacity 0.3s",
                }} />

                {/* Card header */}
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 14,
                    background: `${svc.accentColor}12`,
                    border: `1.5px solid ${svc.accentColor}25`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: svc.accentColor,
                    transition: "all 0.3s",
                    transform: isActive ? "scale(1.08)" : "scale(1)",
                    flexShrink: 0,
                  }}>
                    {svc.icon}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                    {/* Serial number */}
                    <span style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11, fontWeight: 500,
                      color: "rgba(255,255,255,0.15)",
                      letterSpacing: "0.1em",
                    }}>{svc.num}</span>
                    {/* Status badge */}
                    <span style={{
                      fontSize: 9, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
                      padding: "4px 10px", borderRadius: 999,
                      background: svc.comingSoon ? "rgba(167,139,250,0.1)" : `${svc.accentColor}12`,
                      border: `1px solid ${svc.comingSoon ? "rgba(167,139,250,0.3)" : svc.accentColor + "30"}`,
                      color: svc.comingSoon ? "#a78bfa" : svc.accentColor,
                    }}>
                      {bilingual ? svc.tagEs : svc.tag}
                    </span>
                  </div>
                </div>

                {/* Title block */}
                <div>
                  <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#fff", margin: "0 0 4px", letterSpacing: "-0.01em" }}>
                    {bilingual ? svc.titleEs : svc.title}
                  </h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 4, height: 4, borderRadius: "50%", background: svc.accentColor, flexShrink: 0 }} />
                    <span style={{ fontSize: 10, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      {bilingual ? svc.title : svc.titleEs}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7, margin: 0 }}>
                  {bilingual ? svc.descriptionEs : svc.description}
                </p>

                {/* Stat highlight */}
                <div style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 16px", borderRadius: 12,
                  background: `${svc.accentColor}08`,
                  border: `1px solid ${svc.accentColor}15`,
                }}>
                  <span style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "1.6rem", fontWeight: 500,
                    color: svc.accentColor, lineHeight: 1,
                  }}>
                    {svc.stat.value}
                  </span>
                  <span style={{ fontSize: 11, color: "#475569", fontWeight: 600, lineHeight: 1.4 }}>
                    {bilingual ? svc.stat.labelEs : svc.stat.label}
                  </span>
                </div>

                {/* Feature list */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: "0.75rem", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  {svc.features.map((f, fi) => (
                    <div
                      key={fi}
                      onMouseEnter={() => setHoveredFeature(`${svc.id}-${fi}`)}
                      onMouseLeave={() => setHoveredFeature(null)}
                      style={{
                        display: "flex", alignItems: "center", gap: 10,
                        padding: "7px 10px", borderRadius: 8,
                        background: hoveredFeature === `${svc.id}-${fi}` ? `${svc.accentColor}08` : "transparent",
                        transition: "background 0.2s",
                        cursor: "default",
                      }}
                    >
                      <span style={{ fontSize: 14 }}>{f.icon}</span>
                      <span style={{
                        fontSize: 12, fontWeight: 600,
                        color: hoveredFeature === `${svc.id}-${fi}` ? "#e2e8f0" : "#64748b",
                        transition: "color 0.2s",
                      }}>
                        {bilingual ? f.labelEs : f.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA / Notify */}
                <div style={{ marginTop: "auto", paddingTop: "0.5rem" }}>
                  {!svc.comingSoon ? (
                    <a
                      href="#contact"
                      onClick={e => e.stopPropagation()}
                      style={{
                        display: "inline-flex", alignItems: "center", gap: 7,
                        fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                        color: svc.accentColor, textDecoration: "none",
                        padding: "9px 0",
                        borderBottom: `2px solid ${svc.accentColor}30`,
                        transition: "border-color 0.2s, gap 0.2s",
                      }}
                      onMouseEnter={e => { e.currentTarget.style.gap = "12px"; e.currentTarget.style.borderBottomColor = svc.accentColor; }}
                      onMouseLeave={e => { e.currentTarget.style.gap = "7px"; e.currentTarget.style.borderBottomColor = svc.accentColor + "30"; }}
                    >
                      {bilingual ? "Comenzar ahora" : "Get Started"}
                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>
                  ) : (
                    /* Email notify form for Coming Soon */
                    <div onClick={e => e.stopPropagation()}>
                      {!notified ? (
                        <form
                          onSubmit={handleNotify}
                          style={{ display: "flex", gap: 6 }}
                        >
                          <input
                            type="email"
                            value={notifyEmail}
                            onChange={e => setNotifyEmail(e.target.value)}
                            placeholder={bilingual ? "tu@email.com" : "your@email.com"}
                            style={{
                              flex: 1, padding: "8px 12px", borderRadius: 8, fontSize: 11,
                              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(167,139,250,0.2)",
                              color: "#e2e8f0", outline: "none", fontFamily: "'Outfit', sans-serif",
                            }}
                          />
                          <button
                            type="submit"
                            style={{
                              padding: "8px 14px", borderRadius: 8, fontSize: 10,
                              fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                              background: "rgba(167,139,250,0.15)", border: "1px solid rgba(167,139,250,0.3)",
                              color: "#a78bfa", cursor: "pointer", fontFamily: "'Outfit', sans-serif",
                              transition: "all 0.2s",
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = "#a78bfa"; e.currentTarget.style.color = "#fff"; }}
                            onMouseLeave={e => { e.currentTarget.style.background = "rgba(167,139,250,0.15)"; e.currentTarget.style.color = "#a78bfa"; }}
                          >
                            {bilingual ? "Avisar" : "Notify"}
                          </button>
                        </form>
                      ) : (
                        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#22c55e", fontWeight: 600 }}>
                          <span>✅</span>
                          {bilingual ? "¡Te avisaremos!" : "You're on the list!"}
                        </div>
                      )}
                      <p style={{ fontSize: 10, color: "#334155", marginTop: 6, fontWeight: 500 }}>
                        {bilingual ? "Sé el primero en saberlo" : "Be first to know when it launches"}
                      </p>
                    </div>
                  )}
                </div>

                {/* Expanded state indicator */}
                <div style={{
                  position: "absolute", bottom: 16, right: 16,
                  width: 24, height: 24, borderRadius: "50%",
                  background: isActive ? `${svc.accentColor}20` : "transparent",
                  border: `1px solid ${isActive ? svc.accentColor + "40" : "rgba(255,255,255,0.08)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.3s",
                }}>
                  <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke={isActive ? svc.accentColor : "#334155"} strokeWidth={3}
                    style={{ transform: isActive ? "rotate(45deg)" : "none", transition: "transform 0.3s" }}>
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── BOTTOM TRUST BAR ── */}
        <div style={{
          marginTop: "4rem",
          padding: "1.5rem 2rem",
          borderRadius: 16,
          background: "rgba(13,20,38,0.6)",
          border: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "3rem",
          flexWrap: "wrap",
        }}>
          {[
            { icon: "🏆", val: "500+", label: bilingual ? "Profesionales certificados" : "Certified professionals" },
            { icon: "⭐", val: "4.9", label: bilingual ? "Valoración media" : "Average rating" },
            { icon: "📍", val: "35+", label: bilingual ? "Estados cubiertos" : "States covered" },
            { icon: "🌐", val: "100%", label: bilingual ? "Contenido bilingüe" : "Bilingual content" },
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 18 }}>{t.icon}</span>
              <div>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "1.1rem", fontWeight: 500, color: "#e2e8f0", lineHeight: 1 }}>{t.val}</div>
                <div style={{ fontSize: 10, color: "#475569", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 3 }}>{t.label}</div>
              </div>
              {i < 3 && <div style={{ width: 1, height: 28, background: "rgba(255,255,255,0.06)", marginLeft: "1.5rem" }} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}