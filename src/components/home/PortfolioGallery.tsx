"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { SafeImage } from "@/components/ui/SafeImage";
import type { ProjectMedia } from "@/types/content";

export type GalleryImage = ProjectMedia & { src: string };
export const availableImages = (items: ProjectMedia[]): GalleryImage[] =>
  items.filter((item): item is GalleryImage => Boolean(item.src)).filter((item, index, all) => all.findIndex((other) => other.src === item.src) === index);

export function GalleryLightbox({ images, title, initialIndex = 0, onClose }: { images: GalleryImage[]; title: string; initialIndex?: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(initialIndex);
  const current = images[index];
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  const move = (by: number) => {
    setIndex((value) => (value + by + images.length) % images.length);
    viewport.current?.scrollTo(0, 0);
  };
  const handleKey = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (images.length < 2) return;
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
  };

  return (
    <dialog
      className="portfolio-lightbox"
      ref={ref}
      aria-label={title + " 이미지 보기"}
      onClose={onClose}
      onKeyDown={handleKey}
      onClick={(event) => { if (event.target === event.currentTarget) ref.current?.close(); }}
    >
      <div className="portfolio-lightbox-content">
        <div className="portfolio-lightbox-header">
          <h2>{title}</h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label="이미지 닫기" autoFocus>닫기 ×</button>
        </div>
        <div className={`portfolio-lightbox-viewport${current.ratio === "detail" ? " is-detail" : ""}`} ref={viewport}>
          {/* The lightbox intentionally loads the original file, not the optimized thumbnail. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={current.src} src={current.src} alt={current.alt} />
        </div>
        <div className="portfolio-lightbox-footer">
          <p aria-live="polite">{current.caption} <span>{index + 1} / {images.length}</span></p>
          <div className="portfolio-lightbox-actions">
            {images.length > 1 && <>
              <button type="button" onClick={() => move(-1)} aria-label="이전 이미지">←</button>
              <button type="button" onClick={() => move(1)} aria-label="다음 이미지">→</button>
            </>}
            <a href={current.src} target="_blank" rel="noopener noreferrer">원본 열기 ↗</a>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export function GalleryThumb({ image, onOpen, className = "", priority = false, sizes = "(max-width: 767px) 90vw, 50vw" }: {
  image: GalleryImage; onOpen: () => void; className?: string; priority?: boolean; sizes?: string;
}) {
  return (
    <button type="button" className={`portfolio-image ${className}`} onClick={onOpen} aria-label={image.caption + " 크게 보기"}>
      <SafeImage src={image.src} alt={image.alt} fill priority={priority} sizes={sizes} className="portfolio-image-source" />
    </button>
  );
}
