import { Metadata } from 'next';
import { industries } from '@/lib/data/industries';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Industries & Products | GFK SOURCING',
  description: 'Explore the diverse range of industries and products we source for our clients.',
};

export default function IndustriesPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <div className="bg-offwhite min-h-screen pt-20">
      {/* Sub-banner */}
      <div className="bg-navy py-16 text-center text-offwhite relative">
        <div className="grain-overlay" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="font-mono text-gold text-sm tracking-widest uppercase mb-4">
            <Link href={`/${locale}`} className="hover:text-white transition">Home</Link> &gt; Industries
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Industries & Products Served</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {industries.map((ind, idx) => (
            <div key={idx} className="bg-white border border-border rounded-lg p-6 hover:border-gold hover:shadow-md transition-all duration-300 flex flex-col h-full group">
              <ind.icon className="text-gold mb-6 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-heading text-xl font-semibold text-charcoal mb-4 flex-grow">{ind.name}</h3>
              <div className="flex flex-wrap gap-2 mt-auto">
                {ind.examples.map((ex, i) => (
                  <span key={i} className="bg-offwhite text-slate font-mono text-[10px] uppercase px-2 py-1 rounded">
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Band */}
      <div className="bg-navy py-16 text-center relative">
        <div className="grain-overlay" />
        <div className="relative z-10 px-6">
          <h2 className="font-display text-3xl text-offwhite mb-6">Don't see your industry? Let's talk.</h2>
          <Link href={`/${locale}/contact`} className="bg-gold text-navy font-body font-semibold px-8 py-3 rounded-full hover:bg-gold-dark transition inline-block">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
