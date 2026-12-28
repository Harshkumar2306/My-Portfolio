"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, MotionConfig, type Variants } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import ContactForm from './components/ContactForm';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight, FaInstagram, FaXTwitter, FaLocationDot, FaGlobe, FaChevronLeft, FaChevronRight, FaChevronUp, FaChevronDown } from 'react-icons/fa6';
import BootSequence from './components/BootSequence';
import HudFrame from './components/HudFrame';
import ProjectArchives from './components/ProjectArchives';
import { CERTIFICATES } from '@/data/certificates';

/* ========================================
   Section Metadata
   ======================================== */
const SECTION_META = [
  { id: 'origin', label: 'Origin' },
  { id: 'archives', label: 'Archives' },
  { id: 'stack', label: 'Stack' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' },
];

/* ========================================
   Staggered Animation Variants
   ======================================== */
const slideVariants: Variants = {
  initial: (dir: number = 1) => ({ opacity: 0, x: dir >= 0 ? 14 : -14 }),
  enter: {
    opacity: 1, x: 0,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.035 }
  },
  exit: (dir: number = 1) => ({
    opacity: 0, x: dir >= 0 ? -14 : 14,
    transition: { duration: 0.18, ease: "easeIn" }
  })
};

const childVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const cardVariants: Variants = {
  initial: { opacity: 0, y: 10, scale: 0.99 },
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
    <div className="progress-bar" role="navigation" aria-label="Section progress">
      {Array.from({ length: total }).map((_, i) => (
        <button
          type="button"
          key={i}
          className="progress-segment"
          onClick={() => onNavigate(i)}
          data-complete={i < current}
          aria-current={i === current ? 'step' : undefined}
          aria-label={SECTION_META[i].label}
          title={SECTION_META[i].label}
        />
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
  const totalSections = SECTION_META.length;

  // Read browser-only state after hydration. The timer is cancellable on unmount.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (!sessionStorage.getItem('hk-booted') && !window.location.search && !window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse), (max-height: 600px)').matches) setBooted(false);
      } catch { /* Storage is optional. */ }
      const section = new URLSearchParams(window.location.search).get('section');
      if (section !== null) {
        const n = Number(section);
        if (Number.isInteger(n)) setCurrentSection(Math.min(Math.max(n, 0), totalSections - 1));
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [totalSections]);

  // Keep shareable URLs synchronized without adding a browser history entry for every swipe.
  const goTo = useCallback((i: number) => {
    const next = Math.min(Math.max(i, 0), totalSections - 1);
    if (next === currentSection) return;
    setDirection(next > currentSection ? 1 : -1);
    setCurrentSection(next);
    const url = new URL(window.location.href);
    if (next === 0) url.searchParams.delete('section');
    else url.searchParams.set('section', String(next));
    window.history.replaceState(null, '', url);
  }, [currentSection, totalSections]);

  const nextSection = useCallback(() => goTo((currentSection + 1) % totalSections), [goTo, currentSection, totalSections]);
  const prevSection = useCallback(() => goTo((currentSection - 1 + totalSections) % totalSections), [goTo, currentSection, totalSections]);

  // Keyboard navigation: arrows + number keys (ignore when typing in inputs)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, button, a, [contenteditable=true], dialog') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !booted) {
        return;
      }
      if (e.key === 'ArrowRight') { e.preventDefault(); nextSection(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prevSection(); }
      else if (/^[1-5]$/.test(e.key)) goTo(parseInt(e.key, 10) - 1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSection, prevSection, goTo, booted]);

  // Keep the gesture lock across section changes to prevent momentum skipping pages.
  const wheelLockedUntil = useRef(0);
  useEffect(() => {
    let accumX = 0;
    let resetTimer: ReturnType<typeof setTimeout> | null = null;

    const handleHorizontalWheel = (e: WheelEvent) => {
      if (!booted || e.ctrlKey || (e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable=true], dialog, pre"))) return;
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);

      // Ignore vertical scrolling and tiny jitter
      if (absX < 8 || absX <= absY * 1.5) return;

      // Prevent browser back/forward history swipe when swiping horizontally on the site
      e.preventDefault();

      const now = Date.now();
      if (now < wheelLockedUntil.current) return;

      accumX += e.deltaX;
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { accumX = 0; }, 160);

      if (Math.abs(accumX) >= 48) {
        if (accumX > 0) nextSection(); // swipe left -> next page
        else prevSection();            // swipe right -> previous page
        accumX = 0;
        wheelLockedUntil.current = now + 850;
      }
    };

    window.addEventListener('wheel', handleHorizontalWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', handleHorizontalWheel);
      if (resetTimer) clearTimeout(resetTimer);
    };
  }, [nextSection, prevSection, booted]);

  // Touch swipe gesture support (phones & tablets)
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement | null;
    if (!booted || target?.closest('input, textarea, select, a, button, [contenteditable=true], dialog, pre')) {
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
    if (!touchStart.current || e.changedTouches.length !== 1 || e.touches.length > 0) { touchStart.current = null; return; }
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    // Trigger on clearly horizontal swipes (left -> next, right -> prev)
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.75) {
      if (dx < 0) nextSection();
      else prevSection();
    }
    touchStart.current = null;
  };

  const handleTouchCancel = () => {
    touchStart.current = null;
  };

  return (
    <MotionConfig reducedMotion="user">
    <main
      className="portfolio-shell"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
    >
      {/* Boot Sequence — once per session */}
      {!booted && (
        <BootSequence onDone={() => {
          try { sessionStorage.setItem('hk-booted', '1'); } catch { /* Storage is optional. */ }
          setBooted(true);
        }} />
      )}

      {/* Futuristic HUD chrome */}
      <HudFrame />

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
          <button type="button" className="logo logo-home" aria-label="Go to Origin" onClick={() => goTo(0)}>
            <Image unoptimized width={32} height={32} src="https://static.moxtcontent.com/public/resource/ai/gen/77c93b90-258c-4d44-a251-10b121f882e6.jpeg" alt="Harsh Kumar" style={{ width: '32px', height: '32px', borderRadius: '6px', objectFit: 'cover', border: '1px solid rgba(0,0,0,0.1)' }} />
            <div className="logo-text">
              HARSH<span style={{ fontWeight: 400 }}>KUMAR</span>
            </div>
          </button>

          <div className="nav-actions">
            <span className="label mono" style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>
              {String(currentSection + 1).padStart(2, '0')} / {String(totalSections).padStart(2, '0')} — {SECTION_META[currentSection].label.toUpperCase()}
            </span>
            <Link href="/resume" className="resume-nav-link label">RESUME</Link>
            <button onClick={() => goTo(4)} className="submit-btn" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'inherit' }}>
              CONTACT <FaArrowRight size={14} />
            </button>
          </div>
      </nav>

      {/* Progress Indicator */}
      <ProgressIndicator current={currentSection} total={totalSections} onNavigate={goTo} />

      {/* Main Slider Content */}
      <div className="portfolio-content">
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
                      <h1 aria-label="Harsh Kumar — Digital Architect" className="title" style={{ marginBottom: 0, padding: '0 10px' }}>
                        Digital Architect
                      </h1>
                    </div>
                  </motion.div>
                  <motion.div variants={childVariants}>
                    <p className="subtitle" style={{ marginBottom: 'var(--space-1)' }}>
                      Harsh Kumar · Software Engineer &amp; AI/ML Developer
                    </p>
                  </motion.div>

                  <motion.div variants={childVariants} className="hero-actions">
                    <button type="button" className="submit-btn" onClick={() => goTo(1)}>VIEW PROJECTS <FaArrowRight size={13} /></button>
                    <Link className="resume-nav-link label" href="/resume">VIEW RÉSUMÉ</Link>
                    <span className="hero-availability">B.Tech CSE (AI/ML) · 2027</span>
                  </motion.div>

                  <motion.div variants={childVariants} className="kbd-hint" aria-hidden="true">
                    <span className="kbd-desktop"><kbd>←</kbd> <kbd>→</kbd> navigate</span>
                    <span className="kbd-desktop"><kbd>1–5</kbd> jump</span>
                    <span>swipe ← →</span>
                  </motion.div>

                  <motion.div variants={childVariants} className="grid-2" style={{ borderTop: '1px solid rgba(0,0,0,0.1)', padding: 'var(--space-3) 0', marginTop: 'var(--space-2)', textAlign: 'left', gap: 'var(--space-4)' }}>
                    <div>
                      <h3 className="intro-heading">About me</h3>
                      <div className="body-text intro-copy">
                        <p>I’m Harsh Kumar, a Computer Science and Engineering student specializing in AI and machine learning at SRM University AP.</p>
                        <p>I enjoy understanding how software works under the hood, from training models and designing APIs to building applications people can use.</p>
                      </div>
                    </div>
                    <div>
                      <h3 className="intro-heading">What I build</h3>
                      <div className="body-text intro-copy">
                        <p>My projects include a 476M-parameter language model, a four-language translation system, an offline payment prototype, and real-time communication and air traffic simulation tools.</p>
                        <p>I focus on software engineering and applied AI, combining hands-on research with practical, working systems.</p>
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
              <section className="section">
                <ProjectArchives />
              </section>
            </motion.div>
          )}

          {/* SECTION 2: ARCHITECTURE */}
          {currentSection === 2 && (
            <motion.div key="sec2" custom={direction} variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content">
              <div className="section-number">03</div>
              <section className="section">
                 <div className="container project-scroll-area architecture-container" style={{ maxWidth: '1000px', paddingBottom: 'var(--space-2)' }}>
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
                                    whileHover={{ scale: 1.1, backgroundColor: '#1A1A1A', color: '#F5F3EC' }}
                                    className="label label-muted"
                                    style={{ border: '1px solid rgba(0,0,0,0.1)', padding: '4px 8px', fontSize: '0.8rem', transition: 'background-color 0.2s, color 0.2s' }}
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
            <motion.div key="sec3" custom={direction} variants={slideVariants} initial="initial" animate="enter" exit="exit" className="slide-content slide-content-timeline">
              <div className="section-number">04</div>
              <section className="section timeline-section">
                <div className="container timeline-container">
                  <motion.div variants={childVariants} className="timeline-heading">
                    <h2 className="title section-title">Experience &amp; Education</h2>
                  </motion.div>
                  <div className="timeline-grid">
                    <motion.article variants={cardVariants} className="timeline-card">
                      <p className="label label-muted">Experience</p>
                      <h3>EduBot Technologies</h3>
                      <p className="timeline-role">GenAI &amp; Prompt Engineering Intern</p>
                      <p className="timeline-meta">2025</p>
                      <p className="body-text">Built AutoPrompt Builder using Python and Cohere APIs. Reduced prompt iteration cycles by half through multi-step prompt chaining and automated evaluation.</p>
                    </motion.article>
                    <motion.article variants={cardVariants} className="timeline-card">
                      <p className="label label-muted">Academics</p>
                      <h3><a href="https://www.srmap.edu.in/" target="_blank" rel="noopener noreferrer">SRM University AP <span aria-hidden="true">↗</span></a></h3>
                      <p className="timeline-role">B.Tech, Computer Science &amp; Engineering (AI/ML)</p>
                      <p className="timeline-meta">2023–2027</p>
                      <p className="body-text timeline-location"><FaLocationDot aria-hidden="true" /> Andhra Pradesh, India</p>
                      <div className="timeline-links">
                        <a href="https://www.srmap.edu.in/" target="_blank" rel="noopener noreferrer">Visit university <span aria-hidden="true">↗</span></a>
                        <a href="https://www.google.com/maps/place/SRM+University,+AP" target="_blank" rel="noopener noreferrer">Campus map <span aria-hidden="true">↗</span></a>
                      </div>
                    </motion.article>
                    <motion.article variants={cardVariants} className="timeline-card">
                      <p className="label label-muted">Certifications</p>
                      <h3>Professional credentials</h3>
                      <ul className="timeline-credentials">
                        {CERTIFICATES.map((certificate) => (
                          <li key={certificate.href}>
                            <a className="certificate-link" href={certificate.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${certificate.issuer} ${certificate.title} certificate (PDF, opens in a new tab)`}>
                              <div><span>{certificate.issuer} · {certificate.date}</span>{certificate.title}</div>
                              <FaArrowRight aria-hidden="true" size={13} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.article>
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
                      <h2 className="title section-title" style={{ marginBottom: 0 }}>LET&apos;S TALK</h2>
                     <p className="label label-muted">BUILDING SOMETHING AMBITIOUS?</p>
                     <p className="body-text" style={{ marginTop: 'var(--space-1)' }}>Open to software engineering, AI/ML roles, and research collaborations. Get in touch.</p>
                   </motion.div>

                   <motion.div variants={childVariants} className="grid-2 contact-grid">
                     {/* Contact Info */}
                     <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                       <div style={{ marginBottom: 'var(--space-2)' }}>
                         <p className="label label-muted" style={{ marginBottom: 'var(--space-1)' }}>CONNECT</p>
                         <div className="contact-links">
                           <motion.a whileHover={{ y: -2, backgroundColor: '#1A1A1A', color: '#F5F3EC' }} href="https://linkedin.com/in/harsh-kumar-17b839291" target="_blank" rel="noopener noreferrer" className="body-text contact-link">
                             <FaLinkedin /> LinkedIn
                           </motion.a>
                           <motion.a whileHover={{ y: -2, backgroundColor: '#1A1A1A', color: '#F5F3EC' }} href="https://www.instagram.com/har_sh0o23/" target="_blank" rel="noopener noreferrer" className="body-text contact-link">
                             <FaInstagram /> Instagram
                           </motion.a>
                           <motion.a whileHover={{ y: -2, backgroundColor: '#1A1A1A', color: '#F5F3EC' }} href="https://x.com/harsh0o23" target="_blank" rel="noopener noreferrer" className="body-text contact-link">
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
                            <ContactForm />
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

      {/* Footer */}
      <footer className="footer-layout">
        <nav className="compact-section-nav" aria-label="Previous and next section">
          <button type="button" onClick={prevSection} aria-label="Previous section"><FaChevronLeft aria-hidden="true" /></button>
          <span aria-live="polite">{SECTION_META[currentSection].label}</span>
          <button type="button" onClick={nextSection} aria-label="Next section"><FaChevronRight aria-hidden="true" /></button>
        </nav>
        <LiveClock />
        <div className="footer-center">
           <a aria-label="LinkedIn" href="https://www.linkedin.com/in/harsh-kumar-17b839291" target="_blank" rel="noopener noreferrer" className="label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <FaLinkedin size={18} /> LINKEDIN
           </a>
           <a aria-label="GitHub" href="https://github.com/Harshkumar2306" target="_blank" rel="noopener noreferrer" className="label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <FaGithub size={18} /> GITHUB
           </a>
           <a aria-label="Email Harsh Kumar" href="mailto:kumarharsh2306@gmail.com" className="label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <FaEnvelope size={18} /> GMAIL
           </a>
        </div>
        <div className="label mono" style={{ opacity: 0.5, fontSize: '0.65rem' }}>HK</div>
      </footer>
    </main>
    </MotionConfig>
  );
}
