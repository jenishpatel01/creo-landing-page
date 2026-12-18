"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { Icon, type IconName } from "@/components/ui/icons";
import { FeatureCopy } from "./feature-copy";
import { Photo } from "@/components/ui/photo";
import type { ImgKey } from "@/lib/images";

import { GlowCard } from "@/components/ui/spotlight-card";
const MEDIA: { name: string; meta: string; icon: IconName; img: ImgKey; fan: { x: number; y: number; r: number } }[] = [
  { name: "moodboard-spring.png", meta: "Image · 4.2 MB", icon: "image", img: "ribbon3d", fan: { x: -118, y: 28, r: -14 } },
  { name: "ink-timelapse.mp4", meta: "Video · 0:42", icon: "film", img: "inkCloud", fan: { x: -40, y: -8, r: -5 } },
  { name: "thumbnail-set.fig", meta: "Design · 6 frames", icon: "layers", img: "fluid3d", fan: { x: 40, y: -8, r: 5 } },
  { name: "brand-brief.pdf", meta: "Doc · Nova Paints", icon: "file", img: "violetWave", fan: { x: 118, y: 28, r: 14 } },
];

const TAGS = [
  { t: "#spring-series", c: "bg-butter", x: "8%", y: "6%" },
  { t: ".mp4", c: "bg-coral", x: "80%", y: "10%" },
  { t: "References", c: "bg-mint", x: "4%", y: "78%" },
  { t: "Brand kit", c: "bg-paper", x: "72%", y: "82%" },
];

export function LibraryFeature() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const { gsap } = getGsap();
    const cards = stage.querySelectorAll<HTMLElement>("[data-card]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const scale = () => Math.min(1, stage.clientWidth / 560);
      cards.forEach((card, i) => {
        const f = MEDIA[i].fan;
        const to = () => ({ xPercent: -50, yPercent: -50, x: f.x * 1.6 * scale(), y: f.y * 1.4 * scale(), rotation: f.r });
        if (reduce) {
          gsap.set(card, to());
          return;
        }
        gsap.fromTo(
          card,
          { xPercent: -50, yPercent: -50, x: 0, y: 30, rotation: (i - 1.5) * 2 },
          {
            ...to(),
            ease: "none",
            scrollTrigger: { trigger: stage, start: "top 85%", end: "center 45%", scrub: 0.6, invalidateOnRefresh: true },
          },
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-tag]", stage).forEach((tag, i) => {
        if (reduce) return;
        gsap.fromTo(tag, { y: 40 + i * 10 }, { y: -30 - i * 12, ease: "none", scrollTrigger: { trigger: stage, start: "top bottom", end: "bottom top", scrub: true } });
      });
    }, stage);
    return () => ctx.revert();
  }, []);

  return (
    <article id="feature-library" aria-labelledby="library-title" className="relative h-full">
      <GlowCard customSize className="h-full">
      <div className="relative flex h-full flex-col overflow-clip rounded-[10px] px-5 py-14 sm:px-10 sm:py-16">
      <FeatureCopy
        n="02"
        kicker="Creative library"
        title={<span id="library-title">Every file,<br />right where you left it.</span>}
        body="Keep your visuals, videos, references and creative assets organized."
        points={["Tags & collections", "Brand kits", "Linked to posts"]}
      />
      <div ref={stageRef} className="relative mt-10 h-[330px] sm:h-[380px]" role="img" aria-label="Media files fan out from a stack as you scroll">
        {TAGS.map((t) => (
          <span key={t.t} data-tag className={`absolute z-20 whitespace-nowrap rounded-xl px-3 py-1.5 text-sm font-semibold shadow-clay ${t.c}`} style={{ left: t.x, top: t.y }}>
            {t.t}
          </span>
        ))}
        {MEDIA.map((m) => (
          <div key={m.name} data-card className="absolute left-1/2 top-1/2 w-[46%] max-w-[210px] rounded-[8px] bg-paper p-2 shadow-float will-change-transform">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Photo name={m.img} sizes="220px" decorative />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(11_7_19/0.55),transparent_45%)]" />
              {m.icon === "film" ? (
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-12 place-items-center rounded-full bg-[#0b0713b3] text-white backdrop-blur-sm">
                    <Icon name="play" size={18} />
                  </span>
                </span>
              ) : (
                <span className="absolute left-2 top-2 grid size-8 place-items-center rounded-full bg-[#0b0713b3] text-[#e9d5ff] backdrop-blur-sm">
                  <Icon name={m.icon} size={15} />
                </span>
              )}
              {m.icon === "film" && <span className="absolute bottom-2 right-2 rounded-[4px] bg-[#0b0713cc] px-1.5 py-0.5 font-mono text-[10px] text-white">0:42</span>}
            </div>
            <p className="mt-2 truncate px-1 text-[13px] font-semibold">{m.name}</p>
            <p className="px-1 pb-1 font-mono text-[10px] text-muted">{m.meta}</p>
          </div>
        ))}
      </div>
    </div>
      </GlowCard>
    </article>
  );
}
