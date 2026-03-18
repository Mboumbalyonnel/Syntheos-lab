import React, { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Accueil", "À propos", "Services", "Projets", "Équipe", "Contact"];

const ServiceIcon = ({ type }) => {
  const icons = {
    database: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="16" cy="8" rx="12" ry="4"/>
        <path d="M4 8v8c0 2.21 5.37 4 12 4s12-1.79 12-4V8"/>
        <path d="M4 16v8c0 2.21 5.37 4 12 4s12-1.79 12-4v-8"/>
      </svg>
    ),
    code: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="10,10 4,16 10,22"/>
        <polyline points="22,10 28,16 22,22"/>
        <line x1="18" y1="6" x2="14" y2="26"/>
      </svg>
    ),
    chart: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="18" width="6" height="10" rx="1"/>
        <rect x="13" y="10" width="6" height="18" rx="1"/>
        <rect x="23" y="4" width="6" height="24" rx="1"/>
        <path d="M6 12 L16 7 L26 3" strokeDasharray="2 2"/>
      </svg>
    ),
    automation: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="16" r="4"/>
        <path d="M16 4v4M16 24v4M4 16h4M24 16h4"/>
        <path d="M7.76 7.76l2.83 2.83M21.41 21.41l2.83 2.83M7.76 24.24l2.83-2.83M21.41 10.59l2.83-2.83"/>
      </svg>
    ),
    ai: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="16" r="3"/>
        <circle cx="6" cy="10" r="2"/>
        <circle cx="26" cy="10" r="2"/>
        <circle cx="6" cy="22" r="2"/>
        <circle cx="26" cy="22" r="2"/>
        <circle cx="16" cy="4" r="2"/>
        <circle cx="16" cy="28" r="2"/>
        <line x1="16" y1="13" x2="16" y2="6"/>
        <line x1="16" y1="19" x2="16" y2="26"/>
        <line x1="13.4" y1="14.5" x2="8" y2="11.7"/>
        <line x1="18.6" y1="17.5" x2="24" y2="20.3"/>
        <line x1="18.6" y1="14.5" x2="24" y2="11.7"/>
        <line x1="13.4" y1="17.5" x2="8" y2="20.3"/>
      </svg>
    ),
    custom: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="10" height="10" rx="1"/>
        <rect x="18" y="4" width="10" height="10" rx="1"/>
        <rect x="4" y="18" width="10" height="10" rx="1"/>
        <rect x="18" y="18" width="10" height="10" rx="1"/>
      </svg>
    ),
  };
  return <div style={{ color: "#52b788" }}>{icons[type]}</div>;
};

const SERVICES = [
  {
    icon: "database",
    title: "Bases de Données",
    subtitle: "MongoDB · PostgreSQL · SQL/NoSQL",
    desc: "Architecture, modélisation et gestion de bases de données haute performance adaptées à chaque écosystème.",
    tag: "Data Engineering",
  },
  {
    icon: "code",
    title: "Développement Web & Mobile",
    subtitle: "React · Node.js · Next.js · API",
    desc: "Applications web et mobiles modernes, scalables et orientées expérience utilisateur avec les dernières technologies.",
    tag: "Full-Stack",
  },
  {
    icon: "chart",
    title: "Business Intelligence",
    subtitle: "Power BI · Recharts · Analytics",
    desc: "Tableaux de bord interactifs et analyses avancées pour transformer vos données en décisions stratégiques.",
    tag: "BI & Analytics",
  },
  {
    icon: "automation",
    title: "Automatisation & Digitalisation",
    subtitle: "Workflow · Reporting · Suivi",
    desc: "Digitalisation complète de vos processus métiers pour gagner en efficacité, traçabilité et performance.",
    tag: "Process Automation",
  },
  {
    icon: "ai",
    title: "Data Science & IA",
    subtitle: "Prévision · Segmentation · ML",
    desc: "Modèles prédictifs, analyse ROI et intelligence artificielle pour anticiper les tendances et optimiser vos résultats.",
    tag: "AI & Data Science",
  },
  {
    icon: "custom",
    title: "Solutions Sur Mesure",
    subtitle: "Entreprises · Institutions",
    desc: "Conception de systèmes d'information complets adaptés aux défis spécifiques de chaque organisation.",
    tag: "Custom Solutions",
  },
];

