import React from 'react';
import Link from 'next/link';
import { getPayloadClient } from '../../src/lib/getPayLoadClient';

interface FooterProps {
  locale: string;
  dictionary: Record<string, string>;
}

const Footer: React.FC<FooterProps> = async ({ locale, dictionary }) => {
  const payload = await getPayloadClient();
  const footerData = await payload.findGlobal({
    slug: 'footer', // Assumes a global with footer content
    locale,
    depth: 1,
  });

  const footerLinks = footerData?.links || [
    { label: dictionary.privacy, href: '/privacy' },
    { label: dictionary.terms, href: '/terms' },
    { label: dictionary.support || 'Support', href: '/contact' },
  ];

  type FooterLink = {
    label: string;
    href: string;
    locale?: string;
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Restroworks</h3>
            <p className="text-sm">{footerData?.companyInfo || 'Innovating restaurant solutions since 2025.'}</p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link: FooterLink, index: number) => (
                <li key={index}>
                  <Link href={`/${locale}${link.href}`} className="text-sm hover:text-blue-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <p className="text-sm">{footerData?.contactInfo || 'Email: info@restroworks.com'}</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-sm">
          <p>&copy; {currentYear} Restroworks. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;