import { toolkitCategories } from '../data/portfolioData';

export default function ToolkitSection() {
  return (
    <section id="toolkit" className="px-5 md:px-6 py-6">
      <div className="max-w-6xl mx-auto bg-obsidian-canvas text-white rounded-portrait border border-obsidian-border p-8 md:px-14 md:py-16">
        <div className="flex flex-col gap-12">
          {/* Header Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-3">
              <span className="font-mono text-eyebrow uppercase text-cool-blue">
                04 / TECHNICAL TOOLKIT
              </span>
              <h2 className="font-headline font-bold text-h2-mobile md:text-h2-lg-desktop text-white">
                Tools of the trade.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-obsidian-card border border-obsidian-border rounded-code p-5 font-mono text-mono-meta text-dark-muted overflow-x-auto">
                <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-obsidian-border">
                  <span className="w-2 h-2 rounded-full bg-cool-blue inline-block" />
                  <span className="text-cool-blue">main.tf</span>
                </div>
                <pre className="leading-relaxed">
                  <code>
                    <span className="text-cool-blue">resource</span>{' '}
                    <span className="text-butter-yellow">&quot;aws_vpc&quot;</span>{' '}
                    <span className="text-sage-pastel">&quot;main&quot;</span> {'{\n'}
                    {'  cidr_block           = var.vpc_cidr\n'}
                    {'  enable_dns_hostnames = '}
                    <span className="text-cool-blue">true</span>
                    {'\n}'}
                  </code>
                </pre>
              </div>
            </div>
          </div>

          {/* 4-Column Structured Toolkit Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {toolkitCategories.map((category) => (
              <article
                key={category.title}
                className="bg-obsidian-card border border-obsidian-border rounded-code p-6 flex flex-col gap-3"
              >
                <h3 className="font-headline font-semibold text-h3-sm text-white">
                  {category.title}
                </h3>
                <p className="text-body-xs text-dark-muted text-pretty">{category.items}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
