"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getPayloadClient } from '../../src/lib/getPayLoadClient';

// Define navigation item type
interface NavItem {
  label: string;
  href: string;
  locale?: string;
}

interface NavProps {
  locale: string;
  dictionary: Record<string, string>;
}

const Nav: React.FC<NavProps> = async ({ locale, dictionary }) => {
  const payload = await getPayloadClient();
  const navData = await payload.findGlobal({
    slug: 'navigation', // Assumes a global with navigation items
    locale,
    depth: 1,
  });

  const navItems: NavItem[] = navData?.navItems || [
    { label: dictionary.home, href: '/' },
    { label: dictionary.contact, href: '/contact' },
    { label: dictionary.products, href: '/products' },
  ];

  const pathname = usePathname();

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href={`/${locale}`} className="text-2xl font-bold text-blue-600">
          Restroworks
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-6">
          {navItems.map((item, index) => (
            <li key={index}>
              <Link
                href={`/${locale}${item.href}`}
                className={`hover:text-blue-600 ${pathname === `/${locale}${item.href}` ? 'text-blue-600 font-semibold' : 'text-gray-700'}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle (hidden on md and up) */}
        <div className="md:hidden">
          <button className="text-gray-700 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu (expandable, simplified for now) */}
      <div className="md:hidden">
        <ul className="px-4 py-2 space-y-2">
          {navItems.map((item, index) => (
            <li key={index}>
              <Link
                href={`/${locale}${item.href}`}
                className={`block hover:text-blue-600 ${pathname === `/${locale}${item.href}` ? 'text-blue-600 font-semibold' : 'text-gray-700'}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Nav;