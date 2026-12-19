import { useState, useRef, useEffect } from "react";
import { ShieldCheck, Award, Zap, Users } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "MNRE Certified" },
  { icon: Award, label: "25-Year Warranty" },
  { icon: Zap, label: "Tata / Adani Partner" },
  { icon: Users, label: "500+ Installations" },
];

export default function Scroller() {
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  // Drag variables
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Auto Scroll Animation
  useEffect(() => {
    let animationFrameId;

    const scroll = () => {
      if (containerRef.current && !isPaused) {
        containerRef.current.scrollLeft += 1; // Speed

        // Infinite Loop Logic
        if (
          containerRef.current.scrollLeft >=
          containerRef.current.scrollWidth - containerRef.current.clientWidth
        ) {
          containerRef.current.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  // --- MOUSE EVENTS (Desktop) ---
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setIsPaused(true);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };
  const handleMouseLeave = () => {
    setIsDragging(false);
    setIsPaused(false);
  };
  const handleMouseUp = () => {
    setIsDragging(false);
    setIsPaused(false);
  };
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  // --- TOUCH EVENTS (Mobile) ---
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setIsPaused(true);
    setStartX(e.touches[0].pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };
  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Thoda slow for touch
    containerRef.current.scrollLeft = scrollLeft - walk;
  };
  const handleTouchEnd = () => {
    setIsDragging(false);
    setIsPaused(false);
  };

  return (
    <section 
      className="border-y border-white/10 bg-white/5 py-6 overflow-hidden relative group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setIsDragging(false);
      }}
    >
      {/* Left aur Right fade effect */}
      <div className="absolute left-0 top-0 w-16 sm:w-32 h-full bg-gradient-to-r from-[#0a0e27] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 w-16 sm:w-32 h-full bg-gradient-to-l from-[#0a0e27] to-transparent z-10 pointer-events-none" />
      
      {/* Scroll Container */}
      <div 
        ref={containerRef}
        className={`flex overflow-x-auto [&::-webkit-scrollbar]:hidden ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Repeat badges 3 times for infinite loop effect */}
        {[...badges, ...badges, ...badges].map((b, i) => (
          <div 
            key={i} 
            className="flex items-center gap-2 text-sm sm:text-base font-medium text-gray-300 mx-6 sm:mx-12 whitespace-nowrap select-none"
          >
            <b.icon size={20} className="text-brandGold sm:w-[22px] sm:h-[22px]" />
            {b.label}
          </div>
        ))}
      </div>
    </section>
  );
}