import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';

export const metadata = {
  title: {
    template: '%s | Dokumentasi Tutorial Dify.ai',
    default: 'Dokumentasi Tutorial Dify.ai',
  },
  description:
    'Panduan lengkap dan tutorial berbahasa Indonesia untuk membangun aplikasi AI berbasis visual node dengan Dify.ai.',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="flex flex-col min-h-screen font-sans antialiased">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
