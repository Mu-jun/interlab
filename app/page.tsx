import {
  ArrowDown,
  ArrowRight,
  Network,
  Pause,
  Play,
  TrendingUp,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';

// 첫 화면 배경 슬라이드. 장수를 바꾸면 globals.css의 hero-* 애니메이션 시간과 비율도 함께 바꾼다.
// mobilePosition은 세로로 좁은 화면에서 인물이 보이도록 맞춘 가로 위치다.
const heroSlides = [
  { image: '/images/home_hero_1.webp', mobilePosition: '71%' },
  { image: '/images/home_hero_2.webp', mobilePosition: '76%' },
  { image: '/images/home_hero_3.webp', mobilePosition: '67%' },
  { image: '/images/home_hero_4.webp', mobilePosition: '75%' },
  { image: '/images/home_hero_5.webp', mobilePosition: '88%' },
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
    image:
      'https://images.pexels.com/photos/8554076/pexels-photo-8554076.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750',
    label: 'CORPORATE PROGRAMS',
    title: '기업 임원 코칭과 조직 성장 교육',
    description:
      '기업의 특성과 교육 목적에 맞춘 맞춤형 코칭 및 교육 프로그램을 제공합니다.',
    href: '/programs#corporate',
  },
  {
    image:
      'https://images.pexels.com/photos/7972948/pexels-photo-7972948.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750',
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
