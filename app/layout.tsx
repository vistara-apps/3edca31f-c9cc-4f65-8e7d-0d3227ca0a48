import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Splitr - Effortlessly split revenue with your collaborators',
  description: 'A Base MiniApp that automates fund splitting and distribution among collaborators for various projects.',
  openGraph: {
    title: 'Splitr',
    description: 'Effortlessly split revenue with your collaborators',
    images: ['/og-image.png'],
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
          <div className="min-h-screen bg-background">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
