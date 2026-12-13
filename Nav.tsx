import { motion } from "motion/react";
import { Star } from "lucide-react";
import { useActiveSection } from "../hooks/useActiveSection";
import { EASE } from "../lib/motion";

const LINKS = [
  { id: "letter", label: "Letter", mobile: true },
  { id: "scrapbook", label: "Scrapbook", mobile: true },
  { id: "seventeen", label: "Seventeen", mobile: false },
  { id: "wish", label: "Wish", mobile: true },
];

export default function Nav({ visible }: { visible: boolean }) {
  const active = useActiveSection(LINKS.map((link) => link.id));

  return (
    <motion.header
      initial={{ y: -26, opacity: 0 }}
      animate={visible ? { y: 0, opacity: 1 } : { y: -26, opacity: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: visible ? 0.45 : 0 }}
      className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5"
    >
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full px-2.5 py-2 sm:px-5 sm:py-2.5"
      >
        <a
          href="#top"
          className="flex shrink-0 items-baseline gap-1.5 rounded-full px-1.5 py-1 sm:px-2"
        >
          <span className="font-display text-lg italic leading-none text-ink sm:text-xl">
            Payal<span className="text-cherry">.</span>
          </span>
          <span className="hidden text-[9px] font-medium uppercase tracking-[0.22em] text-ink/40 sm:inline">
            ch. 17
          </span>
        </a>

        <ul className="flex items-center gap-0.5 sm:gap-1">
          {LINKS.map((link) => {
            const isActive = active === link.id;

            return (
              <li key={link.id} className={link.mobile ? undefined : "hidden sm:block"}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative flex items-center rounded-full px-2.5 py-2 text-[9px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 sm:px-3.5 sm:text-[11px] sm:tracking-[0.16em] ${
                    isActive ? "text-ivory" : "text-ink/55 hover:text-ink"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-ink"
                    />
                  ) : null}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href="#wish"
          className="hidden shrink-0 items-center gap-2 rounded-full border border-ink/15 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-ink/55 transition-colors duration-300 hover:border-cherry/40 hover:text-cherry sm:flex"
        >
          <Star className="h-3 w-3 fill-gold text-gold" />
          19 · 01
        </a>
      </nav>
    </motion.header>
  );
}
