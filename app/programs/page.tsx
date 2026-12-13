import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Programs | INTERLAB',
  description:
    '기업 임원 코칭과 조직 성장 교육, 청년을 위한 INTERLAB FELLOWSHIP을 소개합니다.',
};

const corporatePrograms = [
  {
    image:
      'https://images.pexels.com/photos/7964421/pexels-photo-7964421.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=900',
    label: 'EXECUTIVE COACHING',
    title: '리더십과 조직을 변화시키는 임원 코칭',
    paragraphs: [
      '조직의 방향을 결정하고 구성원을 이끄는 리더에게는 전문적인 역량뿐 아니라 사람을 이해하고 소통하는 능력이 필요합니다.',
      '인터랩은 리더 개인의 특성과 조직의 상황을 고려하여 맞춤형 코칭을 제공합니다.',
    ],
    listTitle: '주요 교육 및 코칭 영역',
    items: [
      '리더십 역량 및 자기 이해',
      '의사결정과 문제 해결',
      '조직 내 커뮤니케이션',
      '갈등 관리 및 관계 형성',
      '조직 운영 및 리더의 역할',
    ],
    target: '기업 임원, 대표, 조직 리더',
  },
  {
    image:
      'https://images.pexels.com/photos/7653473/pexels-photo-7653473.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=900',
    label: 'ORGANIZATIONAL GROWTH',
    title: '함께 일하는 방식을 바꾸는 조직 성장 교육',
    paragraphs: [
      '조직의 성과는 구성원 개개인의 역량뿐 아니라 서로를 이해하고 협력하는 방식에서도 만들어집니다.',
      '인터랩은 조직 구성원들이 건강한 관계를 형성하고 효과적으로 협업할 수 있도록 교육 프로그램을 제공합니다.',
    ],
    listTitle: '주요 교육 영역',
    items: [
      '직장 내 커뮤니케이션',
      '조직 내 관계 형성',
      '갈등 예방 및 해결',
      '팀워크와 협업',
      '조직문화 개선',
    ],
    target: '기업 임직원, 팀장, 조직 구성원',
  },
];

const fellowshipSupport = [
  '개인별 커리어 방향 설정',
  '전문 멘토의 피드백',
  '자기소개서 및 면접 코칭',
  '커뮤니케이션 및 관계 역량 강화',
  '개인별 성장 목표 및 실행 계획 수립',
];

const fellowshipOperation = [
  '지원 동기 및 참여 의지를 바탕으로 지원자 심사',
  '선발 인원에 한하여 프로그램 참여 기회 제공',
  '선발자 대상 프로그램 비용 무상 지원',
  '회차별 모집 인원 및 일정 별도 공지',
];

const steps = [
  {
    title: 'CONSULTATION',
    label: '상담 및 신청',
    description: '고객의 상황과 교육 목적 확인',
  },
  {
    title: 'DIAGNOSIS',
    label: '현황 분석',
    description: '개인 또는 조직의 현재 상태와 개선 과제 파악',
  },
  {
    title: 'COACHING',
    label: '맞춤형 교육 및 코칭',
    description: '목표에 적합한 교육과 코칭 진행',
  },
  {
    title: 'FEEDBACK',
    label: '피드백 및 평가',
    description: '진행 과정과 결과 검토',
  },
  {
    title: 'GROWTH',
    label: '지속적인 성장',
    description: '실행 계획과 후속 성장 방향 제시',
  },
];

export default function ProgramsPage() {
  return (
    <>
      <section className="subpage-hero programs-hero">
        <div className="subpage-hero__overlay" />
        <div className="container subpage-hero__content">
          <p className="eyebrow">PROGRAMS</p>
          <h1>
            개인의 성장부터
            <br />
            조직의 변화까지.
          </h1>
          <p>
            인터랩은 다양한 환경과 성장 목표에 맞춰
            <br className="desktop-break" /> 전문적인 코칭과 교육 프로그램을
            설계합니다.
          </p>
        </div>
      </section>

      <section className="page-section" id="corporate">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">CORPORATE PROGRAMS</p>
            <h2>
              조직의 문제를 이해하고, <br className="desktop-break" />
              실질적인 변화를 설계합니다.
            </h2>
            <p>
              기업의 특성과 교육 목적에 맞춘 맞춤형 코칭 및 교육 프로그램을
              제공합니다.
            </p>
            <span className="audience-tag">기업 대상 · 유료 프로그램</span>
          </header>
          <div className="program-list">
            {corporatePrograms.map((program, index) => (
              <article className="program-row" key={program.label}>
                <div
                  className="image-slot"
                  role="img"
                  aria-label={program.title}
                  style={{ backgroundImage: `url("${program.image}")` }}
                />
                <div className="program-row__body">
                  <p className="media-card__label">
                    PROGRAM {String(index + 1).padStart(2, '0')}.{' '}
                    {program.label}
                  </p>
                  <h3>{program.title}</h3>
                  {program.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <h4>{program.listTitle}</h4>
                  <ul className="check-list">
                    {program.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="program-row__target">
                    <strong>대상</strong> {program.target}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="section-action">
            <Link
              className="button button--light"
              href="/contact?type=corporate#apply"
            >
              기업 교육 문의하기 <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" id="fellowship">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">INTERLAB FELLOWSHIP</p>
            <h2>가능성을 발견하고, 성장을 함께 설계합니다.</h2>
            <p>
              자신의 커리어를 주도적으로 설계하고 성장하고자 하는 청년을 위한
              선발형 성장 지원 프로그램입니다.
              <br className="desktop-break" /> 인터랩의 전문 역량을 미래 인재의
              성장 기회로 연결합니다.
            </p>
            <span className="audience-tag">청년 대상 · 선발자 무상 지원</span>
          </header>
          <div className="fellowship">
            <div
              className="image-slot"
              role="img"
              aria-label="INTERLAB FELLOWSHIP"
              style={{
                backgroundImage:
                  'url("https://images.pexels.com/photos/7989136/pexels-photo-7989136.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=900")',
              }}
            />
            <div className="fellowship__lists">
              <div>
                <h3>주요 지원 내용</h3>
                <ul className="check-list">
                  {fellowshipSupport.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>운영 방식</h3>
                <ul className="check-list">
                  {fellowshipOperation.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <Link
                className="button button--light"
                href="/contact?type=fellowship#apply"
              >
                FELLOWSHIP 지원하기 <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">PROGRAM PROCESS</p>
            <h2>체계적인 과정을 통한 실질적인 성장</h2>
          </header>
          <ol className="process-list">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="process-list__number">{index + 1}</span>
                <p className="process-list__title">{step.title}</p>
                <h3>{step.label}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-statement page-closing">
        <div className="container">
          <p className="eyebrow">START WITH INTERLAB</p>
          <h2>
            변화는 이해에서 시작되고,
            <br />
            성장은 실행에서 완성됩니다.
          </h2>
          <p>인터랩과 함께 더 나은 개인과 조직의 성장을 시작해 보세요.</p>
          <Link className="button button--light" href="/contact#apply">
            상담하기 <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
