import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowUpRight, Sparkle } from "lucide-react";
import { intro } from "../content/content";
import { EASE, EASE_IN_OUT } from "../lib/motion";

const LETTERS = "PAYAL.".split("");

export default function Intro({ onEnter }: { onEnter: () => void }) {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.085, delayChildren: 0.3 } },
  };

  const fade: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
  };

  const rise: Variants = {
    hidden: { y: "112%" },
    show: { y: "0%", transition: { duration: 1.15, ease: EASE } },
  };

  return (
    <motion.div
      exit={{ y: "-100%" }}
      transition={{ duration: 0.95, ease: EASE_IN_OUT }}
      className="paper-bg fixed inset-0 z-50 overflow-hidden"
    >
      {/* slow moving light */}
      <motion.div
        aria-hidden
        animate={
          reduce
            ? undefined
            : { x: [0, 70, -30, 0], y: [0, -40, 25, 0], scale: [1, 1.12, 0.96, 1] }
        }
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-[18%] -top-[22%] h-[68vw] w-[68vw] max-h-[46rem] max-w-[46rem] rounded-full bg-[radial-gradient(circle_at_center,#f3dde2_0%,transparent_66%)] blur-2xl"
      />
      <motion.div
        aria-hidden
        animate={reduce ? undefined : { x: [0, -50, 20, 0], y: [0, 30, -20, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-[26%] -right-[14%] h-[62vw] w-[62vw] max-h-[42rem] max-w-[42rem] rounded-full bg-[radial-gradient(circle_at_center,#e2d7f4_0%,transparent_68%)] blur-2xl"
      />

      {/* fine frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-ink/10 sm:inset-5 sm:rounded-[2rem]"
      />

      {/* bauhaus decorations */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden sm:block"
      >
        <div className="absolute left-[7%] top-[13%] h-24 w-24 rounded-full border border-gold/50" />
        <div className="absolute left-[9.5%] top-[15.5%] h-16 w-16 rounded-full border border-ink/10" />
        <Sparkle className="absolute right-[13%] top-[16%] h-6 w-6 text-gold" strokeWidth={1} />
        <div className="float-slow absolute bottom-[16%] left-[12%] h-20 w-20 rotate-6 rounded-tl-[4rem] rounded-br-[4rem] bg-rose/40" />
        <div className="absolute bottom-[14%] right-[12%] h-24 w-24 rounded-full bg-lavender">
          <div className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-cherry" />
        </div>
        <div
          className="absolute right-[8%] top-[38%] h-28 w-28 opacity-50"
          style={{
            backgroundImage: "radial-gradient(circle, rgb(37 35 42 / 0.35) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        <motion.svg
          viewBox="0 0 400 400"
          className="absolute -bottom-32 -right-24 h-[30rem] w-[30rem] text-gold/40"
          fill="none"
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.2 }}
        >
          <motion.circle
            cx="200"
            cy="200"
            r="180"
            stroke="currentColor"
            strokeWidth="0.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.8, delay: 0.7, ease: EASE }}
          />
        </motion.svg>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 py-16 text-center"
      >
        <motion.div
          variants={fade}
          className="flex items-center gap-3 text-[9px] uppercase tracking-[0.32em] text-ink/50 sm:text-[11px]"
        >
          <span className="h-px w-6 bg-ink/20 sm:w-12" />
          {intro.label}
          <span className="h-px w-6 bg-ink/20 sm:w-12" />
        </motion.div>

        <motion.p
          variants={fade}
          className="mt-8 font-display text-[clamp(1.1rem,2.9vw,1.85rem)] font-light italic text-ink/75"
        >
          {intro.kicker}
        </motion.p>

        <h1
          aria-label="Payal."
          className="mt-2 flex items-end justify-center font-display text-[clamp(4.6rem,30vw,14.5rem)] font-light leading-[0.82] tracking-[-0.05em] text-ink"
        >
          {LETTERS.map((letter, i) => (
            <span
              key={`${letter}-${i}`}
              aria-hidden
              className={`inline-block overflow-hidden pb-[0.14em] ${
                letter === "." ? "text-cherry" : ""
              }`}
            >
              <motion.span variants={rise} className="inline-block">
                {letter}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          variants={fade}
          className="mt-4 text-[9px] uppercase tracking-[0.4em] text-ink/45 sm:text-[11px]"
        >
          {intro.subtitle}
        </motion.p>

        <motion.div variants={fade} className="mt-10 flex flex-col items-center gap-7">
          <button
            type="button"
            onClick={onEnter}
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-ink py-2 pl-6 pr-2 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory transition-transform duration-500 hover:scale-[1.03] active:scale-[0.98] sm:text-[11px]"
          >
            <span
              aria-hidden
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative">{intro.cta}</span>
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-ivory/10 ring-1 ring-ivory/25 transition-colors duration-500 group-hover:bg-cherry group-hover:ring-cherry">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>

          <div className="flex items-center gap-2.5 text-[8px] uppercase tracking-[0.3em] text-ink/35 sm:text-[9px]">
            <span className="relative block h-8 w-px overflow-hidden bg-ink/15">
              <motion.span
                animate={reduce ? undefined : { y: ["-110%", "110%"] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-x-0 h-1/2 bg-cherry"
              />
            </span>
            {intro.footnote}
          </div>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] bg-gradient-to-r from-transparent via-cherry to-transparent" />
    </motion.div>
  );
}
