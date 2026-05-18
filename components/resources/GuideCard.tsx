"use client";

import { useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function GuideCard({ title, desc }: { title: string, desc: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setIsOpen(false), 2000);
    }
  };

  return (
    <>
      <div className="bg-white border border-border p-6 rounded-lg flex flex-col items-start h-full">
        <div className="w-10 h-10 rounded bg-gold/10 flex items-center justify-center text-gold mb-4">
          <Download size={20} />
        </div>
        <h4 className="font-heading text-xl font-semibold text-charcoal mb-2">{title}</h4>
        <p className="font-body text-slate text-sm mb-6 flex-1">{desc}</p>
        <button 
          onClick={() => setIsOpen(true)}
          className="font-mono text-gold text-xs uppercase tracking-widest hover:text-gold-dark transition"
        >
          Download Free &rarr;
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-6">
          <div className="bg-white rounded-xl p-8 max-w-md w-full relative">
            <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-slate hover:text-charcoal">&times;</button>
            <h3 className="font-heading text-2xl font-semibold mb-2 text-charcoal">Download Guide</h3>
            <p className="font-body text-slate mb-6 text-sm">{title}</p>
            
            {submitted ? (
              <div className="bg-green-50 text-green-700 p-4 rounded-lg font-body text-center">
                Check your inbox! The guide has been sent.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-mono text-xs text-charcoal uppercase tracking-widest mb-1">Business Email</label>
                  <input 
                    type="email" 
                    required 
                    className="w-full border border-border rounded-md px-4 py-3 outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full">Get the Guide</Button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
