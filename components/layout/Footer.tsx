import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-offwhite py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <h3 className="font-display text-gold text-2xl font-bold mb-4">GFK SOURCING</h3>
          <p className="font-body text-slate text-sm">
            Your strategic partner in international sourcing. Connecting Canadian and African businesses with verified suppliers across Asia.
          </p>
        </div>
        
        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-gold mb-4">Company</h4>
          <ul className="space-y-3 font-body text-sm text-slate">
            <li><Link href="/en/about" className="hover:text-gold transition">About Us</Link></li>
            <li><Link href="/en/services" className="hover:text-gold transition">Our Services</Link></li>
            <li><Link href="/en/industries" className="hover:text-gold transition">Industries</Link></li>
            <li><Link href="/en/markets" className="hover:text-gold transition">Markets</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-gold mb-4">Legal</h4>
          <ul className="space-y-3 font-body text-sm text-slate">
            <li><Link href="/en" className="hover:text-gold transition">Privacy Policy</Link></li>
            <li><Link href="/en" className="hover:text-gold transition">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-gold mb-4">Contact</h4>
          <ul className="space-y-3 font-body text-sm text-slate">
            <li>info@gfksourcing.com</li>
            <li>Rouyn-Noranda, Quebec, Canada</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center">
        <p className="font-body text-slate text-sm">
          &copy; {new Date().getFullYear()} GFK SOURCING. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
