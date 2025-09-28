import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  const socialLinks = [
    { href: '#', icon: Instagram, name: 'Instagram' },
    { href: '#', icon: Facebook, name: 'Facebook' },
    { href: '#', icon: Twitter, name: 'Twitter' },
  ];

  const navSections = [
    {
      title: 'Account',
      links: ['Create account', 'Sign in', 'iOS app', 'Android app'],
    },
    {
      title: 'Company',
      links: ['About Omnifood', 'For Business', 'Cooking partners', 'Careers'],
    },
    {
      title: 'Resources',
      links: ['Recipe directory', 'Help center', 'Privacy & terms'],
    },
  ];

  return (
    <footer className="section border-t !pb-12 !pt-24">
      <div className="container grid grid-cols-2 md:grid-cols-5 gap-y-16 gap-x-8">
        <div className="col-span-1 flex flex-col gap-6">
          <Link href="/" className="mb-2">
            <Logo />
          </Link>
          <ul className="flex gap-6">
            {socialLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-foreground/70 hover:text-foreground">
                  <link.icon className="h-6 w-6" />
                  <span className="sr-only">{link.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-foreground/60">
            Copyright &copy; {year} by Omnifood, Inc. All rights reserved.
          </p>
        </div>

        <div className="col-span-1">
          <p className="font-semibold text-lg mb-8">Contact us</p>
          <address className="not-italic flex flex-col gap-6 text-foreground/80">
            <p>623 Harrison St., 2nd Floor, San Francisco, CA 94107</p>
            <p>
              <a href="tel:415-201-6370" className="hover:underline">415-201-6370</a><br />
              <a href="mailto:hello@omnifood.com" className="hover:underline">hello@omnifood.com</a>
            </p>
          </address>
        </div>

        {navSections.map((section) => (
          <div key={section.title} className="col-span-1">
            <p className="font-semibold text-lg mb-8">{section.title}</p>
            <ul className="flex flex-col gap-4">
              {section.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-foreground/80 hover:text-foreground">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
