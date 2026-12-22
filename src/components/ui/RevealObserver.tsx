"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function RevealObserver() {
  const pathname = usePathname();
  const cursor = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const animations = new Set<Animation>();
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal], .section-heading h2, .story-section h2, .career-item");
    let observer: IntersectionObserver | undefined;
    if (!preference.matches && "IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        if (preference.matches) return;
        entries.filter(({isIntersecting}) => isIntersecting).forEach(({target}, index) => {
          observer?.unobserve(target);
          const title = target.matches("h1, h2, .home-work-category-heading");
          const animation = target.animate(title ? [
            { opacity: .35, transform: "translateY(20px)" },
            { opacity: 1, transform: "translateY(0)" },
          ] : [
            { opacity: .24, transform: "translateY(28px)" },
            { opacity: 1, transform: "translateY(0)" },
          ], { duration: title ? 580 : 720, delay: Math.min(index * 55, 165), easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
          animations.add(animation);
          void animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
        });
      }, { threshold: .1 });
      targets.forEach((target) => observer?.observe(target));
    }

    let frame = 0;
    let px = 0, py = 0, cx = 0, cy = 0;
    let moving = false;
    let activeMedia: HTMLElement | null = null;
    const updateCursor = () => {
      cx += (px - cx) * .32;
      cy += (py - cy) * .32;
      if (cursor.current) cursor.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(px - cx) + Math.abs(py - cy) > .2) frame = requestAnimationFrame(updateCursor);
      else moving = false;
    };
    const leave = () => {
      if (activeMedia) {
        delete activeMedia.dataset.galleryFocus;
        activeMedia.style.removeProperty("--spot-x");
        activeMedia.style.removeProperty("--spot-y");
        activeMedia = null;
      }
      if (cursor.current) cursor.current.dataset.active = "false";
      cancelAnimationFrame(frame);
      moving = false;
    };
    const move = (event: PointerEvent) => {
      if (!fine.matches || preference.matches || event.pointerType !== "mouse" || !cursor.current) return;
      const target = (event.target as Element).closest<HTMLElement>("[data-gallery-hover='true']");
      if (!target) { leave(); return; }
      px = event.clientX; py = event.clientY;
      if (activeMedia !== target) {
        leave();
        activeMedia = target;
        activeMedia.dataset.galleryFocus = "true";
        cx = px; cy = py;
        cursor.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--spot-x", `${px - rect.left}px`);
      target.style.setProperty("--spot-y", `${py - rect.top}px`);
      cursor.current.dataset.active = "true";
      if (!moving) { moving = true; frame = requestAnimationFrame(updateCursor); }
    };
    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0})`;
      leave();
    };
    const finish = () => { animations.forEach((animation) => animation.cancel()); animations.clear(); };
    const preferenceChange = () => { if (preference.matches) { observer?.disconnect(); finish(); leave(); } };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    document.addEventListener("focusin", finish);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll, { passive: true });
    preference.addEventListener("change", preferenceChange);
    scroll();
    return () => {
      observer?.disconnect(); finish(); cancelAnimationFrame(frame); leave();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      document.removeEventListener("focusin", finish);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      preference.removeEventListener("change", preferenceChange);
    };
  }, [pathname]);

  return <><div className="reading-progress" ref={progress} aria-hidden="true" /><div className="gallery-cursor" ref={cursor} aria-hidden="true" /></>;
}
