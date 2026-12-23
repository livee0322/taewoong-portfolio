"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function RevealObserver() {
  const pathname = usePathname();
  const line = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bar = line.current!;
    const pill = cursor.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover:hover) and (pointer:fine)");
    const targets = document.querySelectorAll<HTMLElement>(".folio-home .project-card-media");
    let observer: IntersectionObserver | undefined;
    const reveal = (node: Element) => {
      node.classList.remove("curtain-ready");
      observer?.unobserve(node);
    };
    const hide = () => { pill.hidden = true; };
    const setup = () => {
      hide();
      observer?.disconnect();
      targets.forEach(reveal);
      if (reduce.matches || !window.IntersectionObserver) return;
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
      }, { rootMargin: "0px 0px -4% 0px" });
      targets.forEach(node => {
        if (node.getBoundingClientRect().top >= innerHeight) {
          node.classList.add("curtain-ready");
          observer!.observe(node);
        }
      });
    };
    const move = (event: PointerEvent) => {
      if (!fine.matches || reduce.matches || event.pointerType !== "mouse" ||
          !(event.target instanceof Element) || !event.target.closest(".folio-home .media-zoom-trigger")) return hide();
      pill.style.transform = `translate3d(${Math.min(event.clientX + 13, innerWidth - 88)}px,${Math.min(event.clientY + 12, innerHeight - 42)}px,0)`;
      pill.hidden = false;
    };
    const update = () => {
      hide();
      const range = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0})`;
    };
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    setup();
    update();
    const events = new AbortController();
    const opts = { signal: events.signal, passive:true };
    window.addEventListener("scroll", update, opts);
    window.addEventListener("resize", update, opts);
    window.addEventListener("blur", hide, opts);
    document.addEventListener("pointermove", move, opts);
    document.addEventListener("pointerleave", hide, opts);
    document.addEventListener("pointerdown", hide, opts);
    reduce.addEventListener("change", setup, opts);
    fine.addEventListener("change", hide, opts);
    return () => {
      events.abort();
      resize.disconnect();
      observer?.disconnect();
      targets.forEach(reveal);
    };
  }, [pathname]);
  return <><div className="reading-progress" ref={line} aria-hidden="true" /><div className="view-pill" ref={cursor} hidden aria-hidden="true">VIEW ↗</div></>;
}
