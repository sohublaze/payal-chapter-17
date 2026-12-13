import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Flame, RotateCcw, Star } from "lucide-react";
import { event, finale } from "../content/content";
import { EASE } from "../lib/motion";

const BURST = Array.from({ length: 18 }, (_, index) => {
  const angle = (index / 18) * Math.PI * 2 + (index % 3) * 0.22;
  const distance = 90 + (index % 6) * 26;

  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 34,
    rotate: (index * 43) % 360,
    size: 5 + (index % 4) * 2,
    color: ["#C84B5A", "#C5A46D", "#D9A5B3", "#E9E2F5"][index % 4],
  };
});

export default function Finale() {
  const [blown, setBlown] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section
      id="wish"
      className="paper-bg relative scroll-mt-24 overflow-hidden px-5 pb-10 pt-24 sm:px-8 sm:pt-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full border border-gold/25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-32 h-64 w-64 rounded-full bg-lavender/80 blur-3xl"
      />
      <Star
        aria-hidden
        className="absolute left-[14%] top-[22%] hidden h-4 w-4 fill-cherry text-cherry md:block"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="flex items-center justify-center gap-3 text-[9px] uppercase tracking-[0.3em] text-ink/45 sm:text-[10px]">
            <span className="h-px w-8 bg-ink/20" />
            05 — {finale.eyebrow}
            <span className="h-px w-8 bg-ink/20" />
          </div>

          <h2 className="mt-5 font-display text-[clamp(2.8rem,8vw,5.5rem)] font-light leading-[0.95] tracking-[-0.03em]">
            {finale.title.lead}{" "}
            <span className="italic text-cherry">{finale.title.tail}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-ink/50">
            {finale.prompt}
          </p>
        </motion.div>

        {/* candle */}
        <div className="relative mt-12 flex flex-col items-center sm:mt-14">
          {blown && !reduce ? (
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-3 z-20 h-0 w-0"
            >
              {BURST.map((particle, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
                  animate={{
                    opacity: 0,
                    x: particle.x,
                    y: particle.y,
                    scale: 0.4,
                    rotate: particle.rotate,
                  }}
                  transition={{ duration: 1.5 + (index % 4) * 0.18, ease: "easeOut" }}
                  className="absolute rounded-full"
                  style={{
                    width: particle.size,
                    height: particle.size,
                    backgroundColor: particle.color,
                  }}
                />
              ))}
            </div>
          ) : null}

          <div className="relative flex flex-col items-center">
            <div className="relative h-16 w-16">
              <AnimatePresence>
                {!blown ? (
                  <motion.div
                    key="lit"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <span
                      aria-hidden
                      className="absolute bottom-2 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-gold/30 blur-2xl"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex justify-center">
                      <motion.button
                        type="button"
                        onClick={() => setBlown(true)}
                        aria-label={finale.blowCta}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        className="relative flex h-14 w-12 items-end justify-center"
                      >
                        <span
                          aria-hidden
                          className="flame block h-11 w-6 rounded-[50%_50%_48%_48%/62%_62%_38%_38%] bg-gradient-to-t from-cherry via-[#e07a52] to-[#f3d69b] shadow-[0_0_28px_10px_rgba(197,164,109,0.45)]"
                        />
                      </motion.button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="smoke"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0"
                  >
                    {[0, 1, 2, 3].map((puff) => (
                      <motion.span
                        key={puff}
                        initial={{ opacity: 0.45, y: 0, x: 0, scale: 0.5 }}
                        animate={{
                          opacity: 0,
                          y: -64 - puff * 16,
                          x: puff % 2 === 0 ? 12 : -12,
                          scale: 1.6,
                        }}
                        transition={{
                          duration: 2.2 + puff * 0.3,
                          delay: puff * 0.15,
                          ease: "easeOut",
                        }}
                        className="absolute bottom-1 left-1/2 h-3 w-3 rounded-full bg-ink/25 blur-[2px]"
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div aria-hidden className="h-2.5 w-[3px] rounded-full bg-ink/60" />

            <div
              aria-hidden
              className="relative h-28 w-6 overflow-hidden rounded-t-sm rounded-b-md bg-gradient-to-b from-rose via-rose to-cherry shadow-[inset_-5px_0_9px_rgba(37,35,42,0.18),inset_5px_0_9px_rgba(255,255,255,0.28)]"
            >
              <span className="absolute inset-x-0 top-5 h-2 bg-ivory/35" />
              <span className="absolute inset-x-0 top-12 h-2 bg-ivory/35" />
              <span className="absolute inset-x-0 top-20 h-2 bg-ivory/35" />
              <span className="absolute left-0 top-0 h-5 w-2 rounded-b-full bg-ivory/55" />
            </div>

            <div aria-hidden className="mt-1 h-3 w-32 rounded-[50%] bg-ink/10 blur-[2px]" />
            <div aria-hidden className="clay h-7 w-40 rounded-[50%] border border-white/50" />
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setBlown((current) => !current)}
              className="group inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white/50 px-5 py-3 text-[9px] font-medium uppercase tracking-[0.2em] text-ink/60 transition-colors duration-300 hover:border-cherry/40 hover:text-cherry sm:text-[10px]"
            >
              {blown ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  {finale.relightCta}
                </>
              ) : (
                <>
                  <Flame className="h-3.5 w-3.5" />
                  {finale.blowCta}
                </>
              )}
            </button>

            <p aria-live="polite" className="h-6 text-[13px]">
              {blown ? (
                <span className="font-hand text-2xl text-cherry">{finale.blew}</span>
              ) : (
                <span className="text-ink/35">{finale.waiting}</span>
              )}
            </p>
          </div>
        </div>

        <div className="mt-20 border-t border-ink/10 pt-16">
          <p className="text-[9px] uppercase tracking-[0.34em] text-ink/40">
            {event.date}
          </p>
          <h3 className="mt-5 font-stamp text-[clamp(2.3rem,7.6vw,5.6rem)] uppercase leading-[0.9] tracking-[-0.015em]">
            Happy birthday, <span className="text-cherry">Payal.</span>
          </h3>
          <p className="mt-6 font-display text-xl font-light italic text-ink/60 sm:text-2xl">
            {finale.signoff}
          </p>

          <a
            href="#top"
            className="group mt-10 inline-flex items-center gap-2.5 text-[9px] uppercase tracking-[0.26em] text-ink/40 transition-colors hover:text-cherry"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 transition-colors group-hover:border-cherry/40">
              <ArrowUp className="h-4 w-4" />
            </span>
            Back to the top
          </a>
        </div>

        <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-ink/10 pt-7 text-[8px] uppercase tracking-[0.22em] text-ink/35 sm:flex-row sm:text-[9px]">
          <p>Payal · Chapter 17</p>
          <p className="text-center">{finale.footerNote}</p>
          <p>{event.dateNumeric}</p>
        </footer>
      </div>
    </section>
  );
}
