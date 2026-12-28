import type { Metadata } from 'next';
import Link from 'next/link';
import PrintButton from './PrintButton';
import { PROJECTS } from '@/data/projects';
import { CERTIFICATES } from '@/data/certificates';

export const metadata: Metadata = {
  title: 'Résumé',
  description: 'Harsh Kumar — software engineering and AI/ML résumé.',
  alternates: { canonical: '/resume' },
};

const featured = ['axiom-v2', 'translateme', 'voice-ai-orchestrator', 'harshpay', 'loan-performance-intelligence-engine', 'atc-simulator'];

export default function ResumePage() {
  return <main className="resume-page">
    <div className="resume-toolbar"><Link href="/" className="resume-nav-link label">← PORTFOLIO</Link><PrintButton /></div>
    <article className="resume-sheet">
      <header className="resume-heading">
        <h1>Harsh Kumar</h1>
        <p>Software Engineering · AI/ML · Real-Time Systems</p>
        <div className="resume-links">
          <a href="mailto:kumarharsh2306@gmail.com">kumarharsh2306@gmail.com</a>
          <a href="https://github.com/Harshkumar2306">github.com/Harshkumar2306</a>
          <a href="https://linkedin.com/in/harsh-kumar-17b839291">LinkedIn</a>
        </div>
      </header>
      <section><h2>Education</h2><div className="resume-item"><strong>SRM University AP — B.Tech, Computer Science and Engineering (AI/ML)</strong><span>2023–2027</span></div></section>
      <section><h2>Experience</h2><div className="resume-item"><strong>EduBot Technologies — GenAI &amp; Prompt Engineering Intern</strong><span>2025</span></div><p>Built the AutoPrompt Builder using Python and Cohere APIs; used multi-step chaining and automated evaluation metrics to reduce prompt iteration cycles.</p></section>
      <section><h2>Selected engineering projects</h2>
        {featured.map((id) => {
          const project = PROJECTS.find((p) => p.id === id);
          if (!project) return null;
          return <div className="resume-project" key={id}><div className="resume-item"><strong><Link href={'/projects/' + id}>{project.title}</Link></strong><a href={project.github}>GitHub</a></div><p>{project.shortDesc}</p></div>;
        })}
      </section>
      <section><h2>Technical skills</h2><p>Python, TypeScript, JavaScript, C++, Java, SQL, Dart · PyTorch, scikit-learn, FastAPI, Node.js, React, Next.js, Flutter · MongoDB, WebRTC, Socket.io, Docker, AWS, Git</p></section>
      <section><h2>Certifications</h2><p>{CERTIFICATES.map((c, i) => <span key={c.href}>{i > 0 && ' · '}<a href={c.href} target="_blank" rel="noopener noreferrer">{c.issuer} {c.title}</a></span>)}</p></section>
    </article>
  </main>;
}
