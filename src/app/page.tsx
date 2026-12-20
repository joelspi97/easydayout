import Image from 'next/image';
import type { ReactElement } from 'react';
import { panel, primaryAction } from './styles';

export default function Home(): ReactElement {
  return (
    <div className="relative isolate flex flex-1 flex-col items-center gap-[clamp(5rem,20svh,14rem)] bg-harbour px-4 pt-[clamp(1.5rem,3.5vw,4rem)] pb-16">
      <Image
        alt=""
        className="-z-10 object-cover object-top"
        fill
        preload
        sizes="100vw"
        src="/images/sydney-harbour.png"
      />
      <div className="text-center text-intro font-semibold text-balance max-md:rounded-panel max-md:bg-harbour/94 max-md:shadow-intro">
        <h1 className="mb-2 text-title font-extrabold tracking-[-0.045em]">
          What's your ideal day out?
        </h1>
        <p>Plan a walking itinerary in Sydney.</p>
      </div>
      <div className={`${panel} border-primary`}>
        <p className="mb-4 text-lg font-semibold">
          Plan as a guest. No account needed.
        </p>
        <details>
          <summary className={primaryAction}>How it works</summary>
          <p className="mt-4 text-pretty">
            Describe what you'd like to do and choose a start time and duration. EasyDayOut puts together up to four stops with walking times in between.
          </p>
          <p className="mt-3 text-pretty text-secondary-text">
            Try something like “I've got three hours for coffee, a harbour walk and a browse through a bookshop.”
          </p>
        </details>
      </div>
    </div>
  );
}
