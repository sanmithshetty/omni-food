'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const navLinks = [
    { href: '#how', label: 'How it works' },
    { href: '#meals', label: 'Meals' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#ai', label: 'AI Suggestion' },
  ];

  return (
    <header className={cn(
      "flex items-center justify-between h-24 px-6 md:px-12 transition-all duration-300 z-50",
      isSticky ? 'fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm shadow-md' : 'bg-background'
    )}>
      <Link href="/" aria-label="Omnifood homepage">
        <Logo />
      </Link>
      <nav className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="text-lg font-medium text-foreground/80 hover:text-primary transition-colors">
            {link.label}
          </Link>
        ))}
        <Button asChild>
          <Link href="#cta">Try for free</Link>
        </Button>
      </nav>
      <button className="md:hidden z-10" onClick={toggleMenu} aria-label="Toggle navigation">
        {isMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
      </button>

      {isMenuOpen && (
        <div 
            className="md:hidden fixed inset-0 bg-background/95 backdrop-blur-sm z-0" 
            onClick={() => setIsMenuOpen(false)}
        >
          <nav className="fixed top-0 right-0 h-full bg-background w-3/4 max-w-sm flex flex-col items-center justify-center gap-8 shadow-lg p-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-3xl font-bold text-foreground hover:text-primary transition-colors"
                onClick={toggleMenu}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild size="lg" className="mt-4">
              <Link href="#cta" onClick={toggleMenu}>Try for free</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
