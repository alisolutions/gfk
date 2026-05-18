"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ locale }: { locale: string }) {
  const t = useTranslations('Navigation');
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Handle body scroll lock when drawer is open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const navLinks = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/services`, label: t('services') },
    { href: `/${locale}/industries`, label: t('industries') },
    { href: `/${locale}/markets`, label: t('markets') },
    { href: `/${locale}/about`, label: t('about') },
    { href: `/${locale}/resources`, label: t('resources') },
    { href: `/${locale}/contact`, label: t('contact') },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 backdrop-blur-md bg-navy/95 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href={`/${locale}`} className="font-display text-gold text-2xl font-bold tracking-wide">
            GFK SOURCING
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-mono uppercase tracking-widest text-xs transition ${
                    isActive ? 'text-gold underline underline-offset-8' : 'text-offwhite hover:text-gold'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            
            <div className="flex items-center gap-4 ml-4">
              <Link
                href={`/${locale}/contact`}
                className="bg-gold text-navy font-body font-semibold px-5 py-2 rounded-full hover:bg-gold-dark transition text-sm"
              >
                {t('getConsultation')}
              </Link>
            </div>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-offwhite p-2"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-navy flex flex-col"
          >
            <div className="px-6 h-20 flex items-center justify-between border-b border-white/10">
              <Link href={`/${locale}`} className="font-display text-gold text-2xl font-bold tracking-wide" onClick={() => setIsOpen(false)}>
                GFK SOURCING
              </Link>
              <button
                className="text-offwhite p-2"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            
            <nav className="flex flex-col p-6 gap-6 mt-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`font-mono uppercase tracking-widest text-lg ${
                      isActive ? 'text-gold' : 'text-offwhite'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href={`/${locale}/contact`}
                onClick={() => setIsOpen(false)}
                className="bg-gold text-navy text-center font-body font-semibold px-6 py-4 rounded-full mt-6"
              >
                {t('getConsultation')}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
