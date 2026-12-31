import type { Metadata, Viewport } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import { MotionProvider } from '@/components/ui/MotionProvider';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-dm-sans',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: 'variable',
  style: ['normal', 'italic'],
  axes: ['SOFT', 'WONK', 'opsz'],
  variable: '--font-fraunces',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nami - Tokyo-style ramen in Jakarta',
  description:
    'Explore Nami Ramen House, from the foothills of Mount Fuji to a shoyu bowl with your favourite toppings. Interactive restaurant concept.',
  icons: {
    icon: '/images/decorations/nami.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#f8ebce',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable}`}>
      <body className="bg-paper text-ink font-sans antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
