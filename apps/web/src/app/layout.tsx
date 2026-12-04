import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { config, content } from '../lib/content';
import './globals.css';

const outfit = localFont({ src: '../../public/fonts/outfit-latin.woff2', variable: '--font-outfit', weight: '100 900', display: 'swap' });
const workSans = localFont({ src: '../../public/fonts/work-sans-latin.woff2', variable: '--font-work-sans', weight: '100 900', display: 'swap' });
const url = config.siteUrl + config.basePath + '/';
export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl), title: content.seo.title, description: content.seo.description,
  robots: { index: false, follow: false }, alternates: { canonical: url },
  openGraph: { title: content.seo.title, description: content.seo.description, url, locale: 'es_EC', type: 'website', images: [{ url: config.basePath + '/media/haircut-1200.webp', alt: content.services.photoAlt }] },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-EC" className={`${outfit.variable} ${workSans.variable}`}><body>{children}</body></html>;
}
