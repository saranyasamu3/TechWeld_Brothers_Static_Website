import Link from "next/link";
import ServicesGrid from "@/components/ServicesGrid";
import { company, whatsappLink } from "@/data/company";

// Sample numbers: change these to your real figures
const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Projects Done" },
  { value: "6", label: "Core Services" },
  { value: "100%", label: "Quality Assured" },
];

const reasons = [
  { icon: "🎯", title: "Precision Work", text: "Accurate measurements and clean, strong welds on every job." },
  { icon: "🧱", title: "Quality Material", text: "Branded steel and rust-proof finishing for a long life." },
  { icon: "⏱️", title: "On-time Delivery", text: "We plan carefully and finish the work as promised." },
  { icon: "💰", title: "Fair Pricing", text: "Clear quotations with no hidden charges." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="eyebrow">Welding & Fabrication · {company.address.city}</p>
            <h1>
              Built with <span className="accent">Precision</span>,<br /> Trusted for Strength
            </h1>
            <p className="hero__lead">
              {company.fullName} delivers welding, gates & grills, metal fabrication and roofing work for homes,
              shops and industries across Coimbatore.
            </p>
            <div className="hero__actions">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                Get Free Quote
              </a>
              <Link href="/gallery/" className="btn btn--ghost">
                View Our Work
              </Link>
            </div>
          </div>
          <div className="hero__banner">
            <img src="/images/brand/banner.jpg" alt={`${company.fullName} banner`} width={1002} height={604} />
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats__grid">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">What We Do</p>
            <h2>Our Services</h2>
            <p className="muted">Click any service to see photos of our work.</p>
          </div>
          <ServicesGrid showDetails={false} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Why Choose Us</p>
            <h2>Strong Work. Stronger Future.</h2>
          </div>
          <div className="features">
            {reasons.map((r) => (
              <div key={r.title} className="feature">
                <span className="feature__icon" aria-hidden="true">
                  {r.icon}
                </span>
                <h3>{r.title}</h3>
                <p className="muted">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div>
            <h2>Have a project in mind?</h2>
            <p>Call us or send your requirement on WhatsApp for a free quotation.</p>
          </div>
          <div className="cta__actions">
            <a href={`tel:+${company.phoneRaw}`} className="btn btn--light">
              📞 {company.phone}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
