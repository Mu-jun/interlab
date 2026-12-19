'use client';

import { ArrowDown, Pause, Play } from 'lucide-react';
import { CSSProperties, useState } from 'react';

// 첫 화면 배경 슬라이드. 장수를 바꾸면 globals.css의 hero-* 애니메이션 시간과 비율도 함께 바꾼다.
// mobilePosition은 세로로 좁은 화면에서 인물이 보이도록 맞춘 가로 위치다.
const heroSlideImages = [
  { image: '/images/home_hero_1.webp', mobilePosition: '45%' },
  { image: '/images/home_hero_2.webp', mobilePosition: '76%' },
  { image: '/images/home_hero_3.webp', mobilePosition: '35%' },
  { image: '/images/home_hero_4.webp', mobilePosition: '75%' },
  { image: '/images/home_hero_5.webp', mobilePosition: '20%' },
  { image: '/images/home_hero_6.webp', mobilePosition: '67%' },
];

// 한 장에 6초. 첫 장은 페이드(1.5초)를 건너뛰고 바로 보이게 1.5초 당긴다.
const slideDelay = (index: number) => `${index * 6 - 1.5}s`;

export default function HeroSlider() {
  const [heroSlides, setHeroSlides] = useState(heroSlideImages);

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
    </>
  );
}
