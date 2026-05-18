import Link from 'next/link';

export default function FinalCTA({ locale }: { locale: string }) {
  return (
    <section className="bg-navy py-20 relative overflow-hidden text-center">
      <div className="grain-overlay" />
      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <h2 className="font-display text-4xl md:text-5xl text-offwhite font-bold italic mb-4">
          Ready to source smarter?
        </h2>
        <p className="font-body text-slate text-lg md:text-xl mb-10">
          Let's talk about your project and how our team can help you build a resilient, transparent supply chain.
        </p>
        <Link 
          href={`/${locale}/contact`}
          className="bg-gold text-navy font-body font-semibold px-8 py-4 rounded-full hover:bg-gold-dark transition inline-block"
        >
          Schedule a Discovery Call
        </Link>
      </div>
    </section>
  );
}
