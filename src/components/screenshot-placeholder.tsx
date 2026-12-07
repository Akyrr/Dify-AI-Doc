import fs from 'node:fs';
import path from 'node:path';
import { ImageIcon } from 'lucide-react';
import { ZoomableImage } from '@/components/zoomable-image';

interface ScreenshotPlaceholderProps {
  /** Nama file relatif terhadap folder `public/images/`, contoh: `mulai-cepat/01-login-dify.png` */
  file: string;
  /** Judul gambar yang ditampilkan di bagian atas sebelum gambar */
  title?: string;
  /** Penjelasan singkat tentang tampilan apa yang harus ada di screenshot ini (opsional) */
  caption?: string;
  /** Panduan tambahan bagian mana yang perlu disorot (opsional) */
  hint?: string;
}

export function ScreenshotPlaceholder({ file, title, caption, hint }: ScreenshotPlaceholderProps) {
  const normalized = file.replace(/^\/+/, '');
  const fullPath = path.join(process.cwd(), 'public', 'images', normalized);
  const exists = fs.existsSync(fullPath);

  if (exists) {
    return (
      <figure className="my-6 w-fit max-w-full overflow-hidden rounded-xl border border-fd-border bg-fd-card">
        <ZoomableImage
          src={`/images/${normalized}`}
          alt={title ?? caption ?? normalized}
          title={title}
          caption={caption}
        />
        {caption ? (
          <figcaption className="border-t border-fd-border bg-fd-muted/40 px-4 py-2.5 text-xs text-fd-muted-foreground">
            {caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <div className="my-6 flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-fd-border bg-fd-muted/30 px-6 py-8 text-center">
      <div className="flex size-10 items-center justify-center rounded-lg border border-fd-border bg-fd-card text-fd-muted-foreground">
        <ImageIcon className="size-5" />
      </div>
      <div className="max-w-lg space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-fd-primary">
          Placeholder Screenshot
        </p>
        <p className="text-sm font-medium text-fd-foreground">{caption}</p>
        {hint ? (
          <p className="text-xs text-fd-muted-foreground">{hint}</p>
        ) : null}
      </div>
      <code className="rounded-md border border-fd-border bg-fd-card px-2.5 py-1 text-xs text-fd-muted-foreground">
        public/images/{normalized}
      </code>
    </div>
  );
}
