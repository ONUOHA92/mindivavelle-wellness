'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/site';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="langbar">
        <div className="wrap">English </div>
      </div>
      <div className="wrap header-row">
        <Link
          href="/"
          className="brand"
          aria-label="Mindavelle Psychiatry & Wellness home"
        >
          <span className="brand-text">
            <Image
              src="/images/logo.jpeg"
              alt="Mindavelle Psychiatry & Wellness"
              width={120}
              height={80}
              priority
            />
            <small>Mental Wellness</small>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={pathname === n.href ? 'page' : undefined}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Link
          href="https://app.allia.health/book/queen-eze-oqbju"
          className="btn btn-primary header-cta"
        >
          Request an Appointment
        </Link>

        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Mobile">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={pathname === n.href ? 'page' : undefined}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="https://app.allia.health/book/queen-eze-oqbju"
            className="btn btn-primary"
          >
            Request an Appointment
          </Link>
        </nav>
      )}
    </header>
  );
}
