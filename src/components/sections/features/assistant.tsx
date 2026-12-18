"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/icons";
import { GlowCard } from "@/components/ui/spotlight-card";
import { AiPromptBox, type BeamState } from "@/components/ui/ai-prompt-box";
import GeneratingOrb from "@/components/ui/generating-orb";
import { FeatureCopy } from "./feature-copy";
import { Photo } from "@/components/ui/photo";
import type { ImgKey } from "@/lib/images";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/*
 * AI content assistant, shown as a short self-playing "video": a prompt is typed into the
 * prompt box, the orb generates, and three idea cards fan out. Video controls pause, seek and
 * jump between chapters; typing your own topic pauses the demo and runs it on your idea.
 * Ideas come from templates in the browser. Nothing is sent anywhere.
 */

type Kind = "hooks" | "series" | "captions";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const TEMPLATES: Record<Kind, ((t: string) => string)[]> = {
  hooks: [
    (t) => `I tried ${t} every day for a month. Here's what changed.`,
    (t) => `The mistake almost everyone makes with ${t}`,
    (t) => `${cap(t)}, every step explained in 60 seconds`,
    (t) => `What nobody shows you about ${t}`,
    (t) => `Rate my ${t} setup, honestly`,
    (t) => `Three things I'd tell myself before starting ${t}`,
  ],
  series: [
    (t) => `${cap(t)} Fridays: one small experiment each week`,
    (t) => `Beginner to confident: a five-part ${t} series`,
    (t) => `Studio diaries: the messy middle of ${t}`,
    (t) => `Remaking my oldest work: the ${t} edition`,
    (t) => `Your questions, answered: ${t} from the comments`,
    (t) => `Behind the brief: ${t} for real projects`,
  ],
  captions: [
    (t) => `Saving this for the next time ${t} feels stuck.`,
    (t) => `Small progress is still progress. Today's ${t} session, unfiltered.`,
    (t) => `Which step surprised you most? Tell me your ${t} questions below.`,
    (t) => `No shortcuts, just a lot of ${t} and a little patience.`,
    (t) => `Part two of my ${t} process. Part three drops Friday.`,
    (t) => `If ${t} has been on your list, this is your sign to start.`,
  ],
};

const KINDS: { value: Kind; label: string }[] = [
  { value: "hooks", label: "Video hooks" },
  { value: "series", label: "Series ideas" },
  { value: "captions", label: "Captions" },
];
const KIND_LABEL: Record<Kind, string> = { hooks: "Video hook", series: "Series idea", captions: "Caption" };

const DEMOS: { topic: string; kind: Kind; imgs: ImgKey[] }[] = [
  { topic: "ink and watercolour process videos", kind: "hooks", imgs: ["inkCloud", "liquidMagenta", "inkMarble"] },
  { topic: "bedroom music production", kind: "series", imgs: ["dj", "studio", "micNeon"] },
  { topic: "cinematic short films", kind: "captions", imgs: ["projector", "cinemaSeats", "filmReels"] },
];
const PLACEHOLDERS = ["watercolour process videos...", "budget home cooking...", "film photography walks...", "a weekly design newsletter...", "behind-the-scenes studio vlogs..."];

// Timeline (ms)
const TYPE_END = 2600;
const SEND_END = 3000;
const GEN_END = 6300;
const TOTAL = 11500;
const CHAPTERS = [
  { label: "Prompt", at: 0 },
  { label: "Generating", at: SEND_END },
  { label: "Ideas", at: GEN_END },
];

// Card cover photos for topics typed by the visitor, picked by idea type.
const KIND_IMGS: Record<Kind, ImgKey[]> = {
  hooks: ["concert", "performer", "neonCorridor"],
  series: ["nebula", "galaxy", "orbit"],
  captions: ["tokyoDusk", "auroraSnow", "starLake"],
};
const imgsFor = (topic: string, kind: Kind) => DEMOS.find((d) => d.topic === topic)?.imgs ?? KIND_IMGS[kind];
const CARD_SIZES = "(min-width: 1024px) 230px, (min-width: 768px) 190px, 420px";
// Fan offsets per breakpoint: tablet cards are 200px wide, desktop cards 240px.
const FAN = [
  { x: -1, y: 18, r: -7 },
  { x: 0, y: -6, r: 0 },
  { x: 1, y: 18, r: 7 },
];

const fmt = (ms: number) => `0:${String(Math.floor(ms / 1000)).padStart(2, "0")}`;
const cleanTopic = (s: string) => s.trim().replace(/[.!?…]+$/, "").slice(0, 60).toLowerCase() || "your next project";

