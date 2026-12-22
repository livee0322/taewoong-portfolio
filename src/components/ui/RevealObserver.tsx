"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function RevealObserver() {
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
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

    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0})`;
    };
    const finish = () => { animations.forEach((animation) => animation.cancel()); animations.clear(); };
    const preferenceChange = () => { if (preference.matches) { observer?.disconnect(); finish(); } };
    document.addEventListener("focusin", finish);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll, { passive: true });
    preference.addEventListener("change", preferenceChange);
    scroll();
    return () => {
      observer?.disconnect(); finish();
      document.removeEventListener("focusin", finish);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      preference.removeEventListener("change", preferenceChange);
    };
  }, [pathname]);

  return <div className="reading-progress" ref={progress} aria-hidden="true" />;
}
