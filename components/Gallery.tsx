'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type { EventPhoto } from '@/lib/types';

/** Photo grid. Clicking a photo opens a lightbox (native <dialog>: Esc closes, focus is handled by the browser). */
export function Gallery({ photos, title }: { photos: EventPhoto[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const shown = photos.filter((p) => p.url);
  if (shown.length === 0) return null;

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (by: number) => setIndex((i) => (i + by + shown.length) % shown.length);
  const current = shown[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {shown.map((photo, i) => (
          <li key={photo.id}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-sand"
              aria-label={`Open photo ${i + 1} of ${shown.length}${photo.caption ? `: ${photo.caption}` : ''}`}
            >
              <Image
                src={photo.url!}
                alt={photo.caption || `${title} photo ${i + 1}`}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`${title} photos`}
        className="m-auto max-h-[100dvh] w-full max-w-5xl bg-transparent p-0 backdrop:bg-black/85"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        <div className="relative px-4 py-14 sm:px-14">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25"
            aria-label="Close"
          >
            ×
          </button>

          <div className="relative mx-auto aspect-[4/3] max-h-[78dvh] w-full">
            <Image
              key={current.id}
              src={current.url!}
              alt={current.caption || `${title} photo ${index + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <p className="mt-4 text-center text-white/85" aria-live="polite">
            {current.caption ? `${current.caption} · ` : ''}
            {index + 1} / {shown.length}
          </p>

          {shown.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                className="absolute left-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25 sm:left-3"
                aria-label="Previous photo"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25 sm:right-3"
                aria-label="Next photo"
              >
                ›
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
