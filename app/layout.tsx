import './globals.css';
import type { Metadata } from 'next';
import { Inter, Poppins, JetBrains_Mono } from 'next/font/google';
import { LoadingScreen } from '@/components/portfolio/LoadingScreen';
import { CustomCursor } from '@/components/portfolio/CustomCursor';
import { BackgroundOrbs } from '@/components/portfolio/BackgroundOrbs';
import { MouseGlow } from '@/components/portfolio/MouseGlow';
import { ScrollProgress } from '@/components/portfolio/ScrollProgress';
import { Navbar } from '@/components/portfolio/Navbar';
import { Footer } from '@/components/portfolio/Footer';
import { PageTransition } from '@/components/portfolio/PageTransition';
import { ResumeModal } from '@/components/portfolio/ResumeModal';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ambarish-sj.portfolio.dev'),
  title: 'Ambarish SJ — AI & Full Stack Developer',
  description:
    'Portfolio of Ambarish SJ, an aspiring AI & Full Stack Developer at PSNA College of Engineering & Technology. Turning ideas into intelligent digital experiences.',
  keywords: [
    'Ambarish SJ',
    'AI Developer',
    'Full Stack Developer',
    'Python Developer',
    'Web Developer',
    'Machine Learning',
    'PSNA College of Engineering',
    'Portfolio',
  ],
  authors: [{ name: 'Ambarish SJ' }],
  creator: 'Ambarish SJ',
  openGraph: {
    title: 'Ambarish SJ — AI & Full Stack Developer',
    description:
      'Turning ideas into intelligent digital experiences. Explore projects, skills, and certifications.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Ambarish SJ Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ambarish SJ — AI & Full Stack Developer',
    description:
      'Turning ideas into intelligent digital experiences. Explore projects, skills, and certifications.',
  },
  robots: {
    index: true,
    follow: true,
  },
  themeColor: '#050707',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${poppins.variable} ${mono.variable} font-sans antialiased scanlines`}
      >
        <LoadingScreen />
        <CustomCursor />
        <BackgroundOrbs />
        <MouseGlow />
        <ScrollProgress />
        <Navbar />
        <main className="relative">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <ResumeModal />
      </body>
    </html>
  );
}
