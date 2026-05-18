"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function Hero({ locale }: { locale: string }) {
  const t = useTranslations('Navigation');
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative h-[90vh] min-h-[600px] bg-navy overflow-hidden flex items-center justify-center">
      {/* Background World Map abstraction */}
      <div className="absolute inset-0 z-0 opacity-15">
        <svg viewBox="0 0 1000 500" className="w-full h-full object-cover">
           <path d="M700 150 Q750 200, 800 250 T900 300" stroke="#C9A84C" strokeWidth="2" fill="none" />
           <path d="M200 150 Q250 200, 300 250 T400 300" stroke="#C9A84C" strokeWidth="2" fill="none" />
           <path d="M450 300 Q500 350, 550 400" stroke="#C9A84C" strokeWidth="2" strokeDasharray="5,5" fill="none" />
        </svg>
      </div>
      
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Content */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl mx-auto px-6 text-center mt-12"
      >
        <motion.span variants={item} className="block font-mono uppercase tracking-widest text-gold text-xs md:text-sm mb-6">
          International Sourcing Partner
        </motion.span>
        
        <motion.h1 variants={item} className="font-display text-offwhite text-hero-mobile md:text-hero-desktop font-bold mb-8">
          Your Strategic Partner in <br className="hidden md:block"/> International Sourcing
        </motion.h1>
        
        <motion.p variants={item} className="font-body text-slate text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
          GFK SOURCING helps Canadian and African businesses identify, audit, and manage reliable suppliers across Asia — with the rigor of a consultant and the precision of a buying agent.
        </motion.p>
        
        <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href={`/${locale}/contact`} className="bg-gold text-navy font-body font-semibold px-8 py-4 rounded-full hover:bg-gold-dark transition w-full sm:w-auto">
            {t('getConsultation')}
          </Link>
          <Link href={`/${locale}/services`} className="border border-gold text-gold font-body font-semibold px-8 py-4 rounded-full hover:bg-gold/10 transition w-full sm:w-auto">
            Explore Our Services
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center animate-bounce"
      >
        <div className="w-[1px] h-12 bg-gold/50 mb-2"></div>
        <ChevronDown className="text-gold" size={20} />
      </motion.div>
    </section>
  );
}
