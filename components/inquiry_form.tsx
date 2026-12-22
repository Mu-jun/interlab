'use client';

import { postContact, PostField } from '@/data/contact';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState, type SubmitEvent } from 'react';

type Field = {
  name: string;
  label: string;
  type?: 'text' | 'tel' | 'email' | 'textarea' | 'select' | 'date';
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
const message: Field = {
  name: 'message',
  label: '문의 내용',
  type: 'textarea',
};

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
        optional: true,
      },
      { name: 'audience', label: '교육 대상 및 인원' },
      { name: 'schedule', label: '희망 일정', type: 'date', optional: true },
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
      { name: 'concern', label: '현재 고민', type: 'textarea' },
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

function FieldInput({ field, id }: { field: Field; id: string }) {
  const common = {
    id,
    name: id,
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

function FormBody({ type, hidden }: { type: string; hidden: boolean }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = forms[type];

  // 접수 기능(메일 발송이나 저장)이 아직 없다. 연결할 때 이 함수를 바꾼다.
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);

    try {
      const body: PostField[] = [];
      for (const field of form.fields) {
        const input = document.getElementById(
          `${type}-${field.name}`,
        ) as HTMLInputElement | null;
        body.push({
          key: field.name,
          name: field.label,
          value: input?.value || '',
        });
      }

      await postContact(type, body);
    } catch (error) {
      console.error(error);
      alert('문의 접수에 실패했습니다. 다시 시도해 주세요.');
      return;
    } finally {
      setIsSubmitting(false);
    }

    alert('문의가 접수되었습니다.');

    location.reload();
  }

  return (
    <form
      id={`${type}-form`}
      className="inquiry-form"
      hidden={hidden}
      onSubmit={handleSubmit}
    >
      <h3>{form.title}</h3>
      <div className="inquiry-form__fields">
        {form.fields.map((field) => (
          <div
            className={field.type === 'textarea' ? 'is-wide' : undefined}
            key={`${type}-${field.name}`}
          >
            <label htmlFor={`${type}-${field.name}`}>
              {field.label}
              {field.optional && <span> (선택)</span>}
            </label>
            <FieldInput field={field} id={`${type}-${field.name}`} />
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
      <button
        className="button button--light"
        type="submit"
        disabled={isSubmitting}
      >
        {form.submit}
        {isSubmitting && (
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />
        )}
      </button>
    </form>
  );
}

export function InquiryForm() {
  const requested = useSearchParams().get('type') ?? '';
  const [type, setType] = useState('corporate');
  // 주소에 유형이 없으면 보고 있던 양식을 유지한다.
  if (requested !== type && Object.hasOwn(forms, requested)) setType(requested);

  // Link는 현재 주소와 같은 주소를 누르면 스크롤하지 않으므로 직접 이동한다.
  useEffect(() => {
    const scrollToForm = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        'a[href$="#apply"]',
      );
      if (
        link?.href === window.location.href &&
        !link.closest('.inquiry-tabs')
      ) {
        document.getElementById('apply')?.scrollIntoView();
      }
    };
    document.addEventListener('click', scrollToForm);
    return () => document.removeEventListener('click', scrollToForm);
  }, []);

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
      {/* 양식을 바꿔도 쓰던 내용이 남도록 모두 두고 선택한 것만 보여 준다 */}
      {Object.keys(forms).map((key) => (
        <FormBody key={key} type={key} hidden={key !== type} />
      ))}
    </>
  );
}
