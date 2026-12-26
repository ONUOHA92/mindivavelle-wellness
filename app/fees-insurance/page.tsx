import Link from "next/link";
import Reveal from "@/components/Reveal";
import { INSURANCE } from "@/lib/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Fees & Accepted Insurance",
  description:
    "See Mindavelle Psychiatry & Wellness self-pay rates: $250 for an initial session and $150 for standard visits. Review listed insurance plans and confirm coverage.",
  path: "/fees-insurance",
});

export default function Fees() {
  return (
    <>
      <section className="page-head">
        <Reveal className="wrap">
          <h1>Fees &amp; Insurance</h1>
          <p className="lead">Clear pricing, and we accept a wide range of insurance plans.</p>
        </Reveal>
      </section>

      <section className="section">
        <Reveal className="wrap">
          <div className="price-grid">
            <div className="price">
              <h2>Initial Session</h2>
              <p className="amt">$250</p>
              <p>Your first, comprehensive session.</p>
            </div>
            <div className="price">
              <h2>Standard Visit</h2>
              <p className="amt">$150</p>
              <p>Ongoing visits after your initial session.</p>
            </div>
          </div>

          <h2>Accepted Insurance</h2>
          <ul className="ins-grid">
            {INSURANCE.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className="note">Coverage and eligibility vary by plan. Contact us to confirm your benefits.</p>
        </Reveal>
      </section>

      <section className="cta-band">
        <Reveal className="wrap">
          <h2>Questions about coverage?</h2>
          <Link href="/contact" className="btn btn-light">
            Ask About Insurance
          </Link>
        </Reveal>
      </section>
    </>
  );
}
