import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { DifyLogo } from '@/components/dify-logo';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <DifyLogo />,
    },
  };
}
