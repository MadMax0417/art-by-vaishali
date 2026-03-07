type LogoProps = {
  inverted?: boolean;
};

export function Logo({ inverted = false }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`grid size-8 place-items-center rounded-full border ${
          inverted
            ? "border-white/25 bg-violet-400/20 text-violet-100"
            : "border-violet-200/20 bg-violet-400/15 text-violet-200"
        }`}
      >
        <div className="size-2 rounded-full bg-current" />
      </div>
      <span
        className={`font-display text-lg leading-none ${
          inverted ? "text-white" : "text-violet-50"
        }`}
      >
        Art By Vaishali
      </span>
    </div>
  );
}
