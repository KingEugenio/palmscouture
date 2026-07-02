import { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  title: string;
}

export default function BeforeAfterSlider({ beforeImage, afterImage, title }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage (0-100)
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    // Only support moving on hover or active dragging
    if (e.buttons === 1 || e.buttons === 0) {
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <div className="flex flex-col items-center w-full my-6 bg-luxury-cream p-4 border border-luxury-gray-light" id={`ba-slider-${title.replace(/\s+/g, '-').toLowerCase()}`}>
      <div className="text-center mb-3">
        <h4 className="font-serif text-lg text-luxury-black font-medium tracking-tight uppercase">{title}</h4>
        <p className="text-xs text-gold-dark uppercase tracking-wider font-mono">Swipe or Hover to Reveal Modern Renewal</p>
      </div>

      <div
        ref={containerRef}
        className="relative w-full h-[350px] md:h-[480px] overflow-hidden select-none cursor-ew-resize group shadow-lg"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* AFTER IMAGE (Background - fully visible, then clipped) */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={afterImage}
            alt="After renewal"
            className="absolute inset-0 w-full h-full object-cover"
            draggable="false"
          />
          <div className="absolute bottom-4 right-4 bg-luxury-black/75 px-3 py-1 font-mono text-[10px] text-white tracking-widest uppercase rounded">
            After Couture Renewal
          </div>
        </div>

        {/* BEFORE IMAGE (Foreground - cropped relative to slider position) */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
          <img
            src={beforeImage}
            alt="Before construction"
            className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-110"
            draggable="false"
          />
          <div className="absolute bottom-4 left-4 bg-luxury-gray-dark/95 px-3 py-1 font-mono text-[10px] text-luxury-gray-light tracking-widest uppercase rounded">
            Before Outdated Frame
          </div>
        </div>

        {/* DRAGGER BAR LINE */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-gold-light pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Dragger Center Node */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-luxury-black border-2 border-gold-light text-gold-light flex items-center justify-center shadow-md">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                 d="M8 7l-5 5 5 5M16 7l5 5-5 5"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
