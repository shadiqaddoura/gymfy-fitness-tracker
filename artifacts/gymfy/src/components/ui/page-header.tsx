import type { ReactNode } from 'react';
import { Brand } from './brand';
import { PlateFace, type PlateColor } from './plate';

/** Coloured opening panel shared by every page. */
export function PageHeader({
  plate,
  brand,
  eyebrow,
  title,
  intro,
  children,
}: {
  plate: PlateColor;
  brand: string;
  eyebrow?: string;
  title: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <header
      data-plate={plate}
      className="plate-panel relative isolate overflow-hidden rounded-b-[2rem] px-5 pb-8 pt-[calc(env(safe-area-inset-top,0px)+0.75rem)] md:rounded-[2rem] md:p-10 lg:p-12"
    >
      <PlateFace
        lettering={brand}
        className="absolute -end-28 -top-24 -z-10 size-72 md:-end-24 md:-top-20 md:size-80 xl:-end-20 xl:-top-16 xl:size-[26rem]"
      />
      <Brand className="mb-24 md:hidden" />
      <div className="max-w-xl md:pe-24 md:pt-28 xl:pt-16 lg:max-w-2xl lg:pe-32">
        {eyebrow ? <p className="mb-2 font-semibold">{eyebrow}</p> : null}
        <h1 className="type-display">{title}</h1>
        <p className="mt-3 max-w-md text-base md:text-lg">{intro}</p>
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </header>
  );
}

/** Spacing for everything below the header. */
export function PageBody({ children }: { children: ReactNode }) {
  return (
    <div className="grid gap-6 px-4 pt-5 md:gap-8 md:px-0 md:pt-8">
      {children}
    </div>
  );
}
