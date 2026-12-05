import { Phone, MessageCircle } from "lucide-react";
import { telHref, whatsappHref } from "../data/site.js";

export default function FloatingContact() {
  return (
    <div className="float">
      <a
        href={telHref}
        className="float__btn float__call"
        aria-label="Call the centre"
      >
        <Phone size={22} />
      </a>
      <a
        href={whatsappHref()}
        className="float__btn float__wa"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
