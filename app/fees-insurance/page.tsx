import type { Metadata } from "next";
import Link from "next/link";
import { INSURANCE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fees & Accepted Insurance | We Listen Mental Wellness",
  description:
    "Initial session $250, standard visit $150. See accepted insurance plans, including Aetna, Harvard Pilgrim, Medicaid, and TRICARE.",
  openGraph: {
    title: "Fees & Accepted Insurance | We Listen Mental Wellness",
    description: "Initial session $250, standard visit $150. See accepted insurance plans.",
  },
};

export default function Fees() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Fees &amp; Insurance</h1>
          <p className="lead">Clear pricing, and we accept a wide range of insurance plans.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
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
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2>Questions about coverage?</h2>
          <Link href="/contact" className="btn btn-light">
            Ask About Insurance
          </Link>
        </div>
      </section>
    </>
  );
}
