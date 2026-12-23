import { usePortfolio } from '../context/PortfolioContext';

export default function ApproachSection() {
  const { approachSteps } = usePortfolio();
  return (
    <section id="approach" className="py-24 md:py-28 border-t border-border-delicate/70">
      <div className="max-w-6xl mx-auto px-5 md:px-6 flex flex-col gap-12 md:gap-14">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <h2 className="font-headline font-semibold text-heading text-deep-slate text-balance">
            Strategy, blueprints, and cloud in one flow.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {approachSteps.map((step) => (
            <article
              key={step.number}
              className="h-full border-t border-border-delicate pt-7 flex flex-col gap-5"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-headline font-semibold text-meta tabular-nums ${step.numberClass}`}
                >
                  Step {step.number}
                </span>
                <span
                  className={`w-9 h-9 rounded-full ${step.iconWrapClass} inline-flex items-center justify-center`}
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    {step.icon}
                  </span>
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline font-semibold text-body text-deep-slate">
                  {step.title}
                </h3>
                <p className="text-body text-muted-slate text-pretty max-w-[65ch]">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