function ideasFor(topic: string, kind: Kind, round: number) {
  const list = TEMPLATES[kind];
  const start = (round * 3) % list.length;
  return [0, 1, 2].map((i) => list[(start + i) % list.length](topic));
}

function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => true,
  );
}

type Run = { topic: string; kind: Kind; round: number };

export function AssistantFeature() {
  const wide = useMedia("(min-width: 768px)");
  const large = useMedia("(min-width: 1024px)");
  const spread = large ? 262 : 214;
  const frameRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [rawT, setT] = useState(0);
  const reduce = usePrefersReducedMotion();
  const [touched, setTouched] = useState(false);
  // Reduced motion: show the finished frame until the visitor plays or seeks.
  const t = reduce && !touched ? TOTAL : rawT;
  const tRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState<"auto" | "user">("auto");
  const modeRef = useRef(mode);
  const [demo, setDemo] = useState(0);
  const [userText, setUserText] = useState("");
  const [userKind, setUserKind] = useState<Kind>("hooks");
  const [run, setRun] = useState<Run | null>(null);
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const userPaused = useRef(false);
  const inView = useRef(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const seek = useCallback((v: number) => {
    tRef.current = v;
    setT(v);
  }, []);

  // Playback clock.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      let nt = tRef.current + dt;
      if (nt >= TOTAL) {
        if (modeRef.current === "auto") {
          nt = 0;
          setDemo((d) => (d + 1) % DEMOS.length);
        } else {
          seek(TOTAL);
          setPlaying(false);
          return;
        }
      }
      seek(nt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, seek]);

  // Autoplay while on screen; reduced motion starts on the final frame instead.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
        if (modeRef.current !== "auto") return;
        if (e.isIntersecting && !userPaused.current) setPlaying(true);
        if (!e.isIntersecting) setPlaying(false);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const current: Run = mode === "user" && run ? run : { topic: DEMOS[demo].topic, kind: DEMOS[demo].kind, round: demo };
  const ideas = ideasFor(current.topic, current.kind, current.round);
  const covers = imgsFor(current.topic, current.kind);
  const phase = t < TYPE_END ? "typing" : t < SEND_END ? "sending" : t < GEN_END ? "generating" : "ideas";

  const demoText = DEMOS[demo].topic;
  const shownValue = mode === "auto" ? demoText.slice(0, Math.round(demoText.length * Math.min(1, t / (TYPE_END - 200)))) : userText;
  const shownKind = mode === "auto" ? DEMOS[demo].kind : userKind;
  const beam: BeamState = mode === "user" && !run ? "active" : phase === "ideas" ? "fading" : "active";

  const takeOver = () => {
    setTouched(true);
    if (mode === "auto") {
      setMode("user");
      setPlaying(false);
      setUserText("");
      setUserKind(DEMOS[demo].kind);
    }
  };
  const submit = () => {
    const topic = cleanTopic(userText);
    setRun((r) => ({ topic, kind: userKind, round: (r?.round ?? 0) + 1 }));
    seek(TYPE_END);
    setPlaying(true);
  };
  const togglePlay = () => {
    setTouched(true);
    if (playing) {
      userPaused.current = true;
      setPlaying(false);
      return;
    }
    userPaused.current = false;
    if (mode === "user" && !run) {
      setMode("auto");
      seek(0);
    } else if (tRef.current >= TOTAL || (reduce && !touched)) {
      seek(mode === "user" ? TYPE_END : 0);
    }
    setPlaying(true);
  };
  const onSeek = (v: number) => {
    setTouched(true);
    if (mode === "user" && !run) setMode("auto");
    seek(v);
  };

  return (
    <article id="feature-assistant" aria-labelledby="assistant-title" className="relative h-full">
      <GlowCard customSize className="h-full">
        <div className="relative overflow-clip rounded-[10px] px-4 py-14 sm:px-10 sm:py-20">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <FeatureCopy
              n="05"
              kicker="AI content assistant"
              title={
                <span id="assistant-title">
                  Stuck? <span className="grad-text">Start here.</span>
                </span>
              }
              body="Turn creative blocks into fresh ideas. Describe what you are working on and get hooks, series and captions in seconds."
            />
            <p className="label flex items-center gap-2 text-[11px] text-charcoal/55 lg:pb-2">
              <span aria-hidden="true" className="inline-block size-[6px] bg-[#a855f7] live-dot" />
              Try it: click the box and type your own topic
            </p>
          </div>

          {/* the "video" */}
          <div ref={frameRef} className="mx-auto mt-10 max-w-[1000px] overflow-hidden rounded-[14px] bg-[#07040c] shadow-[0_40px_90px_-40px_rgb(168_85_247/0.55)] ring-1 ring-[#a78bfa33]">
            <div className="flex items-center gap-3 border-b border-[#a78bfa1f] px-4 py-2.5">
              <span aria-hidden="true" className="flex gap-1.5">
                <i className="size-2.5 rounded-full bg-[#ffffff1f]" />
                <i className="size-2.5 rounded-full bg-[#ffffff1f]" />
                <i className="size-2.5 rounded-full bg-[#ffffff1f]" />
              </span>
              <span className="font-mono text-[12px] text-charcoal/60">creo-assistant.mp4</span>
              <span className="label ml-auto hidden text-[10px] text-charcoal/40 sm:inline">Sample · runs in your browser</span>
            </div>

            <div className="relative h-[700px] bg-[radial-gradient(#a78bfa1c_1px,transparent_1px)] bg-[size:16px_16px] md:h-auto md:aspect-[16/9]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_38%,rgb(124_58_237/0.18),transparent)]" />

              {/* upper area: hint → orb → idea cards */}
              <div className="absolute inset-x-0 top-0 bottom-[190px] grid place-items-center px-4 md:bottom-[178px]">
                {/* warm the card photos while the orb runs, so they are ready when the cards land */}
                {phase !== "ideas" && (
                  <div aria-hidden="true" className="pointer-events-none absolute size-px overflow-hidden opacity-0">
                    {covers.map((k) => (
                      <span key={k} className="relative block size-px">
                        <Photo name={k} sizes={CARD_SIZES} eager decorative />
                      </span>
                    ))}
                  </div>
                )}
                <AnimatePresence mode="wait">
                  {(phase === "typing" || phase === "sending") && (
                    <motion.div key="hint" className="text-center" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }}>
                      <p className="font-display text-[clamp(14px,2.2vw,24px)] uppercase leading-[1.4] text-charcoal/85">
                        What are you
                        <br />
                        <span className="grad-text">working on?</span>
                      </p>
                      <p className="mt-4 text-sm text-muted">Describe it below. CREO drafts three directions.</p>
                    </motion.div>
                  )}
                  {phase === "generating" && (
                    <motion.div key="orb" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.25, filter: "blur(8px)" }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                      <GeneratingOrb
                        renderer="css"
                        size={wide ? 210 : 160}
                        depth={1}
                        speed={2}
                        duration={2000}
                        stagger={100}
                        pop={1.15}
                        restOpacity={0.4}
                        textSize={1.2}
                        tracking={0}
                        text="Generating"
                        showText
                        highlightColor="#ffffff"
                        haloColor="#ad5fff"
                        coreColor="#471eec"
                        haloColorAlt="#d946ef"
                        coreColorAlt="#311e80"
                        textColor="#ffffff"
                        playback={playing ? "play" : "pause"}
                        label="Generating ideas"
                      />
                    </motion.div>
                  )}
                  {phase === "ideas" && (
                    <motion.ul
                      key={`ideas-${current.topic}-${current.kind}-${current.round}`}
                      aria-label={`${KIND_LABEL[current.kind]}s for ${current.topic}`}
                      aria-live={mode === "user" ? "polite" : "off"}
                      className={wide ? "relative h-full w-full" : "grid w-full max-w-[420px] gap-2"}
                      exit={{ opacity: 0 }}
                    >
                      {ideas.map((idea, i) => (
                        <motion.li
                          key={idea}
                          className={wide ? "absolute left-1/2 top-1/2 w-[200px] -translate-x-1/2 -translate-y-1/2 lg:w-[240px]" : "w-full"}
                          initial={{ opacity: 0, x: 0, y: 60, rotate: 0, scale: 0.7 }}
                          animate={wide ? { opacity: 1, x: FAN[i].x * spread, y: FAN[i].y, rotate: FAN[i].r, scale: 1 } : { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                          transition={{ type: "spring", stiffness: 170, damping: 19, delay: 0.1 + i * 0.14 }}
                          whileHover={wide ? { y: FAN[i].y - 12, rotate: FAN[i].r * 0.4, zIndex: 5 } : undefined}
                        >
                          <div className="rounded-[10px] bg-paper p-2 shadow-float ring-1 ring-[#a78bfa33]">
                            <div className="relative flex h-10 items-center justify-between overflow-hidden rounded-[7px] bg-[#1a1024] px-2.5 md:h-[86px] md:items-end md:py-2.5">
                              <Photo name={covers[i]} sizes={CARD_SIZES} eager decorative />
                              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(11_7_19/0.6),transparent_70%)]" />
                              <span className="relative label rounded-[5px] bg-[#0b0713cc] px-2 py-1 text-[10px] text-[#e9d5ff]">{KIND_LABEL[current.kind]}</span>
                              <span aria-hidden="true" className="relative grid size-7 place-items-center rounded-full bg-[#0b0713b3] text-[#e9d5ff] md:size-8">
                                <Icon name="sparkle" size={14} />
                              </span>
                            </div>
                            <p className="px-1.5 pb-1 pt-2 text-[13.5px] font-semibold leading-snug md:min-h-[78px] md:pt-3 md:text-[14px]">{idea}</p>
                            <div className="flex items-center justify-between px-1.5 pb-1">
                              <span className="font-mono text-[10px] text-muted">Idea 0{i + 1}</span>
                              <button
                                type="button"
                                aria-pressed={!!saved[idea]}
                                aria-label={saved[idea] ? "Remove from idea board" : "Save to idea board"}
                                onClick={() => setSaved((s) => ({ ...s, [idea]: !s[idea] }))}
                                className={`grid size-8 place-items-center rounded-[7px] transition ${saved[idea] ? "bg-grad text-white" : "bg-[#ffffff0d] text-charcoal/70 hover:bg-[#ffffff1a]"}`}
                              >
                                <Icon name="bookmark" size={14} />
                              </button>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {/* prompt box */}
              <div className="absolute inset-x-0 bottom-5 mx-auto w-[min(560px,calc(100%-2rem))]">
                <AiPromptBox
                  inputRef={inputRef}
                  value={shownValue}
                  onValueChange={(v) => {
                    takeOver();
                    setUserText(v);
                  }}
                  onSubmit={submit}
                  option={shownKind}
                  options={KINDS}
                  onOptionChange={(v) => {
                    takeOver();
                    setUserKind(v as Kind);
                  }}
                  optionLabel="Type of idea"
                  inputLabel="What are you working on?"
                  placeholderIdeas={PLACEHOLDERS}
                  animatePlaceholder={mode === "user"}
                  beam={beam}
                  paused={!playing && mode === "auto"}
                  pressed={mode === "auto" && phase === "sending"}
                  onFocus={takeOver}
                />
              </div>
            </div>

            {/* player controls */}
            <div className="flex items-center gap-3 border-t border-[#a78bfa1f] px-3 py-2.5 sm:gap-4 sm:px-4">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause demo" : "Play demo"}
                className="notch grid size-9 shrink-0 place-items-center bg-grad text-white transition hover:brightness-110"
              >
                {playing ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
                  </svg>
                ) : (
                  <Icon name="play" size={14} />
                )}
              </button>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="relative h-1.5">
                  <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[#ffffff14]" />
                  <div aria-hidden="true" className="absolute inset-y-0 left-0 rounded-full bg-grad" style={{ width: `${(t / TOTAL) * 100}%` }} />
                  {CHAPTERS.slice(1).map((c) => (
                    <span key={c.label} aria-hidden="true" className="absolute top-1/2 h-3 w-[2px] -translate-y-1/2 bg-[#07040c]" style={{ left: `${(c.at / TOTAL) * 100}%` }} />
                  ))}
                  <input
                    type="range"
                    min={0}
                    max={TOTAL}
                    step={50}
                    value={Math.round(t)}
                    onChange={(e) => onSeek(Number(e.target.value))}
                    aria-label="Seek demo"
                    aria-valuetext={`${fmt(t)} of ${fmt(TOTAL)}`}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </div>
                <div className="flex gap-3">
                  {CHAPTERS.map((c, i) => {
                    const on = t >= c.at && (i === CHAPTERS.length - 1 || t < CHAPTERS[i + 1].at);
                    return (
                      <button
                        key={c.label}
                        type="button"
                        onClick={() => onSeek(c.at)}
                        className={`label text-[10px] transition-colors ${on ? "text-[#d8b4fe]" : "text-charcoal/40 hover:text-charcoal/70"}`}
                      >
                        {c.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <span className="hidden shrink-0 font-mono text-[12px] tabular-nums text-charcoal/60 sm:inline">
                {fmt(t)} / {fmt(TOTAL)}
              </span>
            </div>
          </div>
          <p className="mx-auto mt-4 max-w-[1000px] text-xs text-muted">Preview: these ideas come from templates running in your browser. Nothing is sent anywhere.</p>
        </div>
      </GlowCard>
    </article>
  );
}
