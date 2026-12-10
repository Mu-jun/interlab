'use client';

import { useEffect, useRef } from 'react';

type HeroVideoProps = {
  src: string;
  poster: string;
};

// 소리 없는 배경 영상. 모션 줄이기 설정을 켠 사용자에게는 재생하지 않고 poster만 보여 준다.
export function HeroVideo({ src, poster }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.muted = true;
    video.play().catch(() => {
      // 영상 파일이 없거나 자동 재생이 막히면 poster가 그대로 보인다.
    });
  }, []);

  return (
    <video
      ref={videoRef}
      className="hero__video"
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
