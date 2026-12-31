import { Amiri, Aref_Ruqaa, Cairo } from 'next/font/google';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const arefRuqaa = Aref_Ruqaa({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-ruqaa',
  display: 'swap',
});

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://mory-noni-new-year.vercel.app'),
  title: 'كل سنة وانتي معايا يا روح قلبي',
  description: 'مفاجأة مخصوصة عشانك يا نوني.. افتحي اللينك مستنياكي',
  openGraph: {
    title: 'كل سنة وانتي معايا يا روح قلبي',
    description: 'مفاجأة مخصوصة عشانك يا نوني.. افتحي اللينك مستنياكي',
    url: 'https://mory-noni-new-year.vercel.app',
    siteName: 'موري ونوني',
    locale: 'ar_EG',
    type: 'website',
    images: [
      {
        url: '/og-cover.jpg',
        width: 1200,
        height: 630,
        alt: 'Mory & Nony 2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'كل سنة وانتي معايا يا روح قلبي',
    description: 'مفاجأة مخصوصة عشانك يا نوني.. افتحي اللينك مستنياكي',
    images: ['/og-cover.jpg'],
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%232b0816'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-size='36' fill='%23ff8fb0'%3E%E2%99%A5%3C/text%3E%3C/svg%3E",
  },
};

export const viewport = {
  themeColor: '#120916',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${arefRuqaa.variable} ${amiri.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
