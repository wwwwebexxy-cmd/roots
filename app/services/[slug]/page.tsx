import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FaArrowLeft, FaWhatsapp } from "react-icons/fa6";
import { capabilityImage, getService, services } from "@/lib/roots-data";
import { whatsappServiceHref } from "@/lib/contact";

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  return { title: service?.title ?? "Service", description: service?.short };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return (
    <main>
      <section className="detail-hero">
        <Image src={`/assets/roots-banner-${service.slug}.webp`} alt="" fill priority sizes="100vw" />
        <div className="detail-hero-shade" />
        <div className="container detail-hero-content">
          <Link className="back-link" href="/#services"><FaArrowLeft aria-hidden="true" /> All services</Link>
          <p className="eyebrow">Roots services</p>
          <h1>{service.title}</h1>
          <p>{service.intro}</p>
        </div>
      </section>
      <section className="section capability-section">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">Explore the scope</p><h2>{slug === "cctv" ? "Our services include" : "Our capabilities include"}</h2></div>
            <p>Select a service to send its details to Roots on WhatsApp.</p>
          </div>
          <div className="capability-grid">
            {service.capabilities.map((capability, index) => (
              <Link className="capability-card" href={whatsappServiceHref(service.title, capability)} key={capability.slug}>
                <div className="capability-image"><Image src={capabilityImage(service.slug, capability.slug)} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw" /></div>
                <div className="capability-body">
                  <span>0{index + 1}</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                  <b aria-hidden="true"><FaWhatsapp /></b>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="detail-cta">
        <div className="container">
          <div><p className="eyebrow">Start a conversation</p><h2>Have a project in mind?</h2></div>
          <Link className="button button-primary" href={whatsappServiceHref(service.title)}>WhatsApp Roots <FaWhatsapp aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
