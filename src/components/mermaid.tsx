'use client';

import { useEffect, useId, useState } from 'react';
import { useTheme } from 'next-themes';

export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, '');
  const { resolvedTheme } = useTheme();
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    async function renderChart() {
      try {
        const mermaid = (await import('mermaid')).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'loose',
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

  if (error) {
    return (
      <pre className="my-4 overflow-x-auto rounded-lg border border-fd-border bg-fd-muted p-4 text-xs">
        <code>{chart.trim()}</code>
      </pre>
    );
  }

  return (
    <div
      className="my-6 flex justify-center overflow-x-auto rounded-xl border border-fd-border bg-fd-card p-4 [&_svg]:max-w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
