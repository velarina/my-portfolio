export function getCompetitionSlides(competitionId) {
  switch (competitionId) {
    case 'duolingo-thinkcell':
      return [
        /* Slide 1: Cover */
        <div
          key="duo-1"
          className="w-full h-full shrink-0 px-10 py-3.5 flex flex-col justify-between bg-white relative overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-[#DCEAF7] opacity-85"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] font-medium text-[#3F6693] relative z-10">
            THINK-CELL GLOBAL 2026
          </span>
          <div className="relative z-10 flex flex-col gap-1 my-auto pr-4">
            <span className="w-6 h-0.5 bg-[#5D89BA] rounded-full" />
            <h4 className="font-headline font-semibold text-sm text-[#242A33] leading-snug">
              Into the Duoverse: Turning Daily Habits into Paid Value
            </h4>
            <p className="text-[11px] text-[#5F6976]">Product growth &amp; monetization deck</p>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#5F6976] relative z-10">
            <span>Global Case</span>
            <span className="text-[#242A33] font-medium">01</span>
          </div>
        </div>,

        /* Slide 2: Growth Diagnosis */
        <div
          key="duo-2"
          className="w-full h-full shrink-0 px-10 py-3.5 flex flex-col justify-between bg-[#F2F5FA]"
        >
          <span className="font-mono text-[10px] font-medium text-[#3F6693]">
            GROWTH DIAGNOSIS
          </span>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="bg-white rounded-lg p-2 text-center border border-[#EAE7E1]">
              <span className="block font-headline font-semibold text-sm text-[#242A33] tabular-nums">
                ~9%
              </span>
              <span className="text-[10px] text-[#5F6976]">Paid of 140.6M</span>
            </div>
            <div className="bg-white rounded-lg p-2 text-center border border-[#EAE7E1]">
              <span className="block font-headline font-semibold text-sm text-[#3F6693] tabular-nums">
                84%
              </span>
              <span className="text-[10px] text-[#5F6976]">Retention</span>
            </div>
            <div className="bg-white rounded-lg p-2 text-center border border-[#EAE7E1]">
              <span className="block font-headline font-semibold text-sm text-[#242A33] tabular-nums">
                73%
              </span>
              <span className="text-[10px] text-[#5F6976]">Not ready to speak</span>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#5F6976]">
            <span>Bookings: ~40% → 8% YoY</span>
            <span>02</span>
          </div>
        </div>,

        /* Slide 3: Pop-Culture Immersion */
        <div
          key="duo-3"
          className="w-full h-full shrink-0 px-10 py-3.5 flex flex-col justify-between bg-white"
        >
          <span className="font-mono text-[10px] font-medium text-[#3F6693]">
            DUOVERSE FRAMEWORK
          </span>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="bg-[#DCEAF7]/60 rounded-lg p-2">
              <span className="block font-mono text-[10px] text-[#3F6693]">01</span>
              <span className="font-headline font-semibold text-[11px] text-[#242A33]">
                Habit hook
              </span>
            </div>
            <div className="bg-[#F2F5FA] rounded-lg p-2">
              <span className="block font-mono text-[10px] text-[#3F6693]">02</span>
              <span className="font-headline font-semibold text-[11px] text-[#242A33]">
                Pop immersion
              </span>
            </div>
            <div className="bg-[#DDECE7] rounded-lg p-2">
              <span className="block font-mono text-[10px] text-[#4A7568]">03</span>
              <span className="font-headline font-semibold text-[11px] text-[#242A33]">
                Paid fluency
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#5F6976]">
            <span>41% revenue CAGR base</span>
            <span>03</span>
          </div>
        </div>,
      ];

    case 'tnb-aura':
      return [
        /* Slide 1: Cover */
        <div
          key="tnb-1"
          className="w-full h-full shrink-0 px-10 py-3.5 flex flex-col justify-between bg-white relative overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-[#DDECE7] opacity-90"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] font-medium text-[#4A7568] relative z-10">
            TNB AURA VENTURES
          </span>
          <div className="relative z-10 flex flex-col gap-1 my-auto pr-4">
            <span className="w-6 h-0.5 bg-[#7AA698] rounded-full" />
            <h4 className="font-headline font-semibold text-sm text-[#242A33] leading-snug">
              Agentic-AI Hyperautomation Cybersecurity
            </h4>
            <p className="text-[11px] text-[#5F6976]">Zero-trust venture investment thesis</p>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#5F6976] relative z-10">
            <span>$612.92B market</span>
            <span className="text-[#242A33] font-medium">01</span>
          </div>
        </div>,

        /* Slide 2: 3-Stage Value Chain */
        <div
          key="tnb-2"
          className="w-full h-full shrink-0 px-10 py-3.5 flex flex-col justify-between bg-[#F1F6F5]"
        >
          <span className="font-mono text-[10px] font-medium text-[#4A7568]">
            3-STAGE VALUE CHAIN
          </span>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="bg-white rounded-lg p-2 border border-[#EAE7E1]">
              <span className="block font-mono text-[10px] text-[#5F6976]">01</span>
              <span className="font-headline font-semibold text-[11px] text-[#242A33]">
                Upstream
              </span>
              <span className="block text-[10px] text-[#5F6976]">Identity &amp; IAM</span>
            </div>
            <div className="bg-[#DDECE7] rounded-lg p-2 border border-[#7AA698]/50">
              <span className="block font-mono text-[10px] text-[#4A7568]">02</span>
              <span className="font-headline font-semibold text-[11px] text-[#242A33]">
                Midstream
              </span>
              <span className="block text-[10px] text-[#4A7568]">Margin core</span>
            </div>
            <div className="bg-white rounded-lg p-2 border border-[#EAE7E1]">
              <span className="block font-mono text-[10px] text-[#5F6976]">03</span>
              <span className="font-headline font-semibold text-[11px] text-[#242A33]">
                Downstream
              </span>
              <span className="block text-[10px] text-[#5F6976]">SOC ops</span>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#5F6976]">
            <span>Indonesia 20.79% CAGR</span>
            <span>02</span>
          </div>
        </div>,

        /* Slide 3: Hyperscaler Matrix */
        <div
          key="tnb-3"
          className="w-full h-full shrink-0 px-10 py-3.5 flex flex-col justify-between bg-white"
        >
          <span className="font-mono text-[10px] font-medium text-[#4A7568]">
            HYPERSCALER MATRIX
          </span>
          <div className="grid grid-cols-2 gap-1.5 my-auto">
            <div className="bg-[#F1F6F5] rounded-lg p-2">
              <span className="block text-[11px] font-semibold text-[#242A33]">AWS / Azure</span>
              <span className="text-[10px] text-[#5F6976]">Cloud-native rail</span>
            </div>
            <div className="bg-[#DDECE7] rounded-lg p-2">
              <span className="block text-[11px] font-semibold text-[#242A33]">GCP</span>
              <span className="text-[10px] text-[#4A7568]">AI security stack</span>
            </div>
            <div className="bg-[#FAF9F6] rounded-lg p-2">
              <span className="block text-[11px] font-semibold text-[#242A33]">NIST</span>
              <span className="text-[10px] text-[#5F6976]">Zero-trust standard</span>
            </div>
            <div className="bg-[#DCEAF7]/60 rounded-lg p-2">
              <span className="block text-[11px] font-semibold text-[#242A33]">Integration</span>
              <span className="text-[10px] text-[#3F6693]">Thesis anchor</span>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#5F6976]">
            <span>Identity-first zero trust</span>
            <span>03</span>
          </div>
        </div>,
      ];

    case 'fik-fair':
    default:
      return [
        /* Slide 1: Cover (pending user upload; styled fallback) */
        <div
          key="fik-1"
          className="w-full h-full shrink-0 px-10 py-3.5 flex flex-col justify-between bg-white relative overflow-hidden"
        >
          <div
            className="pointer-events-none absolute -top-8 -right-8 w-28 h-28 rounded-full bg-[#F7E8B5] opacity-90"
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] font-medium text-[#242A33] relative z-10">
            FIK FAIR UPNVJ 2025
          </span>
          <div className="relative z-10 flex flex-col gap-1 my-auto pr-4">
            <span className="w-6 h-0.5 bg-[#F3D98B] rounded-full" />
            <h4 className="font-headline font-semibold text-sm text-[#242A33] leading-snug">
              SCALE: ESG SaaS Transformation Strategy
            </h4>
            <p className="text-[11px] text-[#5F6976]">Enterprise vs. SMB pivot analysis</p>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#5F6976] relative z-10">
            <span>★ 2nd Place</span>
            <span className="text-[#242A33] font-medium">01</span>
          </div>
        </div>,

        /* Slide 2: Real uploaded slide */
        <img
          key="fik-2"
          src="/images/competitions/fikfair-2.png"
          alt="FIK FAIR VCC SaaS Background Analysis"
          className="w-full h-full shrink-0 object-cover bg-[#F2F4F7]"
        />,

        /* Slide 3: Real uploaded TOPSIS & Risk Matrix slide */
        <img
          key="fik-3"
          src="/images/competitions/fikfair-3.png"
          alt="FIK FAIR VCC TOPSIS and Risk Matrix Analysis"
          className="w-full h-full shrink-0 object-cover bg-[#F2F4F7]"
        />,
      ];
  }
}
