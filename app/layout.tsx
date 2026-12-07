import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Geist, Geist_Mono, Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import { APP_DESCRIPTION, APP_NAME } from '@/lib/constants';
import './globals.css';
import GhostFibers from '@/components/GhostFibers';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: APP_NAME,
  description: APP_DESCRIPTION,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={cn(
        'h-full',
        'antialiased',
        geistSans.variable,
        geistMono.variable,
        'font-sans',
        inter.variable,
      )}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="absolute inset-0 z-[-1] w-full h-screen">
            <GhostFibers
              glowColor="#8b5cf6"
              layers={3}
              twist={1.6}
              threads={72}
              fiberStyle="dots"
              depthOfField={0.85}
              hoverEffect="focus"
              intro
              mouseInteraction
              lineColor="#ffffff"
              secondaryColor="#2dd4bf"
              gradient="across"
              waves={1.2}
              volume={0.7}
              spread={1.25}
              scale={1}
              rotation={18}
              perspective={0.65}
              density={1}
              thickness={1}
              tips={0}
              foldGlow={1.3}
              speed={0.5}
              flow={0.4}
              rollSpeed={0.15}
              focusDepth={0}
              particles={0.5}
              sparkle={0.5}
              glow={0.8}
              brightness={1}
              vignette={0.3}
              grain={0.06}
              mouseStrength={1}
              pulseOnClick
              lightMode={false}
              style={{ width: '100%', height: '900px', position: 'relative' }}
            />
          </div>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
