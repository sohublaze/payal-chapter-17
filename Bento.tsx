import { motion } from "motion/react";
import { Cake, Flame, Star } from "lucide-react";
import { facts, wishes, wishesHeading } from "../content/content";
import { EASE } from "../lib/motion";
import SectionHeading from "./SectionHeading";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, ease: EASE, delay },
});

export default function Bento() {
  return (
    <section
      id="seventeen"
      className="ink-bg relative scroll-mt-24 overflow-hidden px-5 py-24 text-ivory sm:px-8 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full border border-ivory/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full border border-gold/20"
      />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          tone="light"
          index="04"
          eyebrow="The numbers"
          title={
            <>
              Seventeen,{" "}
              <span className="italic text-gold">by the numbers.</span>
            </>
          }
          description="A small inventory of a very good year — and the one about to start."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {/* giant chapter card */}
          <motion.article
            {...reveal(0)}
            className="glass-dark relative col-span-2 row-span-2 overflow-hidden rounded-[1.75rem] p-6 sm:rounded-[2rem] sm:p-8"
          >
            <div className="flex items-start justify-between">
              <span className="text-[9px] uppercase tracking-[0.28em] text-ivory/40">
                Chapter
              </span>
              <Star className="h-4 w-4 fill-gold/80 text-gold/80" />
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-1">
              <span className="font-display text-[clamp(6rem,16vw,11.5rem)] font-light leading-[0.7] tracking-[-0.06em] text-ivory">
                17
              </span>
              <span className="mb-2 font-hand text-2xl leading-none text-gold sm:text-3xl">
                seventeen
              </span>
            </div>

            <p className="mt-7 max-w-[24ch] font-display text-base font-light italic leading-snug text-ivory/55 sm:text-lg">
              {facts.chapterLine}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {facts.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-ivory/15 px-2.5 py-1 text-[8px] uppercase tracking-[0.18em] text-ivory/45"
                >
                  {chip}
                </span>
              ))}
            </div>

            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-16 -right-12 h-52 w-52 rounded-full border border-gold/20"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-10 -right-6 h-32 w-32 rounded-full border border-gold/10"
            />
          </motion.article>

          {/* date */}
          <motion.article
            {...reveal(0.06)}
            className="relative col-span-2 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#d9be8a] via-gold to-[#a9854f] p-6 text-ink sm:rounded-[2rem] sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-[0.28em] text-ink/45">
                The date
              </span>
              <Cake className="h-4 w-4 text-ink/50" />
            </div>
            <p className="mt-4 font-stamp text-[clamp(2.6rem,7vw,4.2rem)] leading-none tracking-[-0.01em]">
              {facts.dateBig}
            </p>
            <p className="mt-2 font-hand text-xl text-ink/60 sm:text-2xl">{facts.dateLabel}</p>
          </motion.article>

          {/* neobrutalist manifesto */}
          <motion.article
            {...reveal(0.1)}
            className="col-span-2 rounded-[1.4rem] border-2 border-ivory bg-ivory p-5 text-ink shadow-[6px_6px_0_0_rgba(197,164,109,0.95)] md:col-span-1"
          >
            <p className="font-stamp text-xl uppercase leading-[0.95] tracking-[-0.01em]">
              {facts.manifesto[0]}
            </p>
            <p className="mt-1 font-stamp text-xl uppercase leading-[0.95] tracking-[-0.01em] text-cherry">
              {facts.manifesto[1]}
            </p>
            <span className="mt-5 block text-[8px] uppercase tracking-[0.22em] text-ink/40">
              chapter 16 → 17
            </span>
          </motion.article>

          {/* infinity */}
          <motion.article
            {...reveal(0.14)}
            className="clay col-span-2 flex flex-col justify-between rounded-[1.4rem] p-5 text-ink md:col-span-1"
          >
            <span className="text-[8px] uppercase tracking-[0.24em] text-ink/40">
              {facts.infinityLabel}
            </span>
            <span className="mt-3 font-display text-6xl font-light leading-none">∞</span>
          </motion.article>

          {/* quote */}
          <motion.article
            {...reveal(0.08)}
            className="relative col-span-2 overflow-hidden rounded-[1.75rem] border border-ivory/10 bg-white/[0.045] p-6 sm:rounded-[2rem] sm:p-8"
          >
            <span aria-hidden className="font-display text-5xl leading-none text-gold/70">
              “
            </span>
            <p className="mt-1 font-display text-[clamp(1.35rem,2.7vw,1.9rem)] font-light italic leading-snug text-ivory/90">
              {facts.quote}
            </p>
            <span className="mt-5 block text-[8px] uppercase tracking-[0.26em] text-ivory/35">
              {facts.quoteNote}
            </span>
          </motion.article>

          {/* mood */}
          <motion.article
            {...reveal(0.12)}
            className="col-span-1 rounded-[1.4rem] border border-rose/25 bg-rose/15 p-5"
          >
            <span className="text-[8px] uppercase tracking-[0.24em] text-rose/80">
              {facts.moodLabel}
            </span>
            <ul className="mt-3 space-y-1.5">
              {facts.mood.map((mood) => (
                <li
                  key={mood}
                  className="flex items-start gap-2 font-display text-[15px] font-light leading-snug text-ivory/80"
                >
                  <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {mood}
                </li>
              ))}
            </ul>
          </motion.article>

          {/* candles */}
          <motion.article
            {...reveal(0.16)}
            className="col-span-1 flex flex-col justify-between rounded-[1.4rem] bg-cherry p-5 text-ivory"
          >
            <Flame className="h-4 w-4 text-gold" />
            <p className="mt-4 font-display text-xl font-light italic leading-tight sm:text-2xl">
              {facts.candles[0]}
              <br />
              {facts.candles[1]}
            </p>
          </motion.article>
        </div>

        {/* wishes */}
        <div className="mt-16">
          <div className="flex items-center gap-4">
            <span aria-hidden className="h-px flex-1 bg-ivory/15" />
            <p className="text-center text-[9px] uppercase tracking-[0.28em] text-ivory/45">
              {wishesHeading}
            </p>
            <span aria-hidden className="h-px flex-1 bg-ivory/15" />
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {wishes.map((wish, index) => (
              <motion.article
                key={wish.title}
                {...reveal(0.06 * index)}
                className="clay flex flex-col rounded-[1.6rem] p-6 text-ink sm:p-7"
              >
                <span className="font-stamp text-xs tracking-[0.16em] text-cherry">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl font-light leading-tight">
                  {wish.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/60">{wish.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
