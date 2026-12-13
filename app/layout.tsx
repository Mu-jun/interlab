import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  // 공유 미리보기 이미지(app/opengraph-image.jpg)를 절대 주소로 만들기 위한 기준 주소
  metadataBase: new URL('https://interlab-ten.vercel.app'),
  title: 'INTERLAB | 더 나은 커리어와 관계',
  description:
    '소통과 관계를 기반으로 개인과 조직의 지속 가능한 성장을 설계합니다.',
  openGraph: {
    title: 'INTERLAB | 더 나은 커리어와 관계',
    description:
      '소통과 관계를 기반으로 개인과 조직의 지속 가능한 성장을 설계합니다.',
    siteName: 'INTERLAB',
    locale: 'ko_KR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
