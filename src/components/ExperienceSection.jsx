import { educationCredentials, experienceCompany } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-6 flex flex-col gap-12 md:gap-14">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-mono text-eyebrow uppercase text-muted-slate">
            /05&nbsp;&nbsp;EXPERIENCE &amp; CREDENTIALS
          </span>
          <h2 className="font-headline font-semibold text-h2-mobile md:text-h2-desktop text-deep-slate text-balance">
            Enterprise rigor, backed by{' '}
            <em className="font-serif-editorial italic font-normal text-sky-blue-deep">
              cloud foundations
            </em>
            .
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Experience */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-mono text-eyebrow uppercase text-muted-slate">Experience</span>

            <div className="border-l-2 border-soft-sage/50 pl-6 flex flex-col gap-8">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-tag uppercase text-sage-deep">
                  {experienceCompany.period}
                </span>
                <h3 className="font-headline font-semibold text-h3-approach text-deep-slate">
                  {experienceCompany.organization}
                </h3>
              </div>

              {experienceCompany.roles.map((role) => (
                <div key={role.title} className="flex flex-col gap-2">
                  <h4 className="font-headline font-semibold text-h3-sm text-deep-slate">
                    {role.title}
                  </h4>
                  <p className="text-body-sm text-muted-slate text-pretty">{role.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education & Credentials */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-eyebrow uppercase text-muted-slate">
              Education &amp; Credentials
            </span>

            {educationCredentials.map((item) => (
              <article
                key={item.title}
                className={`bg-surface-card border border-border-delicate border-l-4 ${item.borderAccentClass} rounded-card-sm p-6 shadow-editorial flex flex-col gap-1.5`}
              >
                <span className={`font-mono text-mono-tag uppercase ${item.periodClass}`}>
                  {item.period}
                </span>
                <h3 className="font-headline font-semibold text-h3-sm text-deep-slate">
                  {item.title}
                </h3>
                <p className="text-body-xs text-muted-slate">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
