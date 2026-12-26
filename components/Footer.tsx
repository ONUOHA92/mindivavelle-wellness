import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { NAV, SITE } from '@/lib/site';

export default function Footer() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: SITE.name,
    url: SITE.url,
    description:
      'Psychiatric evaluations, medication management, and supportive telehealth care for patients across Colorado.',
    image: new URL('/images/logo.jpg', SITE.url).toString(),
    telephone: SITE.phone,
    email: SITE.email,
    areaServed: {
      '@type': 'State',
      name: 'Colorado',
    },
    availableLanguage: ['English'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <footer className="site-footer" aria-label="Site footer">
        <Reveal className="wrap footer-grid">
          <section aria-label="About Mindavelle Psychiatry and Wellness">
            <Link href="/" className="footer-brand">
              {SITE.name}
            </Link>
            <p>{SITE.tagline}</p>
          </section>
          <nav aria-label="Footer navigation">
            <h2>Pages</h2>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <section aria-label="Practice information">
            <h2>Practice</h2>
            <p>Colorado telehealth psychiatric services</p>
            <p>Care available in English</p>
            <p>
              <a href={SITE.phoneHref}>Call {SITE.phone}</a>
              {' · '}
              <a href={`mailto:${SITE.email}`}>Email us</a>
            </p>
            <p className="crisis">
              If you are in crisis or need immediate help, call or text{' '}
              <strong>
                <a href="tel:988">988</a>
              </strong>{' '}
              or call{' '}
              <strong>
                <a href="tel:911">911</a>
              </strong>
              .
            </p>
          </section>
        </Reveal>
        <div className="wrap footer-base">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </div>
      </footer>

      <nav className="mobile-bar" aria-label="Quick contact">
        <a
          href={SITE.phoneHref}
          className="btn btn-ghost"
          aria-label={`Call ${SITE.name}`}
        >
          Call
        </a>
        <Link
          href="https://app.allia.health/book/queen-eze-oqbju"
          className="btn btn-primary"
        >
          Free Consultation
        </Link>
      </nav>
    </>
  );
}
