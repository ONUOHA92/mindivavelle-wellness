import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function CtaBand({
  title = "Ready to take the first step?",
  label = "Book a Consultation",
}: {
  title?: string;
  label?: string;
}) {
  return (
    <section className="cta-band">
      <Reveal className="wrap">
        <h2>{title}</h2>
        <Link href="/contact" className="btn btn-light">
          {label}
        </Link>
      </Reveal>
    </section>
  );
}
