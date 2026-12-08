import Link from "next/link";
import { company, navLinks } from "@/data/company";
import { services } from "@/data/services";

export default function Footer() {
  const { address } = company;
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h3 className="footer__title">{company.fullName}</h3>
          <p className="muted">{company.tagline}.</p>
          <p className="muted">Proprietor: {company.proprietor}</p>
          {company.gstNumber && <p className="muted">GSTIN: {company.gstNumber}</p>}
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul className="footer__list">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul className="footer__list">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/gallery/?service=${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <address className="footer__address">
            {address.line1},<br />
            {address.line2},<br />
            {address.city} – {address.pincode}
          </address>
          <p>
            <a href={`tel:+${company.phoneRaw}`}>{company.phone}</a>
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
      </div>
      <div className="footer__bottom">
        © {new Date().getFullYear()} {company.fullName}. {company.slogan}
      </div>
    </footer>
  );
}
