export const mainContentId = 'main-content';

export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href={`#${mainContentId}`}
      className="fixed start-4 top-4 z-30 inline-flex min-h-12 -translate-y-24 items-center rounded-full bg-ink px-5 font-semibold text-canvas focus:translate-y-0"
    >
      {label}
    </a>
  );
}
