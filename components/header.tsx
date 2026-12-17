'use client';

import { ArrowRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Experts', href: '/experts' },
  { label: 'Expertise', href: '/expertise' },
  { label: 'Programs', href: '/programs' },
  { label: 'Contact', href: '/contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="brand" href="/" aria-label="INTERLAB 홈">
          INTERLAB
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={`main-nav${open ? ' main-nav--open' : ''}`}
          aria-label="주 메뉴"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="header-cta header-cta--mobile"
            href="http://pf.kakao.com/_xmzbDX/chat"
            onClick={() => setOpen(false)}
          >
            카톡 상담하기 <ArrowRight size={17} />
          </Link>
        </nav>
        <Link
          className="header-cta header-cta--desktop"
          href="http://pf.kakao.com/_xmzbDX/chat"
        >
          카톡 상담하기 <ArrowRight size={17} />
        </Link>
      </div>
    </header>
  );
}
