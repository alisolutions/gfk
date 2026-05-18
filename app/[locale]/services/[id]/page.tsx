import { Metadata } from 'next';
import { services } from '@/lib/data/services';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GoldDivider } from '@/components/ui/GoldDivider';

export function generateStaticParams() {
  return services.map((s) => ({
    id: s.id,
  }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const service = services.find(s => s.id === params.id);
  if (!service) return { title: 'Not Found' };
  
  return {
    title: `${service.name} | GFK SOURCING`,
    description: service.tagline,
  };
}

export default function ServicePage({ params }: { params: { locale: string, id: string } }) {
  const service = services.find(s => s.id === params.id);
  
  if (!service) notFound();

  return (
    <div className="bg-offwhite min-h-screen pt-20">
      <div className="bg-navy py-16 text-center text-offwhite relative">
        <div className="grain-overlay" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="font-mono text-gold text-sm tracking-widest uppercase mb-4">
            <Link href={`/${params.locale}`} className="hover:text-white transition">Home</Link> &gt;{' '}
            <Link href={`/${params.locale}/services`} className="hover:text-white transition">Services</Link> &gt; {service.name}
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">{service.name}</h1>
          <p className="font-body text-slate text-lg">{service.tagline}</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-16">
        {service.image && (
          <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-16 shadow-md border border-border">
            <Image 
              src={service.image} 
              alt={service.name} 
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="flex items-start gap-4 mb-8">
          <service.icon className="text-gold shrink-0 mt-1" size={32} />
          <SectionHeading heading="Service Overview" className="mb-0" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            {service.description.map((p, i) => (
              <p key={i} className="font-body text-charcoal leading-relaxed text-lg">{p}</p>
            ))}
          </div>
          <div className="bg-white border border-border p-8 rounded-lg shadow-sm">
            <h4 className="font-mono text-gold uppercase tracking-widest text-xs mb-6">Key Deliverables</h4>
            <ul className="space-y-4">
              {service.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-gold font-bold mt-0.5">•</span>
                  <span className="font-body text-slate font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <GoldDivider className="my-16" />

        <div className="text-center">
          <h2 className="font-heading text-3xl font-semibold text-charcoal mb-6">Ready to discuss your requirements?</h2>
          <Link href={`/${params.locale}/contact`} className="bg-gold text-navy font-body font-semibold px-8 py-4 rounded-full hover:bg-gold-dark transition inline-block">
            Get a Free Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
