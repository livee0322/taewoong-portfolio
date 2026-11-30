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
        entries.forEach(({target, isIntersecting}) => {
          if (!isIntersecting) return;
          observer?.unobserve(target);
          const title = target.matches("h2, .gallery-name > span");
          const animation = target.animate(title ? [
            { opacity: 0, clipPath: "inset(100% 0 0 0)", transform: "translateY(30px)" },
            { opacity: 1, clipPath: "inset(0)", transform: "translateY(0)" },
          ] : [
            { opacity: 0, transform: "translateY(32px)" },
            { opacity: 1, transform: "translateY(0)" },
          ], { duration: title ? 1000 : 800, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
          animations.add(animation);
          void animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
        });
      }, { threshold: .1 });
      targets.forEach((target) => observer?.observe(target));
    }

    let frame = 0;
    let px = 0, py = 0, cx = 0, cy = 0;
    let moving = false;
    const updateCursor = () => {
      cx += (px - cx) * .19;
      cy += (py - cy) * .19;
      if (cursor.current) cursor.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(px - cx) + Math.abs(py - cy) > .2) frame = requestAnimationFrame(updateCursor);
      else moving = false;
    };
    const move = (event: PointerEvent) => {
      if (!fine.matches || preference.matches || !cursor.current) return;
      px = event.clientX; py = event.clientY;
      const target = (event.target as Element).closest("[data-cursor], .work-card, .reel-card, .media-zoom-trigger");
      cursor.current.dataset.active = "true";
      cursor.current.dataset.hover = target ? "true" : "false";
      cursor.current.textContent = target ? (target.getAttribute("data-cursor") === "VIEW" ? "열기" : target.getAttribute("data-cursor") || "열기") : "";
      if (!moving) { moving = true; frame = requestAnimationFrame(updateCursor); }
    };
    const leave = () => { if (cursor.current) cursor.current.dataset.active = "false"; };
    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const finish = () => { animations.forEach((animation) => animation.cancel()); animations.clear(); };
    const preferenceChange = () => { if (preference.matches) { finish(); leave(); } };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("focusin", finish);
    window.addEventListener("scroll", scroll, { passive: true });
    preference.addEventListener("change", preferenceChange);
    scroll();
    return () => {
      observer?.disconnect(); finish(); cancelAnimationFrame(frame); leave();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("focusin", finish);
      window.removeEventListener("scroll", scroll);
      preference.removeEventListener("change", preferenceChange);
    };
  }, [pathname]);

  return <><div className="reading-progress" ref={progress} aria-hidden="true" /><div className="gallery-cursor" ref={cursor} aria-hidden="true" /></>;
}
