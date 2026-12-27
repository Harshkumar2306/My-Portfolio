"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight, FaInstagram, FaXTwitter, FaLocationDot, FaGlobe, FaChevronLeft, FaChevronRight, FaChevronUp, FaChevronDown } from 'react-icons/fa6';
import IndiaMapComponent from '../components/IndiaMapComponent';
import Typewriter from './components/Typewriter';
import ScrambleText from './components/ScrambleText';
import BootSequence from './components/BootSequence';
import HudFrame from './components/HudFrame';
import Ticker from './components/Ticker';
import ProjectArchives from './components/ProjectArchives';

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
  'Open to AI/ML & Systems Roles',
  '476M & 114M Custom LLMs',
  'Multilingual Seq2Seq NMT',
  'Zero-Trust Offline Payments',
  'Real-Time WebRTC & Canvas',
  'PyTorch · FastAPI · Next.js',
  'Remote Friendly — Worldwide',
];

/* ========================================
   Staggered Animation Variants
   ======================================== */
const slideVariants: any = {
  initial: (dir: number = 1) => ({ opacity: 0, x: dir >= 0 ? 80 : -80 }),
  enter: {
    opacity: 1, x: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.08, delayChildren: 0.08 }
  },
  exit: (dir: number = 1) => ({
    opacity: 0, x: dir >= 0 ? -80 : 80,
    transition: { duration: 0.28, ease: "easeIn" }
  })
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
  const [direction, setDirection] = useState(1);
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
      setDirection(i > prev ? 1 : -1);
      triggerWipe();
      return i;
    });
  }, []);

  const nextSection = useCallback(() => {
    setDirection(1);
    triggerWipe();
    setCurrentSection((prev) => (prev + 1) % totalSections);
  }, [totalSections]);

  const prevSection = useCallback(() => {
    setDirection(-1);
    triggerWipe();
    setCurrentSection((prev) => (prev - 1 + totalSections) % totalSections);
  }, [totalSections]);

  // Keyboard navigation: arrows + number keys (ignore when typing in inputs)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextSection();
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevSection();
      else if (/^[1-5]$/.test(e.key)) goTo(parseInt(e.key, 10) - 1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSection, prevSection, goTo]);

  // Horizontal two-finger trackpad swipe navigation (strictly ignores vertical scroll)
  useEffect(() => {
    let lockedUntil = 0;
    let accumX = 0;
    let resetTimer: ReturnType<typeof setTimeout> | null = null;

    const handleHorizontalWheel = (e: WheelEvent) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);

      // Ignore vertical scrolling and tiny jitter
      if (absX < 8 || absX <= absY * 1.5) return;

      // Prevent browser back/forward history swipe when swiping horizontally on the site
      e.preventDefault();

      const now = Date.now();
      if (now < lockedUntil) return;

      accumX += e.deltaX;
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { accumX = 0; }, 160);

      if (Math.abs(accumX) >= 48) {
        if (accumX > 0) nextSection(); // swipe left -> next page
        else prevSection();            // swipe right -> previous page
        accumX = 0;
        lockedUntil = now + 850;
      }
    };

    window.addEventListener('wheel', handleHorizontalWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', handleHorizontalWheel);
      if (resetTimer) clearTimeout(resetTimer);
    };
  }, [nextSection, prevSection]);

  // Touch swipe gesture support (phones & tablets)
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
      touchStart.current = null;
      return;
    }
    if (e.touches.length !== 1) {
      touchStart.current = null;
      return;
    }
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    // Trigger on clearly horizontal swipes (left -> next, right -> prev)
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) nextSection();
      else prevSection();
    }
    touchStart.current = null;
  };

  const handleTouchCancel = () => {
    touchStart.current = null;
  };

  return (
    <main
      style={{ overflow: 'hidden', height: '100dvh', display: 'flex', flexDirection: 'column', position: 'relative', overscrollBehaviorX: 'none' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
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
        <AnimatePresence custom={direction} mode="wait">

          {/* SECTION 0: HERO & ABOUT */}
          {currentSection === 0 && (
            <motion.div key="sec0" custom={direction} variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content slide-content-hero">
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
                    <span>swipe ← →</span>
                  </motion.div>

                  <motion.div variants={childVariants} className="grid-2" style={{ borderTop: '1px solid rgba(0,0,0,0.1)', padding: 'var(--space-3) 0', marginTop: 'var(--space-2)', textAlign: 'left', gap: 'var(--space-4)' }}>
                    <div>
                      <span className="label label-muted">01 — ORIGIN</span>
                      <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: 800, marginTop: 'var(--space-1)', marginBottom: 'var(--space-1)' }}>Where it started</h3>
                      <div className="body-text" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                        <p>Curiosity has always been a little dangerous for me. I see an app work and immediately want to know <em>how</em>, usually by pulling it apart until it breaks and rebuilding it my own way.</p>
                        <p>Calling an API is easy. Building the thing behind the API is the fun part. That&apos;s where things get messy, stubborn, and genuinely interesting.</p>
                        <p>Somewhere along the way, that habit turned into building software from the ground up instead of settling for shortcuts.</p>
                      </div>
                    </div>
                    <div>
                      <span className="label label-muted">02 — THE WORK</span>
                      <h3 style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: 800, marginTop: 'var(--space-1)', marginBottom: 'var(--space-1)' }}>What keeps me up</h3>
                      <div className="body-text" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                        <p>I like problems that don&apos;t have a tutorial waiting for you.</p>
                        <p>Lately that has meant training my own AI models from scratch: a 476M-parameter assistant, a translator for English, Hindi, Tamil, and Telugu, a wallet that moves money with zero internet, a live air traffic radar, and video calls that go straight peer-to-peer.</p>
                        <p>Different worlds, same itch. Figure out the hard part, build it cleanly, and ship it so people can actually try it.</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </section>
            </motion.div>
          )}

          {/* SECTION 1: PROJECTS */}
          {currentSection === 1 && (
            <motion.div key="sec1" custom={direction} variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content">
              <div className="section-number">02</div>
              <section className="section" style={{ paddingTop: 'clamp(50px, 8vh, 90px)' }}>
                <ProjectArchives />
              </section>
            </motion.div>
          )}

          {/* SECTION 2: ARCHITECTURE */}
          {currentSection === 2 && (
            <motion.div key="sec2" custom={direction} variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content">
              <div className="section-number">03</div>
              <section className="section" style={{ paddingTop: 'clamp(50px, 8vh, 90px)' }}>
                 <div className="container project-scroll-area architecture-container" style={{ maxWidth: '1000px', paddingBottom: 'var(--space-4)' }}>
                   <motion.div variants={childVariants}>
                     <p className="label label-muted" style={{ textAlign: 'center', marginBottom: 'var(--space-3)' }}>TECHNICAL ARCHITECTURE MAP</p>
                   </motion.div>
                   <div className="grid-3" style={{ gap: 'var(--space-3)' }}>

                     {[
                       { category: "LANGUAGES", items: ["Python", "TypeScript", "JavaScript", "C++", "Java", "SQL", "Dart"] },
                       { category: "FRONTEND & MOBILE", items: ["React", "Next.js 16", "React Native", "Flutter", "Tailwind CSS", "Vite", "Framer Motion"] },
                       { category: "BACKEND & REAL-TIME", items: ["FastAPI", "Node.js", "Express", "Socket.io", "WebRTC", "REST APIs", "GraphQL"] },
                       { category: "DATABASES & STORAGE", items: ["MongoDB Atlas", "PostgreSQL", "MySQL", "FAISS", "Hive", "Redis"] },
                       { category: "AI & ML", items: ["PyTorch", "LangGraph", "Scikit-Learn", "RAG", "Pandas", "Hugging Face", "LLM Agents"] },
                       { category: "CLOUD & DEVOPS", items: ["AWS", "Vercel", "Docker", "Hugging Face Spaces", "Git", "Linux", "CI/CD"] }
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
            <motion.div key="sec3" custom={direction} variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content">
              <div className="section-number">04</div>
              <section className="section" style={{ paddingTop: 0 }}>
                 <div className="container">
                   <div className="grid-3" style={{ alignItems: 'stretch' }}>
                     <motion.div variants={cardVariants}>
                       <p className="label label-muted" style={{ marginBottom: 'var(--space-2)' }}>EXPERIENCE</p>
                       <div className="award-card-container">
                          <div className="award-card-offset"></div>
                          <CornerTicks />
                          <motion.div className="award-card" whileHover={{ x: 4, y: 4 }}>
                            <Sheen />
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>EduBot Technologies</h3>
                            <p className="label label-muted" style={{ marginBottom: 'var(--space-2)' }}>
                              <span className="card-index">T.01</span> — GenAI &amp; Prompt Engineering Intern · 2025
                            </p>
                            <p className="body-text" style={{ fontSize: '0.85rem' }}>Built the AutoPrompt Builder using Python and Cohere APIs. Cut prompt iteration cycles by 2× through multi-step chaining and automated evaluation metrics.</p>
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
                              <span className="card-index">T.02</span> — B.Tech, CSE (AI/ML) · 2023–2027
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
                            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Verified Credentials</h3>
                            <p className="label label-muted" style={{ marginBottom: 'var(--space-2)' }}>
                              <span className="card-index">T.03</span> — Cloud, Systems &amp; AI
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
            <motion.div key="sec4" custom={direction} variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content slide-content-contact">
              <div className="section-number">05</div>
              <section className="section contact-section">
                 <div className="container contact-container">
                   <motion.div variants={childVariants} style={{ textAlign: 'center', marginBottom: 'var(--space-4)' }}>
                      <h2 className="title section-title glitch-title" data-text="LET'S TALK" style={{ marginBottom: 0 }}>LET&apos;S TALK</h2>
                     <p className="label label-muted">BUILDING SOMETHING AMBITIOUS?</p>
                     <p className="body-text" style={{ marginTop: 'var(--space-1)' }}>Whether it&apos;s an AI/ML role, research collaboration, or a tough engineering problem—reach out.</p>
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
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                const form = e.currentTarget;
                                const data = new FormData(form);
                                const name = String(data.get('name') || '').trim();
                                const email = String(data.get('email') || '').trim();
                                const message = String(data.get('message') || '').trim();
                                const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
                                const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
                                window.location.href = `mailto:kumarharsh2306@gmail.com?subject=${subject}&body=${body}`;
                                form.reset();
                              }}
                              style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}
                            >
                              <div>
                                <label className="label" style={{ display: 'block', marginBottom: '4px' }}>NAME_</label>
                                <input name="name" type="text" required placeholder="Your name" className="hud-input" />
                              </div>
                              <div>
                                <label className="label" style={{ display: 'block', marginBottom: '4px' }}>EMAIL_</label>
                                <input name="email" type="email" required placeholder="you@company.com" className="hud-input" />
                              </div>
                              <div>
                                <label className="label" style={{ display: 'block', marginBottom: '4px' }}>MESSAGE_</label>
                                <textarea name="message" required placeholder="What are you working on?" rows={2} className="hud-input" style={{ resize: 'none' }}></textarea>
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
