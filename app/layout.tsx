import type { Metadata } from 'next';
import { Lora, Source_Sans_3 } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { IMG, SITE } from '@/lib/site';
import './globals.css';

const lora = Lora({ subsets: ['latin'], variable: '--font-heading' });
const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Colorado Telehealth Psychiatry | Mindavelle Psychiatry & Wellness',
  description:
    'At Mindavelle Psychiatry & Wellness, we offer personalized psychiatric evaluation and care for a range of mental health concerns.',
  authors: [{ name: SITE.name }],
  openGraph: {
    type: 'website',
    title: 'A clearer mind, a healthier tomorrow. | Mindavelle Psychiatry & Wellness',
    description:
      'Feel heard from the first conversation. Explore in-person and telehealth mental health care in Massachusetts and book a free consultation in English, Haitian Creole, or French.',
    images: [IMG.og],
  },
  twitter: { card: 'summary_large_image', images: [IMG.og] },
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
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
