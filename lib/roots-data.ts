export type Capability = { slug: string; title: string; description: string };
export type Service = { slug: string; title: string; short: string; intro: string; image: string; imageAlt: string; capabilities: Capability[] };

const item = (slug: string, title: string, description: string): Capability => ({ slug, title, description });

export const services: Service[] = [
  {
    slug: "electrical", title: "Electrical services", short: "Installation, testing, commissioning and maintenance for power and infrastructure projects.",
    intro: "Roots delivers specialised electrical services for oil and gas, power, infrastructure, telecom and industrial projects. Our work spans construction, testing and commissioning, project support and maintenance.",
    image: "/assets/roots-electrical.png", imageAlt: "Electrical technician working on industrial switchgear",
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
    image: "/assets/roots-instrumentation.png", imageAlt: "Instrumentation technician checking a process control system",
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
];

export type HomepageServiceCard = Pick<Service, "slug" | "title" | "short" | "image" | "imageAlt"> & { whatsappDetails?: string };

const enquiryOnlyServices: HomepageServiceCard[] = [
  {
    slug: "mechanical-works",
    title: "Mechanical works",
    short: "Mechanical installation, equipment maintenance and on-site support for industrial projects.",
    image: "/assets/roots-solution-construction.webp",
    imageAlt: "Technicians carrying out installation work inside an industrial facility",
    whatsappDetails: "Mechanical installation, equipment maintenance and on-site support. Please share the project scope, location and preferred schedule.",
  },
  {
    slug: "plant-shutdown-works",
    title: "Plant Shutdown works",
    short: "Shutdown and turnaround support for planned industrial maintenance work.",
    image: "/assets/roots-cap-electrical-project-outage-staffing.webp",
    imageAlt: "Industrial technicians discussing planned outage work at a switchgear facility",
    whatsappDetails: "Plant shutdown and turnaround support. Please share the facility, expected shutdown dates, work scope and manpower needs.",
  },
  {
    slug: "hvac",
    title: "HVAC",
    short: "Heating, ventilation and air conditioning installation and maintenance support.",
    image: "/assets/roots-cap-electrical-bms-system.webp",
    imageAlt: "Technician monitoring building management controls in an industrial facility",
    whatsappDetails: "HVAC installation and maintenance. Please share the facility type, system requirements, location and preferred schedule.",
  },
];

export const homepageServices: HomepageServiceCard[] = [...services, ...enquiryOnlyServices];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
export const capabilityImage = (serviceSlug: string, capabilitySlug: string) =>
  `/assets/roots-cap-${serviceSlug}-${capabilitySlug}.webp`;
