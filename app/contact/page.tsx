import Link from 'next/link';
import type { Metadata } from 'next';
import Photo from '@/components/Photo';
import { IMG, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Book a Free 15-Minute Consultation | We Listen Mental Wellness',
  description:
    'Book a free 15-minute consultation with We Listen Mental Wellness. No payment required to book — in-person and telehealth care in Massachusetts.',
  openGraph: {
    title: 'Book a Free 15-Minute Consultation | We Listen Mental Wellness',
    description:
      'Book a free 15-minute consultation with We Listen Mental Wellness. No payment required to book — in-person and telehealth care in Massachusetts.',
  },
};

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Book an Appointment with Mindavelle Psychiatry $ Wellness</h1>
          <p className="lead">
            Connect with care without traveling to the office. Mindavelle offers
            telehealth psychiatric appointments for patients in Colorado
          </p>
          <span className="badge">
            Now accepting new patients. Patient and provider referrals are
            welcome.
          </span>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1.5rem' }}>
        <div className="wrap contact-grid">
          <Link
            href="https://app.allia.health/book/queen-eze-oqbju"
            className="btn btn-primary header-cta"
          >
            Request an Appointment
          </Link>

          <aside>
            <Photo
              src={IMG.contact}
              alt="A woman smiling warmly as she uses a laptop in a bright, calm room"
              ratio="3 / 2"
              sizes="(max-width: 980px) 100vw, 30vw"
            />
            <div className="contact-card" style={{ marginTop: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem' }}>Contact us</h2>
              <ul>
                <li>
                  <a className="phone" href={SITE.phoneHref}>
                    {SITE.phone}
                  </a>
                </li>
                <li>
                  <a href="#send-a-message">Send Us a Message</a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
                <li>Telehealth visit across Colorado.</li>
                <li>Office hours: {SITE.hours}</li>
              </ul>
            </div>
            <div className="crisis-box">
              <h2>In crisis?</h2>
              <p>
                If you are in crisis or need immediate help, call or text{' '}
                <strong>988</strong> or call <strong>911</strong>.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section tint" id="send-a-message">
        <div className="wrap measure">
          <h2>Send Us a Message</h2>
          <p>
            Have a question before you book? Send us a message and we'll get
            back to you. Please leave out medical or other sensitive personal
            details.
          </p>
          <div className="embed">
            <iframe
              src={SITE.formWidget}
              title="Send us a message"
              style={{ minHeight: 560 }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
