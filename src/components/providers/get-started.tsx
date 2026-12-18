"use client";

import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { PRICING, type PlanId } from "@/lib/content";
import { Icon } from "@/components/ui/icons";
import { useSmoothScroll } from "./smooth-scroll";

type Intent = "start" | "signin";
type Ctx = { open: (opts?: { intent?: Intent; plan?: PlanId }) => void };

const GetStartedContext = createContext<Ctx | null>(null);

export function useGetStarted() {
  const ctx = useContext(GetStartedContext);
  if (!ctx) throw new Error("useGetStarted must be used inside <GetStartedProvider>");
  return ctx;
}

const CREATOR_TYPES = ["Video creator", "Illustrator or designer", "Writer or newsletter", "Podcaster", "Photographer", "Educator", "Creative team"];

/**
 * One dialog for every "Get started" style action. CREO is a product preview
 * with no backend, so the dialog says so plainly: nothing is sent anywhere.
 */
export function GetStartedProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [intent, setIntent] = useState<Intent>("start");
  const [plan, setPlan] = useState<PlanId>("free");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const scroll = useSmoothScroll();
  const ids = useId();

  const open = useCallback<Ctx["open"]>(
    (opts) => {
      setIntent(opts?.intent ?? "start");
      setPlan(opts?.plan ?? "free");
      setDone(false);
      setError("");
      dialogRef.current?.showModal();
      scroll.stop();
    },
    [scroll],
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => scroll.start();
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, [scroll]);

  const close = () => dialogRef.current?.close();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter an email address like name@example.com.");
      return;
    }
    setError("");
    setDone(true);
  };

  const planName = PRICING.find((p) => p.id === plan)?.name ?? "Free";

  return (
    <GetStartedContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby={`${ids}-title`}
        className="m-auto w-[min(520px,calc(100%-32px))] overflow-visible rounded-[10px] bg-paper p-0 text-charcoal shadow-float backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        <div className="relative px-7 pb-7 pt-14 sm:px-9">
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-cream transition hover:bg-cream-2"
            aria-label="Close"
          >
            <Icon name="close" />
          </button>

          <AnimatePresence mode="wait" initial={false}>
            {done ? (
              <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center" role="status">
                <h2 id={`${ids}-title`} className="font-display text-2xl leading-none tracking-display">
                  You&apos;re on the list.
                </h2>
                <p className="mx-auto mt-4 max-w-sm text-muted">
                  Thanks for your interest in CREO {planName}. This page is a product preview, so your details were not sent or stored anywhere.
                </p>
                <button type="button" onClick={close} className="notch mt-6 h-12 bg-grad px-6 font-mono font-bold text-white">
                  Back to CREO
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} noValidate>
                <h2 id={`${ids}-title`} className="text-center font-display text-2xl leading-none tracking-display">
                  {intent === "signin" ? "Accounts open at launch." : "Get early access."}
                </h2>
                <p className="mx-auto mt-3 max-w-sm text-center text-muted">
                  {intent === "signin"
                    ? "There is nothing to sign in to yet. Join the early access list and we'll save you a seat."
                    : "Tell us a little about what you make. This preview has no backend, so nothing you enter is sent."}
                </p>

                <div className="mt-6 grid gap-4">
                  <label className="grid gap-1.5">
                    <span className="text-sm font-semibold">Email</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? `${ids}-err` : undefined}
                      placeholder="you@example.com"
                      className="h-12 rounded-lg border-2 border-line bg-cream px-4 outline-none transition focus:border-charcoal"
                    />
                  </label>
                  {error && (
                    <p id={`${ids}-err`} className="-mt-2 text-sm font-medium text-coral-deep">
                      {error}
                    </p>
                  )}
                  <label className="grid gap-1.5">
                    <span className="text-sm font-semibold">What do you create?</span>
                    <select name="type" className="h-12 rounded-lg border-2 border-line bg-cream px-4 outline-none transition focus:border-charcoal">
                      {CREATOR_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </label>
                  <fieldset>
                    <legend className="mb-1.5 text-sm font-semibold">Plan</legend>
                    <div className="grid grid-cols-3 gap-2">
                      {PRICING.map((p) => (
                        <label
                          key={p.id}
                          className="relative flex h-11 items-center justify-center rounded-lg border-2 border-line text-sm font-semibold transition has-[:checked]:border-[#a855f7] has-[:checked]:bg-[#2a1745] has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-lavender-deep"
                        >
                          <input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => setPlan(p.id)} className="sr-only" />
                          {p.name}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
                <button type="submit" className="notch mt-6 flex w-full items-center justify-center gap-2 bg-grad py-3.5 font-mono font-bold text-white transition hover:brightness-110">
                  Join early access <Icon name="arrowRight" size={16} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </dialog>
    </GetStartedContext.Provider>
  );
}
