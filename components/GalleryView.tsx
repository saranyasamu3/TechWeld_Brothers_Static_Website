"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Lightbox from "./Lightbox";
import { services, getService, type ServiceImage } from "@/data/services";

type GalleryItem = ServiceImage & { serviceName: string; serviceSlug: string };

/**
 * Gallery page with filter tabs.
 * Deep link: /gallery/?service=gate-grill-work opens that tab directly.
 */
export default function GalleryView() {
  const router = useRouter();
  const params = useSearchParams();
  const selected = getService(params.get("service") ?? "")?.slug ?? "all";
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items: GalleryItem[] = useMemo(() => {
    const source = selected === "all" ? services : services.filter((s) => s.slug === selected);
    return source.flatMap((s) => s.images.map((im) => ({ ...im, serviceName: s.name, serviceSlug: s.slug })));
  }, [selected]);

  const selectTab = (slug: string) => {
    setOpenIndex(null);
    const url = slug === "all" ? "/gallery/" : `/gallery/?service=${slug}`;
    router.replace(url, { scroll: false });
  };

  const tabs = [{ slug: "all", name: "All Works" }, ...services.map((s) => ({ slug: s.slug, name: s.name }))];

  return (
    <>
      <div className="gallery-tabs" role="tablist" aria-label="Filter gallery by service">
        {tabs.map((t) => (
          <button
            key={t.slug}
            role="tab"
            aria-selected={selected === t.slug}
            className={`gallery-tab ${selected === t.slug ? "is-active" : ""}`}
            onClick={() => selectTab(t.slug)}
          >
            {t.name}
          </button>
        ))}
      </div>

      <p className="gallery-count muted">
        Showing {items.length} photo{items.length === 1 ? "" : "s"}
        {selected !== "all" && <> of <strong>{getService(selected)?.name}</strong></>}
      </p>

      <div className="gallery-grid">
        {items.map((item, i) => (
          <button
            key={`${item.serviceSlug}-${item.src}`}
            className="gallery-item"
            onClick={() => setOpenIndex(i)}
            aria-label={`Open ${item.title}`}
          >
            <img src={item.src} alt={item.title} loading="lazy" />
            <span className="gallery-item__overlay">
              <strong>{item.title}</strong>
              <small>{item.serviceName}</small>
            </span>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          images={items}
          title={selected === "all" ? "Our Works" : getService(selected)?.name}
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}
