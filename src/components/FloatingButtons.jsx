import { useState, useEffect } from "react";
import { MessageCircle, Phone } from "lucide-react";

export default function FloatingButtons() {
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    // Footer ko dhundhte hain
    const footer = document.querySelector("footer");
    
    if (footer) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          // Agar footer screen par 10% bhi dikh raha hai, toh buttons hide ho jayenge
          setIsFooterVisible(entry.isIntersecting);
        },
        { threshold: 0.1 } 
      );
      observer.observe(footer);
      return () => observer.disconnect();
    }
  }, []);

  return (
    <div 
      className={`fixed bottom-6 right-4 sm:right-6 flex flex-col gap-3 z-[999] transition-all duration-500 ${
        isFooterVisible ? "opacity-0 translate-y-10 pointer-events-none" : "opacity-100 translate-y-0"
      }`}
    >
      {/* WhatsApp Button - Thoda chhota kiya gaya hai */}
      <a
        href="https://wa.me/918924855988?text=Hi%2C%20I%20want%20to%20know%20more%20about%20solar%20installation"
        target="_blank"
        rel="noreferrer"
        className="bg-[#25D366] text-white p-3 sm:p-3.5 rounded-full shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center"
        aria-label="WhatsApp"
      >
        <MessageCircle size={24} className="sm:w-7 sm:h-7" />
      </a>

      {/* Call Button */}
      <a
        href="tel:+918924855988"
        className="bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500 text-white p-3 sm:p-3.5 rounded-full shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center"
        aria-label="Call"
      >
        <Phone size={24} className="sm:w-7 sm:h-7" />
      </a>
    </div>
  );
}