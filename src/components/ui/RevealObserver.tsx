"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function RevealObserver() {
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const observer = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
      if (preference.matches) return;
      entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
        observer?.unobserve(target);
        // Animate newly entered sections only; above-the-fold content never flashes or hides.
        if (target.getBoundingClientRect().top < 80) return;
        const animation = target.animate([
          { opacity: .5, transform: "translateY(12px)" },
          { opacity: 1, transform: "translateY(0)" },
        ], { duration: 440, easing: "cubic-bezier(.22,1,.36,1)" });
        animations.add(animation);
        void animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
      });
    }, { threshold: .05 }) : null;
    if (!preference.matches) document.querySelectorAll<HTMLElement>("[data-reveal], .section-heading h2, .career-item").forEach((target) => observer?.observe(target));
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`;
    };
    const finish = () => { animations.forEach((animation) => animation.cancel()); animations.clear(); };
    const preferenceChange = () => { if (preference.matches) { observer?.disconnect(); finish(); } };
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(update) : null;
    resizeObserver?.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    preference.addEventListener("change", preferenceChange);
    document.addEventListener("focusin", finish);
    update();
    return () => {
      observer?.disconnect();
      resizeObserver?.disconnect();
      finish();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("focusin", finish);
      preference.removeEventListener("change", preferenceChange);
    };
  }, [pathname]);

  return <div className="reading-progress" ref={progress} aria-hidden="true" />;
}
