import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';

// 첫 화면의 이미지는 인터랩의 코칭·소통·교육 주제와 연결되는 기존 이미지 자산을 사용한다.
const heroSlideImages = [
  { image: '/images/home_hero_2.webp', mobilePosition: '72%' },
  { image: '/images/home_hero_4.webp', mobilePosition: '72%' },
  { image: '/images/home_hero_6.webp', mobilePosition: '62%' },
  { image: '/images/home_corporate.webp', mobilePosition: '65%' },
  { image: '/images/home_fellowship.webp', mobilePosition: '56%' },
  { image: '/images/field_leadership.webp', mobilePosition: '70%' },
];

// 한 장에 6초. 6장의 이미지가 36초 주기로 부드럽게 전환된다.
const slideDelay = (index: number) => `${index * 6 - 1.5}s`;

export default function HeroSlider() {
  const heroSlides = heroSlideImages;

  return (
    <>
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
        <p className="eyebrow hero__eyebrow">CAREER · COMMUNICATION · GROWTH</p>
        <h1 id="hero-title">
          일보다 어려운 건,
          <br />
          결국 사람입니다.
        </h1>
        <p className="hero__subheading">
          사람을 이해하고, 관계를 연결하며,
          <br className="desktop-break" /> 성장을 설계합니다.
        </p>
        <p className="hero__description">
          인터랩은 일과 관계 속에서 마주하는 소통의 어려움을 이해하고,
          <br className="desktop-break" />
          개인과 조직이 더 나은 방향으로 성장할 수 있도록 돕는
          <br className="desktop-break" />
          커리어 코칭 브랜드입니다.
        </p>
        <div className="hero__actions">
          <Link className="button button--light" href="/programs">
            프로그램 살펴보기 <ArrowRight size={17} />
          </Link>
          <Link className="hero__secondary-link" href="/about">
            인터랩 알아보기
          </Link>
        </div>
        <a className="discover-link" href="#about-interlab">
          <span className="discover-link__icon">
            <ArrowDown size={20} />
          </span>
          <span>인터랩의 이야기</span>
          <span className="discover-link__line" />
        </a>
      </div>
      <div className="hero__controls" aria-label="배경 이미지 제어">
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
    </>
  );
}
