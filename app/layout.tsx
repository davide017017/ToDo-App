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
  themeColor: '#bfdbfe',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className="bg-gradient-to-br from-blue-900 to-black font-sans min-h-screen flex flex-col">
        <header className="bg-gradient-to-b from-blue-200 to-blue-400 text-blue-950 p-4 text-center border-b border-blue-500 shadow-lg">
          <h1 className="text-2xl font-bold tracking-wide">ToDo App</h1>
        </header>
        <main className="w-full lg:max-w-lg mx-auto px-3 py-6 sm:px-8 lg:px-0 lg:py-10 flex-grow">
          {children}
        </main>
        <footer className="bg-gradient-to-t from-blue-200 to-blue-400 text-blue-950 p-4 text-center border-t border-blue-500">
          <p className="text-sm">© {new Date().getFullYear()} davide017017</p>
        </footer>
      </body>
    </html>
  );
}
