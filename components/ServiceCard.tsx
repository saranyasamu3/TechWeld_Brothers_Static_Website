import Link from "next/link";
import type { Service } from "@/data/services";

type Props = {
  service: Service;
  onOpen: (service: Service) => void; // called when the card is clicked
  showDetails?: boolean;
};

/** One reusable service card. Clicking it opens the service's photo popup. */
export default function ServiceCard({ service, onOpen, showDetails = true }: Props) {
  const cover = service.images[0];

  return (
    <article className="service-card">
      <button
        type="button"
        className="service-card__media"
        onClick={() => onOpen(service)}
        aria-label={`View ${service.images.length} photos of ${service.name}`}
      >
        {cover && <img src={cover.src} alt="" loading="lazy" />}
        <span className="service-card__badge">📷 {service.images.length} photos</span>
      </button>

      <div className="service-card__body">
        <span className="service-card__icon" aria-hidden="true">
          {service.icon}
        </span>
        <h3 className="service-card__title">{service.name}</h3>
        <p className="service-card__text">{service.short}</p>

        {showDetails && (
          <ul className="service-card__list">
            {service.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}

        <div className="service-card__actions">
          <button type="button" className="btn btn--primary btn--sm" onClick={() => onOpen(service)}>
            View Photos
          </button>
          <Link href={`/gallery/?service=${service.slug}`} className="btn btn--ghost btn--sm">
            Gallery →
          </Link>
        </div>
      </div>
    </article>
  );
}
