import { usePortfolio } from '../context/PortfolioContext';

export default function ExperienceSection() {
  const { educationCredentials, experienceCompany } = usePortfolio();
  return (
    <section id="experience" className="py-24 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-6 flex flex-col gap-12 md:gap-14">
        <div className="max-w-2xl">
          <h2 className="font-headline font-semibold text-heading text-deep-slate text-balance">
            Enterprise rigor, backed by cloud foundations.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Experience */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h3 className="text-meta font-medium text-muted-slate">Experience</h3>

            <div className="border-l-2 border-soft-sage/50 pl-6 flex flex-col gap-8">
              <div className="flex flex-col gap-1">
                <span className="text-meta font-medium text-sage-deep tabular-nums">
                  {experienceCompany.period}
                </span>
                <h4 className="font-headline font-semibold text-body text-deep-slate">
                  {experienceCompany.organization}
                </h4>
              </div>

              {experienceCompany.roles.map((role) => (
                <div key={role.title} className="flex flex-col gap-2">
                  <h5 className="font-headline font-semibold text-body text-deep-slate">
                    {role.title}
                  </h5>
                  <p className="text-body text-muted-slate text-pretty max-w-[65ch]">
                    {role.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education & Credentials */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h3 className="text-meta font-medium text-muted-slate">Education and credentials</h3>

            {educationCredentials.map((item) => (
              <article
                key={item.title}
                className={`bg-surface-card border border-border-delicate border-l-4 ${item.borderAccentClass} rounded-card-sm p-6 shadow-editorial flex flex-col gap-1.5`}
              >
                <span className={`text-meta font-medium tabular-nums ${item.periodClass}`}>
                  {item.period}
                </span>
                <h4 className="font-headline font-semibold text-body text-deep-slate">
                  {item.title}
                </h4>
                <p className="text-meta text-muted-slate">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
