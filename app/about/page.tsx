import CtaBand from '@/components/CtaBand';
import Photo from '@/components/Photo';
import Reveal from '@/components/Reveal';
import { IMG } from '@/lib/site';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'About the Practice',
  description:
    'Meet Queen Eze, a board-certified psychiatric mental health nurse practitioner providing compassionate, individualized telehealth care across Colorado.',
  path: '/about',
});

export default function About() {
  return (
    <>
      <section className="page-head">
        <Reveal className="wrap">
          <h1>Personalized psychiatric care that puts you first</h1>
          <p className="lead">
            Mindavelle Psychiatry & Wellness provides compassionate,
            individualized psychiatric care by telehealth across Colorado. Care
            is available in English, and we believe good care starts with
            feeling truly heard and understood.
          </p>
        </Reveal>
      </section>

      <section className="section">
        <Reveal className="wrap split" style={{ alignItems: 'start' }}>
          <Photo
            src={IMG.provider}
            alt="Queen Eze, MSN, APRN, PMHNP-BC, board-certified psychiatric mental health nurse practitioner"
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
                At Mindavelle Psychiatry & Wellness, we're here to support your
                emotional well-being and personal growth. You deserve to be
                heard, understood, and supported.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section tint">
        <Reveal className="wrap split flip">
          <div>
            <blockquote className="pull" style={{ fontSize: '1.7rem' }}>
              “Healing starts with feeling heard, understood, and supported.”
            </blockquote>
            <h2>Our approach</h2>
            <p>
              At Mindavelle Psychiatry & Wellness, we begin by listening. Your
              first visit is an opportunity to share your concerns, ask
              questions, and discuss what you hope to achieve through care.
              Together, we’ll explore your needs and develop a personalized plan
              that reflects your goals.
            </p>
            <p>
              We take time to understand your experiences, cultural background,
              and preferences. Our approach is collaborative and nonjudgmental,
              with space for honest conversations and adjustments as your needs
              evolve—because your care should be as individual as you are.
            </p>
          </div>
          <Photo
            src={IMG.about}
            alt="A woman seated by a bright window, listening thoughtfully during an unhurried conversation"
            ratio="4 / 5"
          />
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
