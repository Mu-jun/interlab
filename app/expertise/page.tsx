import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Expertise | INTERLAB',
  description:
    '사람과 조직에 대한 이해를 바탕으로 커리어, 리더십, 커뮤니케이션 분야의 전문적인 교육과 코칭을 제공합니다.',
};

const fields = [
  {
    image:
      'https://images.pexels.com/photos/7989094/pexels-photo-7989094.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750',
    title: 'LEADERSHIP COACHING',
    label: '리더십 코칭',
    description:
      '조직을 이끄는 리더의 자기 이해, 의사결정, 조직 관리 및 리더십 역량 강화',
  },
  {
    image:
      'https://images.pexels.com/photos/7652188/pexels-photo-7652188.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750',
    title: 'COMMUNICATION',
    label: '조직 커뮤니케이션',
    description: '구성원 간 소통, 갈등 관리, 관계 개선 및 협업 역량 강화',
  },
  {
    image:
      'https://images.pexels.com/photos/8374283/pexels-photo-8374283.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750',
    title: 'CAREER DEVELOPMENT',
    label: '커리어 개발',
    description: '개인의 강점과 경험을 분석하고 진로 방향 및 성장 전략 설계',
  },
  {
    image:
      'https://images.pexels.com/photos/7652048/pexels-photo-7652048.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750',
    title: 'ORGANIZATIONAL GROWTH',
    label: '조직 성장',
    description:
      '건강한 조직문화, 구성원 간 신뢰 형성 및 지속 가능한 조직 발전',
  },
];

// 이름, 직책, 경력은 app/experts/page.tsx와 같은 내용이다. 바꿀 때 함께 고친다.
// 빈 항목은 화면에 "준비 중"으로 보인다.
const mentors = [
  {
    image:
      'https://images.pexels.com/photos/16963942/pexels-photo-16963942.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=faces&w=800&h=1000',
    name: '김태훈',
    role: '조직문화 전문가',
    career: '前 삼성전자 인사팀장',
    education: '',
    projects: '',
    coaching: '조직문화와 리더십 전략',
  },
  {
    image:
      'https://images.pexels.com/photos/26728093/pexels-photo-26728093.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=faces&w=800&h=1000',
    name: '이수연',
    role: '커리어 컨설턴트',
    career: '前 LG그룹 HR 담당',
    education: '',
    projects: '',
    coaching: '커리어 개발 및 경력 설계',
  },
  {
    image:
      'https://images.pexels.com/photos/31268612/pexels-photo-31268612.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=faces&w=800&h=1000',
    name: '박지민',
    role: '비즈니스 코치',
    career: '前 네이버 인사팀',
    education: '',
    projects: '',
    coaching: '리더십과 팀 빌딩',
  },
];

type Activity = {
  image: string;
  category: string;
  // 인터랩 명의의 활동과 멘토 개인의 과거 활동을 구분한다.
  owner?: '인터랩 활동' | '멘토 개인 활동';
  date?: string;
  description?: string;
};

// 실제 활동만 적는다. 내용이 없으면 "준비 중"으로 보인다.
const activities: Activity[] = [
  {
    image:
      'https://images.pexels.com/photos/16859956/pexels-photo-16859956.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=500',
    category: '세미나 및 강연',
  },
  {
    image:
      'https://images.pexels.com/photos/8102299/pexels-photo-8102299.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=500',
    category: '기업 및 기관 교육',
  },
  {
    image:
      'https://images.pexels.com/photos/7594479/pexels-photo-7594479.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=500',
    category: '코칭 및 멘토링',
  },
  {
    image:
      'https://images.pexels.com/photos/7718788/pexels-photo-7718788.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=500',
    category: '교육 콘텐츠 및 자체 개발 자료',
  },
];

export default function ExpertisePage() {
  return (
    <>
      <section className="subpage-hero expertise-hero">
        <div className="subpage-hero__overlay" />
        <div className="container subpage-hero__content">
          <p className="eyebrow">EXPERTISE</p>
          <h1>
            전문성은 이해에서 시작되고,
            <br />
            성장은 실천에서 완성됩니다.
          </h1>
          <p>
            인터랩은 사람과 조직에 대한 이해를 바탕으로
            <br className="desktop-break" /> 커리어, 리더십, 커뮤니케이션 분야의
            전문적인 교육과 코칭을 제공합니다.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">CORE EXPERTISE</p>
            <h2>사람과 조직의 성장을 위한 네 가지 전문 영역</h2>
          </header>
          <div className="field-grid">
            {fields.map((field, index) => (
              <article className="media-card" key={field.title}>
                <div
                  className="image-slot"
                  role="img"
                  aria-label={field.label}
                  style={{ backgroundImage: `url("${field.image}")` }}
                />
                <div className="media-card__body">
                  <p className="media-card__label">
                    {String(index + 1).padStart(2, '0')}. {field.title}
                  </p>
                  <h3>{field.label}</h3>
                  <p>{field.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--white">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">EXPERT NETWORK</p>
            <h2>경험과 전문성을 바탕으로 함께하는 전문 멘토진</h2>
            <p>
              인터랩은 다양한 실무 경험과 전문성을 갖춘 멘토진을 통해 개인과
              조직의 성장 과정을 지원합니다.
            </p>
          </header>
          <div className="mentor-grid">
            {mentors.map((mentor) => (
              <article className="media-card" key={mentor.name}>
                <div
                  className="image-slot image-slot--portrait"
                  role="img"
                  aria-label={`${mentor.name} 멘토 프로필 이미지`}
                  style={{ backgroundImage: `url("${mentor.image}")` }}
                />
                <div className="media-card__body">
                  <h3>{mentor.name} 멘토</h3>
                  <p>{mentor.role}</p>
                  <dl className="detail-list">
                    {[
                      ['주요 경력', mentor.career],
                      ['학력 및 자격', mentor.education],
                      ['대표 활동', mentor.projects],
                      ['코칭 분야', mentor.coaching],
                    ].map(([term, value]) => (
                      <div key={term}>
                        <dt>{term}</dt>
                        <dd className={value ? undefined : 'is-pending'}>
                          {value || '준비 중'}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">ACTIVITIES &amp; EXPERIENCE</p>
            <h2>현장에서 축적한 경험과 전문성</h2>
            <p>
              인터랩 및 소속 멘토진의 실제 교육, 세미나, 강연 및 관련 활동을
              소개합니다.
            </p>
          </header>
          <div className="activity-grid">
            {activities.map((activity) => (
              <article className="media-card" key={activity.category}>
                <div
                  className="image-slot"
                  role="img"
                  aria-label={activity.category}
                  style={{ backgroundImage: `url("${activity.image}")` }}
                />
                <div className="media-card__body">
                  {activity.owner && (
                    <p className="media-card__label">{activity.owner}</p>
                  )}
                  <h3>{activity.category}</h3>
                  {activity.date && <p>{activity.date}</p>}
                  <p className={activity.description ? undefined : 'is-pending'}>
                    {activity.description ?? '준비 중'}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="section-note">
            인터랩 명의의 활동과 멘토 개인의 과거 활동은 구분하여 표기합니다.
          </p>
        </div>
      </section>

      <section className="about-statement page-closing">
        <div className="container">
          <p className="eyebrow">OUR EXPERTISE</p>
          <h2>
            전문성은 지식에 머무르지 않고,
            <br />
            사람의 변화로 이어져야 합니다.
          </h2>
          <p>
            인터랩은 축적된 경험과 전문성을 바탕으로 더 나은 성장의 방향을
            제시합니다.
          </p>
          <Link className="button button--light" href="/programs">
            프로그램 보기 <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
