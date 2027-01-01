export type Capability = { slug: string; title: string; description: string };
export type Service = { slug: string; title: string; short: string; intro: string; image: string; imageAlt: string; capabilities: Capability[] };

const item = (slug: string, title: string, description: string): Capability => ({ slug, title, description });

export const services: Service[] = [
  {
    slug: "electrical", title: "Electrical services", short: "Installation, testing, commissioning and maintenance for power and infrastructure projects.",
    intro: "Roots delivers specialised electrical services for oil and gas, power, infrastructure, telecom and industrial projects. Our work spans construction, testing and commissioning, project support and maintenance.",
    image: "/assets/roots-service-electrical.webp", imageAlt: "Electrical technician working on industrial switchgear",
    capabilities: [
      item("cabling-installation-termination", "Cabling installation and termination", "Installation and termination of electrical cabling for project distribution and equipment connections."),
      item("lv-mv-hv-switchgear-distribution", "LV, MV & HV switchgear and distribution", "Switchgear and distribution work across low, medium and high voltage systems."),
      item("lighting-emergency-lighting", "Lighting and emergency lighting systems", "Installation and support for normal and emergency lighting systems."),
      item("lightning-protection", "Lightning protection", "Protection systems that help safeguard facilities and electrical installations."),
      item("earthing-systems-grids", "Earthing systems and grids", "Earthing infrastructure for safe and dependable electrical operation."),
      item("bms-system", "BMS systems", "Building management system installation and integration support."),
      item("generators", "Generators", "Electrical installation and connection support for generator systems."),
      item("ups-systems", "UPS systems", "Uninterruptible power supply installation and connection support."),
      item("mv-hv-underground-cables", "MV/HV underground cable installation and termination", "Underground medium and high voltage cabling, installation and terminations."),
      item("protection-control-panels", "Protection and control panel installation and commissioning", "Installation and commissioning support for protection and control panels."),
      item("on-site-staffing", "On-site staffing", "Long term, short term and part time site staffing for electrical work."),
      item("project-outage-staffing", "Project and outage staffing", "Engineers, technicians and helpers for project delivery and planned outages."),
    ],
  },
  {
    slug: "instrumentation", title: "Instrumentation services", short: "Process control, calibration and commissioning support from field devices to plant systems.",
    intro: "Our instrumentation team supports automation and process control projects from installation through commissioning and handover. We work with project teams, equipment vendors and clients to deliver clear reporting and practical field support.",
    image: "/assets/roots-service-instrumentation.webp", imageAlt: "Instrumentation technician checking a process control system",
    capabilities: [
      item("instruments-controls-installation", "Installation of instruments and controls", "Installation of individual devices through to full plant automation systems."),
      item("cabling-impulse-tubing", "Cabling and impulse tubing", "Field installation of instrument cabling and impulse tubing."),
      item("instrument-calibration-verification", "Instrument calibration and verification", "Calibration and factory setup verification for electronic, pneumatic and smart instruments."),
      item("loop-functional-checks", "Loop and functional checks", "Loop checks and functional checks to verify instrument and control system operation."),
      item("pre-commissioning-commissioning", "Pre-commissioning and commissioning", "System checks and commissioning support ahead of operation and handover."),
      item("fat-sat-testing", "FAT and SAT testing", "Factory Acceptance Testing and Site Acceptance Testing support."),
      item("operations-maintenance", "Operations and maintenance", "Ongoing operational and maintenance support for instrumentation systems."),
      item("on-site-staffing", "On-site staffing", "Long term, short term and part time instrumentation staffing."),
      item("project-outage-staffing", "Project and outage staffing", "Engineers, technicians and helpers for projects and outages."),
    ],
  },
  {
    slug: "cctv", title: "CCTV systems", short: "Security camera, access control and door entry solutions shaped around your site.",
    intro: "Roots provides CCTV installation, access control and door entry services for residential, corporate, educational, leisure and retail sites. We can plan camera positions and remote monitoring around each project's requirements.",
    image: "/assets/roots-service-cctv.webp", imageAlt: "Technician installing a commercial CCTV system",
    capabilities: [
      item("cctv-installations", "CCTV installations", "Camera installation for surveillance and remote monitoring needs."),
      item("access-control-installations", "Access control installations", "Access control installation for managed entry to buildings and facilities."),
      item("door-entry-installations", "Door entry installations", "Door entry system installation for residential and commercial settings."),
      item("tailored-system-design", "Tailored system design", "A system designed around your requirements and budget, with no hidden costs."),
      item("maintenance-service-contracts", "Maintenance service contracts", "Ongoing maintenance arrangements for installed security systems."),
      item("after-sales-phone-support", "After sales and phone support", "Support after installation to help keep your system working as intended."),
    ],
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
export const capabilityImage = (serviceSlug: string, capabilitySlug: string) =>
  `/assets/roots-cap-${serviceSlug}-${capabilitySlug}.webp`;
