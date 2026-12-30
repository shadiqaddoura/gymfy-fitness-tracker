/** Decorative fill bar. Always show the same figures as text beside it. */
export function Meter({ value, max }: { value: number; max: number }) {
  const percent = Math.min(100, (value / max) * 100);
  return (
    <div aria-hidden className="h-4 overflow-hidden rounded-full bg-raised">
      <div
        className="h-full rounded-full bg-plate"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
