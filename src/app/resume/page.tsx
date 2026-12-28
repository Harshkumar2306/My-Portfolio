import type { Metadata } from 'next';
import Link from 'next/link';
import { PROJECTS } from '@/data/projects';
import { CERTIFICATES } from '@/data/certificates';

export const metadata: Metadata = {
  title: 'Résumé',
  description: 'Harsh Kumar — software engineering résumé (DHK2).',
  alternates: { canonical: '/resume' },
};

const resumeProjects = [
  {
    id: 'harshpay', name: 'HarshPay', stack: 'Node.js, Next.js, MongoDB, Flutter, Hive, Serverless', dates: 'Jun 2026 – Present',
    bullets: [
      'Designed a secure backend architecture (Node.js, Next.js, MongoDB) that verifies cryptographic signatures atomically and reconciles offline ledgers to prevent duplicate transactions.',
      'Implemented an asynchronous background sync queue with local Hive storage to reliably flush queued offline payloads to serverless REST APIs once connectivity is restored.',
      'Built an offline-first peer-to-peer mobile client in Flutter using Google Nearby Connections for encrypted, device-agnostic data transfers without internet access.',
    ],
  },
  {
    id: 'atc-simulator', name: 'ATC Simulator', stack: 'Node.js, Socket.io, React, Canvas, MongoDB', dates: 'Nov 2025 – Present',
    bullets: [
      'Engineered a real-time authoritative server (Node.js, Socket.io) running a concurrent 20Hz state-update loop with delta-time correction to synchronize multi-agent positions and trajectories.',
      'Built a 3D spatial conflict-detection engine to monitor concurrent entity states and trigger automated safety alerts based on vertical and horizontal separation thresholds.',
      'Decoupled a 60 FPS Canvas visualizer from React state using mutable refs, eliminating DOM thrashing while rendering continuous real-time server streams at low latency.',
    ],
  },
  {
    id: 'voice-ai-orchestrator', name: 'Voice AI Orchestrator', stack: 'Python, FastAPI, Docker, MongoDB, React', dates: 'May 2026 – Present',
    bullets: [
      'Built, containerized, and deployed an asynchronous backend service (Python, FastAPI, Docker, MongoDB Atlas) using background workers to deliver non-blocking API responses for outbound workflows.',
      'Implemented a four-stage structured workflow (LangGraph, Pydantic) to process post-call data, score outcomes, and route low-confidence cases to a human-review queue.',
      'Integrated WebRTC browser calling (Vapi Web SDK, React) with unified webhook ingestion so web and telephony events flow through the same backend processing pipeline.',
    ],
  },
] as const;

export default function ResumePage() {
  return <main className="resume-page">
    <div className="resume-toolbar">
      <Link href="/" className="resume-nav-link label">← PORTFOLIO</Link>
      <div className="resume-download-actions">
        <a href="/DHK2.pdf" className="resume-nav-link label" target="_blank" rel="noopener noreferrer">OPEN PDF ↗</a>
        <a href="/DHK2.pdf" download="DHK2.pdf" className="submit-btn">DOWNLOAD DHK2</a>
      </div>
    </div>
    <article className="resume-sheet">
      <header className="resume-heading">
        <h1>Harsh Kumar</h1>
        <div className="resume-links">
          <a href="tel:+916299961413">+91-6299961413</a>
          <a href="mailto:kumarharsh2306@gmail.com">kumarharsh2306@gmail.com</a>
          <Link href="/">Portfolio</Link>
          <a href="https://linkedin.com/in/harsh-kumar-17b839291">LinkedIn</a>
          <a href="https://github.com/Harshkumar2306">GitHub</a>
        </div>
      </header>
      <section>
        <h2>Work Experience</h2>
        <div className="resume-item"><strong>EduBot Technologies (Govt. of AP Collaboration)</strong><span>Vijayawada, AP</span></div>
        <div className="resume-item"><em>Software Engineering Intern</em><span>Jun 2025 – Jul 2025</span></div>
        <ul className="resume-bullets">
          <li>Developed and deployed a scalable Python and FastAPI microservice with Firebase integration, handling 1000+ client requests across 5 industry domains via template-based API routing.</li>
          <li>Reduced iteration cycles by 2x by building a multi-step workflow engine and real-time configuration dashboard to enforce consistent system rules and role constraints.</li>
          <li>Decreased manual QA effort by 40% by building an automated benchmarking pipeline and scoring module to continuously monitor service output quality.</li>
        </ul>
      </section>
      <section>
        <h2>Projects</h2>
        {resumeProjects.map((item) => {
          const project = PROJECTS.find((p) => p.id === item.id);
          return <div className="resume-project" key={item.id}>
            <div className="resume-item"><strong><Link href={'/projects/' + item.id}>{item.name}</Link></strong><span>{item.dates}</span></div>
            <p className="resume-stack">{item.stack}{project && <> · <a href={project.github}>GitHub</a>{project.live && <> · <a href={project.live}>Live</a></>}</>}</p>
            <ul className="resume-bullets">{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </div>;
        })}
      </section>
      <section>
        <h2>Skills</h2>
        <p><strong>Languages:</strong> C++, Java, Python, JavaScript, TypeScript, SQL</p>
        <p><strong>Backend:</strong> Node.js, Express.js, FastAPI, REST APIs, Socket.io, WebSockets, Microservices</p>
        <p><strong>Frontend:</strong> React, Next.js, Tailwind CSS, Flutter</p>
        <p><strong>Databases &amp; Tools:</strong> MongoDB, MySQL, Firebase, AWS, Docker, Linux, Git, Pytest</p>
        <p><strong>Core CS:</strong> Data Structures &amp; Algorithms, OOP, Operating Systems, Computer Networks, System Design</p>
      </section>
      <section>
        <h2>Education</h2>
        <div className="resume-item"><strong>SRM University AP</strong><span>2023 – Present</span></div>
        <div className="resume-item"><em>B.Tech in Computer Science and Engineering (AI/ML)</em><span>CGPA: 7.71 / 10</span></div>
      </section>
      <section>
        <h2>Certifications</h2>
        <ul className="resume-bullets">
          <li><a href={CERTIFICATES[0].href} target="_blank" rel="noopener noreferrer">AWS Certified Cloud Practitioner</a>, Amazon Web Services (2026)</li>
          <li><a href={CERTIFICATES[1].href} target="_blank" rel="noopener noreferrer">Oracle Certified Professional: Java SE 17 Developer</a>, Oracle (2026)</li>
          <li><a href={CERTIFICATES[2].href} target="_blank" rel="noopener noreferrer">Oracle Cloud Infrastructure Generative AI Professional</a>, Oracle (2025)</li>
        </ul>
      </section>
    </article>
  </main>;
}
