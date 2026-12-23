"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const slides = [
  { title: "LIVBEE", caption: "웹·모바일 화면 설계", src: "/images/livbee/cover-web.jpg" },
  { title: "셀러차트", caption: "대시보드 · 웹 UI 검수", src: "/images/project-captures/sellernote-dashboard.png" },
  { title: "조립 설명서", caption: "제품 도해 · 편집 디자인", src: "/images/selected-works/laundry-basket-assembly-manual.jpg" },
];

export function WorkCover() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const cover = useRef<HTMLElement>(null);
  const touch = useRef<[number, number] | null>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => setPlaying(!motion.matches);
    preference();
    motion.addEventListener("change", preference);
    return () => motion.removeEventListener("change", preference);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && (cover.current?.getBoundingClientRect().bottom ?? 0) > 120)
        setIndex(i => (i + 1) % slides.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [playing]);
  function move(step: number) {
    setPlaying(false);
    setIndex(i => (i + step + slides.length) % slides.length);
  }
  const current = slides[index];
  return (
    <>
    <section className="work-cover page-shell" ref={cover} aria-labelledby="hero-title">
      <div className="cover-type">
        <h1 id="hero-title"><span><b>TAEWOONG’S</b></span>{" "}<span><b>PORTFOLIO.</b></span></h1>
        <p><b>이태웅 <span>서비스 기획 · UI/UX · 콘텐츠 디자인</span></b></p>
      </div>
      <div className="cover-reel" role="group" aria-label="대표 작업 미리보기">
        <div className="reel-stage" data-playing={playing} onTouchStart={e => {
          const t = e.touches[0];
          touch.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
        }} onTouchEnd={e => {
          if (!touch.current) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - touch.current[0];
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(t.clientY - touch.current[1])) move(dx < 0 ? 1 : -1);
          touch.current = null;
        }}>
          {slides.map((slide, i) => <div key={slide.src} className="reel-scene" aria-hidden={i !== index} data-active={i === index}>
            <div className={["reel-desktop", "reel-dashboard", "reel-sheet"][i]}>
              <Image src={slide.src} alt={slide.title + " " + slide.caption} fill unoptimized loading="eager" />
              {i === 0 && <Image className="reel-detail" src="/images/livbee/cover-web-detail.jpg" alt="" fill unoptimized loading="eager" />}
            </div>
            {i === 2 && <div className="reel-sheet"><Image src="/images/selected-works/cleaning-tool-assembly-manual.jpg" alt="청소 도구 조립 설명서" fill unoptimized loading="eager" /></div>}
            {i === 0 && <div className="reel-phone">
              <Image src="/images/livbee/cover-phone.jpg" alt="LIVBEE 모바일 홈" fill unoptimized loading="eager" />
              <Image className="reel-detail" src="/images/livbee/cover-phone-detail.jpg" alt="" fill unoptimized loading="eager" />
            </div>}
          </div>)}
        </div>
        <div className="reel-track" aria-hidden="true">{slides.map((s,i) => <i key={s.title} data-active={index === i} />)}</div>
        <div className="reel-controls">
          <p aria-live={playing ? "off" : "polite"}><strong>{current.title}</strong> {current.caption}</p>
          <button type="button" aria-label="이전 작업" onClick={() => move(-1)}>←</button>
          <button type="button" className="play-toggle" aria-label={playing ? "자동 전환 정지" : "자동 전환 시작"} onClick={() => setPlaying(!playing)}>{playing ? "Ⅱ" : "▶"}</button>
          <button type="button" aria-label="다음 작업" onClick={() => move(1)}>→</button>
        </div>
      </div>
    </section>
    <div className="studio-ticker" aria-hidden="true">
      <div>{[0,1,2,3,4,5].map(n => <span key={n}>PRODUCT PLANNING — UI/UX DESIGN — CONTENT — COMMERCE — QA</span>)}</div>
    </div>
    </>
  );
}
