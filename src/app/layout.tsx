import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#101211',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://visualcode.studio'),
  title: 'VisualCode — Creative Technology Studio & Engineering Atelier',
  description:
    'VisualCode is an experimental creative technology studio. We engineer high-performance web applications, native mobile experiences, and resilient custom software for forward-thinking enterprises and startups.',
  keywords: [
    'Creative Technology Studio',
    'Web Development',
    'Mobile App Development',
    'Custom Software Solutions',
    'Digital Innovation',
    'Next.js 15',
    'TypeScript',
  ],
  authors: [{ name: 'VisualCode Atelier' }],
  openGraph: {
    title: 'VisualCode — Creative Technology Studio & Engineering Atelier',
    description:
      'We engineer digital power out of complex business ideas. High-performance web platforms, mobile systems, and bespoke software.',
    url: 'https://visualcode.studio',
    siteName: 'VisualCode',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VisualCode — Creative Technology Studio',
    description: 'We engineer digital power out of complex business ideas.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
