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
          <p className="footer-tagline">Better careers. Better connections.</p>
        </div>
        <Link className="footer-contact" href="/contact">
          함께 성장할 준비가 되셨나요? <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="container site-footer__bottom">
        <span>© INTERLAB. All rights reserved.</span>
        <div className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <a href="mailto:hello@interlab.example">Email</a>
        </div>
      </div>
    </footer>
  );
}