const PROJECTS = [
  {
    name: "DataPulse Dashboard",
    desc: "Plateforme de visualisation en temps réel pour une institution financière. Suivi de KPIs, alertes automatiques et reporting mensuel.",
    tech: ["React", "Node.js", "MongoDB", "Power BI"],
    impact: "+40% efficacité opérationnelle",
    color: "#2d6a4f",
  },
  {
    name: "LogiTrack Pro",
    desc: "Système de gestion logistique digitalisé pour une PME régionale. Suivi des stocks, livraisons et performances en temps réel.",
    tech: ["Next.js", "PostgreSQL", "REST API"],
    impact: "-30% coûts de gestion",
    color: "#1b4332",
  },
];

const TEAM = [
  {
    name: "Lyonnel Mboumba",
    role: "Fondateur & Lead Engineer",
    bio: "Data engineer/analyst, développeur et architecte de solutions numériques à fort impact. Spécialiste Node.js, React et Business Intelligence.",
    skills: ["Full-Stack Dev", "Data Engineering", "Architecture SI", "BI"],
    initials: "LM",
  },
  {
    name: "Équipe Technique",
    role: "Développeurs & Analystes",
    bio: "Une équipe pluridisciplinaire de talents passionnés, combinant expertise technique et vision produit pour livrer des solutions d'excellence.",
    skills: ["Frontend", "Backend", "DevOps", "Machine Learning"],
    initials: "ET",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimSection({ children, className = "", delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("");
  const [activeProject, setActiveProject] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => {
      setFormStatus("sent");
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  const dm = darkMode;
  const bg = dm ? "#0a0f0d" : "#f8faf9";
  const surface = dm ? "#111a15" : "#ffffff";
  const surfaceAlt = dm ? "#162019" : "#f0f7f2";
  const border = dm ? "#1e3328" : "#d4ead9";
  const text = dm ? "#e8f5ec" : "#0f2218";
  const textMuted = dm ? "#6b9c7a" : "#4a7c5e";
  const accent = "#2d6a4f";
  const accentLight = "#52b788";
  const navBg = dm
    ? `rgba(10,15,13,${scrollY > 50 ? 0.96 : 0.7})`
    : `rgba(248,250,249,${scrollY > 50 ? 0.98 : 0.8})`;

  return (
    <div style={{ background: bg, color: text, fontFamily: "'Georgia', 'Garamond', serif", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${bg}; }
        ::-webkit-scrollbar-thumb { background: ${accent}; border-radius: 2px; }
        .nav-link { cursor: pointer; transition: color 0.3s; font-family: 'DM Sans', sans-serif; font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; }
        .nav-link:hover { color: ${accentLight}; }
        .btn-primary { background: ${accent}; color: #fff; border: none; padding: 14px 32px; font-family: 'DM Sans', sans-serif; font-size: 13px; letter-spacing: 0.15em; text-transform: uppercase; cursor: pointer; transition: all 0.3s; clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%); }
        .btn-primary:hover { background: ${accentLight}; transform: translateY(-2px); box-shadow: 0 12px 32px rgba(45,106,79,0.35); }
        .btn-outline { background: transparent; color: ${text}; border: 1px solid ${border}; padding: 14px 32px; font-family: 'DM Sans', sans-serif; font-size: 13px; letter-spacing: 0.15em; text-transform: uppercase; cursor: pointer; transition: all 0.3s; }
        .btn-outline:hover { border-color: ${accent}; color: ${accent}; transform: translateY(-2px); }
        .service-card { background: ${surface}; border: 1px solid ${border}; padding: 36px 28px; transition: all 0.4s; position: relative; overflow: hidden; cursor: default; }
        .service-card::before { content: ''; position: absolute; top: 0; left: 0; width: 3px; height: 0; background: linear-gradient(to bottom, ${accentLight}, ${accent}); transition: height 0.4s ease; }
        .service-card:hover::before { height: 100%; }
        .service-card:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(45,106,79,0.15); border-color: ${accentLight}; }
        .service-icon { transition: transform 0.4s ease; display: inline-block; }
        .service-card:hover .service-icon { transform: scale(1.12) translateY(-2px); }
        .project-card { transition: all 0.4s; cursor: pointer; }
        .project-card:hover { transform: translateY(-8px); }
        .team-card { background: ${surface}; border: 1px solid ${border}; padding: 40px 32px; transition: all 0.4s; }
        .team-card:hover { box-shadow: 0 16px 48px rgba(45,106,79,0.12); border-color: ${accentLight}; }
        .form-input { width: 100%; background: ${surfaceAlt}; border: 1px solid ${border}; color: ${text}; padding: 14px 18px; font-family: 'DM Sans', sans-serif; font-size: 14px; outline: none; transition: border-color 0.3s; }
        .form-input:focus { border-color: ${accentLight}; }
        .tag-chip { display: inline-block; background: ${surfaceAlt}; border: 1px solid ${border}; color: ${textMuted}; font-family: 'DM Sans', sans-serif; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; padding: 4px 12px; }
        .section-label { font-family: 'DM Sans', sans-serif; font-size: 11px; letter-spacing: 0.25em; text-transform: uppercase; color: ${accentLight}; margin-bottom: 12px; display: block; }
        .gold-line { width: 60px; height: 2px; background: linear-gradient(to right, ${accent}, ${accentLight}); margin: 20px 0; }
        .skill-pill { background: ${surfaceAlt}; border: 1px solid ${border}; color: ${textMuted}; font-family: 'DM Sans', sans-serif; font-size: 11px; padding: 5px 14px; letter-spacing: 0.08em; }
        .mobile-menu { position: fixed; top: 0; left: 0; width: 100%; height: 100vh; background: ${dm ? '#0a0f0d' : '#f8faf9'}; z-index: 200; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 32px; }
        .noise-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; opacity: 0.025; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E"); }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
          .hero-btns { flex-direction: column; align-items: center; }
          .services-grid { grid-template-columns: 1fr !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
          .team-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .hero-title { font-size: clamp(42px, 10vw, 80px) !important; }
          .stats-row { grid-template-columns: repeat(2, 1fr) !important; }
          .about-grid { grid-template-columns: 1fr !important; }
        }
        @keyframes rotate-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        textarea.form-input { resize: vertical; min-height: 120px; }
      `}</style>

      <div className="noise-overlay" />

      <div style={{
        position: "fixed", left: cursorPos.x - 200, top: cursorPos.y - 200,
        width: 400, height: 400, borderRadius: "50%",
        background: `radial-gradient(circle, rgba(45,106,79,0.06) 0%, transparent 70%)`,
        pointerEvents: "none", zIndex: 1, transition: "left 0.1s, top 0.1s",
      }} />

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: navBg, backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${scrollY > 50 ? border : "transparent"}`,
        transition: "all 0.4s",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }} onClick={() => scrollTo("hero")}>
            <div style={{ width: 36, height: 36 }}>
              <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
                <polygon points="18,2 34,12 34,24 18,34 2,24 2,12" fill="none" stroke={accent} strokeWidth="1.5"/>
                <polygon points="18,8 28,14 28,22 18,28 8,22 8,14" fill={accent} opacity="0.15"/>
                <circle cx="18" cy="18" r="4" fill={accentLight}/>
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, letterSpacing: "0.05em", color: text, lineHeight: 1 }}>Syntheos</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, letterSpacing: "0.3em", textTransform: "uppercase", color: textMuted, lineHeight: 1.2 }}>Lab</div>
            </div>
          </div>

          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 36 }}>
            {NAV_LINKS.map(l => (
              <span key={l} className="nav-link" style={{ color: textMuted }}
                onClick={() => scrollTo(l.toLowerCase().replace("à ", "").replace(" ", "-"))}>
                {l}
              </span>
            ))}
            <button onClick={() => setDarkMode(!dm)} style={{ background: "none", border: `1px solid ${border}`, color: textMuted, width: 36, height: 36, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, transition: "all 0.3s" }}>
              {dm ? "☀" : "◑"}
            </button>
          </div>

          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "none", background: "none", border: "none", cursor: "pointer", flexDirection: "column", gap: 5, padding: 4 }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                width: 24, height: 1.5, background: text, display: "block", transition: "all 0.3s",
                transform: menuOpen ? (i === 0 ? "rotate(45deg) translate(5px,5px)" : i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "scaleX(0)") : "none",
                opacity: (menuOpen && i === 1) ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          {NAV_LINKS.map(l => (
            <span key={l} onClick={() => scrollTo(l.toLowerCase().replace("à ", "").replace(" ", "-"))}
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, color: text, cursor: "pointer", fontWeight: 300 }}>
              {l}
            </span>
          ))}
          <button onClick={() => setDarkMode(!dm)} style={{ background: "none", border: `1px solid ${border}`, color: textMuted, padding: "8px 20px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.1em" }}>
            {dm ? "Mode Clair" : "Mode Sombre"}
          </button>
        </div>
      )}

      {/* HERO */}
      <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 72 }}>
        <div style={{ position: "absolute", top: "10%", right: "-5%", width: "50%", height: "80%", opacity: 0.04, background: `radial-gradient(circle, ${accentLight} 0%, transparent 60%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "20%", right: "5%", width: 500, height: 500, opacity: dm ? 0.06 : 0.04, animation: "rotate-slow 40s linear infinite", pointerEvents: "none" }}>
          <svg viewBox="0 0 500 500" fill="none">
            <polygon points="250,10 490,140 490,360 250,490 10,360 10,140" stroke={accentLight} strokeWidth="1" fill="none"/>
            <polygon points="250,60 440,165 440,335 250,440 60,335 60,165" stroke={accent} strokeWidth="0.5" fill="none"/>
            <circle cx="250" cy="250" r="120" stroke={accentLight} strokeWidth="0.5" fill="none" strokeDasharray="4 8"/>
          </svg>
        </div>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 32px", position: "relative", zIndex: 2, width: "100%" }}>
          <AnimSection delay={0}>
            <span className="section-label">✦ Ingénierie • Développement • Data • Innovation Digitale</span>
          </AnimSection>
          <AnimSection delay={0.1}>
            <h1 className="hero-title" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(52px, 8vw, 96px)", fontWeight: 300, lineHeight: 1.05, letterSpacing: "-0.02em", color: text, maxWidth: 700, marginBottom: 8 }}>
              Syntheos<br /><span style={{ fontStyle: "italic", color: accentLight }}>Lab</span>
            </h1>
          </AnimSection>
          <AnimSection delay={0.2}>
            <div className="gold-line" />
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(15px, 2vw, 18px)", color: textMuted, maxWidth: 520, lineHeight: 1.75, marginBottom: 48, fontWeight: 300 }}>
              Nous transformons vos données et idées en solutions numériques d'élite, du développement sur mesure à l'intelligence artificielle, pour des entreprises qui refusent la médiocrité.
            </p>
          </AnimSection>
          <AnimSection delay={0.3}>
            <div className="hero-btns" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => scrollTo("services")}>Découvrir nos services</button>
              <button className="btn-outline" onClick={() => scrollTo("contact")}>Nous contacter</button>
            </div>
          </AnimSection>
          <AnimSection delay={0.5}>
            <div className="stats-row" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, marginTop: 80, background: border, maxWidth: 600 }}>
              {[["6+", "Services"], ["4+", "Projets"], ["100%", "Sur mesure"], ["1,5", "Années"]].map(([n, l]) => (
                <div key={l} style={{ background: surface, padding: "20px 16px", textAlign: "center" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 600, color: accentLight }}>{n}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: textMuted, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ABOUT */}
      <section id="propos" style={{ padding: "120px 32px", background: surfaceAlt }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <AnimSection>
              <span className="section-label">✦ Notre identité</span>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 4vw, 54px)", fontWeight: 300, lineHeight: 1.1, letterSpacing: "-0.01em", color: text, marginBottom: 20 }}>
                L'excellence digitale,<br /><span style={{ fontStyle: "italic", color: accentLight }}>par design.</span>
              </h2>
              <div className="gold-line" />
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: textMuted, lineHeight: 1.85, fontWeight: 300, marginBottom: 24 }}>
                Syntheos Lab est un laboratoire d'ingénierie digitale fondé sur une conviction : chaque organisation mérite des outils numériques à la hauteur de son ambition. Nous combinons rigueur technique, vision stratégique et créativité pour livrer des solutions qui créent un avantage compétitif durable.
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: textMuted, lineHeight: 1.85, fontWeight: 300 }}>
                De l'architecture de données à l'automatisation complète des processus, notre expertise couvre l'intégralité de la chaîne de valeur digitale avec une exigence constante sur la qualité et l'impact mesurable.
              </p>
            </AnimSection>
            <AnimSection delay={0.2}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: border }}>
                {[
                  { icon: "◎", title: "Mission", desc: "Transformer les données et processus en leviers de croissance concrets et mesurables." },
                  { icon: "◈", title: "Vision", desc: "Être le partenaire technologique de référence pour les organisations ambitieuses." },
                  { icon: "◆", title: "Innovation", desc: "Adopter les meilleures technologies du marché au service de solutions pragmatiques." },
                  { icon: "◉", title: "Excellence", desc: "Chaque livrable respecte les standards les plus élevés de l'industrie." },
                ].map(v => (
                  <div key={v.title} style={{ background: surface, padding: "28px 22px" }}>
                    <div style={{ fontSize: 20, color: accentLight, marginBottom: 10 }}>{v.icon}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, color: text, marginBottom: 8 }}>{v.title}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: textMuted, lineHeight: 1.7 }}>{v.desc}</div>
                  </div>
                ))}
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "120px 32px", background: bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <span className="section-label" style={{ display: "block", textAlign: "center" }}>✦ Ce que nous faisons</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 4vw, 54px)", fontWeight: 300, color: text, letterSpacing: "-0.01em", textAlign: "center" }}>
              Nos <span style={{ fontStyle: "italic", color: accentLight }}>services</span>
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: textMuted, maxWidth: 500, margin: "16px auto 72px", lineHeight: 1.7, textAlign: "center" }}>
              Un spectre complet de solutions pour digitaliser, analyser et optimiser chaque dimension de votre organisation.
            </p>
          </AnimSection>
          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: border }}>
            {SERVICES.map((s, i) => (
              <AnimSection key={s.title} delay={i * 0.08}>
                <div className="service-card" style={{ height: "100%", background: surface }}>
                  <span className="tag-chip" style={{ marginBottom: 24 }}>{s.tag}</span>
                  <div className="service-icon" style={{ marginBottom: 20 }}>
                    <ServiceIcon type={s.icon} />
                  </div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, color: text, marginBottom: 6 }}>{s.title}</h3>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: accentLight, letterSpacing: "0.05em", marginBottom: 14 }}>{s.subtitle}</div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: textMuted, lineHeight: 1.75 }}>{s.desc}</p>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projets" style={{ padding: "120px 32px", background: surfaceAlt }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <span className="section-label">✦ Notre portfolio</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 4vw, 54px)", fontWeight: 300, color: text, letterSpacing: "-0.01em", marginBottom: 56 }}>
              Réalisations <span style={{ fontStyle: "italic", color: accentLight }}>& Impact</span>
            </h2>
          </AnimSection>
          <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
            {PROJECTS.map((p, i) => (
              <AnimSection key={p.name} delay={i * 0.1}>
                <div className="project-card"
                  onClick={() => setActiveProject(activeProject === i ? null : i)}
                  style={{ background: surface, border: `1px solid ${activeProject === i ? accentLight : border}`, overflow: "hidden" }}>
                  <div style={{ height: 6, background: `linear-gradient(to right, ${p.color}, ${accentLight})` }} />
                  <div style={{ padding: "28px 28px 24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                      <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, color: text }}>{p.name}</h3>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: accentLight, background: surfaceAlt, border: `1px solid ${border}`, padding: "4px 10px", whiteSpace: "nowrap", marginLeft: 12 }}>
                        {p.impact}
                      </span>
                    </div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: textMuted, lineHeight: 1.75, marginBottom: 20 }}>{p.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {p.tech.map(t => <span key={t} className="tag-chip">{t}</span>)}
                    </div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="équipe" style={{ padding: "120px 32px", background: bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <span className="section-label" style={{ display: "block", textAlign: "center" }}>✦ Les talents derrière Syntheos</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 4vw, 54px)", fontWeight: 300, color: text, letterSpacing: "-0.01em", textAlign: "center", marginBottom: 72 }}>
              Notre <span style={{ fontStyle: "italic", color: accentLight }}>expertise</span>
            </h2>
          </AnimSection>
          <div className="team-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 1, background: border, maxWidth: 900, margin: "0 auto" }}>
            {TEAM.map((m, i) => (
              <AnimSection key={m.name} delay={i * 0.15}>
                <div className="team-card" style={{ height: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24 }}>
                    <div style={{ width: 60, height: 60, background: `linear-gradient(135deg, ${accent}, ${accentLight})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, color: "#fff" }}>{m.initials}</span>
                    </div>
                    <div>
                      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, color: text }}>{m.name}</div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: accentLight, letterSpacing: "0.06em" }}>{m.role}</div>
                    </div>
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: textMuted, lineHeight: 1.8, marginBottom: 24 }}>{m.bio}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {m.skills.map(s => <span key={s} className="skill-pill">{s}</span>)}
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "120px 32px", background: surfaceAlt }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <span className="section-label">✦ Travaillons ensemble</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 4vw, 54px)", fontWeight: 300, color: text, letterSpacing: "-0.01em", marginBottom: 56 }}>
              Démarrons votre <span style={{ fontStyle: "italic", color: accentLight }}>projet</span>
            </h2>
          </AnimSection>
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
            <AnimSection>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: textMuted, lineHeight: 1.85, marginBottom: 48, fontWeight: 300, maxWidth: 420 }}>
                Vous avez un projet, une idée ou un défi à relever ? Nous sommes à l'écoute. Décrivez-nous votre besoin et nous vous répondons dans les 24 heures avec une première analyse.
              </p>
              {[
                { icon: "✉", label: "Email", value: "lyonnelmboumba2003@gmail.com", href: "mailto:lyonnelmboumba2003@gmail.com" },
                { icon: "in", label: "LinkedIn", value: "Lyonnel Mboumba", href: "https://www.linkedin.com/notifications/?filter=all" },
              ].map(c => (
                <div key={c.label} style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 24 }}>
                  <div style={{ width: 44, height: 44, background: surface, border: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: accentLight }}>
                    {c.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: textMuted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 3 }}>{c.label}</div>
                    <a href={c.href} target="_blank" rel="noreferrer"
                      style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: text, textDecoration: "none", transition: "color 0.3s" }}
                      onMouseEnter={e => e.target.style.color = accentLight}
                      onMouseLeave={e => e.target.style.color = text}>
                      {c.value}
                    </a>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 48, padding: "24px", background: surface, border: `1px solid ${border}`, borderLeft: `3px solid ${accentLight}` }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontStyle: "italic", color: text, lineHeight: 1.5 }}>
                  "Notre promesse : transformer chaque projet en une réussite mesurable."
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: textMuted, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 12 }}>
                  Lyonnel Mboumba, Fondateur
                </div>
              </div>
            </AnimSection>

            <AnimSection delay={0.2}>
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: textMuted, letterSpacing: "0.12em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Votre nom</label>
                  <input className="form-input" placeholder="Jean Dupont" value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: textMuted, letterSpacing: "0.12em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Email professionnel</label>
                  <input className="form-input" type="email" placeholder="jean@entreprise.com" value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                </div>
                <div>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: textMuted, letterSpacing: "0.12em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Décrivez votre projet</label>
                  <textarea className="form-input" placeholder="Parlez-nous de votre besoin, vos objectifs, votre délai..." value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })} required />
                </div>
                <button type="submit" className="btn-primary" style={{ marginTop: 8, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  {formStatus === "sending" ? "Envoi en cours..." : formStatus === "sent" ? "✓ Message envoyé !" : "Envoyer le message"}
                </button>
                {formStatus === "sent" && (
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: accentLight, textAlign: "center", padding: 12, background: surface, border: `1px solid ${border}` }}>
                    Merci ! Nous vous répondrons dans les 24 heures.
                  </div>
                )}
              </form>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: dm ? "#060d09" : "#0f2218", padding: "48px 32px 32px", color: "#6b9c7a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24, marginBottom: 40, paddingBottom: 40, borderBottom: "1px solid #1e3328" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <svg viewBox="0 0 36 36" fill="none" style={{ width: 32, height: 32 }}>
                <polygon points="18,2 34,12 34,24 18,34 2,24 2,12" fill="none" stroke="#2d6a4f" strokeWidth="1.5"/>
                <circle cx="18" cy="18" r="4" fill="#52b788"/>
              </svg>
              <div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, color: "#b7d4bf", letterSpacing: "0.05em" }}>Syntheos Lab</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, letterSpacing: "0.3em", textTransform: "uppercase", color: "#4a7c5e" }}>Ingénierie digitale</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
              {NAV_LINKS.map(l => (
                <span key={l}
                  onClick={() => scrollTo(l.toLowerCase().replace("à ", "").replace(" ", "-"))}
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", transition: "color 0.3s" }}
                  onMouseEnter={e => e.target.style.color = "#52b788"}
                  onMouseLeave={e => e.target.style.color = "#6b9c7a"}>
                  {l}
                </span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12 }}>© 2025 Syntheos Lab — Tous droits réservés</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontStyle: "italic", color: "#3d6b52" }}>Engineering the future, one solution at a time.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}