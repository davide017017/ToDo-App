import type { Metadata, Viewport } from 'next';
import './styles/globals.css';

const siteUrl = 'https://todo-app-davide-martinco.netlify.app';
const title = 'ToDo App: liste di attività nel browser';
const description = 'Crea più liste di attività, modificale, ordinale e filtrale. I dati restano salvati nel tuo browser, senza registrazione.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: 'ToDo App',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ToDo App con una lista della spesa su un foglio a quadretti' }],
    locale: 'it_IT',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/icon/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: { url: '/icon/icon-180.png', sizes: '180x180' },
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#12122b',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className="font-sans min-h-dvh flex flex-col">
        <div className="aurora" aria-hidden="true">
          <span className="aurora-teal" />
          <span className="aurora-violet" />
          <span className="aurora-magenta" />
        </div>
        <header className="border-b border-white/20 bg-[rgba(12,12,32,0.4)] text-center text-white">
          <h1 className="page-width py-3 text-xl font-semibold">ToDo App</h1>
        </header>
        <main className="page-width flex-grow py-6">
          {children}
        </main>
        <footer className="border-t border-white/20 bg-[rgba(12,12,32,0.4)] text-center text-white">
          <p className="page-width py-3 text-sm">© {new Date().getFullYear()} davide017017</p>
        </footer>
      </body>
    </html>
  );
}
