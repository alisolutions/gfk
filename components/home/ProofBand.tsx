"use client";

import Image from 'next/image';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { GoldDivider } from '../ui/GoldDivider';
import { Badge } from '../ui/Badge';
import { industries } from '@/lib/data/industries';

export default function ProofBand() {
  return (
    <section className="bg-offwhite py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <AnimatedCounter target={5} label="Sourcing Countries" />
          <AnimatedCounter target={10} suffix="+" label="Years Experience" />
          <AnimatedCounter target={2} label="Continents Served" />
          <AnimatedCounter target={100} suffix="%" label="Transparency" />
        </div>
        
        <GoldDivider />
        
        <div className="my-16 text-center">
          <span className="font-mono uppercase tracking-widest text-gold text-xs block mb-8">Trusted by Leaders</span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { id: 1, name: "Sarah Jenkins", role: "CEO, TechImports", img: "/images/avatar_1_1779054299367.png" },
              { id: 2, name: "Michael Chang", role: "VP Supply Chain", img: "/images/avatar_2_1779054312817.png" },
              { id: 3, name: "Elena Rodriguez", role: "Founder, LuxeGoods", img: "/images/avatar_3_1779054327397.png" }
            ].map((client) => (
              <div key={client.id} className="bg-white border border-border p-8 rounded-lg shadow-sm">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mx-auto mb-4 border-2 border-gold/20">
                  <Image src={client.img} alt={client.name} fill className="object-cover" />
                </div>
                <p className="font-body text-slate italic mb-6">
                  "GFK SOURCING completely transformed our supply chain. Their on-the-ground presence in Asia gave us the confidence we needed."
                </p>
                <h4 className="font-heading font-semibold text-charcoal">{client.name}</h4>
                <p className="font-body text-xs text-slate">{client.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Industry Strip */}
        <div className="mt-16 text-center">
          <h3 className="font-heading text-2xl text-charcoal mb-6">Industries We Serve</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {industries.map((industry) => (
              <Badge key={industry.name}>{industry.name}</Badge>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
