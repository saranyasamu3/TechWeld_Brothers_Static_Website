"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ServiceImage } from "@/data/services";

type Props = {
  images: ServiceImage[];
  title?: string; // e.g. the service name, shown in the header
  startIndex?: number;
  onClose: () => void;
};

/**
 * Popup image gallery.
 * - Next / Prev buttons, thumbnails, counter
 * - Keyboard: ← → to move, Esc to close, Tab stays inside the popup
 * - Click on the dark backdrop closes it
 * - Swipe left/right on touch screens
 */
export default function Lightbox({ images, title, startIndex = 0, onClose }: Props) {
  const [index, setIndex] = useState(startIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const total = images.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  // Keyboard controls + focus trap
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [next, prev, onClose]);

  // Lock page scroll, focus the popup, and give focus back on close
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>(".lightbox__close")?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, []);

  if (total === 0) return null;
  const current = images[index];

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={title ? `${title} gallery` : "Image gallery"}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      ref={dialogRef}
    >
      <div className="lightbox__panel">
        <div className="lightbox__top">
          <div>
            {title && <h2 className="lightbox__title">{title}</h2>}
            <p className="lightbox__caption">
              {current.title} <span>({index + 1} / {total})</span>
            </p>
          </div>
          <button className="lightbox__close" onClick={onClose} aria-label="Close gallery">
            ✕
          </button>
        </div>

        <div
          className="lightbox__stage"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
            touchX.current = null;
          }}
        >
          {total > 1 && (
            <button className="lightbox__nav lightbox__nav--prev" onClick={prev} aria-label="Previous image">
              ‹
            </button>
          )}
          <img key={current.src} src={current.src} alt={current.title} className="lightbox__img" />
          {total > 1 && (
            <button className="lightbox__nav lightbox__nav--next" onClick={next} aria-label="Next image">
              ›
            </button>
          )}
        </div>

        {total > 1 && (
          <div className="lightbox__thumbs">
            {images.map((im, i) => (
              <button
                key={im.src}
                className={`lightbox__thumb ${i === index ? "is-active" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}: ${im.title}`}
                aria-current={i === index}
              >
                <img src={im.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
