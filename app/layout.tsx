import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'INTERLAB | 더 나은 커리어와 관계',
  description:
    '소통과 관계를 기반으로 개인과 조직의 지속 가능한 성장을 설계합니다.',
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
