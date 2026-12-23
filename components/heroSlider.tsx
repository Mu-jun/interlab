'use client';

import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties, TouchEvent } from 'react';
import { useEffect, useRef, useState } from 'react';

// 첫 화면의 이미지는 인터랩의 코칭·소통·교육 주제와 연결되는 기존 이미지 자산을 사용한다.
const heroSlideImages = [
  { image: '/images/home_hero_2.webp', mobilePosition: '72%' },
  { image: '/images/home_hero_4.webp', mobilePosition: '72%' },
  { image: '/images/home_hero_6.webp', mobilePosition: '62%' },
  { image: '/images/home_corporate.webp', mobilePosition: '65%' },
  { image: '/images/home_fellowship.webp', mobilePosition: '56%' },
  { image: '/images/field_leadership.webp', mobilePosition: '70%' },
];

const AUTO_ADVANCE_DELAY = 6000;
const SWIPE_THRESHOLD = 48;

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // 접근성 설정에서 모션 줄이기를 선택한 경우 자동 전환을 중지한다.
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  // 현재 슬라이드가 바뀔 때마다 타이머를 다시 시작해 수동 이동 후에도 자연스럽게 이어진다.
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const timeoutId = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % heroSlideImages.length);
    }, AUTO_ADVANCE_DELAY);

    return () => window.clearTimeout(timeoutId);
  }, [activeSlide, isPaused, prefersReducedMotion]);

  const showPreviousSlide = () => {
    setActiveSlide(
      (current) =>
        (current - 1 + heroSlideImages.length) % heroSlideImages.length,
    );
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlideImages.length);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.closest('a, button, input')) {
      touchStart.current = null;
      return;
    }

    const touch = event.touches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    // 세로 스크롤은 그대로 두고, 충분히 긴 가로 움직임만 슬라이드 전환으로 처리한다.
    if (
      Math.abs(deltaX) < SWIPE_THRESHOLD ||
      Math.abs(deltaX) <= Math.abs(deltaY)
    ) {
      return;
    }

    if (deltaX < 0) showNextSlide();
    else showPreviousSlide();
  };

  return (
    <div
      className="hero__slider"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
    >
      <div className="hero__slides" aria-hidden="true">
        {heroSlideImages.map(({ image, mobilePosition }, index) => (
          <div
            className={`hero__slide${index === activeSlide ? ' is-active' : ''}`}
            key={image}
            style={
              {
                backgroundImage: `url("${image}")`,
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
        <div className="hero__dots" role="group" aria-label="배경 이미지 선택">
          {heroSlideImages.map(({ image }, index) => (
            <button
              className={`hero__dot${index === activeSlide ? ' is-active' : ''}`}
              key={image}
              type="button"
              aria-label={`배경 이미지 ${index + 1}번으로 이동`}
              aria-pressed={index === activeSlide}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
        <button
          className="hero__pause"
          type="button"
          aria-label={
            isPaused ? '배경 슬라이드 재생' : '배경 슬라이드 일시정지'
          }
          aria-pressed={isPaused}
          onClick={() => setIsPaused((paused) => !paused)}
        >
          {isPaused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
    </div>
  );
}
