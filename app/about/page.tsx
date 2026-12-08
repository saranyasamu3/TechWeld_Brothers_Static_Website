import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${company.fullName}, a welding and fabrication workshop in Coimbatore led by ${company.proprietor}.`,
};

const values = [
  { title: "Precision", text: "Every cut, joint and weld is measured and checked." },
  { title: "Strength", text: "We use quality steel so your structure lasts for years." },
  { title: "Honesty", text: "Clear quotes, fair prices and no surprises." },
  { title: "Service", text: "We listen to your idea and build it the way you want." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" subtitle={company.tagline} />
      <section className="section">
        <div className="container about">
          <div className="about__image">
            <img src="/images/brand/banner.jpg" alt={company.fullName} width={1002} height={604} />
          </div>
          <div>
            <p className="eyebrow">Who We Are</p>
            <h2>{company.fullName}</h2>
            <p>
              {company.fullName} is a Coimbatore-based welding and metal fabrication workshop led by{" "}
              <strong>{company.proprietor}</strong> (Proprietor). We build gates, grills, roofing structures, steel
              frames, staircases and custom metal designs for homes, shops and industries.
            </p>
            <p>
              Our team combines hands-on experience with modern welding equipment to deliver work that is neat,
              safe and strong. From a small window grill to a full industrial shed, every job gets the same care.
            </p>
            <Link href="/contact/" className="btn btn--primary">
              Talk to Us
            </Link>
          </div>
        </div>
      </section>
      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Our Values</p>
            <h2>{company.slogan}</h2>
          </div>
          <div className="features">
            {values.map((v) => (
              <div key={v.title} className="feature">
                <h3>{v.title}</h3>
                <p className="muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
