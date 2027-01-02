import Link from "next/link";
import Image from "next/image";
import { FaArrowUpRightFromSquare, FaWhatsapp } from "react-icons/fa6";
import { Hero } from "@/components/roots/Hero";
import { homepageServices } from "@/lib/roots-data";
import { contactNumbers, whatsappEnquiryHref } from "@/lib/contact";
import { SolutionsDecks } from "@/components/roots/SolutionsDecks";
import { ClientMarquee } from "@/components/roots/ClientMarquee";
import "./page.css";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-visual">
            <Image src="/assets/roots-about-plant.webp" alt="Industrial engineering team reviewing an installation" fill sizes="(max-width: 800px) 100vw, 45vw" />
            <div className="about-inset"><Image src="/assets/roots-team.png" alt="Roots engineering team discussing project drawings" fill sizes="(max-width: 800px) 45vw, 20vw" /></div>
            <div className="about-year"><strong>2022</strong><span>Established in the UAE</span></div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">About Roots</p>
            <h2>Engineering expertise built around your project.</h2>
            <p>Roots Engineering and Electrical Contracting Sole Proprietorship LLC is a UAE based company established in 2022. We provide electrical, instrumentation, telecom and building maintenance services for oil and gas, power and telecom projects across the Middle East.</p>
            <p>Our qualified team supports projects from planning and technical preparation through construction, commissioning and handover, with a focus on safety, quality, schedule and client needs.</p>
            <Link className="text-link" href="#services">Explore our services <FaArrowUpRightFromSquare aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">What we do</p><h2>Our services</h2></div>
            <p>Specialist support from installation and commissioning to maintenance and ongoing service.</p>
          </div>
          <div className="service-grid">
            {homepageServices.map((service, index) => {
              const cardContent = (
                <>
                  <div className="service-image"><Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw" /></div>
                  <div className="service-card-body">
                    <span className="service-number">{String(index + 1).padStart(2, "0")} / {String(homepageServices.length).padStart(2, "0")}</span>
                    <h3>{service.title}</h3>
                    <p>{service.short}</p>
                    {service.whatsappDetails && <span className="service-enquiry">Enquire on WhatsApp <FaWhatsapp aria-hidden="true" /></span>}
                    <span className={`service-arrow${service.whatsappDetails ? " service-arrow-whatsapp" : ""}`} aria-hidden="true">
                      {service.whatsappDetails ? <FaWhatsapp /> : <FaArrowUpRightFromSquare />}
                    </span>
                  </div>
                </>
              );

              return service.whatsappDetails ? (
                <a className="service-card" href={whatsappEnquiryHref(service.title, service.whatsappDetails)} key={service.slug} target="_blank" rel="noopener noreferrer">
                  {cardContent}
                </a>
              ) : (
                <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}>
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section values-section" id="why-us">
        <div className="container">
          <div className="section-heading values-heading"><div><p className="eyebrow">Our commitment</p><h2>Why choose Roots</h2></div><p>Our direction is guided by the company&apos;s vision, mission and approach to health, safety and the environment.</p></div>
          <div className="values-grid">
            <article className="value-card"><span className="value-index">01 / Vision</span><h3>Reliable by design.</h3><p>To be one of the most reliable and preferred contractors in the Middle East by delivering successful projects safely, on time and with quality.</p></article>
            <article className="value-card"><span className="value-index">02 / Mission</span><h3>Focused on your needs.</h3><p>To deliver high quality, cost effective and innovative services that meet client needs through teamwork and a commitment to excellent performance.</p></article>
            <article className="value-card"><span className="value-index">03 / HSE policy</span><h3>Safety in every step.</h3><p>We protect our employees, customers, the public and the environment. Health, safety and environmental goals are part of daily operations, with continual improvement as a priority.</p></article>
          </div>
        </div>
      </section>
      <ClientMarquee />
      <section className="section solutions-section" aria-labelledby="solutions-title">
        <div className="container"><div className="solutions-layout"><div><p className="eyebrow">Project delivery</p><h2 id="solutions-title">Our solutions</h2><p>We bring together technical preparation, experienced site teams and project supervision to help deliver work safely and to specification.</p></div><div className="solutions-list"><div><span>01</span><h3>Plan and prepare</h3><p>Estimation, technical support, drawings and purchasing.</p></div><div><span>02</span><h3>Build and commission</h3><p>Construction, testing, commissioning and field supervision.</p></div><div><span>03</span><h3>Maintain and support</h3><p>Qualified personnel, maintenance and project close out.</p></div></div></div><SolutionsDecks /></div>
      </section>
      <section className="section contact-section" id="contact"><div className="container contact-layout"><div className="contact-intro"><p className="eyebrow">Get in touch</p><h2>Let&apos;s talk about your next project.</h2><p>Visit our Abu Dhabi office or send us an enquiry. Our team can discuss electrical, instrumentation, mechanical, plant shutdown and HVAC requirements.</p><Link className="button button-light" href="mailto:vijaya@rootsengineeringuae.com">Email us <FaArrowUpRightFromSquare aria-hidden="true" /></Link></div><div className="contact-cards"><div className="contact-card"><span className="contact-card-label">Office address</span><address>Cornish Building, Office No. 53, Floor 1<br />Al Bahar Street, Cornish<br />Abu Dhabi, UAE<br />P.O. Box 778252</address></div><div className="contact-card"><span className="contact-card-label">Email</span><Link href="mailto:vijaya@rootsengineeringuae.com">vijaya@rootsengineeringuae.com</Link></div><div className="contact-card"><span className="contact-card-label">Contact numbers</span><div className="contact-number-list"><div><span>Phone</span><Link href={contactNumbers.phone.href}>{contactNumbers.phone.display}</Link></div><div><span>Mobile</span><Link href={contactNumbers.mobile.href}>{contactNumbers.mobile.display}</Link></div><div><span>Fax</span><span>{contactNumbers.fax.display}</span></div></div></div></div></div></section>
    </main>
  );
}
