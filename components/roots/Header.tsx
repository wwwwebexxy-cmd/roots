"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

const links = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Why Roots", href: "/#why-us" },
  { label: "Clients", href: "/#clients" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/#home" aria-label="Roots home" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Image src="/assets/roots-logo-clean.webp" alt="" fill sizes="(max-width: 700px) 90px, 108px" priority unoptimized /></span>
          <span className="brand-name"><strong>ROOTS</strong><small>Engineering & Electrical Contracting Sole Proprietorship LLC</small></span>
        </Link>
        <button className={`menu-toggle ${open ? "is-active" : ""}`} type="button" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <nav id="primary-nav" className={`site-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
