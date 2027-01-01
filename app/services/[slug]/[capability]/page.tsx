import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FaArrowLeft, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { capabilityImage, getService, services } from "@/lib/roots-data";
import { whatsappServiceHref } from "@/lib/contact";

export function generateStaticParams() { return services.flatMap((service) => service.capabilities.map((capability) => ({ slug: service.slug, capability: capability.slug }))); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string; capability: string }> }): Promise<Metadata> {
  const { slug, capability: capabilitySlug } = await params;
  const capability = getService(slug)?.capabilities.find((item) => item.slug === capabilitySlug);
  return { title: capability?.title ?? "Capability", description: capability?.description };
}

export default async function CapabilityPage({ params }: { params: Promise<{ slug: string; capability: string }> }) {
  const { slug, capability: capabilitySlug } = await params;
  const service = getService(slug);
  const capability = service?.capabilities.find((item) => item.slug === capabilitySlug);
  if (!service || !capability) notFound();
  return (
    <main>
      <section className="detail-hero capability-hero">
        <Image src={capabilityImage(service.slug, capability.slug)} alt="" fill priority sizes="100vw" />
        <div className="detail-hero-shade" />
        <div className="container detail-hero-content">
          <Link className="back-link" href={`/services/${service.slug}`}><FaArrowLeft aria-hidden="true" /> {service.title}</Link>
          <p className="eyebrow">{service.title}</p>
          <h1>{capability.title}</h1>
          <p>{capability.description}</p>
        </div>
      </section>
      <section className="section capability-detail">
        <div className="container capability-detail-grid">
          <div><p className="eyebrow">Our approach</p><h2>Built into a complete service.</h2></div>
          <div>
            <p>{capability.description} This capability forms part of Roots&apos; {service.title.toLowerCase()} offering, supported by qualified personnel and a focus on safe, quality project delivery.</p>
            <p>{service.intro}</p>
            <Link className="text-link" href={whatsappServiceHref(service.title, capability)}>Discuss this service on WhatsApp <FaArrowUpRightFromSquare aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="detail-cta">
        <div className="container">
          <div><p className="eyebrow">Discover more</p><h2>Explore {service.title.toLowerCase()}.</h2></div>
          <Link className="button button-primary" href={`/services/${service.slug}`}>All capabilities <FaArrowUpRightFromSquare aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
