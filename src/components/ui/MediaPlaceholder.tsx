"use client";

import { useRef, useState, type SyntheticEvent } from "react";
import { SafeImage } from "./SafeImage";
import type { MediaTone, ObjectPosition, ProjectMedia } from "@/types/content";

type MediaPlaceholderProps = {
  media:
    | ProjectMedia
    | { tone: MediaTone; ratio: "wide" | "portrait" | "square" | "detail"; title: string; description?: string; focus?: ObjectPosition };
  priority?: boolean;
  className?: string;
  /** Explicit fit mode. Use this when the content contract determines whether an image must be cropped or shown in full. */
  fit?: "cover" | "contain";
  /** When true, a portrait-oriented source image is shown uncropped (contain) instead of being cover-cropped to the frame. Landscape/square sources are unaffected. */
  fitToOrientation?: boolean;
  zoom?: boolean;
  hoverCaption?: { label: string; title: string; description?: string };
  imageSizes?: string;
};

const FOCUS_POSITION: Record<ObjectPosition, string> = {
  "top-left": "left 20%",
  top: "center 20%",
  "top-right": "right 20%",
  left: "left center",
  center: "center",
  right: "right center",
  "bottom-left": "left 80%",
  bottom: "center 80%",
  "bottom-right": "right 80%",
};

export function MediaPlaceholder({ media, priority = false, className = "", fit, fitToOrientation = false, zoom = false, hoverCaption, imageSizes }: MediaPlaceholderProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isProjectMedia = "alt" in media;
  const title = isProjectMedia ? media.caption : media.title;
  const description = isProjectMedia ? media.alt : media.description ?? "";
  const source = isProjectMedia ? media.src : undefined;
  const sizes = media.ratio === "wide" ? "(max-width: 767px) 100vw, 58vw" : media.ratio === "detail" ? "(max-width: 767px) 72vw, 28vw" : "(max-width: 767px) 72vw, 34vw";
  const objectPosition = media.focus ? FOCUS_POSITION[media.focus] : undefined;
  const [isPortraitSource, setIsPortraitSource] = useState(false);
  const handleLoad = fitToOrientation
    ? (event: SyntheticEvent<HTMLImageElement>) => {
        const img = event.currentTarget;
        setIsPortraitSource(img.naturalHeight > img.naturalWidth);
      }
    : undefined;
  const style = fit === "contain"
    ? { objectFit: "contain" as const, objectPosition: "center" }
    : fit === "cover"
      ? { objectFit: "cover" as const, objectPosition: objectPosition ?? "center" }
      : fitToOrientation && isPortraitSource
        ? { objectFit: "contain" as const, objectPosition: "center" }
        : objectPosition ? { objectFit: "cover" as const, objectPosition } : undefined;

  return (
    <>
    <div
      className={`media-placeholder${source ? " has-source" : ""} media-${media.ratio} tone-${media.tone} ${className}`}
      {...(!source ? { role: "img", "aria-label": description } : {})}
      data-priority={priority ? "true" : undefined}
      data-gallery-hover={source && hoverCaption && !zoom ? "true" : undefined}
    >
      {source ? (
        <SafeImage
          className="media-real-image"
          src={source}
          alt={description}
          fill
          priority={priority}
          sizes={imageSizes ?? sizes}
          style={style}
          onLoad={handleLoad}
        />
      ) : null}
      {source && hoverCaption && !zoom ? (
        <div className="media-hover-caption" aria-hidden="true">
          <div className="media-hover-caption-inner">
            <span className="media-hover-label">{hoverCaption.label}</span>
            <strong>{hoverCaption.title}</strong>
            {hoverCaption.description ? <span className="media-hover-description">{hoverCaption.description}</span> : null}
          </div>
        </div>
      ) : null}
      {source && zoom ? <button type="button" className="media-zoom-trigger" aria-label={`${description} 크게 보기`} onClick={() => dialogRef.current?.showModal()}><span className="zoom-title">{title}</span><span className="zoom-action">크게 보기</span></button> : null}
      <div className="media-placeholder-grid" aria-hidden="true" />
      <div className="media-placeholder-mark" aria-hidden="true">
        <span>TL</span>
      </div>
      <div className="media-placeholder-copy">
        <span>{title}</span>
      </div>
    </div>
    {source && zoom ? <dialog className="media-lightbox" ref={dialogRef} onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current?.close(); }}>
      <button type="button" className="media-lightbox-close" onClick={() => dialogRef.current?.close()} aria-label="이미지 닫기">닫기 ×</button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={source} alt={description} loading="lazy" />
      <p>{title}</p>
    </dialog> : null}
    </>
  );
}
