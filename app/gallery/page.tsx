import { Suspense } from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryView from "@/components/GalleryView";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of welding, gates, grills, fabrication and roofing projects by TechWeld Brothers, Coimbatore.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Our Work Gallery" subtitle="Filter by service and click any photo to view it full size." />
      <section className="section">
        <div className="container">
          {/* useSearchParams needs a Suspense boundary in a static export */}
          <Suspense fallback={<p className="muted">Loading gallery…</p>}>
            <GalleryView />
          </Suspense>
        </div>
      </section>
    </>
  );
}
