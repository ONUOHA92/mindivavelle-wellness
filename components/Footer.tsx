import Link from 'next/link';
import { NAV, SITE } from '@/lib/site';

export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-brand">{SITE.name}</p>
            <p>{SITE.tagline}</p>
          </div>
          <div>
            <h3>Pages</h3>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Practice</h3>
            <p>Colorado | Telehealth Services</p>
            <p>English </p>
            <p className="crisis">
              If you are in crisis or need immediate help, call or text{' '}
              <strong>988</strong> or call <strong>911</strong>.
            </p>
          </div>
        </div>
        <div className="wrap footer-base">© 2026 {SITE.name}.</div>
      </footer>

      <div className="mobile-bar">
        <a href={SITE.phoneHref} className="btn btn-ghost">
          Call
        </a>
        <Link href="/contact" className="btn btn-primary">
           Consultation
        </Link>
      </div>
    </>
  );
}
