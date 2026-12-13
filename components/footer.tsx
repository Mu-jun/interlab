import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <div>
          <Link className="brand brand--footer" href="/">
            INTERLAB
          </Link>
          <p className="footer-tagline">Career Coaching &amp; Growth</p>
        </div>
        <Link className="footer-contact" href="/contact#apply">
          함께 성장할 준비가 되셨나요? <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="container site-footer__business">
        <p>
          <strong>인터랩(INTERLAB)</strong>
          <span>대표자: 한수정</span>
          <span>사업자등록번호: 770-24-02200</span>
        </p>
        <p>주소: 경기도 안산시 상록구 광덕1로 385, 301호(이동, 엔타운)</p>
      </div>
      <div className="container site-footer__bottom">
        <span>Copyright © 2026 INTERLAB. All Rights Reserved.</span>
        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/experts">Experts</Link>
          <Link href="/expertise">Expertise</Link>
          <Link href="/programs">Programs</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
