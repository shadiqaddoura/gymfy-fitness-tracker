import { useId } from 'react';
import { cn } from '@/lib/cn';

export type PlateColor = 'red' | 'blue' | 'yellow' | 'green' | 'chalk';

/** Decorative face-on bumper plate. Colours come from the nearest data-plate. */
export function PlateFace({
  lettering,
  className,
}: {
  lettering: string;
  className?: string;
}) {
  const pathId = useId();
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden
      className={cn('animate-plate-turn', className)}
    >
      <defs>
        <path
          id={pathId}
          d="M200 200m-134 0a134 134 0 1 1 268 0a134 134 0 1 1-268 0"
        />
      </defs>
      <circle cx="200" cy="200" r="199" className="fill-plate-deep" />
      <g className="stroke-on-plate" fill="none">
        <circle cx="200" cy="200" r="186" strokeWidth="2" opacity="0.35" />
        <circle cx="200" cy="200" r="108" strokeWidth="2" opacity="0.35" />
      </g>
      <circle cx="200" cy="200" r="94" className="fill-plate" />
      <circle
        cx="200"
        cy="200"
        r="44"
        className="fill-plate-deep stroke-on-plate"
        strokeWidth="9"
      />
      <circle cx="200" cy="200" r="20" className="fill-on-plate" />
      {/* Set on the text only, so the SVG's logical position still mirrors. */}
      <text
        style={{ direction: 'ltr' }}
        className="fill-on-plate font-display"
        fontSize="54"
        fontWeight="800"
        letterSpacing="5"
        textAnchor="middle"
      >
        <textPath href={`#${pathId}`} startOffset="25%">
          {lettering}
        </textPath>
        <textPath href={`#${pathId}`} startOffset="75%">
          {lettering}
        </textPath>
      </text>
    </svg>
  );
}

export type PlateWeight = 25 | 20 | 15 | 10 | 5;

/** Competition colours by weight. */
const loadedPlates: Record<
  PlateWeight,
  { color: PlateColor; shape: string }
> = {
  25: { color: 'red', shape: 'h-full w-4' },
  20: { color: 'blue', shape: 'h-full w-3.5' },
  15: { color: 'yellow', shape: 'h-[86%] w-3' },
  10: { color: 'green', shape: 'h-[72%] w-2.5' },
  5: { color: 'chalk', shape: 'h-[54%] w-2' },
};

/** Side view of one loaded end of the bar; follows the reading direction. */
export function LoadedBar({
  plates,
  label,
  className,
}: {
  plates: PlateWeight[];
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn('flex h-16 w-32 items-center', className)}
    >
      <span className="h-1.5 min-w-3 flex-1 rounded-s-full bg-steel" />
      <span className="me-0.5 h-6 w-2 rounded-sm bg-steel" />
      {plates.map((weight, index) => {
        const { color, shape } = loadedPlates[weight];
        return (
          <span
            key={index}
            data-plate={color}
            className={cn(
              'me-0.5 animate-plate-load rounded-[0.25rem] border-e-4 border-plate-deep bg-plate',
              shape,
            )}
            style={{ animationDelay: `${index * 90}ms` }}
          />
        );
      })}
      <span className="h-3 min-w-4 flex-1 rounded-e-sm bg-steel" />
    </div>
  );
}
