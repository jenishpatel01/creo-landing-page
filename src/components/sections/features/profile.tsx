"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Icon } from "@/components/ui/icons";
import { PlatformBadge } from "@/components/ui/platform-badge";
import { FeatureCopy } from "./feature-copy";
import { Photo } from "@/components/ui/photo";
import type { ImgKey } from "@/lib/images";

import { GlowCard } from "@/components/ui/spotlight-card";
const WORKS: ImgKey[] = ["liquidMagenta", "fluidStripes", "inkCloud", "ribbon3d", "fluid3d", "inkMarble"];

export function ProfileFeature() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const chipY = useTransform(scrollYProgress, [0, 1], [140, -140]);

  return (
    <article ref={ref} id="feature-profile" aria-labelledby="profile-title" className="relative h-full">
      <GlowCard customSize className="h-full">
      <div className="relative overflow-clip rounded-[10px] px-5 py-14 sm:px-12 sm:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <FeatureCopy
          n="06"
          kicker="Creator profile"
          title={<span id="profile-title">Show the world<br /><span className="grad-text">what you make.</span></span>}
          body="Present your work, identity and creative journey in one beautiful place."
          points={["Custom link", "Featured work", "Open for collabs"]}
        />

        <div className="relative mx-auto w-full max-w-[460px]" role="img" aria-label="Preview of a public creator profile page">
          <motion.div style={{ y: chipY }} className="absolute -left-6 top-10 z-20 hidden sm:block" aria-hidden="true">
            <span className="flex items-center gap-2 rounded-lg bg-butter px-3 py-2 text-sm font-semibold shadow-float">
              <Icon name="link" size={15} /> creo.page/studiosol
            </span>
          </motion.div>
          <motion.div style={{ y: cardY }} className="overflow-hidden rounded-[12px] bg-cream shadow-float ring-1 ring-charcoal/8">
            <div className="relative h-32 overflow-hidden bg-charcoal/20">
              <Photo name="violetWave" sizes="460px" decorative />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_40%,rgb(11_7_19/0.45))]" />
              <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-xl bg-paper/90 px-2.5 py-1 text-xs font-bold">
                <span className="size-2 rounded-full bg-mint-deep" /> Open for collabs
              </span>
            </div>
            <div className="px-5 pb-5">
              <div className="-mt-12 flex items-end justify-between">
                <span className="relative z-10 grid size-24 place-items-center rounded-[12px] bg-paper p-1.5 shadow-clay">
                  <span className="relative block size-full overflow-hidden rounded-[8px]">
                    <Photo name="portraitSol" sizes="96px" decorative />
                  </span>
                </span>
                <span className="mb-1 flex gap-1.5">
                  {(["IG", "YT", "NL"] as const).map((p) => (
                    <PlatformBadge key={p} short={p} size={26} />
                  ))}
                </span>
              </div>
              <p className="mt-3 font-display-wide text-2xl leading-none tracking-tightish">Studio Sol</p>
              <p className="mt-1 text-sm text-muted">Illustration, ink and slow process videos. Lisbon.</p>
              <div className="mt-4 grid grid-cols-3 gap-1.5">
                {WORKS.map((w, i) => (
                  <motion.span
                    key={w}
                    className="relative aspect-square overflow-hidden rounded-xl bg-charcoal/20"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.2 + i * 0.06 }}
                  >
                    <Photo name={w} sizes="140px" decorative className="transition-transform duration-500 hover:scale-110" />
                  </motion.span>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                <span className="flex-1 rounded-xl bg-grad py-2.5 text-center text-sm font-semibold text-white">Work with me</span>
                <span className="rounded-xl bg-paper px-4 py-2.5 text-sm font-semibold ring-1 ring-charcoal/10">Media kit</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
      </GlowCard>
    </article>
  );
}
