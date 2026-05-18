"use client";

import { motion } from 'framer-motion';
import { MapPin, Microscope, Globe, BarChart2 } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

const features = [
  {
    icon: MapPin,
    title: "On-the-Ground Expertise",
    description: "Real presence across sourcing markets, not a remote directory. Our team is physically where your suppliers are."
  },
  {
    icon: Microscope,
    title: "Consulting Approach",
    description: "A dedicated team assigned to your project, not a transaction platform. We think like strategists, not brokers."
  },
  {
    icon: Globe,
    title: "Dual Footprint",
    description: "Offices in Canada and Africa for true client proximity. We understand your market before we enter theirs."
  },
  {
    icon: BarChart2,
    title: "Full Transparency",
    description: "Detailed reporting at every stage. Zero hidden commissions, zero conflicts of interest."
  }
];

export default function WhyGFK() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="bg-offwhite py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          eyebrow="Why GFK" 
          heading="Built Different. By Design." 
        />
        
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx} 
              variants={item}
              className="bg-white border border-border p-8 rounded-lg hover:border-gold hover:shadow-md transition-all duration-300"
            >
              <feature.icon className="text-gold mb-6" size={32} />
              <h3 className="font-heading text-2xl font-semibold text-charcoal mb-3">
                {feature.title}
              </h3>
              <p className="font-body text-slate">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
