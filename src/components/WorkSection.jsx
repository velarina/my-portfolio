import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectDiagram } from './ProjectDiagrams';

export default function WorkSection() {
  const { flagshipProjects, projectArchive, projectFilters } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState('featured');
  const [archiveOpen, setArchiveOpen] = useState(false);

  const visibleProjects = flagshipProjects.filter(
    (project) => activeFilter === 'featured' || project.category === activeFilter,
  );

  return (
    <section id="work" className="py-24 md:py-28 border-t border-border-delicate/70">
      <div className="max-w-6xl mx-auto px-5 md:px-6 flex flex-col gap-12 md:gap-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-headline font-semibold text-heading text-deep-slate text-balance max-w-xl">
            Proof of work across cloud, integration, and system design.
          </h2>

          {/* Connected segmented control for filter selection */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center rounded-full bg-surface-card border border-border-delicate p-1 self-start md:self-auto"
          >
            {projectFilters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full px-4 py-1.5 text-meta font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue ${
                    isActive
                      ? 'bg-deep-slate text-warm-ivory'
                      : 'text-muted-slate hover:text-deep-slate'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="h-full bg-surface-card border border-border-delicate rounded-card overflow-hidden shadow-editorial flex flex-col"
            >
              <div
                className={`aspect-video ${project.diagramBgClass} border-b border-border-delicate ${
                  project.imageUrl ? 'p-0' : 'p-5'
                } flex items-center justify-center overflow-hidden`}
              >
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ProjectDiagram diagramKey={project.diagramKey} />
                )}
              </div>

              <div className="p-8 flex flex-col flex-1 justify-between gap-6">
                <div className="flex flex-col gap-2">
                  <span className={`text-meta font-medium ${project.accentTextClass}`}>
                    {project.domainLabel}
                  </span>
                  <h3 className="font-headline font-semibold text-body text-deep-slate">
                    {project.title}
                  </h3>
                  <p className="text-body text-muted-slate text-pretty max-w-[65ch]">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <p className="text-meta text-muted-slate">{project.tags.join(' · ')}</p>
                  <div className="pt-4 border-t border-border-delicate">
                    <a
                      href={project.ctaHref}
                      {...(project.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className={`text-meta font-medium ${project.accentTextClass} hover:text-deep-slate transition-colors duration-150`}
                    >
                      {project.ctaLabel}
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Centered Archive Toggle */}
        <div className="flex justify-center">
          <button
            type="button"
            aria-expanded={archiveOpen}
            aria-controls="project-archive-panel"
            onClick={() => setArchiveOpen((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-pill-border bg-surface-card text-deep-slate px-6 py-2.5 text-meta font-medium transition-colors duration-150 hover:bg-butter-soft hover:border-deep-slate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue"
          >
            {archiveOpen
              ? 'Hide project archive ↑'
              : `View full project archive (${projectArchive.length}) →`}
          </button>
        </div>

        {/* Collapsible Project Archive Table */}
        {archiveOpen && (
          <div
            id="project-archive-panel"
            className="bg-surface-card border border-border-delicate rounded-card p-6 md:p-8 shadow-editorial overflow-x-auto"
          >
            <div className="mb-5">
              <h3 className="font-headline font-semibold text-body text-deep-slate">
                Academic, enterprise, and personal builds ({projectArchive.length})
              </h3>
            </div>
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-border-delicate text-meta text-muted-slate">
                  <th className="py-3 pr-4 font-medium">Year</th>
                  <th className="py-3 pr-4 font-medium">Project</th>
                  <th className="py-3 pr-4 font-medium">Domain</th>
                  <th className="py-3 pr-4 font-medium">Primary stack</th>
                  <th className="py-3 text-right font-medium">Reference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-delicate text-meta">
                {projectArchive.map((item) => (
                  <tr key={`${item.year}-${item.name}`}>
                    <td className="py-3.5 pr-4 text-muted-slate tabular-nums">{item.year}</td>
                    <td className="py-3.5 pr-4 font-headline font-semibold text-deep-slate">
                      {item.name}
                    </td>
                    <td className="py-3.5 pr-4 text-muted-slate">{item.domain}</td>
                    <td className="py-3.5 pr-4 text-muted-slate">{item.stack}</td>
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
