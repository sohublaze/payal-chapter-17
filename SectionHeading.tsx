import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE } from "../lib/motion";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const light = tone === "light";

  return (
    <motion.header
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={className}
    >
      <div
        className={`flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.3em] ${
          light ? "text-ivory/50" : "text-ink/45"
        }`}
      >
        <span className={`h-px w-8 ${light ? "bg-ivory/25" : "bg-ink/20"}`} />
        <span>
          {index} — {eyebrow}
        </span>
      </div>

      <h2
        className={`mt-5 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-light leading-[0.98] tracking-[-0.025em] ${
          light ? "text-ivory" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-5 max-w-xl text-[15px] leading-relaxed ${
            light ? "text-ivory/55" : "text-ink/55"
          }`}
        >
          {description}
        </p>
      ) : null}
    </motion.header>
  );
}
