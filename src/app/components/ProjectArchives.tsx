"use client";

import { useRef, useCallback, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import Link from 'next/link';
import { FaGithub, FaGlobe, FaArrowRight } from 'react-icons/fa6';
import { PROJECTS, PROJECT_CATEGORIES, type ProjectCategory, type ProjectData } from '@/data/projects';

const childVariants = {
  initial: { opacity: 0, y: 20 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const cardVariants = {
  initial: { opacity: 0, y: 30, scale: 0.97 },
  enter: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const CornerTicks = () => (
  <span className="card-ticks" aria-hidden="true">
    <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
  </span>
);

const Sheen = () => <span className="sheen" aria-hidden="true" />;

function ArchiveCard({ proj }: { proj: ProjectData }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div variants={cardVariants}>
      <div className="award-card-container">
        <div className="award-card-offset"></div>
        <CornerTicks />
        <motion.div
          ref={ref}
          className="award-card magnetic-card"
          style={{ rotateX, rotateY }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          whileHover={{ x: 4, y: 4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <Sheen />
          <div className="project-card-header">
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>{proj.title}</h3>
              <p className="label label-muted">
                <span className="card-index">P.{String(proj.index).padStart(2, '0')}</span> — {proj.status}
              </p>
            </div>
            <div className="project-card-actions">
              <motion.a
                whileHover={{ y: -2, backgroundColor: '#1A1A1A', color: '#F5F3EC' }}
                href={proj.github}
                aria-label={`GitHub repository for ${proj.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="label"
                style={{
                  border: '1px solid rgba(0,0,0,0.1)',
                  padding: '4px 8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <FaGithub size={12} /> GITHUB
              </motion.a>
              {proj.live && (
                <motion.a
                  whileHover={{ y: -2, backgroundColor: '#1A1A1A', color: '#F5F3EC' }}
                  href={proj.live}
                  aria-label={`Live demo of ${proj.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label"
                  style={{
                    border: '1px solid rgba(0,0,0,0.1)',
                    padding: '4px 8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.2s',
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  <FaGlobe size={12} /> LIVE
                </motion.a>
              )}
            </div>
          </div>

          <p className="body-text" style={{ marginBottom: 'var(--space-3)', fontSize: '0.95rem', lineHeight: 1.65 }}>
            {proj.shortDesc}
          </p>

          <div className="project-card-footer">
            <div className="project-card-tech">
              {proj.tech.slice(0, 3).map((t) => (
                <motion.span
                  key={t}
                  whileHover={{ scale: 1.05, backgroundColor: '#1A1A1A', color: '#F5F3EC' }}
                  className="label label-muted"
                  style={{
                    border: '1px solid rgba(0,0,0,0.1)',
                    padding: '4px 10px',
                    transition: 'background-color 0.2s, color 0.2s',
                  }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
            <motion.div whileHover={{ x: 6 }}>
              <Link
                href={`/projects/${proj.id}?from=1`}
                aria-label={`Read case study for ${proj.title}`}
                className="submit-btn"
                style={{
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  whiteSpace: 'nowrap',
                }}
              >
                CASE STUDY <FaArrowRight size={14} />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function ProjectArchives() {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const filtered = PROJECTS.filter((project) =>
    (category === 'All' || project.category === category) &&
    (!search || [project.title, project.shortDesc, project.category, ...project.fullStack].join(' ').toLowerCase().includes(search))
  );
  return (
    <div className="container project-scroll-area" style={{ paddingBottom: 'var(--space-2)' }}>
      <motion.div variants={childVariants} style={{ textAlign: 'center', marginTop: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        <h2 className="title section-title" style={{ marginBottom: 0 }}>
          PROJECT ARCHIVES
        </h2>
        <p className="label label-muted">Engineering case studies</p>
      </motion.div>

      <div className="archive-tools">
        <div className="archive-filters" role="group" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((name) => (
            <button key={name} type="button" aria-pressed={category === name} className="archive-filter label" onClick={() => setCategory(name)}>{name}</button>
          ))}
        </div>
        <div className="archive-search">
          <label className="sr-only" htmlFor="archive-search">Search projects</label>
          <input id="archive-search" type="search" className="hud-input" placeholder="Search projects or technologies" value={query} onChange={(event) => setQuery(event.target.value)} />
          <span role="status" className="label label-muted">{filtered.length} of {PROJECTS.length} projects</span>
        </div>
      </div>
      <div className="grid-2">
        {filtered.map((proj) => <ArchiveCard key={proj.id} proj={proj} />)}
      </div>
      {filtered.length === 0 && <p className="body-text archive-empty">No projects match. <button type="button" className="archive-filter label" onClick={() => { setCategory('All'); setQuery(''); }}>Clear filters</button></p>}
    </div>
  );
}
