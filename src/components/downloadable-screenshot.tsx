import fs from 'node:fs';
import path from 'node:path';
import { Download, ImageIcon } from 'lucide-react';
import { ZoomableImage } from '@/components/zoomable-image';

interface DownloadableScreenshotProps {
  /** Nama file relatif terhadap folder `public/images/`, contoh: `menyambung-nobox/bluder-beef-cheese.png` */
  file: string;
  /** Judul gambar yang ditampilkan di bagian atas sebelum gambar */
  title?: string;
  /** Penjelasan singkat tentang tampilan apa yang harus ada di screenshot ini (opsional) */
  caption?: string;
  /** Panduan tambahan bagian mana yang perlu disorot (opsional) */
  hint?: string;
}

export function DownloadableScreenshot({
  file,
  title,
  caption,
  hint,
}: DownloadableScreenshotProps) {
  const normalized = file.replace(/^\/+/, '');
  const fullPath = path.join(process.cwd(), 'public', 'images', normalized);
  const exists = fs.existsSync(fullPath);

  if (exists) {
    return (
      <figure className="my-6 w-fit max-w-full overflow-hidden rounded-xl border border-fd-border bg-fd-card not-prose">
        <div className="relative">
          <ZoomableImage
            src={`/images/${normalized}`}
            alt={title ?? caption ?? normalized}
            title={title}
            caption={caption}
          />
          <a
            href={`/images/${normalized}`}
            download
            className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-fd-border bg-fd-background/90 px-2.5 py-1.5 text-xs font-medium text-fd-foreground shadow-sm backdrop-blur-xs transition-colors hover:bg-fd-muted"
          >
            <Download className="size-3.5" />
            Download
          </a>
        </div>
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
          Placeholder Screenshot (Downloadable)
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
