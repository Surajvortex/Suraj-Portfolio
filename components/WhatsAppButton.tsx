import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  const [showLabel, setShowLabel] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Replace with actual phone number
  const phoneNumber = "917302629920";
  const message = "Hi Suraj! I'm interested in your services.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    // Show label automatically after 3 seconds
    const timer = setTimeout(() => {
      setShowLabel(true);
    }, 3000);

    // Hide it after 10 seconds if not hovered
    const hideTimer = setTimeout(() => {
      if (!isHovered) {
        setShowLabel(false);
      }
    }, 13000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      className="fixed bottom-24 right-6 z-40 flex items-center"
      onMouseEnter={() => { setIsHovered(true); setShowLabel(true); }}
      onMouseLeave={() => { setIsHovered(false); setShowLabel(false); }}
    >
      {/* Label / Chat Bubble */}
      <div className={`mr-4 transition-all duration-500 transform origin-right ${showLabel ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-90 -translate-x-4 pointer-events-none'
        }`}>
        <div className="bg-white text-green-dark px-4 py-3 rounded-2xl rounded-br-none shadow-xl shadow-black/5 border border-green-dark/5 relative max-w-[200px]">
          <div className="flex justify-between items-start gap-2">
            <span className="font-bold text-sm whitespace-nowrap">Need help?</span>
            <button
              onClick={(e) => {
                e.preventDefault();
                setShowLabel(false);
              }}
              className="text-green-dark/40 hover:text-green-dark"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
          <p className="text-xs text-green-dark/70 leading-tight mt-1 font-medium">Chat on WhatsApp!</p>
        </div>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulse Ripple */}
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-30 animate-ping group-hover:animate-none"></span>

        {/* Main Button */}
        <div className="relative w-14 h-14 bg-[#25D366] rounded-full shadow-lg shadow-green-600/30 flex items-center justify-center transition-transform duration-300 transform group-hover:scale-110 group-hover:rotate-12 border-2 border-white">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-8 h-8 text-white"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.231-.298.347-.497.116-.198.058-.372-.03-.52-.088-.149-.793-1.913-1.087-2.623-.29-.691-.58-.597-.79-.607-.202-.01-.433-.01-.664-.01-.231 0-.606.088-.923.433-.317.347-1.21 1.183-1.21 2.885s1.238 3.348 1.41 3.581c.172.231 2.438 3.723 5.906 5.22.825.356 1.468.57 1.966.728.823.262 1.572.225 2.164.137.66-.098 1.758-.718 2.006-1.412.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>

          {/* Notification Dot */}
          <span className="absolute top-0 right-0 h-4 w-4 bg-accent rounded-full border-2 border-white"></span>
        </div>
      </a>
    </div>
  );
};

export default WhatsAppButton;