import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    template: '%s | Dokumentasi Tutorial Dify.ai',
    default: 'Dokumentasi Tutorial Dify.ai',
  },
  description:
    'Panduan lengkap dan tutorial berbahasa Indonesia untuk membangun aplikasi AI berbasis visual node dengan Dify.ai.',
};

const idTranslations = {
  Search: 'Cari dokumentasi...',
  'No results found': 'Tidak ada hasil ditemukan',
  'Search failed': 'Pencarian gagal',
  'On this page': 'Di halaman ini',
  'No Headings': 'Tidak ada subjudul',
  'Table of Contents': 'Daftar Isi',
  'Next Page': 'Halaman Berikutnya',
  'Previous Page': 'Halaman Sebelumnya',
  'Last updated on': 'Terakhir diperbarui pada',
  'Copy Text': 'Salin',
  'Copied Text': 'Disalin',
  Theme: 'Tema',
  'Page Not Found': 'Halaman Tidak Ditemukan',
  'Back to Home': 'Kembali ke Beranda',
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
        <RootProvider i18n={{ locale: 'id', translations: idTranslations }}>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
