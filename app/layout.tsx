import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  metadataBase: new URL('https://sajanbisht.dev'),
  title: 'Sajan Bisht — AI/ML & Full Stack Engineer',
  description: 'Portfolio of Sajan Bisht — AI/ML Engineer, Full Stack Developer, and Competitive Programmer from Dehradun, India.',
  keywords: ['Sajan Bisht', 'AI/ML Engineer', 'Full Stack Developer', 'Software Engineer', 'Competitive Programming'],
  authors: [{ name: 'Sajan Bisht' }],
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    title: 'Sajan Bisht — AI/ML & Full Stack Engineer',
    description: 'Portfolio of Sajan Bisht — AI/ML Engineer, Full Stack Developer, and Competitive Programmer.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Sajan Bisht' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sajan Bisht — AI/ML & Full Stack Engineer',
    description: 'Portfolio of Sajan Bisht — AI/ML Engineer, Full Stack Developer, and Competitive Programmer.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
