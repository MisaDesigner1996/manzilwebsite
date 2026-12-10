import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { ModalProvider } from '@/components/providers/ModalProvider';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Manzil — Run your properties and your community in one place.',
  description:
    'Manzil brings landlords, tenants, facility teams, and homeowner associations onto one portal. Collect rent, handle maintenance, and manage community matters without the paperwork and the phone calls.',
  openGraph: {
    title: 'Manzil — Run your properties and your community in one place.',
    description:
      'Manzil brings landlords, tenants, facility teams, and homeowner associations onto one portal.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} scroll-smooth`}>
      <body className="bg-white font-sans text-ink antialiased selection:bg-brand-primary selection:text-white overflow-x-clip">
        <ModalProvider>{children}</ModalProvider>
      </body>
    </html>
  );
}
