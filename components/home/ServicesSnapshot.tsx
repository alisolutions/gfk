"use client";

import Link from 'next/link';
import { SectionHeading } from '../ui/SectionHeading';
import { services } from '@/lib/data/services';

export default function ServicesSnapshot({ locale }: { locale: string }) {
  return (
    <section className="bg-offwhite py-16 md:py-24 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          eyebrow="What We Do" 
          heading="Seven Service Families. One Team." 
          align="center"
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-center">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className={`bg-white border border-border border-t-2 border-t-transparent hover:border-t-gold p-6 rounded-lg transition-all duration-300 flex flex-col h-full ${
                idx === services.length - 1 ? 'xl:col-start-2 lg:col-start-2 sm:col-span-2 lg:col-span-1 xl:col-span-2 max-w-md mx-auto sm:max-w-none' : ''
              }`}
            >
              <service.icon className="text-gold mb-4" size={28} />
              <h3 className="font-heading text-xl font-semibold text-charcoal mb-2">
                {service.name}
              </h3>
              <p className="font-body text-slate text-sm mb-6 flex-grow">
                {service.tagline}
              </p>
              <Link 
                href={`/${locale}/services/${service.id}`}
                className="font-mono text-gold text-sm tracking-widest hover:text-gold-dark transition mt-auto inline-flex items-center"
              >
                Learn more &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
