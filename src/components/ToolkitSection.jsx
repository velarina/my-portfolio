import { usePortfolio } from '../context/PortfolioContext';

export default function ToolkitSection() {
  const { toolkitCategories } = usePortfolio();
  return (
    <section id="toolkit" className="px-5 md:px-6 py-6">
      <div className="max-w-6xl mx-auto bg-obsidian-canvas text-white rounded-portrait p-8 md:px-14 md:py-16">
        <div className="flex flex-col gap-12">
          {/* Header Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-3">
              <h2 className="font-headline font-semibold text-heading text-white">
                Tools of the trade.
              </h2>
              <p className="text-body text-dark-muted max-w-[50ch]">
                Core cloud platforms, architecture modeling practices, validation tools, and
                languages used across academic and enterprise work.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-obsidian-card rounded-code p-5 font-code text-meta text-dark-muted overflow-x-auto">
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

          {/* 4-Column Toolkit Grid using surface dividers instead of nested borders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8 border-t border-obsidian-border">
            {toolkitCategories.map((category) => (
              <article key={category.title} className="flex flex-col gap-2.5">
                <h3 className="font-headline font-semibold text-body text-white">
                  {category.title}
                </h3>
                <p className="text-meta text-dark-muted text-pretty">{category.items}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
