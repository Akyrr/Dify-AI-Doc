import { Download, FileText } from 'lucide-react';

interface FileCardProps {
  file: string;
  title?: string;
  description?: string;
}

export function FileCard({ file, title, description }: FileCardProps) {
  const fileName = title ?? file.split('/').pop() ?? 'Download File';

  return (
    <div className="my-3 flex items-center justify-between gap-4 rounded-lg border border-fd-border bg-fd-card px-4 py-3 text-sm not-prose">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-md border border-fd-border bg-fd-muted/50 text-fd-muted-foreground">
          <FileText className="size-4" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium text-fd-foreground">{fileName}</p>
          {description && (
            <p className="truncate text-xs text-fd-muted-foreground">{description}</p>
          )}
        </div>
      </div>
      <a
        href={file}
        download
        className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-fd-primary px-3 py-1.5 text-xs font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
      >
        <Download className="size-3.5" />
        Download
      </a>
    </div>
  );
}
