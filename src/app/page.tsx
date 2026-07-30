"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight, FaInstagram, FaXTwitter, FaLocationDot, FaGlobe, FaChevronLeft, FaChevronRight, FaChevronUp, FaChevronDown } from 'react-icons/fa6';
import IndiaMapComponent from '../components/IndiaMapComponent';
import Typewriter from './components/Typewriter';
import ScrambleText from './components/ScrambleText';
import BootSequence from './components/BootSequence';
import HudFrame from './components/HudFrame';
import Ticker from './components/Ticker';

/* ========================================
   Section & Ticker Metadata
   ======================================== */
const SECTION_META = [
  { id: 'origin', label: 'Origin' },
  { id: 'archives', label: 'Archives' },
  { id: 'stack', label: 'Stack' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' },
];

const TICKER_ITEMS = [
  'Available for internships 2026',
  'AI/ML systems',
  'Distributed networks',
  'WebRTC meshes',
  'PyTorch research',
  'Zero-trust escrow',
  'Open to remote — worldwide',
];

/* ========================================
   Staggered Animation Variants
   ======================================== */
const slideVariants: any = {
  initial: { opacity: 0, x: 80 },
  enter: {
    opacity: 1, x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.08, delayChildren: 0.1 }
  },
  exit: { opacity: 0, x: -80, transition: { duration: 0.3, ease: "easeIn" } }
};

const childVariants: any = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const cardVariants: any = {
  initial: { opacity: 0, y: 30, scale: 0.97 },
  enter: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

/* ========================================
   Magnetic Tilt Hook
   ======================================== */
function useMagneticTilt() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return { ref, rotateX, rotateY, handleMouseMove, handleMouseLeave };
}

/* ========================================
   Live Clock Component
   ======================================== */
function LiveClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
      const h = ist.getHours().toString().padStart(2, '0');
      const m = ist.getMinutes().toString().padStart(2, '0');
      const s = ist.getSeconds().toString().padStart(2, '0');
      setTime(`${h}:${m}:${s} IST`);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return <span className="footer-clock">{time}</span>;
}

/* ========================================
   Decorative Helpers
   ======================================== */
const CornerTicks = () => (
  <span className="card-ticks" aria-hidden="true">
    <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
  </span>
);

const Sheen = () => <span className="sheen" aria-hidden="true" />;

/* ========================================
   Progress Indicator Component
   ======================================== */
function ProgressIndicator({ current, total, onNavigate }: { current: number; total: number; onNavigate: (i: number) => void }) {
  return (
    <div className="progress-bar" role="tablist" aria-label="Section progress">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="progress-segment"
          onClick={() => onNavigate(i)}
          role="tab"
          aria-selected={i === current}
          aria-label={SECTION_META[i].label}
          title={SECTION_META[i].label}
        >
          <div
            className="progress-segment-fill"
            style={{ transform: i <= current ? 'scaleX(1)' : 'scaleX(0)' }}
          />
        </div>
      ))}
    </div>
  );
}

/* ========================================
   Main Component
   ======================================== */
