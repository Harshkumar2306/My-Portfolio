"use client";

import { useMemo, useState, useRef, useCallback } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import Link from 'next/link';
import { FaGithub, FaGlobe, FaArrowRight, FaMagnifyingGlass, FaTableCellsLarge, FaList } from 'react-icons/fa6';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory, type ProjectData } from '@/data/projects';
import ProjectVisual from './ProjectVisual';

const CornerTicks = () => (
  <span className="card-ticks" aria-hidden="true">
    <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
  </span>
);

const Sheen = () => <span className="sheen" aria-hidden="true" />;

function ProjectCard({ proj, viewMode }: { proj: ProjectData; viewMode: 'grid' | 'list' }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [2.5, -2.5]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-2.5, 2.5]);

  const onMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [x, y]);

  const onLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="award-card-container archive-card-wrap"
      style={{ marginBottom: 0 }}
    >
      <div className="award-card-offset" style={{ top: '8px', left: '8px' }} />
      <CornerTicks />
      <motion.div
        ref={ref}
        className={`award-card magnetic-card archive-card ${viewMode === 'list' ? 'archive-card-list' : ''}`}
        style={{ rotateX, rotateY }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <Sheen />

        {/* Visual Preview Banner */}
        <Link
          href={`/projects/${proj.id}?from=1`}
          className="archive-visual-link"
          aria-label={`Open ${proj.title} case study`}
        >
          <ProjectVisual type={proj.visualType} accent={proj.accent} mode="card" title={proj.title} />
          <span className="archive-cat-pill" style={{ borderColor: proj.accent, color: proj.accent }}>
            {proj.category}
          </span>
        </Link>

        <div className="archive-card-body">
          <div className="project-card-header" style={{ marginBottom: '6px' }}>
            <div style={{ minWidth: 0 }}>
              <div className="archive-meta-row">
                <span className="card-index">P.{String(proj.index).padStart(2, '0')}</span>
                <span className="archive-status-dot" style={{ backgroundColor: proj.live ? '#16A34A' : proj.accent }} />
                <span className="label label-muted" style={{ fontSize: '0.62rem' }}>{proj.status}</span>
              </div>
              <Link href={`/projects/${proj.id}?from=1`} className="archive-title-link">
                <h3>{proj.title}</h3>
              </Link>
            </div>
            <div className="project-card-actions">
              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="archive-icon-btn"
              >
                <FaGithub size={11} /> CODE
              </a>
              {proj.live && (
                <a
                  href={proj.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="archive-icon-btn archive-icon-live"
                >
                  <FaGlobe size={11} /> LIVE
                </a>
              )}
            </div>
          </div>

          <p className="body-text archive-desc">{proj.shortDesc}</p>

          {/* Telemetry Highlight Chips */}
          <div className="archive-chip-row">
            {proj.chips.map((chip) => (
              <span
                key={chip}
                className="archive-metric-chip mono"
                style={{ borderColor: `${proj.accent}45`, backgroundColor: `${proj.accent}12` }}
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="project-card-footer" style={{ marginTop: 'auto', paddingTop: '10px' }}>
            <div className="project-card-tech">
              {proj.tech.slice(0, 3).map((t) => (
                <span key={t} className="archive-tech-pill mono">
                  {t}
                </span>
              ))}
            </div>
            <Link
              href={`/projects/${proj.id}?from=1`}
              className="submit-btn archive-dive-btn"
            >
              DEEP DIVE <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectArchives() {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: PROJECTS.length };
    for (const p of PROJECTS) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        p.fullStack.some((t) => t.toLowerCase().includes(q)) ||
        p.chips.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <div className="container project-scroll-area" style={{ paddingBottom: 'var(--space-8)' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginTop: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
        <h2 className="title section-title glitch-title" data-text="PROJECT ARCHIVES" style={{ marginBottom: 0 }}>
          PROJECT ARCHIVES
        </h2>
        <p className="label label-muted">
          {PROJECTS.length} ENGINEERED SYSTEMS · CLICK ANY BLUEPRINT FOR FULL ARCHITECTURE
        </p>
      </div>

      {/* Controls Bar */}
      <div className="archive-controls">
        <div className="archive-tabs" role="tablist" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`archive-tab mono ${category === cat ? 'active' : ''}`}
            >
              {cat} <span className="archive-tab-count">{counts[cat] ?? 0}</span>
            </button>
          ))}
        </div>

        <div className="archive-tools">
          <div className="archive-search-wrap">
            <FaMagnifyingGlass size={11} className="archive-search-icon" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter stack, name..."
              className="archive-search mono"
              aria-label="Search projects"
            />
          </div>
          <div className="archive-view-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={viewMode === 'grid' ? 'active' : ''}
              aria-label="Grid view"
              title="Grid view"
            >
              <FaTableCellsLarge size={12} />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={viewMode === 'list' ? 'active' : ''}
              aria-label="List view"
              title="List view"
            >
              <FaList size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Results Grid / List */}
      {filtered.length === 0 ? (
        <div className="archive-empty">
          <p className="label">No projects matched &ldquo;{query}&rdquo;</p>
          <button
            type="button"
            className="submit-btn"
            style={{ marginTop: '12px' }}
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'archive-grid' : 'archive-list'}>
          {filtered.map((proj) => (
            <ProjectCard key={proj.id} proj={proj} viewMode={viewMode} />
          ))}
        </div>
      )}
    </div>
  );
}
