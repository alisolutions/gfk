import { Metadata } from 'next';
import { markets } from '@/lib/data/markets';
import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Markets | GFK SOURCING',
  description: 'Where we source. Where we serve. Connecting global markets.',
};

export default function MarketsPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <div className="bg-offwhite min-h-screen pt-20">
      <div className="bg-navy py-16 text-center text-offwhite relative">
        <div className="grain-overlay" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="font-mono text-gold text-sm tracking-widest uppercase mb-4">
            <Link href={`/${locale}`} className="hover:text-white transition">Home</Link> &gt; Markets
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Where We Source. Where We Serve.</h1>
        </div>
      </div>

      {/* SVG Map Section Placeholder */}
      <div className="bg-navy py-24 relative overflow-hidden border-t border-white/10">
        <div className="grain-overlay" />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
           <svg viewBox="0 0 1000 500" className="w-full h-auto max-h-[500px] opacity-30">
             <path d="M700 150 Q750 200, 800 250 T900 300" stroke="#C9A84C" strokeWidth="2" strokeDasharray="5,5" fill="none" />
             <circle cx="700" cy="150" r="10" fill="#C9A84C" />
             <circle cx="800" cy="250" r="10" fill="#C9A84C" />
             <circle cx="200" cy="150" r="10" fill="#C9A84C" />
           </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24 space-y-24">
        {markets.map((market, idx) => (
          <section key={idx} className={`p-8 md:p-12 rounded-2xl ${idx % 2 === 0 ? 'bg-white shadow-sm' : 'bg-transparent'}`}>
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="lg:w-1/4 shrink-0 text-center lg:text-left">
                <div className="text-6xl mb-4">{market.flag}</div>
                <h2 className="font-heading text-4xl font-semibold text-charcoal">{market.country}</h2>
              </div>
              
              <div className="lg:w-3/4 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="font-mono text-gold uppercase tracking-widest text-xs mb-4">Specialties</h4>
                    <ul className="space-y-2">
                      {market.specialties.map((s, i) => <li key={i} className="font-body text-slate text-sm">• {s}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono text-gold uppercase tracking-widest text-xs mb-4">Strengths</h4>
                    <ul className="space-y-2">
                      {market.strengths.map((s, i) => <li key={i} className="font-body text-slate text-sm">• {s}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono text-gold uppercase tracking-widest text-xs mb-4">Challenges</h4>
                    <ul className="space-y-2">
                      {market.challenges.map((s, i) => <li key={i} className="font-body text-slate text-sm">• {s}</li>)}
                    </ul>
                  </div>
                </div>

                <blockquote className="border-l-4 border-gold pl-6 py-2">
                  <p className="font-body text-charcoal font-medium italic">{market.gfkRole}</p>
                </blockquote>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Client Regions */}
      <section className="bg-white py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading heading="Our Client Regions" align="center" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border border-border p-8 rounded-lg">
              <h3 className="font-heading text-2xl font-semibold text-charcoal mb-4">Africa</h3>
              <p className="font-body text-slate mb-4">Serving businesses across the continent with localized expertise.</p>
              <span className="font-mono text-xs text-gold uppercase tracking-widest">Languages: French, English</span>
            </div>
            <div className="border border-border p-8 rounded-lg">
              <h3 className="font-heading text-2xl font-semibold text-charcoal mb-4">Canada / North America</h3>
              <p className="font-body text-slate mb-4">Connecting North American enterprises directly to Asian manufacturing hubs.</p>
              <span className="font-mono text-xs text-gold uppercase tracking-widest">Languages: English, French</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
