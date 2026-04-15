import type { Metadata } from 'next';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Urbanist } from 'next/font/google';
import { siteConfig } from '@/lib/site';
import './globals.css';
import ClientBody from './ClientBody';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-urbanist',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: siteConfig.title,
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.title,
    description: 'Platform-aware brand protection and intellectual property enforcement services for enterprise rights holders.',
    images: [
      {
        alt: 'Shieldify IP',
        url: '/opengraph-image',
      },
    ],
    siteName: siteConfig.name,
    type: 'website',
    url: siteConfig.url,
  },
  twitter: {
    card: 'summary_large_image',
    description: siteConfig.description,
    images: ['/opengraph-image'],
    title: siteConfig.title,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClientBody className={urbanist.variable}>
        <AnnouncementBar />
        {children}
      </ClientBody>
    </html>
  );
}
