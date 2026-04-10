"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/demo", label: "Demo" },
  { href: "/contact", label: "Contact" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container site-header__inner">
          <Link href="/" className="brand" aria-label="PRIM home">
            <span className="brand__mark">PRIM</span>
            <span className="brand__text">Control layer for operational systems</span>
          </Link>
          <nav className="site-nav" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={isActive(item.href) ? "site-nav__link site-nav__link--active" : "site-nav__link"}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="button button--primary button--small">
            Schedule a demo
          </Link>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="container--content site-footer__inner">
          <div>
            <strong>PRIM</strong>
            <p>Governed decisions before live change.</p>
          </div>
          <Link href="/contact" className="footer-link">
            Schedule a demo
          </Link>
        </div>
      </footer>
    </div>
  );
}
