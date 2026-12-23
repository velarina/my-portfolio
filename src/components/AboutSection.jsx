import { usePortfolio } from '../context/PortfolioContext';

export default function AboutSection() {
  const { impactMetrics, siteMeta } = usePortfolio();
  return (
    <section id="about" className="py-24 md:py-28 border-t border-border-delicate/70">
      <div className="max-w-6xl mx-auto px-5 md:px-6 flex flex-col gap-14 md:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Portrait (5 cols) */}
          <figure className="lg:col-span-5 flex flex-col gap-3">
            <div className="rounded-portrait overflow-hidden border border-border-delicate bg-sage-mist shadow-editorial">
              <img
                src={siteMeta.portraitUrl}
                alt={`Portrait of ${siteMeta.fullName}`}
                className="w-full aspect-[4/5] object-cover object-top block"
              />
            </div>
            <figcaption className="text-meta text-muted-slate px-1">
              {siteMeta.locationBadge}
            </figcaption>
          </figure>

          {/* Right: Narrative (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="font-headline font-semibold text-heading text-deep-slate text-balance">
              Where business clarity meets resilient cloud.
            </h2>

            <div className="flex flex-col gap-4 max-w-[65ch]">
              <p className="text-body text-muted-slate text-pretty">
                I am Velarina Nurmalakana, an Information Systems student at BINUS University (GPA
                3.83/4.00) and 2x Outstanding Student Award recipient. Through enterprise Business
                Analysis and QA roles on Telkomsel CRMBE and By.U at Phintraco Consulting, I learned
                that great architecture begins long before provisioning servers.
              </p>
              <p className="text-body text-muted-slate text-pretty">
                Today, I pair formal system design (SRS, UML, API contracts) with hands-on AWS,
                Terraform, and Docker workflows to build infrastructure grounded in real human and
                business needs.
              </p>
            </div>
          </div>
        </div>

        {/* 4-Column Soft-Tinted Impact Bar (2x2 on mobile) */}
        <div className="bg-surface-card border border-border-delicate rounded-card shadow-editorial grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-border-delicate">
          {impactMetrics.map((metric) => (
            <div
              key={metric.label}
              className={`p-6 md:p-8 flex flex-col gap-2 ${
                metric.mobileRightBorder ? 'border-r lg:border-r-0 border-border-delicate' : ''
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className={`w-2 h-2 rounded-full ${metric.dotClass} shrink-0`} />
                <span className="font-headline font-semibold text-heading text-deep-slate tabular-nums leading-none">
                  {metric.value}
                </span>
              </div>
              <span className="text-meta text-muted-slate">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
