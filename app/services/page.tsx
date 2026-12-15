import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import Photo from '@/components/Photo';
import { AGES, CONDITIONS, IMG } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Psychiatric Evaluations, Medication Management & Therapy | We Listen',
  description:
    'Comprehensive psychiatric evaluations, medication management, and individual psychotherapy (talk therapy) in person in Brockton, MA, and by telehealth across Massachusetts.',
  openGraph: {
    title:
      'Psychiatric Evaluations, Medication Management & Therapy | We Listen',
    description:
      'Comprehensive psychiatric evaluations, medication management, and individual psychotherapy (talk therapy) in person in Brockton, MA, and by telehealth across Massachusetts.',
  },
};

export default function Services() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Services</h1>
          <p className="lead">
            We begin with a personalized evaluation to understand your needs and
            determine the right care for you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split flip">
          <div className="stack">
            <p className="lead">
              You deserve care that begins with listening and a space where you
              feel welcomed, valued, and heard. Together, we’ll explore your
              concerns, build coping strategies, and work toward the mental
              health goals that matter to you.
            </p>
            <div>
              <h2>Comprehensive Psychiatric Evaluations</h2>
              <p>
                An opportunity to discuss your symptoms, health history, current
                concerns, and treatment goals. The evaluation helps guide
                recommendations and next steps.
              </p>
            </div>
            <div>
              <h2>Medication Management</h2>
              <p>
                When medication is appropriate, we discuss treatment options and
                provide follow-up to review your response, concerns, and any
                side effects.
              </p>
            </div>
            <div>
              <h2>Supportive Psychiatric Care </h2>
              <p>
                Supportive, evidence-informed talk therapy that provides a safe
                and confidential space to navigate challenges, process life
                transitions, build healthy coping strategies, and support your
                long-term emotional well-being.
              </p>
            </div>
            <div>
              <h2>Supportive Therapy</h2>
              <p>
                A welcoming space to feel heard and supported. Supportive
                therapy is integrated into medication-management visits, giving
                you time to discuss concerns, explore coping strategies, and
                navigate everyday challenges as part of your psychiatric care.
              </p>
            </div>
          </div>
          <Photo
            src={IMG.services}
            alt="A woman at home in a private, softly lit room talking with a clinician through a laptop during a telehealth visit"
            ratio="5/ 5"
          />
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <p className="kicker">Comprehensive Care</p>
          <h2>Conditions We Treat</h2>
          <p className="lead">
            At Mindavelle Psychiatry & Wellness, we offer personalized
            psychiatric evaluation and care for a range of mental health
            concerns:
          </p>
          <ul className="cond-grid">
            {CONDITIONS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>
            <h2>Languages</h2>
            <p>
              Care is available only in <strong>English</strong>
            </p>
          </div>
          <div>
            <h2>Ages we serve</h2>
            <ul className="chips">
              {AGES.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
