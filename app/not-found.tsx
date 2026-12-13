import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="experts-page">
      <div className="container experts-heading">
        <p className="eyebrow">404</p>
        <h1>페이지를 찾을 수 없습니다.</h1>
        <p>
          <Link className="button button--light" href="/">
            홈으로 가기 <ArrowRight size={17} />
          </Link>
        </p>
      </div>
    </section>
  );
}
