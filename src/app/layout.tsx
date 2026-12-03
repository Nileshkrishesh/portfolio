import type { Metadata } from 'next'
import { Newsreader, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MotionProvider } from '@/components/ui/MotionPrimitives'
import { ThemeProvider } from '@/components/theme/ThemeProvider'
import {
  personalInfo,
  navLinks,
  socialLinks,
  resumePath,
  primaryUniversity,
} from '@/data/portfolio'
import { getSiteUrl } from '@/lib/site'

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${personalInfo.name} — ${personalInfo.positioning}`,
  description: personalInfo.heroSummary,
  keywords: [
    personalInfo.name,
    'Robotics Engineering',
    'Artificial Intelligence',
    'Machine Learning',
    'Embedded Systems',
    'IIT Mandi CAIR',
    'Lovely Professional University',
    'ESP32',
    'IoT',
  ],
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: `${personalInfo.name} — Portfolio`,
    title: `${personalInfo.name} — ${personalInfo.title}`,
    description: personalInfo.heroSummary,
    images: personalInfo.image
      ? [
          {
            url: personalInfo.image,
            width: 800,
            height: 800,
            alt: `${personalInfo.name} — ${personalInfo.positioning}`,
          },
        ]
      : undefined,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${personalInfo.name} — ${personalInfo.title}`,
    description: personalInfo.heroSummary,
    images: personalInfo.image ? [personalInfo.image] : undefined,
  },
  robots: {
    index: true,
    follow: true,
  },
}

const themeInitScript = `(function(){try{var k='portfolio-theme';var s=localStorage.getItem(k);var t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var r=document.documentElement;r.setAttribute('data-theme',t);if(t==='dark'){r.classList.add('dark');}else{r.classList.remove('dark');}var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement('meta');m.setAttribute('name','theme-color');document.head.appendChild(m);}m.setAttribute('content',t==='dark'?'#111214':'#F6F4EF');}catch(e){}})();`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: personalInfo.name,
    url: siteUrl,
    email: `mailto:${personalInfo.email}`,
    jobTitle: personalInfo.title,
    description: personalInfo.heroSummary,
    image: personalInfo.image ? `${siteUrl}${personalInfo.image}` : undefined,
    address: {
      '@type': 'PostalAddress',
      addressRegion: personalInfo.location,
    },
    affiliation: primaryUniversity
      ? {
          '@type': 'CollegeOrUniversity',
          name: primaryUniversity,
        }
      : undefined,
    sameAs: socialLinks
      .filter((s) => !s.url.startsWith('mailto:'))
      .map((s) => s.url),
  }

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${dmSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-bg text-text antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <MotionProvider>
            <Navbar
              links={navLinks}
              personalName={personalInfo.name}
              monogram={personalInfo.monogram}
              resumePath={resumePath}
            />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer
              personalName={personalInfo.name}
              positioning={personalInfo.positioning}
              location={personalInfo.location}
              navLinks={navLinks}
              socialLinks={socialLinks}
            />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
