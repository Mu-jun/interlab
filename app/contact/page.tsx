import { InquiryForm } from '@/components/inquiry_form';
import { ArrowRight, Building2, Handshake, Sprout } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Contact | INTERLAB',
  description:
    '기업 교육 문의, 청년 성장 프로그램 신청, 사업 제휴 및 일반 문의를 안내합니다.',
};

const inquiryTypes = [
  {
    type: 'corporate',
    title: '기업 교육 및 임원 코칭',
    description:
      '기업 교육, 리더십 코칭, 조직 소통 및 맞춤형 교육 프로그램 문의',
    action: '기업 교육 문의하기',
    Icon: Building2,
  },
  {
    type: 'fellowship',
    title: '청년 성장 프로그램',
    description: 'INTERLAB FELLOWSHIP 모집 및 참여 신청',
    action: '청년 프로그램 지원하기',
    Icon: Sprout,
  },
  {
    type: 'general',
    title: '사업 제휴 및 기타 문의',
    description: '교육 협력, 기관 제휴, 사업 협력 및 일반 문의',
    action: '일반 문의하기',
    Icon: Handshake,
  },
];

// 대표 연락처와 공식 이메일은 실제 운영 중인 정보가 정해지면 채운다.
const companyInfo = [
  ['상호명', '인터랩'],
  ['대표자명', '한수정'],
  ['사업자등록번호', '770-24-02200'],
  ['사업장 소재지', '경기도 안산시 상록구 광덕1로 385, 301호(이동, 엔타운)'],
  ['대표 연락처', ''],
  ['공식 이메일', ''],
];

export default function ContactPage() {
  return (
    <>
      <section className="subpage-hero contact-hero">
        <div className="subpage-hero__overlay" />
        <div className="container subpage-hero__content">
          <p className="eyebrow">CONTACT</p>
          <h1>
            더 나은 성장을 위한
            <br />첫 번째 연결.
          </h1>
          <p>
            개인의 커리어 고민부터 조직의 소통과 성장에 관한 문제까지,
            <br className="desktop-break" /> 인터랩이 함께 고민하겠습니다.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <header className="section-heading">
            <p className="eyebrow">INQUIRY TYPE</p>
            <h2>어떤 도움이 필요하신가요?</h2>
          </header>
          <div className="inquiry-grid">
            {inquiryTypes.map(({ type, title, description, action, Icon }) => (
              <article className="inquiry-card" key={type}>
                <span className="principle-card__icon">
                  <Icon size={32} strokeWidth={1.5} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link
                  className="button button--light"
                  href={`/contact?type=${type}#apply`}
                >
                  {action} <ArrowRight size={17} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--white" id="apply">
        <div className="container container--narrow">
          <header className="section-heading">
            <p className="eyebrow">APPLICATION FORM</p>
            <h2>상담 및 신청</h2>
          </header>
          <Suspense fallback={<div className="inquiry-form-loading" />}>
            <InquiryForm />
          </Suspense>
        </div>
      </section>

      <section className="page-section page-section--tint">
        <div className="container contact-info">
          <header className="section-heading">
            <p className="eyebrow">CONTACT INFORMATION</p>
            <h2>
              INTERLAB과 함께
              <br />
              새로운 가능성을 시작하세요.
            </h2>
          </header>
          <dl className="detail-list">
            {companyInfo.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd className={value ? undefined : 'is-pending'}>
                  {value || '준비 중'}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
