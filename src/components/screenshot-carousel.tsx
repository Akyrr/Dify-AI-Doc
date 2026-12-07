'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ZoomableImage } from '@/components/zoomable-image';

export interface CarouselItem {
  src: string;
  title: string;
  caption?: string;
}

export function ScreenshotCarousel({ items }: { items: CarouselItem[] }) {
  const [index, setIndex] = useState(0);
  const current = items[index];

  if (!current) return null;

  const prev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <figure className="my-6 w-fit max-w-full overflow-hidden rounded-xl border border-fd-border bg-fd-card">
      <div className="group/carousel relative">
        <ZoomableImage
          src={current.src}
          alt={current.title}
          title={current.title}
          caption={current.caption}
          onPrev={items.length > 1 ? prev : undefined}
          onNext={items.length > 1 ? next : undefined}
          counter={items.length > 1 ? `${index + 1} / ${items.length}` : undefined}
        />

        <button
          type="button"
          onClick={prev}
          aria-label="Gambar sebelumnya"
          className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 hover:bg-black/80 group-hover/carousel:opacity-100"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Gambar berikutnya"
          className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 hover:bg-black/80 group-hover/carousel:opacity-100"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-fd-border bg-fd-muted/40 px-4 py-2.5">
        {current.caption ? (
          <figcaption className="text-xs text-fd-muted-foreground">{current.caption}</figcaption>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-1.5 shrink-0">
          {items.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Pilih gambar ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-5 bg-fd-primary' : 'w-2 bg-fd-border hover:bg-fd-muted-foreground'
              }`}
            />
          ))}
        </div>
      </div>
    </figure>
  );
}
