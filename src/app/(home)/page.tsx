import Link from 'next/link';
import { ArrowRight, BookOpen, GitBranch, Terminal, Workflow } from 'lucide-react';

const highlights = [
  {
    icon: Workflow,
    title: 'Visual Node Orchestration',
    description:
      'Rangkai alur kerja AI secara visual dari Start, LLM, IF/ELSE, hingga Output tanpa boilerplate backend.',
    href: '/docs/konsep-workflow/arsitektur-visual-node',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Base & RAG',
    description:
      'Hubungkan dokumen PDF, Notion, atau web ke dalam pipeline RAG dengan chunking dan reranking.',
    href: '/docs/knowledge-base',
  },
  {
    icon: GitBranch,
    title: 'Agent, Tools & MCP',
    description:
      'Berikan kemampuan otonom pada LLM dengan Function Calling, ReAct, Plugin, dan Model Context Protocol.',
    href: '/docs/agent-dan-tools',
  },
  {
    icon: Terminal,
    title: 'Siap Produksi & API',
    description:
      'Publikasikan aplikasi sebagai WebApp instan atau integrasikan ke sistem Anda lewat Service API.',
    href: '/docs/publikasi-dan-api',
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-20 md:py-28">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-fd-foreground sm:text-5xl">
            Bangun Aplikasi AI dengan Visual Node di Dify.ai
          </h1>
          <p className="text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
            Dokumentasi terstruktur untuk memahami cara kerja Dify.ai: mulai dari konsep
            Workflow dan Chatflow, fungsi setiap node visual, integrasi Knowledge Base (RAG),
            hingga publikasi ke produksi melalui API.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/docs"
            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          >
            <span>Dokumentasi</span>
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/docs/mulai-cepat"
            className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
          >
            <span>Mulai Cepat</span>
          </Link>
        </div>
      </section>

      <section className="border-t border-fd-border bg-fd-muted/30">
        <div className="mx-auto grid w-full max-w-5xl gap-4 px-6 py-14 sm:grid-cols-2">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col gap-3 rounded-xl border border-fd-border bg-fd-card p-6 transition-colors hover:border-fd-primary/40 hover:bg-fd-accent/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-9 items-center justify-center rounded-lg border border-fd-border bg-fd-secondary">
                    <Icon className="size-4 text-fd-foreground" />
                  </div>
                  <ArrowRight className="size-4 text-fd-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </div>
                <h2 className="text-base font-semibold text-fd-foreground">{item.title}</h2>
                <p className="text-sm leading-relaxed text-fd-muted-foreground">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
