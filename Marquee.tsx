type MarqueeProps = {
  items: readonly string[];
  className?: string;
};

export default function Marquee({ items, className = "" }: MarqueeProps) {
  return (
    <div
      aria-hidden
      className={`marquee relative flex overflow-hidden border-y-2 border-ink bg-ivory py-3 ${className}`}
    >
      <div className="marquee-track flex w-max shrink-0 items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-7 px-7 font-stamp text-[13px] uppercase tracking-[0.16em] text-ink"
              >
                {item}
                <span className="text-cherry">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
