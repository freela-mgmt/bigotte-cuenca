import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
const outfit = localFont({ src: '../../../web/public/fonts/outfit-latin.woff2', variable: '--font-outfit', weight: '100 900', display: 'swap' });
const workSans = localFont({ src: '../../../web/public/fonts/work-sans-latin.woff2', variable: '--font-work-sans', weight: '100 900', display: 'swap' });
export const metadata: Metadata = { title: 'Bigotté — preview documentation', robots: { index: false, follow: false } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`${outfit.variable} ${workSans.variable}`}><body>{children}</body></html>; }
