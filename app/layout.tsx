import type { Metadata } from 'next';
import { Lora, Source_Sans_3 } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MotionProvider from '@/components/MotionProvider';
import { IMG, SITE } from '@/lib/site';
import './globals.css';

const lora = Lora({ subsets: ['latin'], variable: '--font-heading' });
const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Colorado Telepsychiatry | Mindavelle Psychiatry & Wellness',
    template: '%s | Mindavelle Psychiatry & Wellness',
  },
  description:
    'Compassionate psychiatric evaluations, medication management, and supportive therapy by telehealth across Colorado. Care for children, teens, and adults.',
  authors: [{ name: SITE.name }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    url: '/',
    title: 'Colorado Telepsychiatry | Mindavelle Psychiatry & Wellness',
    description:
      'Compassionate psychiatric evaluations, medication management, and supportive therapy by telehealth across Colorado.',
    images: [{ url: IMG.og, alt: `${SITE.name} logo` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Colorado Telepsychiatry | Mindavelle Psychiatry & Wellness',
    description:
      'Compassionate psychiatric evaluations, medication management, and supportive therapy by telehealth across Colorado.',
    images: [IMG.og],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${sourceSans.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <MotionProvider>
          <a href="#main" className="skip">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
