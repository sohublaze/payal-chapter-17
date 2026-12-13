import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { ArrowDown, Sparkle, Star } from "lucide-react";
import { event, hero } from "../content/content";
import { EASE } from "../lib/motion";
import Marquee from "./Marquee";

const MEDALLION_TEXT =
  "chapter seventeen · nineteen january · chapter seventeen · nineteen january · ";

export default function Hero({ started }: { started: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const glyphY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE } },
  };

  return (
    <section
      ref={ref}
      id="top"
      className="paper-bg relative isolate overflow-hidden pt-28 sm:pt-36"
    >
      {/* giant background numeral */}
      <motion.span
        aria-hidden
        style={reduce ? undefined : { y: glyphY }}
        className="outline-type pointer-events-none absolute -top-[2%] right-[-2%] -z-10 hidden select-none font-stamp text-[30vw] leading-none sm:right-[2%] sm:block"
      >
        17
      </motion.span>

      {/* floating geometry */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[4%] top-[18%] h-20 w-20 rounded-full border border-gold/40 sm:h-28 sm:w-28" />
        <div className="absolute right-[6%] top-[58%] h-16 w-16 rotate-12 rounded-2xl border border-ink/10" />
        <Sparkle className="absolute left-[46%] top-[13%] h-5 w-5 text-cherry/70" strokeWidth={1.2} />
        <Star className="absolute bottom-[16%] left-[8%] h-4 w-4 fill-rose text-rose" />
        <div className="absolute right-[3%] top-[22%] h-2.5 w-2.5 rounded-full bg-cherry" />
        <div
          className="absolute bottom-[22%] right-[38%] hidden h-24 w-24 opacity-40 md:block"
          style={{
            backgroundImage: "radial-gradient(circle, rgb(37 35 42 / 0.4) 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:pb-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate={started ? "show" : "hidden"}
        >
          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-3 text-[9px] uppercase tracking-[0.28em] text-ink/50 sm:text-[10px]"
          >
            <span className="rounded-full border border-ink/15 px-3 py-1.5">{hero.label}</span>
            <span className="flex items-center gap-2">
              <Star className="h-3 w-3 fill-gold text-gold" />
              {event.date}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            style={reduce ? undefined : { y: titleY }}
            className="mt-5 text-ink"
          >
            <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-display text-[clamp(2.3rem,5.6vw,4.15rem)] font-light italic leading-[0.95] tracking-[-0.02em]">
                {hero.headline.lead}
              </span>
              <span className="font-hand text-[clamp(1.1rem,2.6vw,1.6rem)] leading-none text-cherry/80">
                the main character of today
              </span>
            </span>

            <span className="mt-1 flex items-end gap-3 font-stamp text-[clamp(3.6rem,11.2vw,8.6rem)] uppercase leading-[0.84] tracking-[-0.01em]">
              <span className="text-cherry">{hero.headline.age}</span>
            </span>

            <span className="block font-stamp text-[clamp(2.9rem,9.4vw,7.3rem)] uppercase leading-[0.9] tracking-[-0.005em]">
              {hero.headline.line}
            </span>

            <span className="mt-1 flex flex-wrap items-baseline gap-x-4">
              <span className="font-display text-[clamp(2.8rem,8.6vw,6.6rem)] font-light italic leading-[0.95] tracking-[-0.03em]">
                {hero.headline.name}
                <span className="text-cherry">!</span>
              </span>
              <Star className="mb-3 h-5 w-5 fill-gold text-gold sm:h-7 sm:w-7" />
            </span>
          </motion.h1>

          <motion.div
            variants={item}
            className="glass mt-8 max-w-md rounded-[1.75rem] p-5 sm:mt-10 sm:p-6"
          >
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cherry/10 text-cherry">
                <Sparkle className="h-4 w-4" />
              </span>
              <p className="text-[14px] leading-relaxed text-ink/70 sm:text-[15px]">
                {hero.supporting}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-ink/10 pt-4">
              {hero.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-ink/10 px-2.5 py-1 text-[8px] uppercase tracking-[0.2em] text-ink/45 sm:text-[9px]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.a
            variants={item}
            href="#letter"
            className="group mt-8 inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.28em] text-ink/45 transition-colors hover:text-cherry sm:text-[10px]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 transition-colors group-hover:border-cherry/40">
              <ArrowDown className="h-4 w-4" />
            </span>
            Scroll to explore
          </motion.a>
        </motion.div>

        {/* medallion */}
        <motion.div
          variants={item}
          initial="hidden"
          animate={started ? "show" : "hidden"}
          style={reduce ? undefined : { y: visualY }}
          className="relative mx-auto w-[min(82vw,22rem)] sm:w-[min(70vw,25rem)] lg:w-full lg:max-w-[27rem]"
        >
          <div className="relative aspect-square">
            <div
              aria-hidden
              className="absolute inset-5 rounded-full bg-gradient-to-br from-white/80 via-lavender/70 to-rose/40 blur-2xl"
            />
            <div aria-hidden className="clay absolute inset-[9%] rounded-full" />

            <motion.svg
              viewBox="0 0 200 200"
              aria-hidden
              className="absolute inset-0 h-full w-full text-ink/45"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            >
              <defs>
                <path
                  id="hero-arc"
                  d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0"
                />
              </defs>
              <text fill="currentColor" fontSize="7" letterSpacing="3.4">
                <textPath href="#hero-arc">{MEDALLION_TEXT}</textPath>
              </text>
            </motion.svg>

            <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 h-full w-full">
              <circle
                cx="100"
                cy="100"
                r="94"
                fill="none"
                stroke="var(--color-gold)"
                strokeOpacity="0.6"
                strokeWidth="0.8"
                strokeDasharray="1 6"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-[clamp(5.4rem,17vw,8.3rem)] font-light leading-none tracking-[-0.05em] text-ink">
                17
              </span>
              <span className="mt-1 font-hand text-[clamp(1.25rem,3.6vw,1.7rem)] leading-none text-cherry">
                {hero.medallion.note}
              </span>
              <span aria-hidden className="mt-3 h-px w-10 bg-gold" />
              <span className="mt-2.5 text-[8px] uppercase tracking-[0.32em] text-ink/40 sm:text-[9px]">
                chapter seventeen
              </span>
            </div>

            <motion.div
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute -left-1 top-[13%] rounded-2xl px-3 py-2 text-left sm:-left-5"
            >
              <p className="font-stamp text-[11px] uppercase tracking-[0.14em] text-ink">19 · 01</p>
              <p className="text-[8px] uppercase tracking-[0.2em] text-ink/45">a special day</p>
            </motion.div>

            <motion.div
              animate={reduce ? undefined : { y: [0, 12, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="glass absolute -right-1 bottom-[12%] rotate-3 rounded-2xl px-3.5 py-2 sm:-right-4"
            >
              <p className="font-hand text-lg leading-none text-cherry">still blooming</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <Marquee
        items={["Seventeen", "A little older, a lot more stories", "19 · 01", "Chapter 17"]}
      />
    </section>
  );
}
