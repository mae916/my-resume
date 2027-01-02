import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import FloatingBtn from '@/components/FloatingBtn';
import HideOnPath from '@/components/HideOnPath';
import Analytics from '@/components/Analytics';
import { getYearsOfExperience } from '@/lib/career';
import '../styles/globals.css';

// 경력 연차 (공통 유틸리티 사용)
const yearsOfExperience = getYearsOfExperience();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F5F7' },
    { media: '(prefers-color-scheme: dark)', color: '#F5F5F7' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://profile.jinproject.xyz'),
  title: {
    default: '풀스택 개발자 포트폴리오 | 김혜진 - React Native, Next.js, NestJS',
    template: '%s | 풀스택 개발자 김혜진',
  },
  description: `풀스택 개발자 포트폴리오 | ${yearsOfExperience}년차 개발자 김혜진입니다. React Native 앱부터 Next.js·NestJS 백엔드, AWS 인프라까지 직접 만들고 운영합니다. 결제·정산 등 커머스 도메인 설계와 상용 서비스 운영 경험을 보유했습니다.`,
  keywords: [
    '풀스택 개발자 포트폴리오',
    '풀스택 개발자',
    'React Native 개발자',
    'NestJS 개발자',
    '백엔드 개발자 포트폴리오',
    '인천 개발자',
    '프론트엔드 개발자 포트폴리오',
    '프론트엔드 개발자',
    '프론트엔드 포트폴리오',
    '프론트엔드 개발자 이력서',
    '프론트엔드 개발자 채용',
    'React 개발자',
    'React 개발자 포트폴리오',
    'Vue.js 개발자',
    'Next.js 개발자',
    'TypeScript 개발자',
    '웹 개발자 포트폴리오',
    '웹 프론트엔드 개발자',
    '프리랜서 프론트엔드 개발자',
    'Frontend Developer Portfolio',
    '개발자 포트폴리오',
    '김혜진 포트폴리오',
    '인천 프론트엔드 개발자',
    'JavaScript 개발자',
  ],
  authors: [{ name: '김혜진', url: 'https://github.com/mae916' }],
  creator: '김혜진',
  publisher: '김혜진',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://profile.jinproject.xyz',
    siteName: '풀스택 개발자 김혜진 포트폴리오',
    title: '풀스택 개발자 포트폴리오 | 김혜진 - React Native, Next.js, NestJS',
    description: `풀스택 개발자 포트폴리오 | ${yearsOfExperience}년차 개발자 김혜진. 앱·웹·백엔드·인프라까지 직접 만들고 운영합니다.`,
    images: [
      {
        url: '/images/profile.jpg',
        width: 520,
        height: 570,
        alt: '프론트엔드 개발자 포트폴리오 - 김혜진',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '풀스택 개발자 포트폴리오 | 김혜진',
    description: `풀스택 개발자 포트폴리오 | ${yearsOfExperience}년차 개발자 김혜진. React Native, Next.js, NestJS, AWS.`,
    images: ['/images/profile.jpg'],
    creator: '@hyejin_dev',
  },
  category: 'technology',
  classification: 'Portfolio',
  alternates: {
    canonical: './',
  },
  other: {
    'naver-site-verification': '4aadc5d2f8667c22b2835a51a9ce82523656b677',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <link
          rel="preload"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
          as="style"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="min-h-screen bg-paper text-ink">
        {/* JSON-LD: Person */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: '김혜진',
              alternateName: 'Hyejin Kim',
              jobTitle: '풀스택 개발자',
              description: `풀스택 개발자 포트폴리오 | ${yearsOfExperience}년차 개발자. React Native, Next.js, NestJS, PostgreSQL, AWS 기반 서비스 개발·운영.`,
              url: 'https://profile.jinproject.xyz',
              image: 'https://profile.jinproject.xyz/images/profile.jpg',
              sameAs: [
                'https://github.com/mae916',
              ],
              knowsAbout: [
                'React',
                'React Native',
                'Vue.js',
                'Next.js',
                'TypeScript',
                'JavaScript',
                'Tailwind CSS',
                'NestJS',
                'Express',
                'PostgreSQL',
                'MongoDB',
                'Docker',
                'AWS',
              ],
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Incheon',
                addressCountry: 'KR',
              },
            }),
          }}
        />
        {/* JSON-LD: WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: '풀스택 개발자 김혜진 포트폴리오',
              alternateName: 'Full-stack Developer Hyejin Kim Portfolio',
              url: 'https://profile.jinproject.xyz',
              description: `풀스택 개발자 포트폴리오 | ${yearsOfExperience}년차 개발자 김혜진`,
              author: {
                '@type': 'Person',
                name: '김혜진',
              },
              inLanguage: 'ko-KR',
            }),
          }}
        />
        {/* JSON-LD: BreadcrumbList */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: '홈', item: 'https://profile.jinproject.xyz' },
                { '@type': 'ListItem', position: 2, name: 'Q&A', item: 'https://profile.jinproject.xyz/qna' },
                { '@type': 'ListItem', position: 3, name: 'Skills', item: 'https://profile.jinproject.xyz/skills' },
                { '@type': 'ListItem', position: 4, name: 'Career', item: 'https://profile.jinproject.xyz/career' },
                { '@type': 'ListItem', position: 5, name: 'Projects', item: 'https://profile.jinproject.xyz/project' },
                { '@type': 'ListItem', position: 6, name: 'Contact', item: 'https://profile.jinproject.xyz/contact' },
              ],
            }),
          }}
        />

        <Analytics />
        <Navigation />
        <div className="mx-auto w-full max-w-5xl px-5 md:px-8">
          <main className="animate-fade-up">{children}</main>
          <FloatingBtn />

          {/* Footer */}
          <footer className="mt-10 pb-10">
            <HideOnPath prefix="/package">
            {/* 알림 배너 스타일 CTA */}
            <div className="mac-window">
              <div className="mac-titlebar">
                <span className="mac-dot bg-ios-red" />
                <span className="mac-dot bg-ios-yellow" />
                <span className="mac-dot bg-ios-green" />
                <span className="mac-title">contact - hyejin.dev</span>
              </div>
              <div className="p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                  <p className="eyebrow mb-3">Let&apos;s work together</p>
                  <p className="text-2xl md:text-3xl font-bold tracking-tight leading-snug">
                    좋은 질문에서
                    <br />
                    좋은 서비스가 시작됩니다<span className="text-accent">.</span>
                  </p>
                </div>
                <div className="flex flex-col items-start md:items-end gap-2.5 text-sm">
                  <a
                    href="mailto:ruchia916@naver.com"
                    className="text-ink-soft hover:text-accent font-medium transition-colors"
                  >
                    ruchia916@naver.com
                  </a>
                  <a
                    href="https://github.com/mae916"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-soft hover:text-accent font-medium transition-colors"
                  >
                    github.com/mae916
                  </a>
                  <Link href="/contact" className="btn btn-primary !py-2.5 mt-1.5">
                    문의 보내기
                  </Link>
                </div>
              </div>
            </div>
            </HideOnPath>

            {/* Copyright */}
            <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-3">
              <p className="text-tiny text-muted">
                Kim Hyejin - Full-stack Developer, Incheon
              </p>
              <p className="text-tiny text-muted">
                &copy; {new Date().getFullYear()} All rights reserved
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
