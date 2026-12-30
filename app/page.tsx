import Link from 'next/link';
import CtaBand from '@/components/CtaBand';
import Photo from '@/components/Photo';
import Reveal from '@/components/Reveal';
import { AGES, IMG, SITE } from '@/lib/site';

const SERVICES = [
  {
    title: 'Psychiatric Evaluations',
    body: "A thoughtful, comprehensive assessment to understand what you're experiencing and what care would help most.",
  },
  {
    title: 'Medication Management',
    body: 'Careful, collaborative support with psychiatric medication — started thoughtfully and adjusted as needed.',
  },
  {
    title: 'Therapy',
    body: 'A safe space to talk, reflect, and build skills, at a pace that feels comfortable for you.',
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <Reveal direction="left">
            <div>
              <p className="hero-kicker">
                Compassionate telepsychiatry in Colorado
              </p>
              <h1>A clearer mind, a healthier tomorrow.</h1>
              <p className="lead">
                Your mental health deserves thoughtful, individualized
                attention. At Mindavelle Psychiatry & Wellness, we offer
                psychiatric evaluations, medication management when appropriate,
                and supportive therapy through telehealth across Colorado, Iowa
                and Idaho.
              </p>
              <div className="btn-row">
                <Link href="/contact" className="btn btn-primary">
                  Request an Appointment
                </Link>
                <a href={SITE.phoneHref} className="btn btn-ghost">
                  Call Us
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal direction="right">
            <Photo
              src={IMG.hero}
              alt="A woman relaxing in a quiet, sunlit living room while working on a laptop near a window"
              ratio="4 / 5"
              priority
              className="arch"
            />
          </Reveal>
        </div>
      </section>

      <section className="trust" aria-label="Practice highlights">
        <Reveal className="wrap">
          <ul>
            <li>Telepsychiatry across Colorado</li>
            <li>English </li>
            <li>Insurance accepted</li>
          </ul>
        </Reveal>
      </section>

      <section className="section">
        <Reveal className="wrap split">
          <Photo
            src={IMG.provider}
            alt="Queen Eze, MSN, APRN, PMHNP-BC, board-certified psychiatric mental health nurse practitioner at Mindavelle Psychiatry & Wellness"
            ratio="4 / 5"
            position="top"
            sizes="(max-width: 900px) 80vw, 35vw"
          />
          <div>
            <p className="kicker">Meet Your Provider</p>
            <h2>Queen Eze, MSN, APRN, PMHNP-BC</h2>
            <p className="role">
              Board-Certified Psychiatric Mental Health Nurse Practitioner
            </p>
            <blockquote className="pull">
              “I believe you deserve to feel heard, respected, and supported. At
              Mindavelle Psychiatry & Wellness, I offer compassionate,
              personalized care and work with you to develop a treatment plan
              that reflects your needs and goals. Together, we’ll make space for
              your questions, your story, and what matters most to you.”
            </blockquote>
            <div className="btn-row">
              <Link href="/about" className="btn btn-ghost">
                Meet Your Provider
              </Link>
              <Link
                href="https://app.allia.health/book/queen-eze-oqbju"
                className="btn btn-primary"
              >
                Request an Appointment
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section tint">
        <Reveal className="wrap">
          <h2>Our services</h2>
          <div className="svc-list">
            {SERVICES.map((s) => (
              <div className="svc-row" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <Link href="/services">Learn more →</Link>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section">
        <Reveal className="wrap">
          <h2>Who we help</h2>
          <p className="lead">
            Support for anxiety, depression, ADHD, PTSD, and other mental health
            conditions — for every stage of life.
          </p>
          <ul className="chips">
            {AGES.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="section tint">
        <Reveal className="wrap measure">
          <h2>What to expect</h2>
          <p className="lead">
            In your first session, we'll talk about what brought you here and
            what you hope to gain from therapy. We'll work together at a
            comfortable pace and adjust our approach as we learn what helps you
            most.
          </p>
        </Reveal>
      </section>

      <section className="section">
        <Reveal className="wrap fees-glance">
          <div>
            <h2>Payment</h2>
            <p>
              $250 for the initial psychiatric evaluation and $150 per
              follow-up.
            </p>
          </div>
          <Link href="/fees-insurance" className="btn btn-ghost">
            See Fees &amp; Insurance →
          </Link>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
