export const contactNumbers = {
  phone: { display: "+971 2 443 8831", href: "tel:+97124438831" },
  mobile: { display: "+971 54 702 8737", href: "tel:+971547028737" },
  fax: { display: "+971 2 444 1745" },
  whatsappHref: "https://wa.me/971547028737",
} as const;

export function whatsappServiceHref(service: string, capability?: { title: string; description: string }) {
  const message = [
    "Hello Roots, I would like to enquire about your services.",
    `Main service: ${service}`,
    ...(capability ? [`Selected service: ${capability.title}`, `Details: ${capability.description}`] : []),
  ].join("\n");

  return `${contactNumbers.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export function whatsappEnquiryHref(service: string, details: string) {
  const message = [
    "Hello Roots, I would like to enquire about your services.",
    `Service: ${service}`,
    `Enquiry details: ${details}`,
  ].join("\n");

  return `${contactNumbers.whatsappHref}?text=${encodeURIComponent(message)}`;
}
