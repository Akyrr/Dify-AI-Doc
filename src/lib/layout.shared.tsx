import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { DifyLogo } from '@/components/dify-logo';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2">
          <DifyLogo />
          <span className="text-sm font-bold tracking-tight text-fd-foreground">
            Tutorial
          </span>
        </span>
      ),
    },
  };
}
