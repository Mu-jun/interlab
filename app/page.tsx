import {
  ArrowDown,
  ArrowRight,
  Network,
  Pause,
  Play,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';

export const metadata: Metadata = {
  title: '인터랩(INTERLAB) | 더 나은 관계, 더 나은 성장',
  description:
    '인터랩(INTERLAB)은 개인과 조직의 성장을 돕는 커리어 코칭 브랜드입니다. 기업 임원 리더십 코칭, 조직 커뮤니케이션 교육, 청년 커리어 성장 프로그램을 통해 더 나은 관계와 성장을 설계합니다.',

  keywords: [
    '인터랩',
    'INTERLAB',
    '커리어 코칭',
    '기업 교육',
    '임원 코칭',
    '리더십 코칭',
    '조직 커뮤니케이션',
    '조직문화 교육',
    '직장인 코칭',
    '취업 코칭',
    '청년 커리어',
    '인간관계 코칭',
  ],

  openGraph: {
    title: '인터랩(INTERLAB) | 더 나은 관계, 더 나은 성장',
    description:
      '사람과 사람 사이의 소통과 관계를 이해하고, 개인과 조직의 성장을 설계합니다. 인터랩의 전문 코칭과 기업 교육 프로그램을 만나보세요.',
    url: '/',
    siteName: 'INTERLAB',
    locale: 'ko_KR',
    type: 'website',
    images: [
      {
        url: '/images/opengraph-image.jpg',
        width: 1200,
        height: 630,
        alt: 'INTERLAB - Career Coaching & Growth',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: '인터랩(INTERLAB) | 더 나은 관계, 더 나은 성장',
    description: '개인과 조직의 성장을 돕는 커리어 코칭 브랜드, 인터랩입니다.',
    images: ['/images/opengraph-image.jpg'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

// 첫 화면 배경 슬라이드. 장수를 바꾸면 globals.css의 hero-* 애니메이션 시간과 비율도 함께 바꾼다.
// mobilePosition은 세로로 좁은 화면에서 인물이 보이도록 맞춘 가로 위치다.
const heroSlides = [
  { image: '/images/home_hero_1.webp', mobilePosition: '45%' },
  { image: '/images/home_hero_2.webp', mobilePosition: '76%' },
  { image: '/images/home_hero_3.webp', mobilePosition: '35%' },
  { image: '/images/home_hero_4.webp', mobilePosition: '75%' },
  { image: '/images/home_hero_5.webp', mobilePosition: '20%' },
  { image: '/images/home_hero_6.webp', mobilePosition: '67%' },
];

// 한 장에 6초. 첫 장은 페이드(1.5초)를 건너뛰고 바로 보이게 1.5초 당긴다.
const slideDelay = (index: number) => `${index * 6 - 1.5}s`;

const values = [
  { label: 'PEOPLE', Icon: Users },
  { label: 'CONNECTION', Icon: Network },
  { label: 'GROWTH', Icon: TrendingUp },
];

// 문구는 app/programs/page.tsx와 같은 내용이다.
const programs = [
  {
    image: '/images/home_corporate.webp',
    label: 'CORPORATE PROGRAMS',
    title: '기업 임원 코칭과 조직 성장 교육',
    description:
      '기업의 특성과 교육 목적에 맞춘 맞춤형 코칭 및 교육 프로그램을 제공합니다.',
    href: '/programs#corporate',
  },
  {
    image: '/images/home_fellowship.webp',
    label: 'INTERLAB FELLOWSHIP',
    title: '청년을 위한 선발형 성장 지원 프로그램',
    description:
      '자신의 커리어를 주도적으로 설계하고 성장하고자 하는 청년을 지원합니다.',
    href: '/programs#fellowship',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__slides" aria-hidden="true">
          {heroSlides.map(({ image, mobilePosition }, index) => (
            <div
              className="hero__slide"
              key={image}
              style={
                {
                  backgroundImage: `url("${image}")`,
                  animationDelay: slideDelay(index),
                  '--mobile-position': mobilePosition,
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div className="hero__shade" />
        <div className="container hero__content">
          <p className="eyebrow hero__eyebrow">INTERLAB</p>
          <h1 id="hero-title">
            더 나은 커리어는,
            <br />더 나은 관계에서 시작됩니다.
          </h1>
          <p className="hero__description">
            개인의 성장부터 조직의 변화까지.
            <br />
            인터랩은 소통과 관계를 기반으로 지속 가능한 성장을 설계합니다.
          </p>
          <a className="discover-link" href="#values">
            <span className="discover-link__icon">
              <ArrowDown size={22} />
            </span>
            <span>더 알아보기</span>
            <span className="discover-link__line" />
          </a>
        </div>
        <div className="hero__controls">
          {heroSlides.map(({ image }, index) => (
            <span
              className="hero__dot"
              key={image}
              style={{ animationDelay: slideDelay(index) }}
            />
          ))}
          <label className="hero__pause">
            <input type="checkbox" aria-label="배경 슬라이드 멈추기" />
            <Pause size={16} />
            <Play size={16} />
          </label>
        </div>
      </section>

      <section className="values-section" id="values">
        <div className="container values-section__inner">
          <div className="values-copy">
            <span className="short-rule" />
            <h2>INTERLAB의 가치</h2>
            <p>
              성장의 기회가 더 많은 사회에서
              <br />더 나은 관계로 연결되는 경험을 만듭니다.
            </p>
          </div>
          <div className="values-list">
            {values.map(({ label, Icon }) => (
              <div className="value-item" key={label}>
                <span className="value-item__icon">
                  <Icon size={42} strokeWidth={1.35} />
                </span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">PROGRAMS</p>
            <h2>기업과 청년을 위한 프로그램</h2>
          </header>
          <div className="field-grid">
            {programs.map((program) => (
              <article className="media-card" key={program.label}>
                <div
                  className="image-slot"
                  role="img"
                  aria-label={program.title}
                  style={{ backgroundImage: `url("${program.image}")` }}
                />
                <div className="media-card__body">
                  <p className="media-card__label">{program.label}</p>
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <Link
                    className="button button--light media-card__action"
                    href={program.href}
                  >
                    프로그램 보기 <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div className="container intro-section__inner">
          <p className="eyebrow">GROW TOGETHER</p>
          <h2>사람과 조직의 가능성을 연결합니다.</h2>
          <p>전문가와 함께 더 나은 내일을 설계하는 여정을 시작해 보세요.</p>
          <Link className="button button--light" href="/about">
            인터랩 알아보기 <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
