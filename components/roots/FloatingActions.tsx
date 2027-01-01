import Link from "next/link";
import { FaArrowUp, FaPhone, FaWhatsapp } from "react-icons/fa6";
import { contactNumbers } from "@/lib/contact";

export function FloatingActions() {
  return (
    <>
      <nav className="floating-contact" aria-label="Quick contact">
        <Link
          className="floating-action floating-whatsapp"
          href={contactNumbers.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with Roots on WhatsApp at ${contactNumbers.mobile.display}`}
          title={`WhatsApp ${contactNumbers.mobile.display}`}
        >
          <FaWhatsapp aria-hidden="true" />
        </Link>
        <Link
          className="floating-action floating-call"
          href={contactNumbers.phone.href}
          aria-label={`Call Roots at ${contactNumbers.phone.display}`}
          title={`Call ${contactNumbers.phone.display}`}
        >
          <FaPhone aria-hidden="true" />
        </Link>
      </nav>
      <a className="back-to-top" href="#top" aria-label="Back to top" title="Back to top">
        <FaArrowUp aria-hidden="true" />
      </a>
    </>
  );
}
