"use client";

import { useState } from "react";
import { GalleryLightbox, GalleryThumb, type GalleryImage } from "./PortfolioGallery";
import type { CmsWork, WorkCategory } from "@/content/schema";

type WorkGroup = { id: string; title: string; category: string; images: GalleryImage[] };
const representativeIds = [
  "ocean-content-thumbnail", "traffic-safety-thumbnail", "editor-pick-dochi-caption",
  "golf-swing-caption", "product-box-artwork", "recycle-bin", "safe-tv-event-open", "standards-event",
];
const toImage = (work: CmsWork): GalleryImage => ({
  src: work.src, alt: work.alt, caption: work.title, ratio: work.ratio, tone: work.tone,
});
function groupWorks(works: CmsWork[]): WorkGroup[] {
  const detail = works.filter((work) => work.id.startsWith("recycle-bin-detail-") || work.id === "rawon-recycle-bin-detail");
  const result = works.filter((work) => !detail.includes(work)).map((work) => ({
    id: work.id, title: work.title, category: work.category, images: [toImage(work)],
  }));
  if (detail.length) {
    const cover = detail.find((item) => item.id === "rawon-recycle-bin-detail");
    const pages = detail.filter((item) => item !== cover).sort((a, b) => a.id.localeCompare(b.id));
    result.push({ id: "recycle-bin", title: "분리수거함 상세페이지", category: detail[0].category, images: [...(cover ? [cover] : []), ...pages].map(toImage) });
  }
  return result;
}

export function PortfolioWorks({ works, categories }: { works: CmsWork[]; categories: WorkCategory[] }) {
  const [category, setCategory] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const [gallery, setGallery] = useState<WorkGroup | null>(null);
  const visibleCategories = categories.filter((item) => item.visible && works.some((work) => work.published && work.category === item.label));
  const groups = groupWorks(works.filter((work) => work.published && visibleCategories.some((item) => item.label === work.category)));
  const selected = groups.filter((group) => category === "all" || group.category === category);
  // Representatives first, then retain the original order of the remaining published works.
  const ordered = [...selected].sort((a, b) => {
    const rank = (id: string) => representativeIds.includes(id) ? representativeIds.indexOf(id) : representativeIds.length;
    return rank(a.id) - rank(b.id);
  });
  const shown = expanded ? ordered : ordered.slice(0, 8);
  const choose = (value: string) => { setCategory(value); setExpanded(false); };

  return (
    <div className="portfolio-works">
      <div className="portfolio-work-filters" role="group" aria-label="작업 카테고리">
        <button type="button" aria-pressed={category === "all"} onClick={() => choose("all")}>전체</button>
        {visibleCategories.map((item) => <button type="button" key={item.id} aria-pressed={category === item.label} onClick={() => choose(item.label)}>{item.label}</button>)}
      </div>
      <div className="portfolio-work-grid" id="portfolio-work-grid">
        {shown.map((group) => <article className="portfolio-work" key={group.id}>
          <GalleryThumb image={group.images[0]} className="portfolio-work-image" sizes="(max-width: 767px) 90vw, 32vw" onOpen={() => setGallery(group)} />
          <div className="portfolio-work-caption"><p>{group.category}</p><h3>{group.title}</h3>{group.images.length > 1 && <button type="button" onClick={() => setGallery(group)} className="portfolio-work-count">이미지 {group.images.length}장 ↗</button>}</div>
        </article>)}
      </div>
      {ordered.length > 8 && <button type="button" className="portfolio-expand" aria-expanded={expanded} aria-controls="portfolio-work-grid" onClick={() => setExpanded(!expanded)}>{expanded ? "접기 −" : `전체 보기 (${ordered.length}) +`}</button>}
      {gallery && <GalleryLightbox images={gallery.images} title={gallery.title} onClose={() => setGallery(null)} />}
    </div>
  );
}
