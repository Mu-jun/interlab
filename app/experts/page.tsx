import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const experts = [
  {
    name: '김태훈',
    role: '조직문화 전문가',
    career: '前 삼성전자 인사팀장',
    details: ['조직문화와 리더십 전략 전문가', '전 경력사 시대HRD센터 팀장'],
    image:
      'https://images.pexels.com/photos/16963942/pexels-photo-16963942.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.21&fp-z=1.75&w=900&h=620',
  },
  {
    name: '이수연',
    role: '커리어 컨설턴트',
    career: '前 LG그룹 HR 담당',
    details: ['커리어 개발 및 경력 설계 전문가', '전 LG전자 인사기획팀 근무'],
    image:
      'https://images.pexels.com/photos/26728097/pexels-photo-26728097.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.26&fp-z=1.4&w=900&h=620',
  },
  {
    name: '박지민',
    role: '비즈니스 코치',
    career: '前 네이버 인사팀',
    details: ['리더십과 팀 빌딩 전문가', '前 네이버 인사팀 리더'],
    image:
      'https://images.pexels.com/photos/31268612/pexels-photo-31268612.jpeg?auto=compress&cs=tinysrgb&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.36&fp-z=1.15&w=900&h=620',
  },
];

export default function ExpertsPage() {
  return (
    <>
      <section className="experts-page">
        <div className="container experts-page__inner">
          <header className="experts-heading">
            <p className="eyebrow">OUR EXPERTS</p>
            <h1>
              각 분야의 전문성을 갖춘
              <br />
              최고의 멘토진
            </h1>
            <p>
              인터랩과 함께하는 멘토진은 각자의 분야에서
              <br />
              풍부한 경험과 깊은 인사이트를 제공합니다.
            </p>
          </header>
          <div className="experts-grid">
            {experts.map((expert) => (
              <article className="expert-card" key={expert.name}>
                <div
                  className="expert-card__photo"
                  role="img"
                  aria-label={`${expert.name} 멘토 프로필 이미지`}
                  style={{ backgroundImage: `url("${expert.image}")` }}
                />
                <div className="expert-card__body">
                  <div className="expert-card__heading">
                    <div>
                      <h2>{expert.name} 멘토</h2>
                      <p>
                        {expert.career}
                        <br />
                        {expert.role}
                      </p>
                    </div>
                    <span className="expert-card__plus" aria-hidden="true">
                      ＋
                    </span>
                  </div>
                  <ul>
                    {expert.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="about-statement page-closing">
        <div className="container">
          <p className="eyebrow">START WITH EXPERTS</p>
          <h2>
            나에게 맞는 성장의 방향을
            <br />
            전문가와 함께 찾아보세요.
          </h2>
          <div className="page-closing__actions">
            <Link className="button button--light" href="/programs">
              프로그램 보기 <ArrowRight size={17} />
            </Link>
            <Link className="button button--light" href="/contact#apply">
              상담하기 <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
