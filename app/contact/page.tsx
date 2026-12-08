import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import { company, whatsappLink } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${company.fullName}, Coimbatore. Call ${company.phone} or send a quotation request on WhatsApp.`,
};

export default function ContactPage() {
  const { address } = company;
  return (
    <>
      <PageHero title="Contact Us" subtitle="Send your requirement and get a free quotation." />
      <section className="section">
        <div className="container contact">
          <div className="contact__info">
            <h2>Get in Touch</h2>
            <ul className="contact__list">
              <li>
                <span aria-hidden="true">📍</span>
                <div>
                  <strong>Address</strong>
                  <address>
                    {address.line1},<br />
                    {address.line2},<br />
                    {address.city} – {address.pincode}, {address.state}
                  </address>
                  <a href={company.mapUrl} target="_blank" rel="noopener noreferrer">
                    Open in Google Maps →
                  </a>
                </div>
              </li>
              <li>
                <span aria-hidden="true">📞</span>
                <div>
                  <strong>Phone</strong>
                  <a href={`tel:+${company.phoneRaw}`}>{company.phone}</a>
                </div>
              </li>
              <li>
                <span aria-hidden="true">💬</span>
                <div>
                  <strong>WhatsApp</strong>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    Chat with us
                  </a>
                </div>
              </li>
              <li>
                <span aria-hidden="true">✉️</span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </div>
              </li>
              <li>
                <span aria-hidden="true">🕘</span>
                <div>
                  <strong>Working Hours</strong>
                  <span>{company.hours}</span>
                </div>
              </li>
              {company.gstNumber && (
                <li>
                  <span aria-hidden="true">🧾</span>
                  <div>
                    <strong>GSTIN</strong>
                    <span>{company.gstNumber}</span>
                  </div>
                </li>
              )}
            </ul>
          </div>
          <div className="contact__form">
            <h2>Request a Quotation</h2>
            <p className="muted">Fill in the details. The form opens WhatsApp with your message ready to send.</p>
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
