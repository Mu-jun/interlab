import { getExperts } from '@/data/experts';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';
import ExpertsGrid from './experts-grid';

export default async function ExpertsPage() {
  const data = await getExperts();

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
          <Suspense>
            <ExpertsGrid experts={data.items} />
          </Suspense>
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
