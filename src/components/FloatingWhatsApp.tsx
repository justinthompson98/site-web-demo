import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  const openWhatsApp = () => {
    // Standard whatsapp link format
    window.open(`https://wa.me/14189996778`, "_blank");
  };

  return (
    <button
      onClick={openWhatsApp}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-transform flex items-center justify-center cursor-pointer"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
    </button>
  );
}
