/**
 * PAYAL — CHAPTER 17
 * ---------------------------------------------------------------------------
 * This is the only file you need to edit to personalise the site.
 * Everything below is plain text or image paths.
 */

export const event = {
  name: "Payal",
  age: 17,
  date: "19 January",
  dateShort: "19 · 01",
  dateNumeric: "19.01",
} as const;

/* -------------------------------------------------------------------------- */
/* 01 — Opening screen                                                         */
/* -------------------------------------------------------------------------- */

export const intro = {
  label: "A special day · 19 January",
  kicker: "Today, the world celebrates you.",
  subtitle: "Chapter 17 begins here.",
  cta: "Enter the celebration",
  footnote: "scroll or enter",
} as const;

/* -------------------------------------------------------------------------- */
/* 02 — Hero                                                                   */
/* -------------------------------------------------------------------------- */

export const hero = {
  label: "Chapter seventeen",
  // The headline is split into lines so each one can have its own typeface.
  headline: {
    lead: "Happy",
    age: "17th",
    line: "Birthday,",
    name: "Payal",
  },
  supporting:
    "Another year. Another collection of memories. Another chapter waiting to unfold.",
  chips: ["Chapter 17", "Nineteen January", "Five frames"],
  medallion: {
    note: "years of you",
    ring: "chapter seventeen · nineteen january · ",
  },
} as const;

/* -------------------------------------------------------------------------- */
/* 03 — The letter                                                             */
/* -------------------------------------------------------------------------- */

export const letter = {
  note: "Read it slowly. It is yours to keep.",
  title: {
    lead: "A little something",
    tail: "for you",
  },
  closed: {
    to: "For Payal",
    note: "to be opened on the nineteenth of january",
    sealed: "sealed with love",
    cta: "Open your letter",
  },
  greeting: "Dear Payal,",
  paragraphs: [
    "Seventeen looks good on you. I keep thinking about how much has changed since we were small — and how you are still the same person who laughs at her own jokes before she gets to the end of them.",
    "Here is what I hope for this year: that you stop making yourself smaller to fit into rooms. That you say yes to the things that scare you a little. That you keep the friends who make you feel like the loudest, most honest version of yourself — and let go of anything that does not.",
    "You notice things other people walk past. A song in a shop, the way light lands on a wall, the exact moment someone needs a laugh. Do not lose that. It will take you somewhere good, even on the days it feels like it only makes you feel too much.",
    "So: be bold, be a little reckless with your dreams, and be kinder to yourself on the hard days. Eat the cake. Take the photo. Text back. We are all right here — cheering loudly, slightly embarrassing you, and very proud.",
  ],
  signatureClosing: "With all my love, always.",
  signatureName: "Sohishnu",
  ps: "P.S. There is still cake. Do not pretend you are full.",
  closeCta: "Fold it back",
} as const;

/* -------------------------------------------------------------------------- */
/* 04 — The scrapbook                                                          */
/* -------------------------------------------------------------------------- */

export type PhotoTone = "cherry" | "gold" | "lavender" | "rose" | "ink";
export type PhotoSticker = "star" | "heart" | "flower" | "sparkle" | "seventeen";

export type Photo = {
  id: string;
  /** Drop your five photographs in public/images/scrapbook/ with these names. */
  src: string;
  alt: string;
  caption: string;
  note: string;
  year: string;
  /** Tilt of the physical print, in degrees. */
  rotate: number;
  tone: PhotoTone;
  sticker: PhotoSticker;
  /** Tailwind classes that place the print in the collage grid. */
  layout: string;
};

export const photos: Photo[] = [
  {
    id: "frame-01",
    src: "/images/scrapbook/payal-01.jpg",
    alt: "Payal, photograph one of five",
    caption: "Your smile could brighten the dullest day.",
    note: "There is something genuinely lovely about your smile.",
    year: "16",
    rotate: -4,
    tone: "rose",
    sticker: "star",
    layout: "lg:col-span-4 lg:col-start-1 lg:row-start-1",
  },
  {
    id: "frame-02",
    src: "/images/scrapbook/payal-02.jpg",
    alt: "Payal, photograph two of five",
    caption: "You have a way of making ordinary things beautiful.",
    note: "You notice little things that make the world feel special.",
    year: "16",
    rotate: 3.5,
    tone: "lavender",
    sticker: "flower",
    layout: "lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-16",
  },
  {
    id: "frame-03",
    src: "/images/scrapbook/payal-03.jpg",
    alt: "Payal, photograph three of five",
    caption: "That effortless charm of yours is something else.",
    note: "You make being yourself look wonderfully effortless.",
    year: "15",
    rotate: -2,
    tone: "gold",
    sticker: "heart",
    layout: "lg:col-span-3 lg:col-start-5 lg:row-start-1 lg:mt-32",
  },
  {
    id: "frame-04",
    src: "/images/scrapbook/payal-04.jpg",
    alt: "Payal, photograph four of five",
    caption: "You look like a little piece of sunshine.",
    note: "Your presence brings warmth wherever you go.",
    year: "16",
    rotate: 2.5,
    tone: "cherry",
    sticker: "sparkle",
    layout: "lg:col-span-4 lg:col-start-2 lg:row-start-2 lg:mt-4",
  },
  {
    id: "frame-05",
    src: "/images/scrapbook/payal-05.jpg",
    alt: "Payal, photograph five of five",
    caption: "Beautiful, inside and out. Always.",
    note: "Never forget how special you are, exactly as you are.",
    year: "17",
    rotate: -3.5,
    tone: "ink",
    sticker: "seventeen",
    layout: "lg:col-span-4 lg:col-start-8 lg:row-start-2 lg:-mt-6",
  },
];

/* -------------------------------------------------------------------------- */
/* 05 — Seventeen, by the numbers                                              */
/* -------------------------------------------------------------------------- */

export const facts = {
  chapterLine: "years of being unmistakably you.",
  dateBig: "19 · 01",
  dateLabel: "the day the world got louder",
  quote: "Seventeen. A little older, a lot more stories.",
  quoteNote: "the only rule of 17",
  manifesto: ["A little older.", "A lot more stories."],
  infinityLabel: "stories still to tell",
  moodLabel: "current mood",
  mood: ["golden hour", "soft chaos", "main character energy"],
  candles: ["Seventeen candles.", "One wish."],
  chips: ["chapter 17", "a special day", "still blooming"],
} as const;

export const wishes = [
  {
    title: "Say yes",
    body: "May you say yes to the thing that scares you a little — and love the view from the other side.",
  },
  {
    title: "Keep the good ones",
    body: "May you keep the people who feel like home, and let go of anything that makes you smaller.",
  },
  {
    title: "Be gentle",
    body: "May this year be gentle with you, and loud in all the right places. You have earned both.",
  },
] as const;

export const wishesHeading = "Three wishes, sealed for you";

/* -------------------------------------------------------------------------- */
/* 06 — Finale                                                                 */
/* -------------------------------------------------------------------------- */

export const finale = {
  eyebrow: "The last page (for now)",
  title: {
    lead: "Make a wish,",
    tail: "Payal",
  },
  prompt: "One candle for seventeen years. Tap the flame, or blow it out properly.",
  waiting: "Close your eyes first.",
  blew: "Wish sealed. Chapter 17 is yours.",
  blowCta: "Blow out the candle",
  relightCta: "Light it again",
  closing: "Happy birthday, Payal.",
  signoff: "Here's to chapter 17 — and every one after.",
  footerNote: "Five photographs. One letter. Endless stories.",
} as const;
