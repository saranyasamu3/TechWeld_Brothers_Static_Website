"use client";

import { useState } from "react";
import ServiceCard from "./ServiceCard";
import Lightbox from "./Lightbox";
import { services as allServices, type Service } from "@/data/services";

type Props = {
  services?: Service[]; // defaults to every service in data/services.ts
  limit?: number; // e.g. show only the first 3 on a page
  showDetails?: boolean;
};

/**
 * COMMON SERVICES WIDGET
 * Renders the service cards in a grid (3 per row on desktop,
 * 2 on tablet, 1 on mobile) and opens a popup gallery when
 * a card is clicked. Use it on any page:
 *
 *   <ServicesGrid />               // all services
 *   <ServicesGrid limit={3} />     // first 3 only
 */
export default function ServicesGrid({ services = allServices, limit, showDetails = true }: Props) {
  const [active, setActive] = useState<Service | null>(null);
  const list = limit ? services.slice(0, limit) : services;

  return (
    <>
      <div className="services-grid">
        {list.map((service) => (
          <ServiceCard key={service.slug} service={service} onOpen={setActive} showDetails={showDetails} />
        ))}
      </div>

      {active && <Lightbox key={active.slug} images={active.images} title={active.name} onClose={() => setActive(null)} />}
    </>
  );
}
