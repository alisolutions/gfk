import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Star, Handshake, Shield, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | GFK SOURCING',
  description: 'About GFK SOURCING and our mission to connect Canadian and African businesses with the best Asian suppliers.',
};

export default function AboutPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <div className="bg-offwhite min-h-screen pt-20">
      <div className="bg-navy py-16 text-center text-offwhite relative">
        <div className="grain-overlay" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="font-mono text-gold text-sm tracking-widest uppercase mb-4">
            <Link href={`/${locale}`} className="hover:text-white transition">Home</Link> &gt; About Us
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">About GFK SOURCING</h1>
        </div>
      </div>

      {/* Our Story */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-heading text-4xl font-semibold text-charcoal mb-6">Our Story</h2>
            <div className="space-y-4 font-body text-slate leading-relaxed">
              <p>
                GFK SOURCING was founded on a simple premise: international trade shouldn't be a gamble. For too long, companies in Canada and Africa have faced opaque supply chains, inconsistent quality, and communication barriers when sourcing from Asia.
              </p>
              <p>
                We built a firm that brings the rigor of management consulting to the world of procurement. By establishing a physical presence where our suppliers operate and where our clients are based, we bridge the gap. We are not a directory or a marketplace; we are your dedicated, on-the-ground partners.
              </p>
            </div>
          </div>
          <div className="bg-navy rounded-2xl aspect-square lg:aspect-auto lg:h-[400px] flex items-center justify-center relative overflow-hidden">
            <div className="grain-overlay" />
            <Image 
              src="/images/about_story_1779054287969.png" 
              alt="GFK Sourcing Team" 
              fill 
              className="object-cover opacity-80"
            />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-navy py-24 text-center relative">
        <div className="grain-overlay" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h3 className="font-mono text-gold uppercase tracking-widest text-xs mb-8">Our Mission</h3>
          <p className="font-display text-3xl md:text-4xl text-offwhite italic leading-tight">
            "To connect Canadian and African businesses with the best Asian suppliers through transparency, rigor, and expertise — eliminating the risks of international sourcing."
          </p>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center">
        <h3 className="font-mono text-gold uppercase tracking-widest text-xs mb-8">Our Vision</h3>
        <p className="font-heading text-2xl md:text-3xl text-charcoal italic max-w-3xl mx-auto mb-24">
          "To become the reference sourcing consulting firm on the Canada–Africa–Asia corridor, recognized for integrity, on-the-ground expertise, and quality of results."
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {[
            { icon: Search, name: "Transparency", desc: "Every decision, cost and step documented and shared" },
            { icon: Star, name: "Excellence", desc: "We only accept what we'd recommend for our own business" },
            { icon: Handshake, name: "Proximity", desc: "Present where clients are and where suppliers operate" },
            { icon: Shield, name: "Integrity", desc: "Zero hidden commissions, zero conflicts of interest" },
            { icon: Globe, name: "Impact", desc: "Strengthening the Canada–Africa–Asia trade corridor" }
          ].map((v, i) => (
            <div key={i} className="flex flex-col items-center">
              <v.icon className="text-gold mb-4" size={32} />
              <h4 className="font-heading text-xl font-semibold text-charcoal mb-2">{v.name}</h4>
              <p className="font-body text-slate text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-white py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-4xl font-semibold text-charcoal text-center mb-16">Why GFK</h2>
          <div className="space-y-12 max-w-4xl mx-auto">
            {[
              "Not a marketplace — a dedicated on-the-ground team assigned to your project",
              "Leadership experience in both Africa AND Asia (10+ years)",
              "Governance, ESG and international-compliance expertise",
              "Trilingual service: French · English · Spanish",
              "Dual footprint: client proximity + supplier presence",
              "Long-term partnership — we stay involved after the first order"
            ].map((text, i) => (
              <div key={i} className={`flex items-center gap-6 ${i % 2 === 0 ? '' : 'flex-row-reverse text-right'}`}>
                <div className="w-12 h-12 shrink-0 rounded-full bg-gold/10 flex items-center justify-center text-gold font-mono font-bold">
                  0{i + 1}
                </div>
                <p className="font-body text-charcoal text-lg md:text-xl font-medium">{text}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-24 max-w-3xl mx-auto">
            <blockquote className="border-l-4 border-gold pl-8 py-4">
              <p className="font-heading text-2xl italic text-charcoal">
                "Total transparency in every step. Fluent multilingual communication. A complete suite of value-added services. And an unwavering 100% commitment to your success — not just on your first order, but throughout our partnership."
              </p>
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  );
}
