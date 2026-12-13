import { ArrowRight, Handshake, Lightbulb, Users } from 'lucide-react';
import Link from 'next/link';

const principles = [
  {
    title: '전문성',
    description: '다양한 경험과 현장 노하우를 가진 전문가와 함께합니다.',
    Icon: Users,
  },
  {
    title: '지속 가능한 성장',
    description: '단기 성과를 넘어 오래 이어지는 변화와 성장을 추구합니다.',
    Icon: Handshake,
  },
  {
    title: '사회적 가치',
    description: '개인의 성장이 더 나은 조직과 사회로 이어지도록 고민합니다.',
    Icon: Lightbulb,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="subpage-hero about-hero">
        <div className="subpage-hero__overlay" />
        <div className="container subpage-hero__content">
          <p className="eyebrow">ABOUT INTERLAB</p>
          <h1>
            사람과 조직의 성장이
            <br />더 나은 내일을 만듭니다
          </h1>
          <p>
            인터랩은 개인의 성장을 통해 거꾸로 성장과 조직의 변화를 이끌어,
            <br className="desktop-break" /> 궁극적으로 더 행복한 삶을 만드는
            것을 목표로 합니다.
          </p>
        </div>
      </section>
      <section className="principles-section">
        <div className="container principles-grid">
          {principles.map(({ title, description, Icon }) => (
            <article className="principle-card" key={title}>
              <span className="principle-card__icon">
                <Icon size={34} strokeWidth={1.5} />
              </span>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="about-statement">
        <div className="container">
          <p className="eyebrow">OUR BELIEF</p>
          <h2>
            우리가 만드는 변화는,
            <br />더 나은 일상과 더 행복한 삶으로 이어집니다.
          </h2>
          <p>
            사람을 이해하고 관계를 연결하며, 각자의 가능성이 충분히 발휘되는
            환경을 만듭니다.
          </p>
          <Link className="button button--light" href="/experts">
            전문가 만나보기 <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
