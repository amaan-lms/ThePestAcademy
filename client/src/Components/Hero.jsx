import { useEffect, useState, useRef } from "react";

const WORDS = ["License.", "Excel.", "Lead.", "Succeed."];

const MODULES = [
  {
    id: 0,
    icon: "📋",
    label: "State Law & Regulations",
    labelEs: "Leyes y Regulaciones",
    done: true,
    detail:
      "Master federal & state compliance frameworks, safety data sheets, and regulatory agency structures.",
    detailEs:
      "Domina marcos de cumplimiento y estructuras de agencias reguladoras.",
  },
  {
    id: 1,
    icon: "🦟",
    label: "Pest ID & Biology",
    labelEs: "ID de Plagas y Biología",
    done: true,
    detail:
      "Identify 200+ pest species by behavior, lifecycle, and habitat to deploy targeted solutions.",
    detailEs:
      "Identifica más de 200 especies de plagas por comportamiento y ciclo de vida.",
  },
  {
    id: 2,
    icon: "⚗️",
    label: "Pesticide Safety & Handling",
    labelEs: "Seguridad y Manejo",
    done: false,
    detail:
      "PPE protocols, chemical storage, spill response, and toxicology fundamentals for safe field work.",
    detailEs:
      "Protocolos de EPP, almacenamiento químico y respuesta a derrames.",
  },
  {
    id: 3,
    icon: "🌿",
    label: "Integrated Pest Mgmt",
    labelEs: "Manejo Integrado (MIP)",
    done: false,
    detail:
      "Holistic IPM strategy — prevention, monitoring, and intervention with minimal environmental impact.",
    detailEs:
      "Estrategia MIP holística con mínimo impacto ambiental.",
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
  const [pulse, setPulse] = useState(false);

  const heroRef = useRef(null);
  const animFrame = useRef(null);

  // Typing animation
  useEffect(() => {
    const word = WORDS[wordIndex];
    let timeout;

    if (!isDeleting) {
      if (displayed.length < word.length) {
        timeout = setTimeout(() => {
          setDisplayed(word.slice(0, displayed.length + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 45);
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
      }, 16);

      return () => clearInterval(iv);
    }, 600);

    return () => clearTimeout(t);
  }, []);

  // Generate particles
  useEffect(() => {
    const pts = Array.from({ length: 22 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.3 + 0.1,
      drift: (Math.random() - 0.5) * 0.15,
      opacity: Math.random() * 0.4 + 0.1,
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

  // Toggle bilingual
  const toggleBilingual = () => {
    setBilingual((b) => !b);
    setPulse(true);

    setTimeout(() => setPulse(false), 400);
  };

  const completedCount = MODULES.filter((m) => m.done).length;

  return (
    <section
      ref={heroRef}
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "#080F1E",
        fontFamily: "'Outfit', sans-serif",
        userSelect: "none",
      }}
    >
      {/* Particles */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        }}
      >
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: "50%",
              background: "#E63946",
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.03,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          pointerEvents: "none",
        }}
      />

      {/* Glow */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(230,57,70,0.08) 0%, transparent 70%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "-15%",
          left: "0%",
          width: 480,
          height: 480,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Main Layout */}
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          width: "100%",
          padding: "6rem 2rem 4rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
          alignItems: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* LEFT */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              width: "fit-content",
              padding: "6px 14px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#22c55e",
                boxShadow: "0 0 6px #22c55e",
                animation: "pulse 1.8s ease-in-out infinite",
              }}
            />

            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#94a3b8",
              }}
            >
              Bilingual Learning Excellence
            </span>
          </div>

          {/* Heading */}
          <h1
            style={{
              fontSize: "clamp(3rem, 5vw, 5rem)",
              fontWeight: 900,
              color: "#fff",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            Train.{" "}
            <span
              style={{
                color: "#E63946",
                display: "inline-block",
                minWidth: "6ch",
              }}
            >
              {displayed}
              <span
                style={{
                  borderRight: "3px solid #E63946",
                  marginLeft: 2,
                  animation: "blink 0.7s step-end infinite",
                }}
              />
            </span>
          </h1>

          {/* Description */}
          <p
            style={{
              fontSize: "1.05rem",
              color: "#94a3b8",
              lineHeight: 1.75,
              maxWidth: 500,
              margin: 0,
            }}
          >
            The Pest Academy is the next-generation bilingual hub for pest
            management professionals — license prep, compliance training, and
            expert strategy to unlock elite career trajectories.
          </p>

          {/* Buttons */}
          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <a
              href="#services"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#E63946",
                color: "#fff",
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "14px 28px",
                borderRadius: 999,
                textDecoration: "none",
              }}
            >
              Explore Courses →
            </a>

            <button
              onClick={toggleBilingual}
              style={{
                border: `1.5px solid ${
                  bilingual ? "#E63946" : "rgba(255,255,255,0.15)"
                }`,
                color: bilingual ? "#E63946" : "#64748b",
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "13px 20px",
                borderRadius: 999,
                background: bilingual
                  ? "rgba(230,57,70,0.08)"
                  : "transparent",
                cursor: "pointer",
                transition: "all 0.25s",
                transform: pulse ? "scale(1.06)" : "scale(1)",
              }}
            >
              🌐 {bilingual ? "EN / ES ✓" : "Bilingual"}
            </button>
          </div>

          {/* Stats */}
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.08)",
              paddingTop: "1.5rem",
              display: "flex",
              gap: "2.5rem",
            }}
          >
            {[
              {
                num: "100%",
                label: "Bilingual Hub",
                hover: "Every course available in English & Spanish",
              },
              {
                num: "CE",
                label: "Compliance Ready",
                hover: "Continuing Education credits included",
              },
              {
                num: "Pro",
                label: "License Prep",
                hover: "State exam preparation & practice tests",
              },
            ].map((s) => (
              <div
                key={s.label}
                onMouseEnter={() => setHoveredStat(s.label)}
                onMouseLeave={() => setHoveredStat(null)}
                style={{
                  position: "relative",
                }}
              >
                <div
                  style={{
                    fontSize: "1.75rem",
                    fontWeight: 900,
                    color:
                      hoveredStat === s.label ? "#E63946" : "#fff",
                  }}
                >
                  {s.num}
                </div>

                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "#475569",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginTop: 4,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT CARD FIXED */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 360,
            }}
          >
            <div
              style={{
                background: "rgba(15, 23, 42, 0.9)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 24,
                padding: "1.75rem",
                boxShadow:
                  "0 30px 80px rgba(0,0,0,0.5)",
              }}
            >
              {/* Card Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "1.25rem",
                }}
              >
                <div>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: 13,
                      color: "#fff",
                    }}
                  >
                    {bilingual
                      ? "Curso de Licencia"
                      : "License Prep Course"}
                  </div>

                  <div
                    style={{
                      fontSize: 11,
                      color: "#64748b",
                      marginTop: 2,
                    }}
                  >
                    {bilingual
                      ? "Bilingüe · En Español"
                      : "Bilingual · En Español"}
                  </div>
                </div>

                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "4px 10px",
                    borderRadius: 999,
                    background: "rgba(230,57,70,0.15)",
                    color: "#E63946",
                  }}
                >
                  {completedCount}/{MODULES.length}
                </div>
              </div>

              {/* Modules */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.6rem",
                }}
              >
                {MODULES.map((mod) => (
                  <div key={mod.id}>
                    <div
                      onClick={() =>
                        setActiveModule(
                          activeModule === mod.id
                            ? null
                            : mod.id
                        )
                      }
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "10px 12px",
                        borderRadius: 12,
                        cursor: "pointer",
                        background:
                          activeModule === mod.id
                            ? "rgba(230,57,70,0.1)"
                            : "transparent",
                      }}
                    >
                      <span>{mod.icon}</span>

                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: mod.done
                            ? "#e2e8f0"
                            : "#64748b",
                          flex: 1,
                        }}
                      >
                        {bilingual
                          ? mod.labelEs
                          : mod.label}
                      </span>
                    </div>

                    <div
                      style={{
                        overflow: "hidden",
                        maxHeight:
                          activeModule === mod.id
                            ? 80
                            : 0,
                        transition:
                          "max-height 0.3s ease",
                      }}
                    >
                      <div
                        style={{
                          padding:
                            "8px 12px 4px 36px",
                          fontSize: 11,
                          color: "#64748b",
                          lineHeight: 1.6,
                        }}
                      >
                        {bilingual
                          ? mod.detailEs
                          : mod.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress */}
              <div
                style={{
                  marginTop: "1.25rem",
                  paddingTop: "1.25rem",
                  borderTop:
                    "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent:
                      "space-between",
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: "#475569",
                    }}
                  >
                    {bilingual
                      ? "Progreso del Curso"
                      : "Course Progress"}
                  </span>

                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      color: "#E63946",
                    }}
                  >
                    {progress}%
                  </span>
                </div>

                <div
                  style={{
                    height: 6,
                    background: "#0f172a",
                    borderRadius: 999,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${progress}%`,
                      background:
                        "linear-gradient(90deg, #c0392b, #E63946)",
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>

              {/* Button */}
              <button
                style={{
                  marginTop: "1rem",
                  width: "100%",
                  padding: "12px",
                  borderRadius: 12,
                  background:
                    "rgba(230,57,70,0.15)",
                  border:
                    "1px solid rgba(230,57,70,0.3)",
                  color: "#E63946",
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: "pointer",
                }}
              >
                {bilingual
                  ? "Continuar Aprendiendo →"
                  : "Continue Learning →"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800;900&display=swap');

        @keyframes blink {
          0%,100% { opacity:1 }
          50% { opacity:0 }
        }

        @keyframes pulse {
          0%,100% { opacity:1 }
          50% { opacity:0.4 }
        }
      `}</style>
    </section>
  );
}