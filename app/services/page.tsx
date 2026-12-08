import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServicesGrid from "@/components/ServicesGrid";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Precision welding, gate & grill work, metal fabrication, roofing works, staircases and custom metal designs in Coimbatore.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" subtitle="Click a service card to view photos of our completed work." />
      <section className="section">
        <div className="container">
          <ServicesGrid />
        </div>
      </section>
    </>
  );
}
