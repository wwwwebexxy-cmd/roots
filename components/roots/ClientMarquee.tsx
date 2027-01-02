import Image from "next/image";

type ClientLogo = { src: string; alt: string; surface?: "dark"; crop?: boolean };

const clientLogos: ClientLogo[] = [
  { src: "/assets/clients/Group-48098533.svg", alt: "Client partner logo", surface: "dark" },
  { src: "/assets/clients/logo-blue.svg", alt: "Client partner logo" },
  { src: "/assets/clients/vtti_new_blue.svg", alt: "VTTI" },
  { src: "/assets/clients/WhiteLogoStacked.svg", alt: "Client partner logo", surface: "dark" },
  { src: "/assets/clients/zuma_logo.svg", alt: "Zuma" },
  { src: "/assets/clients/ciscologo_new-1754584302586.webp", alt: "Cisco" },
  { src: "/assets/clients/cropped-Adyard-Logo-1.jpg", alt: "Adyard and Altrad" },
  { src: "/assets/clients/ips-white.webp", alt: "IPS", surface: "dark" },
  { src: "/assets/clients/logo.webp", alt: "Al Gurg Automation and Controls" },
  { src: "/assets/clients/LogoBlue-Transperent.png", alt: "Client partner logo" },
  { src: "/assets/clients/logo-grey-new.png", alt: "Client partner logo" },
  { src: "/assets/clients/logo-main.png", alt: "Client partner logo", crop: true },
  { src: "/assets/clients/MNE_WebsiteDesign_Assets-06.webp", alt: "MNE", surface: "dark" },
  { src: "/assets/clients/Pinnacle-Engineering-Solutions.png", alt: "Pinnacle Engineering Solutions" },
  { src: "/assets/clients/montfort.png", alt: "Montfort" },
];

function LogoGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="clients-logo-group" aria-hidden={hidden || undefined}>
      {clientLogos.map((logo) => (
        <li
          className={`clients-logo-card${logo.surface === "dark" ? " clients-logo-card--dark" : ""}${logo.crop ? " clients-logo-card--crop" : ""}`}
          key={logo.src}
        >
          <Image src={logo.src} alt={hidden ? "" : logo.alt} fill sizes="190px" />
        </li>
      ))}
    </ul>
  );
}

export function ClientMarquee() {
  return (
    <section className="section clients-section" id="clients" aria-labelledby="clients-title">
      <div className="container">
        <div className="clients-heading">
          <p className="eyebrow">Working together</p>
          <h2 id="clients-title">Our clients</h2>
          <p>Organizations we are proud to work with.</p>
        </div>
      </div>
      <div className="clients-marquee" role="region" aria-label="Client logos" tabIndex={0}>
        <div className="clients-track">
          <LogoGroup />
          <LogoGroup hidden />
        </div>
      </div>
    </section>
  );
}
