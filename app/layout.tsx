import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'BaseFlow Assistant',
  description: 'Navigate and build on Base – instantly.',
  openGraph: {
    title: 'BaseFlow Assistant',
    description: 'Navigate and build on Base – instantly.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
