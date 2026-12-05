import { WHATSAPP_URL } from "@/src/config";
import { FaWhatsapp } from "react-icons/fa";

export const FloatingContact = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-green-700 hover:bg-green-800 text-white p-4 rounded-full shadow-lg transition hover:scale-110 active:scale-95 animate-pop-in"
      aria-label="Faça contato através do WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
};

export default FloatingContact;
