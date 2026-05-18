"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  company: z.string().min(2, "Company name is required"),
  country: z.string().min(2, "Country is required"),
  needType: z.enum(['Sourcing', 'Quality Control', 'Logistics', 'Advisory', 'Other'], {
    errorMap: () => ({ message: "Please select a service type" })
  }),
  message: z.string().min(20, "Please provide more details (minimum 20 characters)"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setErrorMsg("");
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      if (!res.ok) throw new Error("Failed to send message");
      
      setIsSuccess(true);
      reset();
    } catch (err) {
      setErrorMsg("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-offwhite border border-gold/30 p-8 rounded-xl text-center"
      >
        <div className="w-16 h-16 bg-gold/10 text-gold rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-display">✓</div>
        <h3 className="font-heading text-2xl font-semibold text-charcoal mb-2">Message Sent</h3>
        <p className="font-body text-slate">Thank you for reaching out. A consultant will review your project and get back to you within 24 hours.</p>
        <Button variant="outline" className="mt-8" onClick={() => setIsSuccess(false)}>Send Another Message</Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {errorMsg && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg font-body text-sm border border-red-100">
          {errorMsg}
        </div>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block font-mono text-xs text-charcoal uppercase tracking-widest mb-2">Full Name</label>
          <input 
            {...register("name")}
            className="w-full border border-border rounded-lg px-4 py-3 outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-white transition"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block font-mono text-xs text-charcoal uppercase tracking-widest mb-2">Company</label>
          <input 
            {...register("company")}
            className="w-full border border-border rounded-lg px-4 py-3 outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-white transition"
          />
          {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>}
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block font-mono text-xs text-charcoal uppercase tracking-widest mb-2">Country</label>
          <input 
            {...register("country")}
            className="w-full border border-border rounded-lg px-4 py-3 outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-white transition"
          />
          {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
        </div>
        <div>
          <label className="block font-mono text-xs text-charcoal uppercase tracking-widest mb-2">Service Needed</label>
          <select 
            {...register("needType")}
            className="w-full border border-border rounded-lg px-4 py-3 outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-white transition appearance-none"
          >
            <option value="">Select a service...</option>
            <option value="Sourcing">Sourcing & Procurement</option>
            <option value="Quality Control">Quality Control</option>
            <option value="Logistics">Logistics & Shipping</option>
            <option value="Advisory">Advisory & Consulting</option>
            <option value="Other">Other</option>
          </select>
          {errors.needType && <p className="text-red-500 text-xs mt-1">{errors.needType.message}</p>}
        </div>
      </div>

      <div>
        <label className="block font-mono text-xs text-charcoal uppercase tracking-widest mb-2">Project Details</label>
        <textarea 
          {...register("message")}
          rows={5}
          className="w-full border border-border rounded-lg px-4 py-3 outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-white transition resize-none"
          placeholder="Tell us about your product, expected quantities, and timeline..."
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
      </div>

      <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
