import { Metadata } from 'next';
import { services } from '@/lib/data/services';
import { processSteps } from '@/lib/data/process-steps';
import { GoldDivider } from '@/components/ui/GoldDivider';
import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Our Services | GFK SOURCING',
  description: 'Seven comprehensive service families designed to eliminate risk from your international supply chain.',
};

export default function ServicesPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <div className="bg-offwhite min-h-screen pt-20">
      {/* Sub-banner */}
      <div className="bg-navy py-16 text-center text-offwhite relative">
        <div className="grain-overlay" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="font-mono text-gold text-sm tracking-widest uppercase mb-4">
            <Link href={`/${locale}`} className="hover:text-white transition">Home</Link> &gt; Services
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="font-body text-slate text-lg">
            Seven comprehensive service families designed to eliminate risk from your international supply chain.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:flex gap-12 relative">
        {/* Sticky side nav */}
        <aside className="hidden lg:block w-64 shrink-0 relative">
          <div className="sticky top-32 space-y-2">
            <h4 className="font-mono text-gold uppercase tracking-widest text-xs mb-6">Quick Links</h4>
            <a href="#packages" className="block font-body text-slate hover:text-gold transition py-2 text-sm border-t border-border pt-4">Packaged Solutions</a>
            <a href="#process" className="block font-body text-slate hover:text-gold transition py-2 text-sm">Our Process</a>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1">
          {/* 7 Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white border border-border p-8 rounded-xl hover:border-gold hover:shadow-md transition-all duration-300 flex flex-col h-full">
                <service.icon className="text-gold mb-6" size={32} />
                <h2 className="font-heading text-2xl font-semibold text-charcoal mb-2">{service.name}</h2>
                <p className="font-body text-slate text-sm mb-6 flex-grow">{service.tagline}</p>
                <Link 
                  href={`/${locale}/services/${service.id}`}
                  className="font-mono text-gold text-sm tracking-widest hover:text-gold-dark transition mt-auto inline-flex items-center"
                >
                  View Details &rarr;
                </Link>
              </div>
            ))}
          </div>

          {/* Packaged Solutions */}
          <section id="packages" className="mt-32 bg-navy p-8 md:p-12 rounded-2xl relative scroll-mt-32">
            <div className="grain-overlay" />
            <div className="relative z-10">
              <SectionHeading heading="Not sure where to start? Choose a package." className="text-offwhite mb-12" />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "Starter Sourcing", target: "First-time importers", action: "Get Started" },
                  { name: "Full Project", target: "Ready to launch", action: "Talk to Us" },
                  { name: "Growth Partner", target: "Scaling businesses", action: "Request Proposal" }
                ].map((pkg, i) => (
                  <div key={i} className="bg-white rounded-lg p-6 border-t-4 border-t-gold flex flex-col">
                    <h3 className="font-heading text-2xl font-semibold mb-2 text-charcoal">{pkg.name}</h3>
                    <span className="font-mono text-xs text-slate uppercase tracking-widest block mb-4">{pkg.target}</span>
                    <ul className="space-y-2 mb-8 flex-1">
                      <li className="font-body text-sm text-slate">✓ Supplier search</li>
                      <li className="font-body text-sm text-slate">✓ Verification</li>
                      <li className="font-body text-sm text-slate">✓ Preliminary quotes</li>
                    </ul>
                    <Link href={`/${locale}/contact`} className="text-center border border-gold text-gold font-body py-2 rounded-full hover:bg-gold hover:text-navy transition block">
                      {pkg.action}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Our Process */}
          <section id="process" className="mt-32 scroll-mt-32">
            <SectionHeading heading="Our Process" />
            
            <div className="border-l-2 border-gold/30 pl-8 space-y-12 ml-4">
              {processSteps.map((step) => (
                <div key={step.step} className="relative">
                  <div className="absolute -left-[49px] top-0 w-8 h-8 bg-offwhite border-2 border-gold rounded-full flex items-center justify-center font-mono text-gold text-sm font-bold shadow-sm">
                    {step.step}
                  </div>
                  <h3 className="font-heading text-2xl font-semibold text-charcoal mb-3">{step.title}</h3>
                  <p className="font-body text-slate">{step.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
