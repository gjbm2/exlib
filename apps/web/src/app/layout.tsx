import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ExLib — Share Your Library',
  description: 'Scan your bookshelves, build your library, share with friends.',
  openGraph: {
    title: 'ExLib — Share Your Library',
    description: 'Scan your bookshelves, build your library, share with friends.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        backgroundColor: '#16213e',
        color: '#e2e2e2',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}>
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 24px',
          borderBottom: '1px solid #1a1a3e',
        }}>
          <a href="/" style={{
            fontSize: 24,
            fontWeight: 800,
            color: '#e94560',
            textDecoration: 'none',
            letterSpacing: 1,
          }}>
            ExLib
          </a>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
