export function getCompetitionSlides(competitionId) {
  switch (competitionId) {
    case 'fik-fair':
      return [
        /* Slide 1: Cover */
        <div
          key="fik-1"
          className="w-full h-full shrink-0 px-11 py-3.5 flex flex-col justify-between bg-surface-card relative overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-butter-soft opacity-90"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between relative z-10">
            <span className="font-mono text-mono-tag uppercase text-muted-slate">
              FIK FAIR 2025
            </span>
          </div>
          <div className="relative z-10 flex flex-col gap-1.5 my-auto pr-4">
            <span className="w-6 h-0.5 bg-butter-yellow rounded-full" />
            <h4 className="font-headline font-semibold text-body-md text-deep-slate leading-snug">
              Financial Turnaround &amp; Retention Strategy
            </h4>
            <p className="text-xs text-muted-slate">
              Commercial turnaround &amp; margin recovery deck
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-slate font-mono relative z-10">
            <span>NATIONAL FINALIST</span>
            <span className="text-deep-slate font-medium">01</span>
          </div>
        </div>,

        /* Slide 2: Issue Tree Analysis */
        <div
          key="fik-2"
          className="w-full h-full shrink-0 px-11 py-3.5 flex flex-col justify-between bg-alabaster"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase text-muted-slate">
              Issue Tree Analysis
            </span>
          </div>
          <div className="grid grid-cols-12 gap-2 items-center my-auto">
            <div className="col-span-5 bg-surface-card border border-border-delicate rounded-lg p-2 text-center">
              <span className="block font-mono text-xs text-muted-slate">Core Gap</span>
              <span className="font-headline font-semibold text-xs text-deep-slate">
                Margin Leakage
              </span>
            </div>
            <div className="col-span-7 flex flex-col gap-1.5">
              <div className="bg-butter-soft border border-butter-yellow rounded-lg px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-xs font-medium text-deep-slate">Retention Churn</span>
                <span className="font-mono text-xs text-deep-slate">62%</span>
              </div>
              <div className="bg-surface-card border border-border-delicate rounded-lg px-2.5 py-1.5 flex items-center justify-between">
                <span className="text-xs font-medium text-muted-slate">OpEx Drift</span>
                <span className="font-mono text-xs text-muted-slate">38%</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-xs text-muted-slate">
            <span>MECE DECOMPOSITION</span>
            <span>02</span>
          </div>
        </div>,

        /* Slide 3: Rp 3.44B Financial Impact Chart */
        <div
          key="fik-3"
          className="w-full h-full shrink-0 px-11 py-3.5 flex flex-col justify-between bg-surface-card"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase text-muted-slate">Financial Impact</span>
          </div>
          <div className="flex items-end justify-between gap-3 h-24 px-2 pt-2 border-b border-border-delicate my-auto">
            <div className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <span className="font-mono text-xs text-muted-slate">Base</span>
              <div className="w-full bg-pill-border rounded-t-md h-10" />
            </div>
            <div className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <span className="font-mono text-xs text-deep-slate font-medium">+3.44B</span>
              <div className="w-full bg-butter-yellow rounded-t-md h-16" />
            </div>
            <div className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <span className="font-mono text-xs text-sage-deep font-medium">Target</span>
              <div className="w-full bg-soft-sage rounded-t-md h-20" />
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-xs text-muted-slate">
            <span>RP 3.44B RECOVERED</span>
            <span>03</span>
          </div>
        </div>,
      ];

    case 'rise-its':
      return [
        /* Slide 1: Cover */
        <div
          key="rise-1"
          className="w-full h-full shrink-0 px-11 py-3.5 flex flex-col justify-between bg-surface-card relative overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-sky-badge opacity-80"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between relative z-10">
            <span className="font-mono text-mono-tag uppercase text-sky-blue-deep">
              RISE ITS × TELKOMSEL
            </span>
          </div>
          <div className="relative z-10 flex flex-col gap-1.5 my-auto pr-4">
            <span className="w-6 h-0.5 bg-sky-blue rounded-full" />
            <h4 className="font-headline font-semibold text-body-md text-deep-slate leading-snug">
              Enterprise ESG &amp; Data Unification
            </h4>
            <p className="text-xs text-muted-slate">
              Cross-subsidiary governance &amp; reporting architecture
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-slate font-mono relative z-10">
            <span>20+ SUBSIDIARIES</span>
            <span className="text-deep-slate font-medium">01</span>
          </div>
        </div>,

        /* Slide 2: 20+ Subsidiary Maturity Benchmark */
        <div
          key="rise-2"
          className="w-full h-full shrink-0 px-11 py-3.5 flex flex-col justify-between bg-cloud-tint"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase text-sky-blue-deep">
              Maturity Benchmark
            </span>
          </div>
          <div className="flex flex-col gap-2 my-auto">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-slate w-16 shrink-0">Tier 1 Ops</span>
              <div className="flex-1 h-2.5 bg-surface-card rounded-full overflow-hidden border border-border-delicate">
                <div className="h-full bg-sky-blue rounded-full w-4/5" />
              </div>
              <span className="font-mono text-xs text-deep-slate">82%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-slate w-16 shrink-0">Regional</span>
              <div className="flex-1 h-2.5 bg-surface-card rounded-full overflow-hidden border border-border-delicate">
                <div className="h-full bg-sky-pastel rounded-full w-3/5" />
              </div>
              <span className="font-mono text-xs text-deep-slate">58%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-slate w-16 shrink-0">Legacy</span>
              <div className="flex-1 h-2.5 bg-surface-card rounded-full overflow-hidden border border-border-delicate">
                <div className="h-full bg-pill-border rounded-full w-1/3" />
              </div>
              <span className="font-mono text-xs text-deep-slate">34%</span>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-xs text-muted-slate">
            <span>20+ ENTITIES SCORED</span>
            <span>02</span>
          </div>
        </div>,

        /* Slide 3: Integration Roadmap */
        <div
          key="rise-3"
          className="w-full h-full shrink-0 px-11 py-3.5 flex flex-col justify-between bg-surface-card"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase text-sky-blue-deep">
              Integration Roadmap
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="bg-cloud-tint border border-border-delicate rounded-lg p-2 flex flex-col gap-1">
              <span className="font-mono text-xs text-sky-blue-deep">Q1–Q2</span>
              <span className="font-headline font-semibold text-xs text-deep-slate">Ingest</span>
              <span className="text-xs text-muted-slate">API &amp; schema</span>
            </div>
            <div className="bg-sky-badge/60 border border-sky-pastel rounded-lg p-2 flex flex-col gap-1">
              <span className="font-mono text-xs text-sky-blue-deep">Q3</span>
              <span className="font-headline font-semibold text-xs text-deep-slate">Govern</span>
              <span className="text-xs text-muted-slate">ESG rules</span>
            </div>
            <div className="bg-sage-pill border border-soft-sage/50 rounded-lg p-2 flex flex-col gap-1">
              <span className="font-mono text-xs text-sage-deep">Q4</span>
              <span className="font-headline font-semibold text-xs text-deep-slate">Unify</span>
              <span className="text-xs text-muted-slate">Live audit</span>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-xs text-muted-slate">
            <span>PHASED ROLLOUT</span>
            <span>03</span>
          </div>
        </div>,
      ];

    case 'tnb-aura':
    default:
      return [
        /* Slide 1: Cover */
        <div
          key="tnb-1"
          className="w-full h-full shrink-0 px-11 py-3.5 flex flex-col justify-between bg-surface-card relative overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-sage-badge opacity-90"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between relative z-10">
            <span className="font-mono text-mono-tag uppercase text-sage-deep">
              TNB AURA VENTURES
            </span>
          </div>
          <div className="relative z-10 flex flex-col gap-1.5 my-auto pr-4">
            <span className="w-6 h-0.5 bg-soft-sage rounded-full" />
            <h4 className="font-headline font-semibold text-body-md text-deep-slate leading-snug">
              Strategic Value Chain &amp; Investment Thesis
            </h4>
            <p className="text-xs text-muted-slate">
              Industry mapping &amp; high-leverage deal sourcing
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-slate font-mono relative z-10">
            <span>VENTURE CASE</span>
            <span className="text-deep-slate font-medium">01</span>
          </div>
        </div>,

        /* Slide 2: 3-Stage Value Chain */
        <div
          key="tnb-2"
          className="w-full h-full shrink-0 px-11 py-3.5 flex flex-col justify-between bg-sage-mist"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase text-sage-deep">3-Stage Value Chain</span>
          </div>
          <div className="grid grid-cols-3 gap-2 items-stretch my-auto">
            <div className="bg-surface-card border border-border-delicate rounded-lg p-2 flex flex-col justify-between gap-1">
              <span className="font-mono text-xs text-muted-slate">01</span>
              <span className="font-headline font-semibold text-xs text-deep-slate">Upstream</span>
              <span className="text-xs text-muted-slate">Supply &amp; inputs</span>
            </div>
            <div className="bg-sage-badge border border-soft-sage rounded-lg p-2 flex flex-col justify-between gap-1">
              <span className="font-mono text-xs text-sage-deep">02</span>
              <span className="font-headline font-semibold text-xs text-deep-slate">Midstream</span>
              <span className="text-xs text-deep-slate">Core margin</span>
            </div>
            <div className="bg-surface-card border border-border-delicate rounded-lg p-2 flex flex-col justify-between gap-1">
              <span className="font-mono text-xs text-muted-slate">03</span>
              <span className="font-headline font-semibold text-xs text-deep-slate">
                Downstream
              </span>
              <span className="text-xs text-muted-slate">Distribution</span>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-xs text-muted-slate">
            <span>VALUE CAPTURE</span>
            <span>02</span>
          </div>
        </div>,

        /* Slide 3: Stakeholder Power Map */
        <div
          key="tnb-3"
          className="w-full h-full shrink-0 px-11 py-3.5 flex flex-col justify-between bg-surface-card"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase text-sage-deep">
              Stakeholder Power Map
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 my-auto">
            <div className="bg-alabaster border border-border-delicate rounded-lg p-2">
              <span className="block font-mono text-xs text-muted-slate">Monitor</span>
              <span className="text-xs text-muted-slate">Low Power</span>
            </div>
            <div className="bg-sage-badge border border-soft-sage rounded-lg p-2">
              <span className="block font-mono text-xs text-sage-deep font-medium">
                Lead Target
              </span>
              <span className="text-xs font-medium text-deep-slate">High Leverage</span>
            </div>
            <div className="bg-alabaster border border-border-delicate rounded-lg p-2">
              <span className="block font-mono text-xs text-muted-slate">Inform</span>
              <span className="text-xs text-muted-slate">Niche Nodes</span>
            </div>
            <div className="bg-sky-pill border border-sky-pastel/50 rounded-lg p-2">
              <span className="block font-mono text-xs text-sky-blue-deep">Co-Invest</span>
              <span className="text-xs text-deep-slate">Strategic Allies</span>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-xs text-muted-slate">
            <span>INVESTMENT MATRIX</span>
            <span>03</span>
          </div>
        </div>,
      ];
  }
}
