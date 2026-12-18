import { USE_CASES } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import { Icon } from "@/components/ui/icons";
import { GlowCard } from "@/components/ui/spotlight-card";
import { StepReveal, Tilt } from "@/components/ui/motion-bits";
import { Photo } from "@/components/ui/photo";

export function UseCases() {
  return (
    <section id="use-cases" aria-labelledby="use-cases-title" className="border-t border-[#a78bfa26] py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionTag n="06" className="justify-center text-charcoal/70">
            Use cases
          </SectionTag>
          <h2 id="use-cases-title" className="mt-6 font-display text-[clamp(23px,4.2vw,53px)] uppercase leading-[1.35] tracking-display">
            Built for every
            <br />
            <StepReveal className="grad-text" delay={0.2} steps={14}>
              kind of creator.
            </StepReveal>
          </h2>
          <p className="mx-auto mt-6 max-w-[520px] text-[1.05rem] leading-relaxed text-muted">Whatever you make, the rhythm is the same: ideas in, work out, lessons back. CREO shapes itself around your medium.</p>
        </Reveal>

        <RevealGroup as="ul" stagger={0.12} className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((u) => (
            <RevealItem as="li" key={u.title} className="h-full">
              <Tilt className="h-full">
                <GlowCard customSize className="group flex h-full flex-col p-4 pb-7">
                  <div className="relative h-44 overflow-hidden rounded-[8px] bg-charcoal/20">
                    <Photo name={u.img} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" decorative className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105" />
                    <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(3_3_3/0.75),rgb(3_3_3/0.05)_60%)]" />
                  </div>
                  <div className="flex flex-1 flex-col px-3">
                  <span className="relative -mt-7 grid size-12 place-items-center rounded-[8px] bg-grad text-white transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-1 group-hover:rotate-[-6deg] group-hover:scale-110">
                    <Icon name={u.icon} size={22} />
                    {/* pixel sparks on hover */}
                    <span aria-hidden="true" className="absolute -right-1.5 -top-1.5 size-[5px] scale-0 bg-[#f0abfc] transition-transform delay-75 duration-300 group-hover:scale-100" />
                    <span aria-hidden="true" className="absolute -left-2 top-1 size-[4px] scale-0 bg-[#e9d5ff] transition-transform delay-150 duration-300 group-hover:scale-100" />
                    <span aria-hidden="true" className="absolute -bottom-1.5 right-1 size-[3px] scale-0 bg-[#c084fc] transition-transform delay-200 duration-300 group-hover:scale-100" />
                  </span>
                  <h3 className="mt-6 font-display text-[17px] uppercase leading-[1.4] tracking-display">{u.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{u.line}</p>
                  <div className="relative mt-6 pt-5">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-50 bg-[#a78bfa33] transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-x-100 group-hover:bg-[#a855f799]" />
                  <RevealGroup as="ul" stagger={0.1} amount={0.6} className="grid gap-2.5 text-[0.95rem]">
                    {u.uses.map((x) => (
                      <RevealItem as="li" key={x} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-[0.55em] inline-block size-[5px] shrink-0 bg-[#a855f7] transition-transform duration-300 group-hover:rotate-45" />
                        {x}
                      </RevealItem>
                    ))}
                  </RevealGroup>
                  </div>
                  </div>
                </GlowCard>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
