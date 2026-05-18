import { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Mail, Phone, Calendar, Linkedin, Twitter, Youtube } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import { FAQAccordion } from '@/components/resources/FAQAccordion';
import { faqs } from '@/lib/data/faq';

export const metadata: Metadata = {
  title: 'Contact Us | GFK SOURCING',
  description: 'Get in touch with our team for a free consultation about your sourcing needs.',
};

export default function ContactPage({ params: { locale } }: { params: { locale: string } }) {
  return (
    <div className="bg-offwhite min-h-screen pt-20">
      <div className="bg-navy py-16 text-center text-offwhite relative">
        <div className="grain-overlay" />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="font-mono text-gold text-sm tracking-widest uppercase mb-4">
            <Link href={`/${locale}`} className="hover:text-white transition">Home</Link> &gt; Contact Us
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Let's Talk About Your Project</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-border rounded-2xl p-8 md:p-12 shadow-sm">
              <h2 className="font-heading text-3xl font-semibold text-charcoal mb-2">Send us a message</h2>
              <p className="font-body text-slate mb-8">Fill out the form below and one of our sourcing consultants will review your project.</p>
              <ContactForm />
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h3 className="font-mono text-gold uppercase tracking-widest text-xs mb-6">Our Offices</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-gold shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-heading text-xl font-semibold text-charcoal">Canada</h4>
                    <p className="font-body text-slate">Rouyn-Noranda, Quebec, Canada</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="text-gold shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-heading text-xl font-semibold text-charcoal">Africa</h4>
                    <p className="font-body text-slate">Location TBC</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-gold uppercase tracking-widest text-xs mb-6">Direct Contact</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Mail className="text-gold shrink-0" size={20} />
                  <a href="mailto:info@gfksourcing.com" className="font-body text-charcoal hover:text-gold transition">info@gfksourcing.com</a>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-gold shrink-0" size={20} />
                  <span className="font-body text-charcoal">+1 (XXX) XXX-XXXX</span>
                </div>
                <div className="flex items-center gap-4">
                  <Calendar className="text-gold shrink-0" size={20} />
                  <a href="#" className="font-body text-gold hover:text-gold-dark transition underline underline-offset-4">Book a Discovery Call</a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-gold uppercase tracking-widest text-xs mb-6">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-slate hover:text-gold hover:border-gold transition"><Linkedin size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-slate hover:text-gold hover:border-gold transition"><Twitter size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-slate hover:text-gold hover:border-gold transition"><Youtube size={18} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Shortcut */}
      <div className="bg-white py-24 border-t border-border">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-heading text-3xl font-semibold text-center text-charcoal mb-12">Common Questions</h2>
          <FAQAccordion faqs={faqs} limit={3} />
          <div className="text-center mt-12">
            <Link href={`/${locale}/resources`} className="font-mono text-gold uppercase tracking-widest text-xs hover:text-gold-dark transition">
              View all FAQs &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
