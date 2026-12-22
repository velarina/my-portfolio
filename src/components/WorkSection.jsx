import { useState } from 'react';
import {
  flagshipProjects,
  projectArchive,
  projectFilters,
} from '../data/portfolioData';
import { ProjectDiagram } from './ProjectDiagrams';

export default function WorkSection() {
  const [activeFilter, setActiveFilter] = useState('featured');
  const [archiveOpen, setArchiveOpen] = useState(false);

  const visibleProjects = flagshipProjects.filter(
    (project) =>
      activeFilter === 'featured' ||
      activeFilter === 'all' ||
      project.category === activeFilter,
  );

  return (
    <section id="work" className="py-24 md:py-28 border-t border-border-delicate/70">
      <div className="max-w-6xl mx-auto px-5 md:px-6 flex flex-col gap-12 md:gap-14">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-mono text-eyebrow uppercase text-muted-slate">
            /03&nbsp;&nbsp;SELECTED WORK
          </span>
          <h2 className="font-headline font-semibold text-h2-mobile md:text-h2-desktop text-deep-slate text-balance">
            Proof of work across cloud, integration, and{' '}
            <em className="font-serif-editorial italic font-normal text-sky-blue-deep">
              system design
            </em>
            .
          </h2>
        </div>

        {/* Filter Pills */}
        <div
          className="flex flex-wrap items-center gap-2.5"
          role="group"
          aria-label="Filter projects by category"
        >
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full border px-4 py-1.5 text-body-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue ${
                  isActive
                    ? 'bg-deep-slate text-warm-ivory border-deep-slate'
                    : 'bg-surface-card text-deep-slate border-border-delicate hover:bg-butter-soft'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Flagship Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="h-full bg-surface-card border border-border-delicate rounded-card overflow-hidden shadow-editorial flex flex-col"
            >
              <div
                className={`aspect-video ${project.diagramBgClass} border-b border-border-delicate p-5 flex items-center justify-center`}
              >
                <ProjectDiagram diagramKey={project.diagramKey} />
              </div>

              <div className="p-8 flex flex-col flex-1 justify-between gap-6">
                <div className="flex flex-col gap-2.5">
                  <span className={`font-mono text-mono-tag uppercase ${project.accentTextClass}`}>
                    {project.eyebrow}
                  </span>
                  <h3 className="font-headline font-semibold text-h3-card text-deep-slate">
                    {project.title}
                  </h3>
                  <p className="text-body-sm text-muted-slate text-pretty">{project.description}</p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full ${project.tagBgClass} text-deep-slate border border-border-delicate px-3.5 py-1 font-mono text-mono-meta`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-border-delicate">
                    <a
                      href={project.ctaHref}
                      {...(project.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className={`text-body-xs font-medium ${project.accentTextClass} hover:text-deep-slate transition-colors duration-150`}
                    >
                      {project.ctaLabel}
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Centered Archive Toggle Pill */}
        <div className="flex justify-center">
          <button
            type="button"
            aria-expanded={archiveOpen}
            aria-controls="project-archive-panel"
            onClick={() => setArchiveOpen((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-pill-border bg-surface-card text-deep-slate px-6 py-2.5 text-body-xs font-medium transition-colors duration-150 hover:bg-butter-soft hover:border-deep-slate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            {archiveOpen ? 'Hide Project Archive ↑' : `View Full Project Archive (${projectArchive.length}) →`}
          </button>
        </div>

        {/* Collapsible Clean Minimal Project Archive Table */}
        {archiveOpen && (
          <div
            id="project-archive-panel"
            className="bg-surface-card border border-border-delicate rounded-card p-6 md:p-8 shadow-editorial overflow-x-auto"
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-tag uppercase text-muted-slate">
                  COMPLETE ARCHIVE
                </span>
                <h3 className="font-headline font-semibold text-h3-sm text-deep-slate">
                  Academic, Enterprise &amp; Personal Builds ({projectArchive.length})
                </h3>
              </div>
            </div>
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border-delicate font-mono text-mono-tag uppercase text-muted-slate">
                  <th className="py-3 pr-4 font-medium">Year</th>
                  <th className="py-3 pr-4 font-medium">Project</th>
                  <th className="py-3 pr-4 font-medium">Domain</th>
                  <th className="py-3 pr-4 font-medium">Primary Stack</th>
                  <th className="py-3 text-right font-medium">Reference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-delicate text-body-xs">
                {projectArchive.map((item) => (
                  <tr key={`${item.year}-${item.name}`}>
                    <td className="py-3.5 pr-4 font-mono text-muted-slate">{item.year}</td>
                    <td className="py-3.5 pr-4 font-headline font-semibold text-deep-slate">
                      {item.name}
                    </td>
                    <td className="py-3.5 pr-4 text-muted-slate">{item.domain}</td>
                    <td className="py-3.5 pr-4 font-mono text-muted-slate">{item.stack}</td>
                    <td className="py-3.5 text-right">
                      <a
                        href={item.refHref}
                        {...(item.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className="text-sky-blue-deep hover:text-deep-slate font-medium"
                      >
                        {item.refLabel}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
