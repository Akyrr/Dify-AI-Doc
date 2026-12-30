'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { useTheme } from 'next-themes';

const MIN_SCALE = 1;
const MAX_SCALE = 8;

export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, '');
  const { resolvedTheme } = useTheme();
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<boolean>(false);
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;

    async function renderChart() {
      try {
        const mermaid = (await import('mermaid')).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          fontFamily: 'inherit',
          theme: resolvedTheme === 'dark' ? 'dark' : 'neutral',
        });

        const { svg: rendered } = await mermaid.render(`mermaid-${id}`, chart.trim());
        if (active) {
          setSvg(rendered);
          setError(false);
        }
      } catch {
        if (active) {
          setError(true);
        }
      }
    }

    renderChart();
    return () => {
      active = false;
    };
  }, [chart, id, resolvedTheme]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === '+' || e.key === '=') setScale((s) => Math.min(MAX_SCALE, +(s + 0.25).toFixed(2)));
      if (e.key === '-') setScale((s) => Math.max(MIN_SCALE, +(s - 0.25).toFixed(2)));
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
  }, [open]);

  if (error) {
    return (
      <pre className="my-4 overflow-x-auto rounded-lg border border-fd-border bg-fd-muted p-4 text-xs">
        <code>{chart.trim()}</code>
      </pre>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setScale(3);
          setOffset({ x: 0, y: 0 });
          setOpen(true);
        }}
        className="my-6 flex w-full justify-center overflow-x-auto rounded-xl border border-fd-border bg-fd-card p-4 cursor-zoom-in [&_svg]:max-w-full"
        dangerouslySetInnerHTML={{ __html: svg }}
      />

      {open ? (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-black/85 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="flex items-center justify-between gap-4 border-b border-white/10 bg-black/60 px-4 py-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm font-medium">Diagram Mermaid</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setScale((s) => Math.max(MIN_SCALE, +(s - 0.25).toFixed(2)))}
                disabled={scale <= MIN_SCALE}
                aria-label="Zoom out"
                className="inline-flex size-8 items-center justify-center rounded-md border border-white/15 bg-white/10 hover:bg-white/20 disabled:opacity-40"
              >
                <ZoomOut className="size-4" />
              </button>
              <span className="min-w-12 text-center text-xs tabular-nums">{Math.round(scale * 100)}%</span>
              <button
                type="button"
                onClick={() => setScale((s) => Math.min(MAX_SCALE, +(s + 0.25).toFixed(2)))}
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
            className={`relative flex flex-1 items-center justify-center overflow-hidden p-6 select-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            onClick={() => {
              if (!dragging) setOpen(false);
            }}
            onMouseMove={(e) => {
              if (!dragging) return;
              setOffset((o) => ({
                x: e.clientX - dragStart.current.x,
                y: e.clientY - dragStart.current.y,
              }));
            }}
            onMouseUp={() => setDragging(false)}
            onMouseLeave={() => setDragging(false)}
          >
            <div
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
              className={`max-h-[82vh] max-w-[90vw] ${dragging ? '' : 'transition-transform duration-150'}`}
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
