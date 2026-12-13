'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState, type SubmitEvent } from 'react';

type Field = {
  name: string;
  label: string;
  type?: 'text' | 'tel' | 'email' | 'textarea' | 'select';
  options?: string[];
  autoComplete?: string;
  optional?: boolean;
};

const phone: Field = {
  name: 'phone',
  label: '연락처',
  type: 'tel',
  autoComplete: 'tel',
};
const email: Field = {
  name: 'email',
  label: '이메일',
  type: 'email',
  autoComplete: 'email',
};
const personName: Field = { name: 'name', label: '이름', autoComplete: 'name' };
const message: Field = { name: 'message', label: '문의 내용', type: 'textarea' };

const forms: Record<
  string,
  { tab: string; title: string; submit: string; fields: Field[] }
> = {
  corporate: {
    tab: '기업 교육',
    title: '기업 교육 문의',
    submit: '기업 교육 문의하기',
    fields: [
      { name: 'company', label: '회사명', autoComplete: 'organization' },
      { name: 'name', label: '담당자명', autoComplete: 'name' },
      {
        name: 'position',
        label: '직책',
        autoComplete: 'organization-title',
      },
      phone,
      email,
      {
        name: 'program',
        label: '희망 프로그램',
        type: 'select',
        options: ['임원 코칭', '조직 성장 교육', '상담 후 결정'],
      },
      { name: 'audience', label: '교육 대상 및 인원' },
      { name: 'schedule', label: '희망 일정', optional: true },
      message,
    ],
  },
  fellowship: {
    tab: '청년 프로그램',
    title: '청년 프로그램 신청',
    submit: '청년 프로그램 지원하기',
    fields: [
      personName,
      phone,
      email,
      { name: 'status', label: '현재 소속 및 상황' },
      { name: 'motivation', label: '지원 동기', type: 'textarea' },
      { name: 'concern', label: '현재 커리어 고민', type: 'textarea' },
      { name: 'goal', label: '프로그램 참여 목표', type: 'textarea' },
    ],
  },
  general: {
    tab: '일반 문의',
    title: '사업 제휴 및 기타 문의',
    submit: '일반 문의하기',
    fields: [
      personName,
      {
        name: 'company',
        label: '소속',
        autoComplete: 'organization',
        optional: true,
      },
      phone,
      email,
      {
        name: 'category',
        label: '문의 유형',
        type: 'select',
        options: ['교육 협력', '기관 제휴', '사업 협력', '일반 문의'],
      },
      message,
    ],
  },
};

function FieldInput({ field }: { field: Field }) {
  const common = {
    id: `field-${field.name}`,
    name: field.name,
    required: !field.optional,
  };
  if (field.type === 'textarea') return <textarea {...common} rows={5} />;
  if (field.type === 'select') {
    return (
      <select {...common} defaultValue="">
        <option value="" disabled>
          선택해 주세요
        </option>
        {field.options?.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    );
  }
  return (
    <input
      {...common}
      type={field.type ?? 'text'}
      autoComplete={field.autoComplete}
    />
  );
}

function FormBody({ type }: { type: string }) {
  const form = forms[type];
  const [submitted, setSubmitted] = useState(false);

  // 접수 기능(메일 발송이나 저장)이 아직 없다. 연결할 때 이 함수와 안내 문구를 바꾼다.
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <h3>{form.title}</h3>
      <p className="inquiry-form__notice">
        온라인 접수는 준비 중입니다. 지금은 작성하신 내용이 전송되지 않습니다.
      </p>
      <div className="inquiry-form__fields">
        {form.fields.map((field) => (
          <div
            className={field.type === 'textarea' ? 'is-wide' : undefined}
            key={field.name}
          >
            <label htmlFor={`field-${field.name}`}>
              {field.label}
              {field.optional && <span> (선택)</span>}
            </label>
            <FieldInput field={field} />
          </div>
        ))}
      </div>
      <label className="inquiry-form__consent">
        <input type="checkbox" name="consent" required />
        <span>
          개인정보 수집 및 이용에 동의합니다.
          <small>
            수집 항목: {form.fields.map((field) => field.label).join(', ')} /
            이용 목적: 문의 및 신청 확인과 답변
          </small>
        </span>
      </label>
      <button className="button button--light" type="submit">
        {form.submit}
      </button>
      <p className="inquiry-form__result" role="status">
        {submitted &&
          '아직 접수되지 않았습니다. 온라인 접수 기능을 준비하고 있으며, 작성하신 내용은 전송되거나 저장되지 않았습니다.'}
      </p>
    </form>
  );
}

export function InquiryForm() {
  const requested = useSearchParams().get('type') ?? '';
  const type = Object.hasOwn(forms, requested) ? requested : 'corporate';

  return (
    <>
      <nav className="inquiry-tabs" aria-label="문의 양식 선택">
        {Object.entries(forms).map(([key, form]) => (
          <Link
            key={key}
            href={`/contact?type=${key}#apply`}
            aria-current={key === type ? 'true' : undefined}
            scroll={false}
          >
            {form.tab}
          </Link>
        ))}
      </nav>
      <FormBody key={type} type={type} />
    </>
  );
}
