import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import Photo from '@/components/Photo';
import { IMG } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About We Listen Mental Wellness | Culturally Sensitive Care',
  description:
    'Learn how we provide compassionate, multilingual care in person in Brockton, MA, and by telehealth across Massachusetts.',
  openGraph: {
    title: 'About We Listen Mental Wellness | Culturally Sensitive Care',
    description:
      'Learn how we provide compassionate, multilingual care in person in Brockton, MA, and by telehealth across Massachusetts.',
  },
};

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Care that recognizes the person behind the symptoms</h1>
          <p className="lead">
            We Listen Mental Wellness provides compassionate, culturally
            sensitive mental health care in person in Brockton, MA, and by
            telehealth across Massachusetts — in English, Haitian Creole, and
            French. We believe good care starts with feeling truly heard, in the
            language you're most comfortable speaking.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <Photo
            src={IMG.provider}
            alt="Queen Eze, MSN, APRN, PMHNP-BC

, Board-Certified Psychiatric Mental Health Nurse Practitioner"
            ratio="4 / 5"
            position="top"
            sizes="(max-width: 900px) 80vw, 35vw"
          />
          <div className="stack">
            <div>
              <p className="kicker">Meet Your Provider</p>
              <h2>Queen Eze, MSN, APRN, PMHNP-BC</h2>
              <p className="role">
                Board-Certified Psychiatric Mental Health Nurse Practitioner
              </p>
              <p>
                Facing mental health challenges can be difficult, but you don't
                have to face them alone.
              </p>
            </div>
            <div>
              <h3>A little about me</h3>
              <p>
                I am Queen Eze, a board-certified psychiatric mental health
                nurse practitioner with 12 years of experience in psychiatric
                and behavioral health care. I hold a Master of Science in
                Nursing and am a graduate of Frontier Nursing University.
              </p>
            </div>
            <div>
              <h3>My professional background</h3>
              <p>
                I earned my Master of Science in Nursing and am a
                board-certified Psychiatric Mental Health Nurse Practitioner.
                I'm passionate about providing compassionate, personalized, and
                culturally sensitive mental health care.
              </p>
            </div>
            <div>
              <h3>What I want you to feel in our care</h3>
              <p>
                Everyone has a unique story and deserves to be treated with
                dignity, respect, and understanding. My goal is to create a
                supportive, judgment-free space where you feel comfortable
                expressing yourself, exploring your emotions, and working toward
                changes that matter to you.
              </p>
              <p>
                At We Listen Mental Wellness, we're here to support your
                emotional well-being and personal growth. You deserve to be
                heard, understood, and supported.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split flip">
          <div>
            <blockquote className="pull" style={{ fontSize: '1.7rem' }}>
              “Healing begins with being heard.”
            </blockquote>
            <h2>Our approach</h2>
            <p>
              In your first session, we'll talk about what brought you here and
              what you hope to gain from therapy. We'll work together at a
              comfortable pace and adjust our approach as we learn what helps
              you most.
            </p>
            <p>
              Every person's path is different. We take time to understand your
              story, your culture, and your goals — and we build a plan around
              you, not around a template.
            </p>
          </div>
          <Photo
            src={IMG.about}
            alt="A woman seated by a bright window, listening thoughtfully during an unhurried conversation"
            ratio="4 / 5"
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
