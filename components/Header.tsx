"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company, navLinks, whatsappLink } from "@/data/company";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, ""));

  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="brand" aria-label={`${company.fullName} home`}>
          <img src="/images/brand/logo.jpg" alt="" width={44} height={52} className="brand__logo" />
          <span className="brand__text">
            <strong>
              TECH<span>WELD</span>
            </strong>
            <small>Brothers Engineering Work</small>
          </span>
        </Link>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-nav" className={`nav ${open ? "nav--open" : ""}`} aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav__link ${isActive(link.href) ? "nav__link--active" : ""}`}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--primary nav__cta">
            Get a Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
