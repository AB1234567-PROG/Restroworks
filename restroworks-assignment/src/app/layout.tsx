
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Nav from '../../components/layout/Nav';
import Footer from '../../components/layout/Footer';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { getDictionary } from '../lib/getDictionary';
import { locales } from '../lib/config';

const inter = Inter({ subsets: ['latin'] });

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  return (
    <html lang={locale}>
      <body className={inter.className}>
        <Nav locale = {locale} dictionary={dictionary.nav} />
        <LanguageSwitcher currentLocale={locale} /> {/* Stripe-like dropdown */}
        <main>{children}</main>
        <Footer locale = {locale} dictionary={dictionary.footer} />
      </body>
    </html>
  );
}