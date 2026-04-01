import clsx from "clsx";

type StepIndicatorProps = {
  current: number;
  total: number;
};

export function StepIndicator({ current, total }: StepIndicatorProps) {
  return (
    <div className="card fade-in mb-6">
      <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-gold/75">
        <span>Guided Prayer</span>
        <span>
          Step {current} of {total}
        </span>
      </div>
      <div
        className="grid gap-2"
        style={{
          gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: total }, (_, index) => {
          const active = index < current;
          return (
            <span
              key={index}
              className={clsx(
                "h-2 rounded-full transition",
                active ? "bg-gold" : "bg-white/15"
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
