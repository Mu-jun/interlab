import HeroSlider from '@/components/heroSlider';
import {
  ArrowRight,
  MessageCircle,
  Search,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '인터랩(INTERLAB) | 일보다 어려운 건, 결국 사람입니다',
  description:
    '개인과 조직을 위한 커리어·리더십·커뮤니케이션 코칭 브랜드, 인터랩.',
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
    title: '인터랩(INTERLAB) | 일보다 어려운 건, 결국 사람입니다',
    description: '사람을 이해하고, 관계를 연결하며, 성장을 설계합니다.',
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
    title: '인터랩(INTERLAB) | 일보다 어려운 건, 결국 사람입니다',
    description: '개인과 조직의 소통과 성장을 돕습니다.',
    images: ['/images/opengraph-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const values = [
  {
    number: '01',
    label: 'UNDERSTANDING',
    title: '사람을 이해합니다.',
    description: '강점과 성향을 이해하고, 나에게 맞는 방향을 찾습니다.',
    image: '/images/field_career.webp',
    imageAlt: '멘토와 함께 자신의 경험과 방향을 살펴보는 모습',
  },
  {
    number: '02',
    label: 'CONNECTION',
    title: '관계를 연결합니다.',
    description: '서로의 관점을 이해하고, 건강한 소통과 협업을 만듭니다.',
    image: '/images/field_communication.webp',
    imageAlt: '함께 의견을 나누며 소통하는 구성원들',
  },
  {
    number: '03',
    label: 'GROWTH',
    title: '성장을 설계합니다.',
    description: '구체적인 목표와 실행으로 지속 가능한 변화를 만듭니다.',
    image: '/images/field_growth.webp',
    imageAlt: '함께 아이디어를 구체화하며 성장 방향을 찾는 사람들',
  },
];

const audiences = [
  {
    number: '01',
    label: 'LEADERS',
    title: '조직을 이끄는 리더',
    description: '리더십과 의사결정, 조직 내 소통 역량을 높입니다.',
    image: '/images/field_leadership.webp',
    imageAlt: '리더와 구성원이 대화하는 모습',
    href: '/programs#corporate',
    linkLabel: '기업 프로그램 보기',
  },
  {
    number: '02',
    label: 'EMPLOYEES',
    title: '함께 일하는 구성원',
    description: '소통과 협업, 갈등 관리 역량을 키웁니다.',
    image: '/images/home_corporate.webp',
    imageAlt: '기업 구성원들이 함께 의견을 나누는 모습',
    href: '/programs#corporate',
    linkLabel: '기업 프로그램 보기',
  },
  {
    number: '03',
    label: 'NEXT GENERATION',
    title: '새로운 커리어를 시작하는 청년',
    description: '진로 탐색부터 취업 준비와 사회생활의 첫걸음까지 함께합니다.',
    image: '/images/home_fellowship.webp',
    imageAlt: '청년들이 함께 커리어 방향을 이야기하는 모습',
    href: '/programs#fellowship',
    linkLabel: '청년 프로그램 보기',
  },
];

const process = [
  {
    number: '01',
    label: 'UNDERSTAND',
    title: '상황과 문제 이해',
    description: '고민과 현재 상황을 파악합니다.',
    Icon: Search,
  },
  {
    number: '02',
    label: 'DESIGN',
    title: '방향과 목표 설정',
    description: '우선순위와 목표를 정합니다.',
    Icon: Target,
  },
  {
    number: '03',
    label: 'COACH',
    title: '맞춤형 코칭과 실행',
    description: '맞춤 코칭과 피드백을 진행합니다.',
    Icon: MessageCircle,
  },
  {
    number: '04',
    label: 'GROW',
    title: '변화 점검과 성장',
    description: '실행을 점검하고 다음 방향을 찾습니다.',
    Icon: TrendingUp,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <HeroSlider />
      </section>

      <section
        className="home-story page-section page-section--white"
        id="about-interlab"
      >
        <div className="container home-story__grid">
          <div className="home-story__copy">
            <p className="eyebrow">THE REASON WE EXIST</p>
            <h2>
              일의 어려움은 때로,
              <br />
              사람 사이에서 시작됩니다.
            </h2>
            <p>
              일터의 고민은 업무보다 사람과의 관계에서 시작되기도 합니다.
              인터랩은 소통의 어려움을 이해하고, 개인과 조직의 성장을 돕습니다.
            </p>
            <Link className="text-link" href="/about">
              브랜드 소개 <ArrowRight size={17} />
            </Link>
          </div>
          <div className="home-story__visual">
            <div className="home-story__image home-story__image--main">
              <div
                role="img"
                aria-label="직장 동료들이 열린 분위기에서 함께 대화하는 모습"
                style={{
                  backgroundImage: 'url("/images/field_communication.webp")',
                }}
              />
            </div>
            <div className="home-story__image home-story__image--sub">
              <div
                role="img"
                aria-label="멘토와 개인의 커리어 방향을 함께 살펴보는 모습"
                style={{ backgroundImage: 'url("/images/field_career.webp")' }}
              />
            </div>
            <p className="home-story__caption">
              BETTER COMMUNICATION,
              <br />
              BETTER WORK &amp; LIFE.
            </p>
          </div>
        </div>
      </section>

      <section className="home-values page-section" id="values">
        <div className="container">
          <header className="section-heading home-section-heading">
            <p className="eyebrow">OUR VALUES</p>
            <h2>인터랩이 지키는 세 가지 가치.</h2>
          </header>
          <div className="home-value-grid">
            {values.map((value) => (
              <article className="home-value-card" key={value.number}>
                <div
                  className="home-value-card__image"
                  role="img"
                  aria-label={value.imageAlt}
                  style={{ backgroundImage: `url("${value.image}")` }}
                />
                <div className="home-value-card__body">
                  <p className="home-card-label">
                    {value.number} / {value.label}
                  </p>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="home-audiences page-section page-section--white"
        id="who-we-help"
      >
        <div className="container">
          <header className="section-heading home-section-heading">
            <p className="eyebrow">WHO WE HELP</p>
            <h2>개인부터 조직까지, 성장을 함께합니다.</h2>
          </header>
          <div className="home-audience-grid">
            {audiences.map((audience) => (
              <article className="home-audience-card" key={audience.number}>
                <div
                  className="home-audience-card__image"
                  role="img"
                  aria-label={audience.imageAlt}
                  style={{ backgroundImage: `url("${audience.image}")` }}
                />
                <div className="home-audience-card__body">
                  <p className="home-card-label">
                    {audience.number} / {audience.label}
                  </p>
                  <h3>{audience.title}</h3>
                  <p>{audience.description}</p>
                  <Link className="text-link" href={audience.href}>
                    {audience.linkLabel} <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-approach page-section" id="approach">
        <div className="container">
          <header className="section-heading home-section-heading">
            <p className="eyebrow">OUR APPROACH</p>
            <h2>이해부터 실행까지, 네 단계로.</h2>
            <p>상황에 맞춰 목표를 정하고, 코칭과 실행을 이어갑니다.</p>
          </header>
          <ol className="home-process-grid">
            {process.map(({ number, label, title, description, Icon }) => (
              <li className="home-process-card" key={number}>
                <div className="home-process-card__top">
                  <span>{number}</span>
                  <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className="home-card-label">{label}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="home-expertise page-section page-section--white"
        id="expertise"
      >
        <div className="container home-expertise__grid">
          <div className="home-expertise__copy">
            <p className="eyebrow">TRUST &amp; EXPERTISE</p>
            <h2>성장을 설계하는 전문성.</h2>
            <p>전문 멘토진이 개인과 조직에 맞는 코칭과 교육을 설계합니다.</p>
            <div className="home-expertise__actions">
              <Link className="button button--light" href="/experts">
                멘토진 보기 <ArrowRight size={17} />
              </Link>
              <Link className="text-link" href="/expertise">
                전문 분야 보기 <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div
            className="home-activity-mosaic"
            aria-label="교육 및 코칭 환경을 보여주는 이미지"
          >
            <div
              className="home-activity-mosaic__item home-activity-mosaic__item--large"
              role="img"
              aria-label="세미나 및 강연 공간"
              style={{
                backgroundImage: 'url("/images/activity_seminar.webp")',
              }}
            />
            <div
              className="home-activity-mosaic__item"
              role="img"
              aria-label="교육 및 워크숍 공간"
              style={{
                backgroundImage: 'url("/images/activity_training.webp")',
              }}
            />
            <div
              className="home-activity-mosaic__item"
              role="img"
              aria-label="일대일 코칭 공간"
              style={{
                backgroundImage: 'url("/images/activity_coaching.webp")',
              }}
            />
            <p className="home-activity-mosaic__caption">
              LEARNING · COACHING · GROWTH
            </p>
          </div>
        </div>
      </section>

      <section className="home-closing" id="contact-home">
        <div className="container home-closing__inner">
          <p className="eyebrow">A BETTER WAY TO GROW</p>
          <h2>
            더 나은 관계,
            <br />더 나은 성장.
          </h2>
          <p>커리어와 조직의 고민, 인터랩과 함께 다음 방향을 찾아보세요.</p>
          <div className="home-closing__actions">
            <Link className="button button--white" href="/contact#apply">
              상담 및 교육 문의 <ArrowRight size={17} />
            </Link>
            <Link className="button button--outline" href="/programs">
              프로그램 확인하기
            </Link>
          </div>
          <span className="home-closing__signature">
            INTERLAB · BETTER PEOPLE, BETTER WORK, BETTER LIFE.
          </span>
        </div>
      </section>
    </>
  );
}
