import {
  ArrowDown,
  ArrowRight,
  Network,
  TrendingUp,
  Users,
} from 'lucide-react';

const values = [
  { label: 'PEOPLE', Icon: Users },
  { label: 'CONNECTION', Icon: Network },
  { label: 'GROWTH', Icon: TrendingUp },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <video
          className="hero__video"
          src="/videos/home_hero.mp4"
          poster="/images/home_hero.webp"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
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

      <section className="intro-section">
        <div className="container intro-section__inner">
          <p className="eyebrow">GROW TOGETHER</p>
          <h2>사람과 조직의 가능성을 연결합니다.</h2>
          <p>전문가와 함께 더 나은 내일을 설계하는 여정을 시작해 보세요.</p>
          <a className="button button--light" href="/about">
            인터랩 알아보기 <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}
