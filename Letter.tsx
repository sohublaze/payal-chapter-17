import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronUp, Mail, Star } from "lucide-react";
import { letter } from "../content/content";
import { EASE } from "../lib/motion";
import SectionHeading from "./SectionHeading";

export default function Letter() {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="letter"
      className="lavender-bg relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-28 top-16 h-80 w-80 rounded-full border border-ink/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 top-28 h-52 w-52 rounded-full border border-ink/5"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-rose/25 blur-2xl"
      />
      <Star
        aria-hidden
        className="absolute right-[12%] top-24 hidden h-5 w-5 fill-gold text-gold md:block"
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="The letter"
          title={
            <>
              {letter.title.lead}{" "}
              <span className="italic text-cherry">{letter.title.tail}</span>
            </>
          }
          description={letter.note}
        />

        <div className="mt-12 flex justify-center sm:mt-16">
          <motion.article
            layout
            transition={{ duration: 0.65, ease: EASE }}
            className="relative w-full max-w-3xl"
          >
            <span
              aria-hidden
              className="tape absolute -top-2 left-6 z-10 h-7 w-24 -rotate-6 sm:left-14 sm:w-28"
            />
            <span
              aria-hidden
              className="tape tape-gold absolute -top-2 right-8 z-10 h-6 w-16 rotate-3 sm:right-20 sm:w-20"
            />

            <div className="relative overflow-hidden rounded-[1.5rem] border border-ink/10 bg-cream shadow-[0_50px_90px_-55px_rgba(37,35,42,0.55)] sm:rounded-[1.75rem]">
              <AnimatePresence initial={false} mode="wait">
                {open ? (
                  <motion.div
                    key="open"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="relative px-6 py-9 sm:px-14 sm:py-14"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-5 text-[9px] uppercase tracking-[0.24em] text-ink/40">
                      <span>For Payal · 19.01</span>
                      <span className="flex items-center gap-2">
                        <Star className="h-3 w-3 fill-gold text-gold" />
                        chapter seventeen
                      </span>
                    </div>

                    <p className="mt-7 font-hand text-4xl leading-none text-cherry sm:text-5xl">
                      {letter.greeting}
                    </p>

                    <div className="mt-6 space-y-5 font-display text-[1.02rem] font-light leading-[1.8] text-ink/80 sm:text-[1.12rem]">
                      {letter.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-10 border-t border-ink/10 pt-6">
                      <p className="text-[12px] tracking-wide text-ink/50">{letter.signatureClosing}</p>
                      <div className="relative mt-1 inline-block">
                        <p className="font-hand text-4xl leading-tight text-ink sm:text-5xl">
                          {letter.signatureName}
                        </p>
                        <svg
                          aria-hidden
                          viewBox="0 0 100 8"
                          preserveAspectRatio="none"
                          className="absolute -bottom-1 left-0 h-2.5 w-full text-gold"
                        >
                          <path
                            d="M1 6 C 20 1, 40 7, 60 3 S 90 5, 99 2"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>

                    <div className="mt-8 rounded-2xl bg-lavender/60 px-5 py-4">
                      <p className="font-hand text-xl leading-snug text-ink/70 sm:text-2xl">
                        {letter.ps}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="mt-8 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-ink/40 transition-colors hover:text-cherry"
                    >
                      <ChevronUp className="h-3.5 w-3.5" />
                      {letter.closeCta}
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="closed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="relative px-6 py-12 sm:px-12 sm:py-16"
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 100 40"
                      preserveAspectRatio="none"
                      className="absolute inset-x-0 top-0 h-36 w-full text-ink/10"
                    >
                      <path d="M0 0 L50 34 L100 0" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </svg>

                    <div className="relative mx-auto flex max-w-md flex-col items-center text-center">
                      <p className="font-hand text-3xl leading-none text-cherry sm:text-4xl">
                        {letter.closed.to}
                      </p>
                      <p className="mt-3 max-w-[26ch] text-[9px] uppercase leading-relaxed tracking-[0.26em] text-ink/40">
                        {letter.closed.note}
                      </p>

                      <div className="relative mt-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-cherry to-[#a4394a] shadow-[inset_0_2px_6px_rgba(255,255,255,0.35),0_20px_34px_-18px_rgba(200,75,90,0.85)]">
                        <span className="font-display text-3xl text-gold">P</span>
                        <span className="absolute inset-2 rounded-full border border-white/25" />
                        <span className="absolute inset-4 rounded-full border border-white/10" />
                      </div>

                      <p className="mt-4 font-hand text-lg text-ink/40">{letter.closed.sealed}</p>

                      <button
                        type="button"
                        onClick={() => setOpen(true)}
                        aria-expanded={open}
                        className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-[9px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:bg-cherry sm:text-[10px]"
                      >
                        <Mail className="h-4 w-4" />
                        {letter.closed.cta}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
