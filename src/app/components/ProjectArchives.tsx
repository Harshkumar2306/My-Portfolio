"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaGithub, FaGlobe, FaArrowRight } from 'react-icons/fa6';
import { PROJECTS, PROJECT_CATEGORIES, type ProjectCategory, type ProjectData } from '@/data/projects';

const cardVariants = {
  initial: { opacity: 0.92 },
  enter: { opacity: 1, transition: { duration: 0.18 } },
};

const CornerTicks = () => (
  <span className="card-ticks" aria-hidden="true">
    <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
  </span>
);

const Sheen = () => <span className="sheen" aria-hidden="true" />;

function ArchiveCard({ proj }: { proj: ProjectData }) {
  return (
    <motion.div variants={cardVariants}>
      <div className="award-card-container">
        <div className="award-card-offset"></div>
        <CornerTicks />
        <div className="award-card archive-project-card">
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
                whileHover={{ backgroundColor: '#1A1A1A', color: '#F5F3EC' }}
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
                  whileHover={{ backgroundColor: '#1A1A1A', color: '#F5F3EC' }}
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
                  whileHover={{ backgroundColor: '#1A1A1A', color: '#F5F3EC' }}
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
            <div>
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
            </div>
          </div>
        </div>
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
    <div className="container project-scroll-area archive-container">
      <div className="archive-heading">
        <h2 className="title section-title" style={{ marginBottom: 0 }}>
          PROJECT ARCHIVES
        </h2>
      </div>

      <div className="archive-tools">
        <div className="archive-filters" role="group" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((name) => (
            <button key={name} type="button" aria-pressed={category === name} className="archive-filter label" onClick={() => setCategory(name)}>{name}</button>
          ))}
        </div>
        <div className="archive-search-row">
          <label className="sr-only" htmlFor="archive-search">Search projects</label>
          <input id="archive-search" type="search" className="hud-input" placeholder="Search projects or technologies" value={query} onChange={(event) => setQuery(event.target.value)} />
          <span role="status" className="label label-muted">{filtered.length} of {PROJECTS.length} projects</span>
        </div>
      </div>
      <div className="grid-2 archive-grid">
        {filtered.map((proj) => <ArchiveCard key={proj.id} proj={proj} />)}
      </div>
      {filtered.length === 0 && <p className="body-text archive-empty">No projects match. <button type="button" className="archive-filter label" onClick={() => { setCategory('All'); setQuery(''); }}>Clear filters</button></p>}
    </div>
  );
}
