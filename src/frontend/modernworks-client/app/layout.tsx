import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ModernWorks Digital - Agence de Transformation Digitale au Cameroun',
  description: 'ModernWorks Digital accompagne les entreprises camerounaises dans leur transformation digitale. Sites web, applications mobiles, e-commerce, branding. Consultation gratuite.',
  keywords: 'digital, transformation, Cameroun, Douala, développement web, applications mobiles, e-commerce, branding, marketing digital',
  openGraph: {
    title: 'ModernWorks Digital - Innovating Your Tomorrow, Today',
    description: 'L\'agence de développement digital ModernWorks accompagne et soutient ses clients tout au long du processus de leur transformation digitale.',
    url: 'https://modernworksdigital.com',
    siteName: 'ModernWorks Digital',
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ModernWorks Digital - Transformation Digitale au Cameroun',
    description: 'Agence digitale spécialisée dans la transformation numérique des entreprises africaines.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}