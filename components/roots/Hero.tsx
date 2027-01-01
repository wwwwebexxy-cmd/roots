"use client";

import Link from "next/link";
import Image from "next/image";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { useEffect, useState } from "react";

const slides = [
  { src: "/assets/roots-hero-electrical.webp", alt: "Electrical engineers at a modern power facility" },
  { src: "/assets/roots-hero-instrumentation.webp", alt: "Process instrumentation at an industrial facility" },
  { src: "/assets/roots-hero-cctv.webp", alt: "Commercial CCTV and access control installation" },
];

export function Hero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 5500);
    return () => window.clearInterval(timer);
  }, []);
  return <section className="hero" id="home" aria-label="Roots Engineering and Electrical Contracting">
    <div className="hero-images">{slides.map((slide, index) => <div className={`hero-frame ${index === active ? "active" : ""}`} key={slide.src} aria-hidden={index !== active}><Image src={slide.src} alt={slide.alt} fill priority={index === 0} unoptimized sizes="100vw" /></div>)}</div>
    <div className="hero-overlay" />
    <div className="container hero-inner"><div className="hero-copy"><p className="eyebrow">Established 2022 · Abu Dhabi, UAE</p><h1>Engineering confidence.<br /><em>Delivering excellence.</em></h1><p>Electrical, instrumentation and CCTV services for the projects that power our region.</p><div className="hero-actions"><Link className="button button-primary" href="/#services">Explore services <FaArrowUpRightFromSquare aria-hidden="true" /></Link><Link className="button button-outline" href="/#contact">Get in touch</Link></div></div><div className="hero-slide-controls" role="group" aria-label="Hero images">{slides.map((slide, index) => <button key={slide.src} type="button" aria-label={`Show image ${index + 1}`} aria-pressed={active === index} className={active === index ? "active" : ""} onClick={() => setActive(index)} />)}</div></div>
  </section>;
}
