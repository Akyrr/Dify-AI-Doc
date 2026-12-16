import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Mermaid } from '@/components/mermaid';
import { ScreenshotPlaceholder } from '@/components/screenshot-placeholder';
import { ScreenshotCarousel } from '@/components/screenshot-carousel';
import { FileCard } from '@/components/file-card';
import { FilePreviewLink } from '@/components/file-preview-link';
import { DownloadableScreenshot } from '@/components/downloadable-screenshot';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Tab,
    Tabs,
    Step,
    Steps,
    Accordion,
    Accordions,
    Mermaid,
    ScreenshotPlaceholder,
    ScreenshotCarousel,
    FileCard,
    FilePreviewLink,
    DownloadableScreenshot,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
