"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { TeamProfile } from "@/lib/leadership";
import SpotlightPortrait from "./SpotlightPortrait";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const pad = (n: number) => String(n).padStart(2, "0");

export default function SpotlightCarousel({ people }: { people: TeamProfile[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const n = people.length;
  const person = people[active];

  const startX = useRef<number | null>(null);
  const swipedAt = useRef(0);

  const go = useCallback(
    (dir: number) => setActive((current) => (current + dir + n) % n),
    [n]
  );

  // With three profiles, the active card sits at slot 0 and the others at -1 / +1.
  const slotFor = (i: number) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return Math.max(-1, Math.min(1, d));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(n - 1);
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) >= 44) {
      swipedAt.current = Date.now();
      go(dx < 0 ? 1 : -1);
    }
  };

  const onPointerCancel = () => {
    startX.current = null;
  };

  const select = (i: number) => {
    // Ignore the synthetic click that follows a swipe.
    if (Date.now() - swipedAt.current < 400) return;
    setActive(i);
  };

  return (
    <div
      className="spotlight"
      role="region"
      aria-roledescription="carousel"
      aria-label="AcademIQ leadership spotlight"
      onKeyDown={onKeyDown}
    >
      <p className="sr-only">
        Use the left and right arrow keys, the previous and next buttons, or swipe to move between profiles.
      </p>

      <div
        className="spotlight-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        {people.map((p, i) => {
          const slot = slotFor(i);
          const isActive = slot === 0;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => select(i)}
              aria-pressed={isActive}
              className={`spotlight-card${isActive ? " is-active" : ""}`}
              style={{ "--slot": slot } as React.CSSProperties}
            >
              <span aria-hidden className="block h-full w-full">
                <SpotlightPortrait p={p} priority={i === 0} />
              </span>
              <span className="spotlight-caption">
                <span className="block text-[11px] font-bold uppercase tracking-[0.22em] text-white/65">
                  {pad(i + 1)} / {pad(n)}
                </span>
                <span className="mt-2 block font-display text-[clamp(1.55rem,2.4vw,2.5rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
                  {p.name}
                </span>
                <span className="mt-1.5 block text-[13px] font-medium text-white/75">
                  {p.role}
                  {p.area ? ` — ${p.area}` : ""}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4 md:mt-8 md:gap-5">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous leader"
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors duration-micro hover:border-ink/30 hover:bg-ivory"
        >
          <Chevron direction="left" />
        </button>

        <div className="flex items-center" role="group" aria-label="Choose a profile">
          {people.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${p.name}`}
              aria-current={i === active ? "true" : undefined}
              className="grid h-11 w-11 place-items-center rounded-full transition-colors duration-micro hover:bg-ivory"
            >
              <span
                aria-hidden
                className={`block h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-7 bg-brand-deep" : "w-2 bg-ink/20"
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next leader"
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors duration-micro hover:border-ink/30 hover:bg-ivory"
        >
          <Chevron direction="right" />
        </button>
      </div>

      <p className="sr-only" role="status">
        {`Profile ${active + 1} of ${n}: ${person.name}, ${person.role}${
          person.area ? `, ${person.area}` : ""
        }.`}
      </p>

      <div className="mx-auto mt-5 min-h-[5.5rem] max-w-2xl text-center md:mt-6">
        <h3 className="sr-only">
          {person.name} — {person.role}
          {person.area ? `, ${person.area}` : ""}
        </h3>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={person.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
            className="text-[15px] leading-relaxed text-mute"
          >
            {person.bio}
          </motion.p>
        </AnimatePresence>
        <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-mute">
          Role-based description · approved biography to follow
        </p>
      </div>
    </div>
  );
}
