import { FaWhatsapp } from "react-icons/fa6";

const WhatsAppFloat = () => {
  const number = import.meta.env.VITE_WHATSAPP || "2348144401149";
  const text = encodeURIComponent("Hello PJ EVO TECH, I need help with a gadget.");

  return (
    <a
      href={`https://wa.me/${number}?text=${text}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 rounded-full bg-green-500 p-3 text-white shadow-lg transition hover:scale-105"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="text-2xl" />
    </a>
  );
};

export default WhatsAppFloat;

