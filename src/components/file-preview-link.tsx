'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, Download, FileText, X } from 'lucide-react';

interface FilePreviewLinkProps {
  file: string;
  children?: React.ReactNode;
}

export function FilePreviewLink({ file, children }: FilePreviewLinkProps) {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);

  const fileName = file.split('/').pop() ?? 'File';
  const isImage = /\.(png|jpe?g|webp|gif|svg)$/i.test(file);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    async function handleCopy() {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  async function handleOpen() {
    setOpen(true);
    if (isImage || content !== null) return;

    setLoading(true);
    setError(false);
    try {
      const res = await fetch(file);
      if (!res.ok) throw new Error('Failed to load');
      const text = await res.text();
      setContent(text);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="inline cursor-pointer font-medium text-fd-primary underline decoration-fd-primary/50 underline-offset-4 transition-colors hover:decoration-fd-primary"
      >
        {children ?? fileName}
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs not-prose"
            onClick={() => setOpen(false)}
          >
          <div
            className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-fd-border bg-fd-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-fd-border bg-fd-card px-4 py-3">
              <div className="flex min-w-0 items-center gap-2">
                <FileText className="size-4 shrink-0 text-fd-muted-foreground" />
                <span className="truncate text-sm font-medium text-fd-foreground">
                  {fileName}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {!isImage && (
                  <button
                    type="button"
                    onClick={handleCopy}
                    disabled={!content}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-fd-border bg-fd-background px-3 py-1.5 text-xs font-medium text-fd-foreground transition-colors hover:bg-fd-muted disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3.5 text-green-500" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                )}
                <a
                  href={file}
                  download
                  className="inline-flex items-center gap-1.5 rounded-md bg-fd-primary px-3 py-1.5 text-xs font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Download className="size-3.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup preview"
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-fd-muted-foreground transition-colors hover:bg-fd-muted hover:text-fd-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto overscroll-contain p-4">
              {isImage ? (
                <img
                  src={file}
                  alt={fileName}
                  className="mx-auto max-h-[70vh] w-auto rounded-lg object-contain"
                />
              ) : (
                <>
                  {loading && (
                    <p className="text-sm text-fd-muted-foreground">Memuat isi file...</p>
                  )}
                  {error && (
                    <p className="text-sm text-red-500">
                      Gagal memuat preview file. Silakan klik tombol Download di pojok kanan atas.
                    </p>
                  )}
                  {!loading && !error && content !== null && (
                    <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-fd-foreground">
                      {content}
                    </pre>
                  )}
                </>
              )}
            </div>
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