export default function Home() {
  const [currentSection, setCurrentSection] = useState(0);
  const [booted, setBooted] = useState(true);
  const [wipeKey, setWipeKey] = useState(0);
  const totalSections = SECTION_META.length;

  // Boot gate + deep link support
  useEffect(() => {
    if (!sessionStorage.getItem('hk-booted')) setBooted(false);

    const params = new URLSearchParams(window.location.search);
    const sec = params.get('section');
    if (sec) {
      const n = parseInt(sec, 10);
      if (!isNaN(n)) setCurrentSection(Math.min(Math.max(n, 0), totalSections - 1));
    }
  }, [totalSections]);

  const triggerWipe = () => setWipeKey((k) => k + 1);

  const goTo = useCallback((i: number) => {
    setCurrentSection((prev) => {
      if (i === prev) return prev;
      triggerWipe();
      return i;
    });
  }, []);

  const nextSection = useCallback(() => {
    triggerWipe();
    setCurrentSection((prev) => (prev + 1) % totalSections);
  }, [totalSections]);

  const prevSection = useCallback(() => {
    triggerWipe();
    setCurrentSection((prev) => (prev - 1 + totalSections) % totalSections);
  }, [totalSections]);

  // Keyboard navigation: arrows + number keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextSection();
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevSection();
      else if (/^[1-5]$/.test(e.key)) goTo(parseInt(e.key, 10) - 1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSection, prevSection, goTo]);

  // Trackpad / Mouse wheel navigation
  useEffect(() => {
    let lastWheelTime = 0;
    
    const handleWheel = (e: WheelEvent) => {
      // Ignore small scroll events to avoid accidental triggers from sensitive trackpads
      if (Math.abs(e.deltaY) < 30) return;
      
      const now = Date.now();
      // Enforce an 800ms cooldown between slide transitions
      if (now - lastWheelTime < 800) return;
      
      // If the target is inside a scrollable area, check if we are at the boundaries
      const target = e.target as HTMLElement;
      const scrollable = target.closest('.project-scroll-area, .slide-content') as HTMLElement;
      
      if (scrollable) {
         const isAtTop = scrollable.scrollTop <= 0;
         const isAtBottom = Math.ceil(scrollable.scrollTop + scrollable.clientHeight) >= scrollable.scrollHeight;
         
         // Let native scroll happen if not at the boundaries
         if (e.deltaY > 0 && !isAtBottom) return;
         if (e.deltaY < 0 && !isAtTop) return;
      }
      
      if (e.deltaY > 0) nextSection();
      else prevSection();
      
      lastWheelTime = now;
    };
    
    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [nextSection, prevSection]);

  // Swipe gesture support
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    // Only trigger if horizontal swipe is dominant and significant
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) nextSection();
      else prevSection();
    }
    touchStart.current = null;
  };

  const projects = [
    { title: "HarshPay", tech: ["Flutter", "Next.js", "WebRTC"], desc: "Offline-first P2P payment ecosystem with zero-trust match-and-settle escrow engine.", id: "harshpay", status: "Production", github: "https://github.com/Harshkumar2306/Harsh-Pay-App", live: "https://harsh-bank.vercel.app/" },
    { title: "Axiom v1 (114M)", tech: ["114M LLM", "Transformer", "PyTorch"], desc: "Post-Mortem & Deep Architecture Analysis of a legacy 114 Million parameter autoregressive model.", id: "axiom-v1", status: "Research", github: "https://github.com/Harshkumar2306/LLM2", live: "https://axiom0-gamma.vercel.app/" },
    { title: "Voice AI Orchestrator", tech: ["FastAPI", "React", "LangGraph"], desc: "Multi-agent voice AI platform utilizing Vapi for telephony and LangGraph for transcript evaluation.", id: "voice-ai-orchestrator", status: "Production", github: "https://github.com/Harshkumar2306/voice-ai-orchestrator", live: "https://voice-ai-orchestrator.vercel.app/" },
    { title: "ATC Simulator", tech: ["MERN", "WebSocket", "Canvas"], desc: "Real-time ATC simulation with 20Hz backend physics and decoupled 60Hz frontend.", id: "atc-simulator", status: "Production", github: "https://github.com/Harshkumar2306/ATC-Simulator-", live: "https://atc-simulator-five.vercel.app/" },
    { title: "TalkToMe", tech: ["MERN", "Socket.io", "WebRTC"], desc: "Real-time communication platform supporting 500+ connections via WebRTC Mesh.", id: "talktome", status: "Production", github: "https://github.com/Harshkumar2306/talk-to-me", live: "https://talk-to-me-pied.vercel.app/" },
    { title: "Sea Animal Classifier", tech: ["PyTorch", "FastAPI", "React"], desc: "PyTorch classification model achieving 94.16% accuracy across 23 marine species.", id: "sea-animal-classifier", status: "Research Architecture", github: "https://github.com/Harshkumar2306/Sea-Animal-Classifier", live: "https://sea-animal-classifier.vercel.app/" },
    { title: "SmartAgro", tech: ["React", "FastAPI", "Scikit-Learn"], desc: "Precision agriculture via Unsupervised K-Means clustering on multi-spectral indices.", id: "smartagro", status: "Production", github: "https://github.com/Harshkumar2306/SmartAgro", live: "https://smart-agro-eight.vercel.app/" }
  ];

  // Magnetic tilt hooks for project cards
  const tilt0 = useMagneticTilt();
  const tilt1 = useMagneticTilt();
  const tilt2 = useMagneticTilt();
  const tilt3 = useMagneticTilt();
  const tilt4 = useMagneticTilt();
  const tilt5 = useMagneticTilt();
  const tilt6 = useMagneticTilt();
  const tilts = [tilt0, tilt1, tilt2, tilt3, tilt4, tilt5, tilt6];

  return (
    <main
      style={{ overflow: 'hidden', height: '100dvh', display: 'flex', flexDirection: 'column', position: 'relative' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Boot Sequence — once per session */}
      {!booted && (
        <BootSequence onDone={() => {
          sessionStorage.setItem('hk-booted', '1');
          setBooted(true);
        }} />
      )}

      {/* Futuristic HUD chrome */}
      <HudFrame />

      {/* Section transition scan wipe */}
      {wipeKey > 0 && (
        <motion.div
          key={wipeKey}
          className="scan-wipe"
          initial={{ top: '-2%' }}
          animate={{ top: '102%' }}
          transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
          onAnimationComplete={() => setWipeKey(0)}
        />
      )}

      {/* Floating Edge Navigation (mobile / touch) */}
      <motion.button
        className="nav-btn nav-btn-prev"
        whileHover={{ scale: 1.1, backgroundColor: '#1A1A1A', color: '#F5F3EC' }}
        whileTap={{ scale: 0.9 }}
        onClick={prevSection}
        aria-label="Previous section"
      >
        <FaChevronLeft size={20} />
      </motion.button>

      <motion.button
        className="nav-btn nav-btn-next"
        whileHover={{ scale: 1.1, backgroundColor: '#1A1A1A', color: '#F5F3EC' }}
        whileTap={{ scale: 0.9 }}
        onClick={nextSection}
        aria-label="Next section"
      >
        <FaChevronRight size={20} />
      </motion.button>

      {/* Nav Pod — desktop section navigator */}
      <div className="nav-pod" role="navigation" aria-label="Section navigator">
        <button className="nav-pod-btn" onClick={prevSection} aria-label="Previous section">
          <FaChevronUp size={12} />
        </button>
        {SECTION_META.map((s, i) => (
          <button
            key={s.id}
            className={`nav-pod-item ${i === currentSection ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to ${s.label}`}
            aria-current={i === currentSection}
          >
            <span className="nav-pod-label">{s.label}</span>
            <span className="nav-pod-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="nav-pod-tick" />
          </button>
        ))}
        <button className="nav-pod-btn" onClick={nextSection} aria-label="Next section">
          <FaChevronDown size={12} />
        </button>
      </div>

      {/* Navigation Bar */}
      <nav className="navbar">
          <div className="logo" style={{ cursor: 'none', zIndex: 10, position: 'relative', display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => goTo(0)}>
            <img src="https://static.moxtcontent.com/public/resource/ai/gen/77c93b90-258c-4d44-a251-10b121f882e6.jpeg" alt="Harsh Kumar" style={{ width: '32px', height: '32px', borderRadius: '6px', objectFit: 'cover', border: '1px solid rgba(0,0,0,0.1)' }} />
            <div className="logo-text">
              HARSH<span style={{ fontWeight: 400 }}>KUMAR</span>
            </div>
          </div>

          <div className="nav-actions">
            <span className="label mono" style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>
              {String(currentSection + 1).padStart(2, '0')} / {String(totalSections).padStart(2, '0')} — {SECTION_META[currentSection].label.toUpperCase()}
            </span>
            <button onClick={() => goTo(4)} className="submit-btn" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'inherit' }}>
              CONTACT <FaArrowRight size={14} />
            </button>
          </div>
      </nav>

      {/* Progress Indicator */}
      <ProgressIndicator current={currentSection} total={totalSections} onNavigate={goTo} />

      {/* Main Slider Content */}
      <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">

          {/* SECTION 0: HERO & ABOUT */}
          {currentSection === 0 && (
            <motion.div key="sec0" variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content slide-content-hero">
              {/* Radar rings backdrop */}
              <div className="radar-wrap" aria-hidden="true">
                <div className="radar-ring r1"><span className="blip" /></div>
                <div className="radar-ring r2" />
              </div>
              <div className="section-number">01</div>
              <section className="section" style={{ textAlign: 'center', paddingTop: '10px', paddingBottom: '0px', position: 'relative', zIndex: 1 }}>
                <div className="container">
                  <motion.div variants={childVariants} style={{ display: 'inline-block' }}>
                    <div className="hero-brackets">
                      <h1 className="title glitch-title" data-text="Digital Architect" style={{ marginBottom: 0, padding: '0 10px' }}>
                        <ScrambleText text="Digital Architect" duration={1100} delay={booted ? 300 : 2100} />
                      </h1>
                    </div>
                  </motion.div>
                  <motion.div variants={childVariants}>
                    <p className="subtitle" style={{ marginBottom: 'var(--space-1)' }}>
                      <Typewriter text="Harsh Kumar | India" speed={60} delay={400} />
                    </p>
                  </motion.div>

                  <motion.div variants={childVariants} className="kbd-hint" aria-hidden="true">
                    <span className="kbd-desktop"><kbd>←</kbd> <kbd>→</kbd> navigate</span>
                    <span className="kbd-desktop"><kbd>1–5</kbd> jump</span>
                    <span>swipe on touch</span>
                  </motion.div>

                  <motion.div variants={childVariants} className="grid-2" style={{ borderTop: '1px solid rgba(0,0,0,0.1)', padding: 'var(--space-3) 0', marginTop: 'var(--space-2)', textAlign: 'left', gap: 'var(--space-4)' }}>
                    <div>
                      <span className="label label-muted">01 — ORIGIN</span>
                      <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: 800, marginTop: 'var(--space-1)', marginBottom: 'var(--space-1)' }}>Why I engineer?</h3>
                      <div className="body-text" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                        <p>I was that kid who didn&apos;t just use software—I broke it, reverse-engineered it, and rebuilt it to run offline.</p>
                        <p>I quickly realized the world&apos;s hardest problems aren&apos;t solved by standard frameworks. They&apos;re solved by architecting resilient systems and training models that see what we can&apos;t. I exist to be one of those people.</p>
                        <p>I build decentralized networks and train high-dimensional AI. I stay up until 3AM optimizing WebRTC meshes because nobody else will. That&apos;s the short version.</p>
                      </div>
                    </div>
                    <div>
                      <span className="label label-muted">02 — THE WORK</span>
                      <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: 800, marginTop: 'var(--space-1)', marginBottom: 'var(--space-1)' }}>What do I actually build?</h3>
                      <div className="body-text" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                        <p>Honestly? The hard stuff. And that&apos;s exactly how I like it.</p>
                        <p>Whether it&apos;s training 50-million parameter PyTorch models to classify marine life, engineering zero-trust offline payment escrows, or deploying decentralized real-time meshes capable of supporting hundreds of concurrent nodes.</p>
                        <p>If it is complex, highly-concurrent, and requires pushing systems and servers to their absolute architectural limits—that is my domain.</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </section>
            </motion.div>
          )}

          {/* SECTION 1: PROJECTS */}
          {currentSection === 1 && (
            <motion.div key="sec1" variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content">
              <div className="section-number">02</div>
              <section className="section" style={{ paddingTop: 'clamp(50px, 8vh, 90px)' }}>
                <div className="container project-scroll-area" style={{ paddingBottom: 'var(--space-8)' }}>
                  <motion.div variants={childVariants} style={{ textAlign: 'center', marginTop: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                    <h2 className="title section-title glitch-title" data-text="PROJECT ARCHIVES" style={{ marginBottom: 0 }}>PROJECT ARCHIVES</h2>
                    <p className="label label-muted">DEEP DIVE ENGINEERING CASE STUDIES</p>
                  </motion.div>

                  <div className="grid-2">
                    {projects.map((proj, idx) => (
                      <motion.div variants={cardVariants} key={proj.id}>
                        <div className="award-card-container">
                          <div className="award-card-offset"></div>
                          <CornerTicks />
                          <motion.div
                            ref={tilts[idx].ref}
                            className="award-card magnetic-card"
                            style={{ rotateX: tilts[idx].rotateX, rotateY: tilts[idx].rotateY }}
                            onMouseMove={tilts[idx].handleMouseMove}
                            onMouseLeave={tilts[idx].handleMouseLeave}
                            whileHover={{ x: 4, y: 4 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          >
                            <Sheen />
                            <div className="project-card-header">
                              <div>
                                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>{proj.title}</h3>
                                <p className="label label-muted">
                                  <span className="card-index">P.{String(idx + 1).padStart(2, '0')}</span> — {proj.status}
                                </p>
                              </div>
                              <div className="project-card-actions">
                                <motion.a whileHover={{ y: -2, backgroundColor: '#1A1A1A', color: '#F5F3EC' }} href={proj.github} target="_blank" className="label" style={{ border: '1px solid rgba(0,0,0,0.1)', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '4px', transition: 'all 0.2s', textDecoration: 'none', color: 'inherit' }}><FaGithub size={12}/> GITHUB</motion.a>
                                <motion.a whileHover={{ y: -2, backgroundColor: '#1A1A1A', color: '#F5F3EC' }} href={proj.live} target="_blank" className="label" style={{ border: '1px solid rgba(0,0,0,0.1)', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '4px', transition: 'all 0.2s', textDecoration: 'none', color: 'inherit' }}><FaGlobe size={12}/> LIVE</motion.a>
                              </div>
                            </div>
                            <p className="body-text" style={{ marginBottom: 'var(--space-3)', fontSize: '0.85rem' }}>{proj.desc}</p>

                            <div className="project-card-footer">
                              <div className="project-card-tech">
                                {proj.tech.map((t, i) => (
                                  <motion.span key={i} whileHover={{ scale: 1.05, backgroundColor: '#1A1A1A', color: '#F5F3EC' }} className="label label-muted" style={{ border: '1px solid rgba(0,0,0,0.1)', padding: '4px 10px', cursor: 'none', transition: 'background-color 0.2s, color 0.2s' }}>{t}</motion.span>
                                ))}
                              </div>
                              <motion.div whileHover={{ x: 6 }}>
                                <Link href={`/projects/${proj.id}?from=1`} className="submit-btn" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>
                                  DEEP DIVE <FaArrowRight size={14} />
                                </Link>
                              </motion.div>
                            </div>
                          </motion.div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* SECTION 2: ARCHITECTURE */}
          {currentSection === 2 && (
            <motion.div key="sec2" variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content">
              <div className="section-number">03</div>
              <section className="section" style={{ paddingTop: 'clamp(50px, 8vh, 90px)' }}>
                 <div className="container project-scroll-area architecture-container" style={{ maxWidth: '1000px', paddingBottom: 'var(--space-4)' }}>
                   <motion.div variants={childVariants}>
                     <p className="label label-muted" style={{ textAlign: 'center', marginBottom: 'var(--space-3)' }}>TECHNICAL ARCHITECTURE MAP</p>
                   </motion.div>
                   <div className="grid-3" style={{ gap: 'var(--space-3)' }}>

                     {[
                       { category: "LANGUAGES", items: ["Java", "C++", "Python", "JavaScript", "TypeScript", "SQL", "Dart"] },
                       { category: "FRONT-END", items: ["React", "React Native", "Next.js 14", "Flutter", "Tailwind CSS", "Vite", "Framer Motion"] },
                       { category: "BACK-END", items: ["Node.js", "Express", "REST APIs", "GraphQL", "Socket.io", "WebRTC"] },
                       { category: "DATABASES & STORAGE", items: ["MongoDB Atlas", "MySQL", "PostgreSQL", "Hive", "Redis"] },
                       { category: "ARTIFICIAL INTELLIGENCE", items: ["PyTorch", "FastAi", "Scikit-Learn", "Pandas", "LLM Agents", "Prompt Engineering", "HuggingFace"] },
                       { category: "CLOUD & DEVOPS", items: ["AWS", "Vercel Serverless", "Docker", "Git", "Linux", "CI/CD pipelines"] }
                     ].map((stack, idx) => (
                        <motion.div variants={cardVariants} key={idx}>
                          <div className="award-card-container">
                            <div className="award-card-offset" style={{ top: '6px', left: '6px' }}></div>
                            <CornerTicks />
                            <motion.div className="award-card" style={{ padding: 'var(--space-3)', minHeight: '120px' }} whileHover={{ x: 3, y: 3 }}>
                              <Sheen />
                              <h4 className="label" style={{ marginBottom: 'var(--space-2)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
                                {stack.category}
                                <span className="card-index">A.{String(idx + 1).padStart(2, '0')}</span>
                              </h4>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {stack.items.map((item, i) => (
                                  <motion.span
                                    key={i}
                                    animate={{ y: [0, -4, 0] }}
                                    transition={{ duration: 2.5 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 }}
                                    whileHover={{ scale: 1.1, backgroundColor: '#1A1A1A', color: '#F5F3EC' }}
                                    className="label label-muted"
                                    style={{ border: '1px solid rgba(0,0,0,0.1)', padding: '4px 8px', fontSize: '0.8rem', cursor: 'none', transition: 'background-color 0.2s, color 0.2s' }}
                                  >
                                    {item}
                                  </motion.span>
                                ))}
                              </div>
                            </motion.div>
                          </div>
                        </motion.div>
                     ))}

                   </div>
                 </div>
              </section>
            </motion.div>
          )}

          {/* SECTION 3: EXPERIENCE & EDU */}
          {currentSection === 3 && (
            <motion.div key="sec3" variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content">
              <div className="section-number">04</div>
              <section className="section" style={{ paddingTop: 0 }}>
                 <div className="container">
                   <div className="grid-3" style={{ alignItems: 'stretch' }}>
                     <motion.div variants={cardVariants}>
                       <p className="label label-muted" style={{ marginBottom: 'var(--space-2)' }}>INDUSTRY EXPERIENCE</p>
                       <div className="award-card-container">
                          <div className="award-card-offset"></div>
                          <CornerTicks />
                          <motion.div className="award-card" whileHover={{ x: 4, y: 4 }}>
                            <Sheen />
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>EduBot Technologies</h3>
                            <p className="label label-muted" style={{ marginBottom: 'var(--space-2)' }}>
                              <span className="card-index">T.01</span> — GenAI & Prompt Eng. Intern | 2025
                            </p>
                            <p className="body-text" style={{ fontSize: '0.85rem' }}>Spearheaded the AutoPrompt Builder utilizing Python and Cohere APIs. Accelerated prompt iteration speed by 2x via multi-step chaining and automated evaluation metrics.</p>
                          </motion.div>
                       </div>
                     </motion.div>
                     <motion.div variants={cardVariants}>
                       <p className="label label-muted" style={{ marginBottom: 'var(--space-2)' }}>ACADEMICS</p>
                       <div className="award-card-container">
                          <div className="award-card-offset"></div>
                          <CornerTicks />
                          <motion.div className="award-card" whileHover={{ x: 4, y: 4 }}>
                            <Sheen />
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>SRM University AP</h3>
                            <p className="label label-muted" style={{ marginBottom: 'var(--space-2)' }}>
                              <span className="card-index">T.02</span> — B.Tech in CSE (AI/ML) | 2023 - 2027
                            </p>
                            <a href="https://www.google.com/maps/place/SRM+University,+AP" target="_blank" style={{ display: 'block', position: 'relative', width: '100%', height: '160px', marginTop: 'var(--space-2)', cursor: 'none', backgroundColor: 'transparent' }}>
                              <IndiaMapComponent />
                            </a>
                          </motion.div>
                       </div>
                     </motion.div>
                     <motion.div variants={cardVariants}>
                       <p className="label label-muted" style={{ marginBottom: 'var(--space-2)' }}>CERTIFICATIONS</p>
                       <div className="award-card-container">
                          <div className="award-card-offset"></div>
                          <CornerTicks />
                          <motion.div className="award-card" whileHover={{ x: 4, y: 4 }}>
                            <Sheen />
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Global Badges</h3>
                            <p className="label label-muted" style={{ marginBottom: 'var(--space-2)' }}>
                              <span className="card-index">T.03</span> — Cloud, Systems & AI
                            </p>
                            <ul className="body-text" style={{ fontSize: '0.85rem', paddingLeft: 'var(--space-2)' }}>
                              <li style={{ marginBottom: '8px' }}><strong>AWS</strong> Certified Cloud Practitioner</li>
                              <li style={{ marginBottom: '8px' }}><strong>Oracle</strong> Java SE 17 Developer</li>
                              <li style={{ marginBottom: '8px' }}><strong>Oracle</strong> OCI Generative AI Professional</li>
                              <li><strong>Coursera</strong> Linux Bash Shell Scripting</li>
                            </ul>
                          </motion.div>
                       </div>
                     </motion.div>
                   </div>
                 </div>
              </section>
            </motion.div>
          )}

          {/* SECTION 4: CONTACT */}
          {currentSection === 4 && (
            <motion.div key="sec4" variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content slide-content-contact">
              <div className="section-number">05</div>
              <section className="section contact-section">
                 <div className="container contact-container">
                   <motion.div variants={childVariants} style={{ textAlign: 'center', marginBottom: 'var(--space-4)' }}>
                      <h2 className="title section-title glitch-title" data-text="LET'S TALK" style={{ marginBottom: 0 }}>LET&apos;S TALK</h2>
                     <p className="label label-muted">LET&apos;S MAKE SOMETHING REAL.</p>
                     <p className="body-text" style={{ marginTop: 'var(--space-1)' }}>Ready to collaborate on the next big innovation? Drop me a line.</p>
                   </motion.div>

                   <motion.div variants={childVariants} className="grid-2 contact-grid">
                     {/* Contact Info */}
                     <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                       <div style={{ marginBottom: 'var(--space-2)' }}>
                         <p className="label label-muted" style={{ marginBottom: 'var(--space-1)' }}>CONNECT</p>
                         <div className="contact-links">
                           <motion.a whileHover={{ y: -2, backgroundColor: '#1A1A1A', color: '#F5F3EC' }} href="https://linkedin.com/in/harsh-kumar-17b839291" target="_blank" className="body-text contact-link">
                             <FaLinkedin /> LinkedIn
                           </motion.a>
                           <motion.a whileHover={{ y: -2, backgroundColor: '#1A1A1A', color: '#F5F3EC' }} href="https://www.instagram.com/har_sh0o23/" target="_blank" className="body-text contact-link">
                             <FaInstagram /> Instagram
                           </motion.a>
                           <motion.a whileHover={{ y: -2, backgroundColor: '#1A1A1A', color: '#F5F3EC' }} href="https://x.com/harsh0o23" target="_blank" className="body-text contact-link">
                             <FaXTwitter /> X
                           </motion.a>
                         </div>
                       </div>

                       <div>
                         <p className="label label-muted" style={{ marginBottom: 'var(--space-1)' }}>LOCATION</p>
                         <p className="body-text" style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                           <FaLocationDot size={14} /> SRM University AP
                         </p>
                         <p className="body-text" style={{ paddingLeft: '22px', opacity: 0.7 }}>Andhra Pradesh, India</p>

                         <p className="body-text" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: 'var(--space-2)', fontSize: '0.85rem', fontWeight: 600 }}>
                           <FaGlobe size={14} /> Available for remote collaborations worldwide.
                         </p>
                       </div>
                     </div>

                     {/* Contact Form */}
                     <motion.div variants={cardVariants}>
                       <div className="award-card-container" style={{ marginBottom: 0 }}>
                          <div className="award-card-offset" style={{ top: '8px', left: '8px' }}></div>
                          <CornerTicks />
                          <div className="award-card" style={{ padding: 'var(--space-4)' }}>
                            <Sheen />
                            <form onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully! I will get back to you soon.'); (e.target as HTMLFormElement).reset(); }} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                              <div>
                                <label className="label" style={{ display: 'block', marginBottom: '4px' }}>NAME_</label>
                                <input type="text" required placeholder="Enter your name" className="hud-input" />
                              </div>
                              <div>
                                <label className="label" style={{ display: 'block', marginBottom: '4px' }}>EMAIL_</label>
                                <input type="email" required placeholder="your.email@example.com" className="hud-input" />
                              </div>
                              <div>
                                <label className="label" style={{ display: 'block', marginBottom: '4px' }}>MESSAGE_</label>
                                <textarea required placeholder="Tell me about your project..." rows={2} className="hud-input" style={{ resize: 'none' }}></textarea>
                              </div>
                              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="submit-btn" style={{ marginTop: 'var(--space-1)', alignSelf: 'flex-start' }}>SEND_MESSAGE</motion.button>
                            </form>
                          </div>
                       </div>
                     </motion.div>
                   </motion.div>
                 </div>
              </section>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Ticker Strip (desktop) */}
      <Ticker items={TICKER_ITEMS} />

      {/* Footer */}
      <footer className="footer-layout">
        <LiveClock />
        <div className="footer-center">
           <a href="https://www.linkedin.com/in/harsh-kumar-17b839291" target="_blank" className="label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <FaLinkedin size={18} /> LINKEDIN
           </a>
           <a href="https://github.com/Harshkumar2306" target="_blank" className="label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <FaGithub size={18} /> GITHUB
           </a>
           <a href="mailto:kumarharsh2306@gmail.com" className="label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <FaEnvelope size={18} /> GMAIL
           </a>
        </div>
        <div className="label mono" style={{ opacity: 0.5, fontSize: '0.65rem' }}>HK</div>
      </footer>
    </main>
  );
}
