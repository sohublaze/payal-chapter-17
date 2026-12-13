import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "../content/content";
import { EASE } from "../lib/motion";
import PhotoVisual from "./PhotoVisual";

type LightboxProps = {
  photos: readonly Photo[];
  index: number | null;
  onClose: () => void;
  onStep: (direction: number) => void;
  onSelect: (index: number) => void;
};

export default function Lightbox({
  photos,
  index,
  onClose,
  onStep,
  onSelect,
}: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (keyEvent: KeyboardEvent) => {
      if (keyEvent.key === "Escape") {
        keyEvent.preventDefault();
        onClose();
      }
      if (keyEvent.key === "ArrowRight") {
        keyEvent.preventDefault();
        onStep(1);
      }
      if (keyEvent.key === "ArrowLeft") {
        keyEvent.preventDefault();
        onStep(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      html.style.overflow = "";
      previousFocus?.focus?.();
    };
  }, [open, onClose, onStep]);

  const current = index ?? 0;
  const photo = index === null ? null : photos[index];

  return (
    <AnimatePresence>
      {photo ? (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Scrapbook photograph viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex h-[100svh] flex-col overflow-hidden bg-[#141216]/95 backdrop-blur-2xl"
        >
          <div
            className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-5"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-[8px] uppercase tracking-[0.26em] text-ivory/50 sm:text-[10px] sm:tracking-[0.3em]">
              Payal · Chapter 17 — Scrapbook
            </p>
            <div className="flex items-center gap-3 sm:gap-5">
              <p className="font-stamp text-xs tracking-[0.1em] text-ivory/70 sm:text-sm">
                {String(current + 1).padStart(2, "0")}
                <span className="text-ivory/25"> / {String(photos.length).padStart(2, "0")}</span>
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close photograph viewer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/70 transition-colors duration-300 hover:border-ivory/40 hover:bg-ivory/10 hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center gap-3 px-4 sm:gap-8 sm:px-8">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onStep(-1);
              }}
              aria-label="Previous photograph"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/15 text-ivory/60 transition-colors duration-300 hover:border-ivory/40 hover:bg-ivory/10 hover:text-ivory sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              className="flex h-full w-full max-w-4xl flex-col items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.38, ease: EASE }}
                  className="mx-auto w-full max-w-[min(48vh,30rem)]"
                >
                  <div className="overflow-hidden rounded-xl bg-ivory shadow-[0_40px_90px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/10 sm:rounded-2xl">
                    <PhotoVisual
                      photo={photo}
                      index={current}
                      eager
                      className="aspect-[4/5] w-full"
                    />
                  </div>

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                    <div>
                      <p className="font-hand text-2xl leading-tight text-ivory sm:text-3xl">
                        {photo.caption}
                      </p>
                      <p className="mt-1 text-[8px] uppercase tracking-[0.24em] text-ivory/40 sm:text-[9px]">
                        {photo.note}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-ivory/20 px-3 py-1 text-[8px] uppercase tracking-[0.22em] text-ivory/50">
                      ch. {photo.year}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onStep(1);
              }}
              aria-label="Next photograph"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/15 text-ivory/60 transition-colors duration-300 hover:border-ivory/40 hover:bg-ivory/10 hover:text-ivory sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div
            className="flex items-center justify-center gap-3 pb-5 pt-3 sm:gap-4 sm:pb-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onStep(-1)}
              aria-label="Previous photograph"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory/60 sm:hidden"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 sm:gap-2.5">
              {photos.map((item, itemIndex) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(itemIndex)}
                  aria-label={`Show photograph ${itemIndex + 1}`}
                  aria-current={itemIndex === current}
                  className={`h-11 w-9 overflow-hidden rounded-md transition-all duration-300 sm:h-14 sm:w-11 ${
                    itemIndex === current
                      ? "ring-2 ring-gold"
                      : "opacity-40 hover:opacity-80"
                  }`}
                >
                  <PhotoVisual photo={item} index={itemIndex} compact className="h-full w-full" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label="Next photograph"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory/60 sm:hidden"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
