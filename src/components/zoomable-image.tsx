'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

interface ZoomableImageProps {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  onPrev?: () => void;
  onNext?: () => void;
  counter?: string;
}

const MIN_SCALE = 1;
const MAX_SCALE = 3;

export function ZoomableImage({
  src,
  alt,
  title,
  caption,
  onPrev,
  onNext,
  counter,
}: ZoomableImageProps) {
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const viewportRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const clampOffset = useCallback((x: number, y: number, currentScale: number) => {
    if (currentScale <= 1) return { x: 0, y: 0 };
    const img = imgRef.current;
    const maxX = img ? ((currentScale - 1) * img.clientWidth) / 2 + 40 : 400;
    const maxY = img ? ((currentScale - 1) * img.clientHeight) / 2 + 40 : 300;
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  }, []);

  const updateScale = useCallback(
    (nextScale: number) => {
      const clamped = Math.max(MIN_SCALE, Math.min(MAX_SCALE, +nextScale.toFixed(2)));
      setScale(clamped);
      setOffset((o) => clampOffset(o.x, o.y, clamped));
    },
    [clampOffset]
  );

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'ArrowLeft' && onPrev) {
        e.preventDefault();
        setScale(1);
        setOffset({ x: 0, y: 0 });
        onPrev();
      }
      if (e.key === 'ArrowRight' && onNext) {
        e.preventDefault();
        setScale(1);
        setOffset({ x: 0, y: 0 });
        onNext();
      }
      if (e.key === '+' || e.key === '=') updateScale(scale + 0.25);
      if (e.key === '-') updateScale(scale - 0.25);
      if (e.key === '0') {
        setScale(1);
        setOffset({ x: 0, y: 0 });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, scale, updateScale, onPrev, onNext]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!open || !el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (e.shiftKey) {
        const delta = e.deltaX !== 0 ? e.deltaX : e.deltaY;
        setOffset((o) => clampOffset(o.x - delta, o.y, scale));
        return;
      }

      const deltaScale = e.deltaY < 0 ? 0.15 : -0.15;
      updateScale(scale + deltaScale);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [open, scale, clampOffset, updateScale]);

  const handleOpen = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
    setOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="group relative block max-w-full overflow-hidden cursor-zoom-in focus:outline-none"
        aria-label={`Perbesar gambar: ${title ?? alt}`}
      >
        <img
          src={src}
          alt={alt}
          className="m-0! block max-w-full h-auto transition-transform duration-200 group-hover:scale-[1.01]"
        />
        {title ? (
          <div className="pointer-events-none absolute inset-x-0 top-0 bg-black/65 px-4 py-2 text-left text-sm font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
            {title}
          </div>
        ) : null}
        <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-black/65 px-2.5 py-1 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
          <ZoomIn className="size-3.5" />
          Klik untuk perbesar
        </span>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-black/85 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={title ?? alt}
        >
          <div
            className="flex items-center justify-between gap-4 border-b border-white/10 bg-black/60 px-4 py-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="truncate text-sm font-medium">{title ?? alt}</span>
              {counter ? (
                <span className="shrink-0 rounded bg-white/15 px-2 py-0.5 text-xs tabular-nums text-white/90">
                  {counter}
                </span>
              ) : null}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => updateScale(scale - 0.25)}
                disabled={scale <= MIN_SCALE}
                aria-label="Zoom out"
                className="inline-flex size-8 items-center justify-center rounded-md border border-white/15 bg-white/10 hover:bg-white/20 disabled:opacity-40"
              >
                <ZoomOut className="size-4" />
              </button>
              <span className="min-w-12 text-center text-xs tabular-nums">
                {Math.round(scale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => updateScale(scale + 0.25)}
                disabled={scale >= MAX_SCALE}
                aria-label="Zoom in"
                className="inline-flex size-8 items-center justify-center rounded-md border border-white/15 bg-white/10 hover:bg-white/20 disabled:opacity-40"
              >
                <ZoomIn className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setScale(1);
                  setOffset({ x: 0, y: 0 });
                }}
                aria-label="Reset zoom"
                className="inline-flex size-8 items-center justify-center rounded-md border border-white/15 bg-white/10 hover:bg-white/20"
              >
                <RotateCcw className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup preview"
                className="ml-2 inline-flex size-8 items-center justify-center rounded-md border border-white/15 bg-white/10 hover:bg-white/20"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          <div
            ref={viewportRef}
            className={`relative flex flex-1 items-center justify-center overflow-hidden p-6 select-none ${
              dragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            onClick={() => {
              if (!dragging) setOpen(false);
            }}
            onMouseMove={(e) => {
              if (!dragging) return;
              setOffset(
                clampOffset(
                  e.clientX - dragStart.current.x,
                  e.clientY - dragStart.current.y,
                  scale
                )
              );
            }}
            onMouseUp={() => setDragging(false)}
            onMouseLeave={() => setDragging(false)}
          >
            <img
              ref={imgRef}
              src={src}
              alt={alt}
              draggable={false}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => {
                e.stopPropagation();
                setDragging(true);
                dragStart.current = {
                  x: e.clientX - offset.x,
                  y: e.clientY - offset.y,
                };
              }}
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              }}
              className={`max-h-[82vh] max-w-[90vw] object-contain ${
                dragging ? '' : 'transition-transform duration-150'
              }`}
            />

            {onPrev ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setScale(1);
                  setOffset({ x: 0, y: 0 });
                  onPrev();
                }}
                aria-label="Gambar sebelumnya"
                className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
              >
                <ChevronLeft className="size-5" />
              </button>
            ) : null}

            {onNext ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setScale(1);
                  setOffset({ x: 0, y: 0 });
                  onNext();
                }}
                aria-label="Gambar berikutnya"
                className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
              >
                <ChevronRight className="size-5" />
              </button>
            ) : null}
          </div>

          {caption ? (
            <div
              className="border-t border-white/10 bg-black/60 px-4 py-2.5 text-center text-xs text-white/80"
              onClick={(e) => e.stopPropagation()}
            >
              {caption}
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
