import { FOOTER_COLUMNS, PLATFORMS } from "@/lib/content";
import { Logo } from "@/components/brand/logo";
import { Icon } from "@/components/ui/icons";
import { FooterWordmark } from "./footer-wordmark";

const SOCIAL = PLATFORMS.filter((p) => p.short !== "NL");

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden">
      {/* glowing top edge */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(168_85_247/0.8),rgb(240_171_252/0.8),rgb(168_85_247/0.8),transparent)]" />
      <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-[260px] w-[min(900px,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(124_58_237/0.35),transparent)] blur-2xl" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-[radial-gradient(60%_100%_at_50%_100%,rgb(88_28_135/0.35),transparent)]" />

      <div className="mx-auto max-w-[1240px] px-5 pb-8 pt-20 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_2fr]">
          <div>
            <a href="#top" className="inline-block rounded-xl" aria-label="CREO, back to top">
              <Logo />
            </a>
            <p className="mt-6 max-w-sm leading-relaxed text-charcoal/65">
              CREO is a creator workspace for planning content, organizing creative files, managing brand partnerships and understanding what works.
            </p>

            <p className="label mt-9 text-[10px] text-charcoal/45">Follow along · launching soon</p>
            <ul className="mt-4 flex gap-2.5" aria-label="Social profiles, coming soon">
              {SOCIAL.map((s) => (
                <li key={s.short} className="group relative">
                  <span
                    className="grid size-11 place-items-center rounded-full bg-[#ffffff08] font-mono text-[12px] font-bold text-charcoal/70 ring-1 ring-[#a78bfa33] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#a855f726] group-hover:text-white group-hover:ring-[#a855f7]"
                    aria-label={`${s.name}, coming soon`}
                    role="img"
                  >
                    {s.short}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-[#1a1024] px-2 py-1 font-mono text-[10px] text-[#e9d5ff] opacity-0 ring-1 ring-[#a855f759] transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {s.name} · soon
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="label flex items-center gap-2 text-[11px] text-charcoal/50">
                  <span aria-hidden="true" className="size-[5px] bg-[#a855f7]" />
                  {col.title}
                </p>
                <ul className="mt-5 grid gap-3">
                  {col.links.map((l) =>
                    "href" in l ? (
                      <li key={l.label}>
                        <a href={l.href} className="group inline-flex items-center gap-1.5 rounded text-charcoal/80 transition-colors hover:text-white">
                          <span className="bg-[linear-gradient(#c084fc,#c084fc)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">{l.label}</span>
                          <span className="-translate-x-1 text-[#c084fc] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                            <Icon name="arrowUpRight" size={13} />
                          </span>
                        </a>
                      </li>
                    ) : (
                      <li key={l.label} className="flex items-center gap-2 text-charcoal/40">
                        {l.label}
                        <span className="rounded-full bg-[#a855f71a] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#c4b5fd]/80 ring-1 ring-[#a855f733]">Soon</span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <FooterWordmark />

        <div className="mt-12 flex flex-col gap-5 border-t border-[#a78bfa1f] pt-7 text-sm text-charcoal/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CREO. A product concept.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Legal">
            {["Privacy", "Terms", "Cookies"].map((l) => (
              <li key={l}>
                {l} <span className="text-charcoal/30">(soon)</span>
              </li>
            ))}
          </ul>
          <a
            href="#top"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-[#ffffff08] py-2 pl-4 pr-2 font-mono text-[12px] font-bold text-charcoal/80 ring-1 ring-[#a78bfa33] transition-colors hover:text-white hover:ring-[#a855f7]"
          >
            Back to top
            <span className="grid size-7 place-items-center rounded-full bg-grad text-white transition-transform duration-300 group-hover:-translate-y-0.5">
              <Icon name="arrowRight" size={13} className="-rotate-90" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
