import React from 'react';
import { MessageCircle, Mail } from 'lucide-react';

const FloatingContact = () => {
  // 🟢 Yahan apni details bharein
  const whatsappNumber = "+8866601320"; // Country code (91) ke saath bina + ya space ke
  const emailAddress = "info.luimekindustries@gmail.com"; 
  
  // Messages
  const whatsappMessage = "Hello Luimek, I would like to know more about your lighting products.";

  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-4 items-end group">
      
      {/* 1. Email Button (Thoda chota aur upar) */}
      <a 
        href={`mailto:${emailAddress}`}
        className="
            relative flex items-center justify-center 
            w-12 h-12 bg-white text-gray-800 
            rounded-full shadow-lg border border-gray-100
            hover:scale-110 transition-transform duration-300
            hover:text-yellow-600 hover:border-yellow-400
        "
        aria-label="Email Us"
      >
        <Mail size={20} />
        
        {/* Tooltip text (Only visible on hover) */}
        <span className="absolute right-14 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Email Us
        </span>
      </a>

      {/* 2. WhatsApp Button (Main Highlight) */}
      <a 
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="
            relative flex items-center justify-center 
            w-14 h-14 bg-[#25D366] text-white 
            rounded-full shadow-xl shadow-green-500/30
            hover:scale-110 transition-transform duration-300
            hover:bg-[#20bd5a] animate-bounce-slow
        "
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} strokeWidth={2.5} />
        
        {/* Green Dot (Online Indicator) */}
        <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
      </a>

      {/* Custom Animation for gentle bouncing */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default FloatingContact;