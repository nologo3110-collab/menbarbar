
import React, { useState, useRef } from 'react';

const ComparisonSlider: React.FC = () => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const newPos = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(newPos);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[450px] overflow-hidden border-4 border-white/5 rounded-lg shadow-2xl cursor-ew-resize select-none"
      onMouseMove={(e) => handleMove(e.clientX)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
    >
      <img 
        src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
        alt="After" 
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
      <div 
        className="absolute top-0 left-0 h-full overflow-hidden border-r-[3px] border-[#D4AF37] z-10"
        style={{ width: `${position}%` }}
      >
        <img 
          src="https://images.unsplash.com/photo-1593702295094-22244243118d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
          alt="Before" 
          className="absolute top-0 left-0 h-full object-cover"
          style={{ width: `${100 / (position / 100)}%`, maxWidth: 'none' }}
        />
      </div>
      <div 
        className="absolute top-0 bottom-0 w-1 bg-[#D4AF37] z-20 pointer-events-none"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center shadow-xl">
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </div>
      </div>
    </div>
  );
};

export default ComparisonSlider;
