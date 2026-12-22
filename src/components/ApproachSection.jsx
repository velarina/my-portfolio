import { approachSteps } from '../data/portfolioData';

export default function ApproachSection() {
  return (
    <section id="approach" className="py-24 md:py-28 border-t border-border-delicate/70">
      <div className="max-w-6xl mx-auto px-5 md:px-6 flex flex-col gap-12 md:gap-14">
        <div className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto">
          <span className="font-mono text-eyebrow uppercase text-muted-slate">
            /02&nbsp;&nbsp;THE APPROACH
          </span>
          <h2 className="font-headline font-semibold text-h2-mobile md:text-h2-desktop text-deep-slate text-balance">
            Strategy, blueprints, and cloud—woven into{' '}
            <em className="font-serif-editorial italic font-normal text-sky-blue-deep">one flow</em>
            .
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {approachSteps.map((step) => (
            <article
              key={step.number}
              className="h-full bg-surface-card border border-border-delicate rounded-card p-9 shadow-editorial flex flex-col gap-6"
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono text-2xl ${step.numberClass}`}>{step.number}</span>
                <span
                  className={`w-10 h-10 rounded-full ${step.iconWrapClass} inline-flex items-center justify-center`}
                >
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">
                    {step.icon}
                  </span>
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                <h3 className="font-headline font-semibold text-h3-approach text-deep-slate">
                  {step.title}
                </h3>
                <p className="text-body-sm text-muted-slate text-pretty">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
