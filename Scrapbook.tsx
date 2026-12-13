import { useCallback, useState } from "react";
import { motion } from "motion/react";
import { Expand, Flower2, Heart, Sparkles, Star } from "lucide-react";
import { photos, type PhotoSticker } from "../content/content";
import { EASE } from "../lib/motion";
import SectionHeading from "./SectionHeading";
import PhotoVisual from "./PhotoVisual";
import Lightbox from "./Lightbox";

const TAPES = ["", "tape-gold", "tape-lavender", "", "tape-gold"];

function Sticker({ type }: { type: PhotoSticker }) {
  const base =
    "absolute -bottom-3 -right-3 z-20 flex h-11 w-11 rotate-12 items-center justify-center rounded-full border-2 border-white shadow-[0_12px_22px_-12px_rgba(37,35,42,0.55)]";

  switch (type) {
    case "star":
      return (
        <span aria-hidden className={`${base} bg-cherry text-ivory`}>
          <Star className="h-5 w-5 fill-ivory" />
        </span>
      );
    case "heart":
      return (
        <span aria-hidden className={`${base} bg-gold text-ivory`}>
          <Heart className="h-5 w-5 fill-ivory" />
        </span>
      );
    case "flower":
      return (
        <span aria-hidden className={`${base} bg-lavender text-cherry`}>
          <Flower2 className="h-5 w-5" />
        </span>
      );
    case "sparkle":
      return (
        <span aria-hidden className={`${base} bg-ink text-gold`}>
          <Sparkles className="h-5 w-5" />
        </span>
      );
    case "seventeen":
      return (
        <span
          aria-hidden
          className={`${base} bg-cherry font-stamp text-sm text-ivory`}
        >
          17
        </span>
      );
  }
}

export default function Scrapbook() {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);

  const step = useCallback((direction: number) => {
    setActive((current) => {
      if (current === null) return current;
      return (current + direction + photos.length) % photos.length;
    });
  }, []);

  const select = useCallback((index: number) => setActive(index), []);

  return (
    <section
      id="scrapbook"
      className="paper-bg relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-[6%] top-[8%] hidden h-40 w-40 rounded-full border border-gold/30 md:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 bottom-[16%] h-56 w-56 rounded-full bg-lavender/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="03"
            eyebrow="The scrapbook"
            title={
              <>
                Five frames,{" "}
                <span className="italic text-cherry">one chapter.</span>
              </>
            }
            description="Five photographs from the year that made you seventeen. Click any print to look closer — arrow keys work too."
          />

          <p className="hidden shrink-0 -rotate-3 font-hand text-2xl text-ink/35 md:block">
            the good stuff, kept.
          </p>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-12 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-12 lg:gap-x-5 lg:gap-y-8">
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Open photograph ${index + 1} of ${photos.length}: ${photo.caption}`}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ rotate: 0, y: -8, scale: 1.015 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: EASE, delay: index * 0.05 }}
              style={{ rotate: photo.rotate }}
              className={`group relative mx-auto block w-full max-w-[19rem] self-start text-left md:max-w-none lg:mx-0 ${photo.layout}`}
            >
              <span
                aria-hidden
                className={`tape absolute top-0 left-1/2 z-20 h-7 w-24 -translate-x-1/2 ${
                  TAPES[index % TAPES.length]
                } ${index % 2 === 0 ? "-rotate-3" : "rotate-2"}`}
              />

              <div className="relative bg-white p-2.5 shadow-[0_30px_55px_-32px_rgba(37,35,42,0.55),0_3px_10px_rgba(37,35,42,0.06)] transition-shadow duration-500 group-hover:shadow-[0_44px_75px_-34px_rgba(37,35,42,0.5)] sm:p-3">
                <div className="relative">
                  <PhotoVisual photo={photo} index={index} className="aspect-[4/5] w-full" />

                  <div
                    aria-hidden
                    className="absolute inset-0 z-10 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-500 group-hover:bg-ink/10 group-hover:opacity-100"
                  >
                    <span className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-[8px] font-medium uppercase tracking-[0.2em] text-ink">
                      <Expand className="h-3.5 w-3.5" />
                      look closer
                    </span>
                  </div>
                </div>

                <div className="flex items-end justify-between gap-3 px-0.5 pb-3.5 pt-3 sm:pb-4">
                  <p className="font-hand text-xl leading-[1.1] text-ink/75 sm:text-2xl">
                    {photo.caption}
                  </p>
                  <span className="shrink-0 pb-1 text-[8px] uppercase tracking-[0.2em] text-ink/30">
                    ch. {photo.year}
                  </span>
                </div>
              </div>

              <Sticker type={photo.sticker} />
            </motion.button>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6 text-[9px] uppercase tracking-[0.24em] text-ink/35">
          <p>Five prints · no duplicates</p>
          <p className="flex items-center gap-2 font-hand text-lg normal-case tracking-normal text-ink/40">
            <Heart className="h-3.5 w-3.5 fill-cherry text-cherry" />
            click a photograph to open it
          </p>
        </div>
      </div>

      <Lightbox
        photos={photos}
        index={active}
        onClose={close}
        onStep={step}
        onSelect={select}
      />
    </section>
  );
}
