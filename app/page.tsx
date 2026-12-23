import {
  ArrowRight,
  Compass,
  MessageCircle,
  Search,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import HeroSlider from '@/components/heroSlider';

export const metadata: Metadata = {
  title: '인터랩(INTERLAB) | 일보다 어려운 건, 결국 사람입니다',
  description:
    '인터랩은 사람과 사람 사이의 소통과 관계를 이해하고, 개인과 조직의 더 나은 성장을 설계하는 커리어 코칭 브랜드입니다.',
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
    description:
      '사람을 이해하고, 관계를 연결하며, 성장을 설계합니다. 인터랩의 커리어 코칭과 기업 교육 프로그램을 만나보세요.',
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
    description:
      '사람을 이해하고, 관계를 연결하며, 개인과 조직의 성장을 설계합니다.',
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
    description:
      '모든 변화는 자신과 상대방을 이해하는 것에서 시작됩니다. 각자의 성향과 강점, 놓인 상황을 살펴 더 나은 방향을 함께 찾습니다.',
    image: '/images/field_career.webp',
    imageAlt: '멘토와 함께 자신의 경험과 방향을 살펴보는 모습',
  },
  {
    number: '02',
    label: 'CONNECTION',
    title: '관계를 연결합니다.',
    description:
      '서로 다른 생각과 관점을 이해하고, 건강한 소통과 협업을 통해 사람 사이의 관계를 더 나은 방향으로 이끌어갑니다.',
    image: '/images/field_communication.webp',
    imageAlt: '함께 의견을 나누며 소통하는 구성원들',
  },
  {
    number: '03',
    label: 'GROWTH',
    title: '성장을 설계합니다.',
    description:
      '이해와 공감에 머무르지 않습니다. 구체적인 목표와 실행 계획을 통해 개인과 조직의 지속적인 변화를 만들어갑니다.',
    image: '/images/field_growth.webp',
    imageAlt: '함께 아이디어를 구체화하며 성장 방향을 찾는 사람들',
  },
];

const audiences = [
  {
    number: '01',
    label: 'LEADERS',
    title: '조직을 이끄는 리더',
    description:
      '리더십, 의사결정, 조직 내 소통과 관계 관리 등 리더에게 필요한 역량을 함께 고민합니다.',
    image: '/images/field_leadership.webp',
    imageAlt: '리더와 구성원이 대화하는 모습',
    href: '/programs#corporate',
    linkLabel: '기업 프로그램 보기',
  },
  {
    number: '02',
    label: 'EMPLOYEES',
    title: '함께 일하는 구성원',
    description:
      '소통, 협업, 갈등 관리와 건강한 조직문화 형성을 위한 교육과 코칭을 제공합니다.',
    image: '/images/home_corporate.webp',
    imageAlt: '기업 구성원들이 함께 의견을 나누는 모습',
    href: '/programs#corporate',
    linkLabel: '기업 프로그램 보기',
  },
  {
    number: '03',
    label: 'NEXT GENERATION',
    title: '새로운 커리어를 시작하는 청년',
    description:
      '자기 이해부터 진로 방향 설정, 취업 준비와 사회생활의 첫걸음까지 성장의 기반을 마련합니다.',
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
    description: '현재의 고민과 상황, 개인의 성향 및 조직의 특성을 살펴봅니다.',
    Icon: Search,
  },
  {
    number: '02',
    label: 'DESIGN',
    title: '방향과 목표 설정',
    description: '개선하고자 하는 부분과 달성할 목표를 구체적으로 정리합니다.',
    Icon: Target,
  },
  {
    number: '03',
    label: 'COACH',
    title: '맞춤형 코칭과 실행',
    description: '상황에 맞는 코칭과 피드백을 바탕으로 실행 계획을 세웁니다.',
    Icon: MessageCircle,
  },
  {
    number: '04',
    label: 'GROW',
    title: '변화 점검과 성장',
    description: '실행 결과를 돌아보고 지속적인 변화와 다음 방향을 확인합니다.',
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
              우리는 일하는 과정에서 수많은 사람을 만나고 관계를 맺습니다.
              직장에서는 동료와 협업하고, 조직에서는 서로 다른 생각과 목표를
              조율하며, 커리어를 만들어가는 과정에서도 다양한 관계를 경험합니다.
            </p>
            <p>
              때로는 업무보다 소통이 어렵고, 성과보다 관계가 고민이 되기도
              합니다. 인터랩은 이러한 어려움에 주목해 사람과 조직이 서로를
              이해하고 더 나은 방향으로 성장할 수 있도록 돕습니다.
            </p>
            <Link className="text-link" href="/about">
              인터랩의 철학 알아보기 <ArrowRight size={17} />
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
            <h2>사람을 이해하는 일에서, 성장의 변화가 시작됩니다.</h2>
            <p>
              인터랩은 사람과 관계를 중심에 두고, 개인과 조직의 더 나은 성장을
              만들어가는 세 가지 가치를 추구합니다.
            </p>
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
            <h2>성장의 단계는 달라도, 사람에 대한 고민은 이어집니다.</h2>
            <p>
              조직을 이끄는 리더부터 함께 일하는 구성원, 새로운 커리어를
              시작하는 청년까지. 각자의 위치와 상황에 맞는 성장의 방향을 함께
              고민합니다.
            </p>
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
            <h2>이해에서 시작해, 실질적인 변화로 이어집니다.</h2>
            <p>
              인터랩은 일방적인 조언이나 일시적인 동기부여에 머무르지 않습니다.
              상황을 이해하고 목표를 구체화해 실행과 점검으로 이어지는 과정을
              지향합니다.
            </p>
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
          <div className="home-approach__note">
            <Compass size={19} strokeWidth={1.6} />
            <p>목표와 환경에 따라 세부 진행 방식은 맞춤형으로 설계됩니다.</p>
          </div>
        </div>
      </section>

      <section
        className="home-expertise page-section page-section--white"
        id="expertise"
      >
        <div className="container home-expertise__grid">
          <div className="home-expertise__copy">
            <p className="eyebrow">TRUST &amp; EXPERTISE</p>
            <h2>
              사람의 성장을 돕는 일,
              <br />
              전문성에서 시작합니다.
            </h2>
            <p>
              인터랩은 다양한 경험과 전문성을 갖춘 멘토진을 바탕으로 개인과
              조직의 성장에 필요한 코칭과 교육을 설계합니다. 각 분야의 경험과
              관점을 바탕으로 고객의 상황에 적합한 방향을 함께 고민합니다.
            </p>
            <p className="home-expertise__note">
              멘토진의 실제 경력과 자격, 인터랩 및 멘토 개인의 활동 이력은
              구분하여 소개합니다.
            </p>
            <div className="home-expertise__actions">
              <Link className="button button--light" href="/experts">
                전문 멘토진 만나보기 <ArrowRight size={17} />
              </Link>
              <Link className="text-link" href="/expertise">
                전문 분야와 활동 보기 <ArrowRight size={16} />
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
            더 나은 관계가,
            <br />더 나은 삶을 만듭니다.
          </h2>
          <p>
            일과 관계 속에서 마주하는 다양한 고민들. 혼자 해결하기 어려웠던
            문제를 함께 이해하고, 더 나은 방향으로 나아갈 수 있도록 인터랩이
            함께하겠습니다.
          </p>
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
