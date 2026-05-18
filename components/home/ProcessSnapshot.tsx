"use client";

import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { processSteps } from '@/lib/data/process-steps';

export default function ProcessSnapshot() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="bg-navy py-16 md:py-24 relative overflow-hidden">
      <div className="grain-overlay" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading 
          heading="How We Work" 
          subtext="A transparent, end-to-end methodology designed to eliminate risk from your supply chain."
          className="text-offwhite [&_p]:text-slate"
        />
        
        {/* Desktop timeline */}
        <div className="hidden md:block mt-16 relative">
          <div className="absolute top-6 left-0 right-0 h-[1px] border-t border-dashed border-gold/50" />
          
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="flex justify-between relative"
          >
            {processSteps.map((step) => (
              <motion.div key={step.step} variants={item} className="flex flex-col items-center flex-1 z-10 px-2">
                <div className="w-12 h-12 rounded-full border-2 border-gold bg-navy flex items-center justify-center font-mono text-gold font-bold mb-4 shadow-[0_0_15px_rgba(201,168,76,0.15)]">
                  {step.step}
                </div>
                <div className="text-center">
                  <h4 className="font-body font-medium text-offwhite text-sm max-w-[90px] mx-auto leading-tight">
                    {step.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile timeline */}
        <div className="md:hidden mt-12 pl-4 border-l border-gold/50 space-y-8">
          {processSteps.map((step) => (
            <div key={step.step} className="relative pl-6">
              <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full border-2 border-gold bg-navy flex items-center justify-center font-mono text-gold text-sm font-bold">
                {step.step}
              </div>
              <h4 className="font-body font-medium text-offwhite text-lg mb-1">
                {step.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
