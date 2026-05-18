import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FAQAccordion } from '@/components/resources/FAQAccordion';
import { GuideCard } from '@/components/resources/GuideCard';
import { faqs } from '@/lib/data/faq';

export const metadata: Metadata = {
  title: 'Resources | GFK SOURCING',
  description: 'Knowledge, tools, and insights for international sourcing.',
};

const articles = [
  { title: "How to Choose a Reliable Supplier in China", img: "/images/blog_1_1779054346783.png" },
  { title: "The 5 Fatal Mistakes of Sourcing from Asia", img: "/images/blog_2_1779054361545.png" },
  { title: "Vietnam vs Bangladesh: Where to Source Textiles in 2026?", img: "/images/blog_3_1779054377130.png" },
  { title: "Understanding Incoterms: A Practical Guide for Importers", img: "/images/blog_1_1779054346783.png" },
  { title: "ESG and Sourcing: Why It Has Become Non-Negotiable", img: "/images/blog_2_1779054361545.png" }
];

const glossary = [
  { term: "AQL", def: "Acceptable Quality Limit - The maximum number of defective items allowed in a batch." },
  { term: "BSCI", def: "Business Social Compliance Initiative - System to improve working conditions." },
  { term: "CIF", def: "Cost, Insurance, and Freight - Seller pays costs to bring goods to port of destination." },
  { term: "CLC", def: "Container Loading Check - Inspection during the loading of goods into containers." },
  { term: "DUPRO", def: "During Production Inspection - Checking products when 10-80% are manufactured." },
  { term: "FBA", def: "Fulfillment by Amazon - Amazon handles storage, packing, and shipping." },
  { term: "FOB", def: "Free On Board - Buyer takes responsibility once goods pass the ship's rail." },
  { term: "Golden Sample", def: "The final approved prototype that all mass production is compared against." },
  { term: "Incoterms", def: "International Commercial Terms - Rules defining buyer/seller responsibilities." },
  { term: "MOQ", def: "Minimum Order Quantity - The smallest amount a factory will produce in one run." },
  { term: "ODM", def: "Original Design Manufacturer - Factory designs and manufactures the product." },
  { term: "OEM", def: "Original Equipment Manufacturer - Factory produces product based on your design." },
  { term: "PSI", def: "Pre-Shipment Inspection - Final check before goods are shipped." },
  { term: "SA8000", def: "Social Accountability Standard - Certification for fair workplace conditions." },
  { term: "3PL", def: "Third-Party Logistics - Outsourced logistics and fulfillment services." }
];

export default function ResourcesPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <div className="bg-offwhite min-h-screen pt-20">
      <div className="bg-navy py-16 text-center text-offwhite relative">
        <div className="grain-overlay" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="font-mono text-gold text-sm tracking-widest uppercase mb-4">
            <Link href={`/${locale}`} className="hover:text-white transition">Home</Link> &gt; Resources
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Knowledge. Tools. Insights.</h1>
        </div>
      </div>

      {/* Guides & E-books */}
      <section className="bg-charcoal py-20 text-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading heading="Free Expert Guides — Download Now" className="text-white" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GuideCard title="Sourcing from Asia 101" desc="The complete beginner's guide to finding and verifying suppliers." />
            <GuideCard title="The AQL Quality Guide" desc="Understanding inspection standards and how to protect your brand." />
            <GuideCard title="Logistics & Incoterms" desc="Navigate freight forwarding and shipping terms without the headaches." />
          </div>
        </div>
      </section>

      {/* Blog Grid Placeholder */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <SectionHeading heading="Latest Articles" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.slice(0, 3).map((article, i) => (
            <div key={i} className="bg-white border border-border rounded-lg overflow-hidden flex flex-col">
              <div className="relative aspect-video bg-slate/10">
                <Image src={article.img} alt={article.title} fill className="object-cover" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="bg-gold/10 text-gold text-xs font-mono uppercase px-2 py-1 rounded inline-block w-max mb-3">Sourcing</span>
                <h3 className="font-heading text-xl font-semibold text-charcoal mb-3">{article.title}</h3>
                <p className="font-body text-slate text-sm mb-4 flex-1">A brief summary of this insightful article providing valuable knowledge to our clients.</p>
                <div className="flex justify-between items-center mt-auto border-t border-border pt-4">
                  <span className="text-xs font-mono text-slate">May {10+i}, 2026</span>
                  <span className="text-gold text-sm font-mono hover:text-gold-dark cursor-pointer">Read More &rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools Placeholder */}
      <section className="bg-white py-24 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading heading="Sourcing Tools" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["Verified Supplier Directory", "Landed-Cost Calculator", "Supplier Verification Report Request"].map((tool, i) => (
              <div key={i} className="relative border border-border p-8 rounded-lg overflow-hidden group">
                <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
                  <span className="bg-charcoal text-offwhite px-4 py-2 rounded-full font-mono text-xs uppercase tracking-widest shadow-md">Coming Soon</span>
                </div>
                <h3 className="font-heading text-xl font-semibold mb-2 opacity-50">{tool}</h3>
                <p className="font-body text-sm text-slate opacity-50">An essential tool to streamline your operations.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <SectionHeading heading="Frequently Asked Questions" align="center" />
        <FAQAccordion faqs={faqs} />
      </section>

      {/* Glossary */}
      <section className="bg-navy py-24 text-offwhite relative">
        <div className="grain-overlay" />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <SectionHeading heading="Trade Glossary" align="center" className="text-white" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {glossary.map((item, i) => (
              <div key={i} className="border-l border-gold/30 pl-4 py-1">
                <span className="font-mono text-gold block mb-1">{item.term}</span>
                <p className="font-body text-sm text-slate">{item.def}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
