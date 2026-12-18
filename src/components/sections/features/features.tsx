import { Reveal } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import { PlannerFeature } from "./planner";
import { LibraryFeature } from "./library";
import { AnalyticsFeature } from "./analytics";
import { CollabsFeature } from "./collabs";
import { AssistantFeature } from "./assistant";
import { ProfileFeature } from "./profile";

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-3 sm:px-8">
        <Reveal className="mx-auto max-w-3xl px-2 text-center">
          <SectionTag n="03" tone="butter" className="justify-center text-charcoal/70">
            Features
          </SectionTag>
          <h2 id="features-title" className="mt-6 font-display text-[clamp(23px,4.2vw,53px)] uppercase leading-[1.35] tracking-display">
            Six tools.
            <br />
            One creative rhythm.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:gap-5">
          <PlannerFeature />
          <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1.25fr_1fr]">
            <LibraryFeature />
            <AnalyticsFeature />
          </div>
          <CollabsFeature />
          <AssistantFeature />
          <ProfileFeature />
        </div>
      </div>
    </section>
  );
}
