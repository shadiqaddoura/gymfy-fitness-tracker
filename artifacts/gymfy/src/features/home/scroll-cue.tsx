'use client';

import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

/** Scrolling further than this counts as having found that the page scrolls. */
const DISMISS_AFTER_PX = 24;

/**
 * Phone-only hint that more content sits below the fold. It shows at the top of
 * the page, and only while the element `untilId` is still out of view.
 */
export function ScrollCue({
  label,
  targetId,
  untilId,
}: {
  label: string;
  targetId: string;
  untilId: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function update() {
      const until = document.getElementById(untilId);
      const nav = document.querySelector('nav');
      if (!until || !nav) return;
      setVisible(
        window.scrollY <= DISMISS_AFTER_PX &&
          until.getBoundingClientRect().bottom >
            nav.getBoundingClientRect().top,
      );
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [untilId]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(var(--nav-height)+var(--safe-bottom)+0.5rem)] z-10 flex justify-center px-4 md:hidden">
      <a
        href={`#${targetId}`}
        className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm font-medium text-ink shadow-md"
      >
        {label}
        <ChevronDown aria-hidden className="size-4 shrink-0" />
      </a>
    </div>
  );
}
