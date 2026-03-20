import React, { useRef, useEffect, useState } from "react";
import GradualBlur from "./GradualBlur";

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

const getChordColor = (chord) => {
  if (!chord || chord === "N") return "bg-surface/50 border-white/5 text-slate-500 hover:border-slate-500/30";
  
  const root = chord.charAt(0);
  // Using new palette with softer gradients for list items
  const colors = {
    'A': 'bg-gradient-to-r from-amber-500/10 to-transparent border-amber-500/20 text-amber-100 hover:border-amber-500/50 hover:bg-amber-500/20',
    'B': 'bg-gradient-to-r from-amber-600/10 to-transparent border-amber-600/20 text-amber-100 hover:border-amber-600/50 hover:bg-amber-600/20',
    'C': 'bg-gradient-to-r from-sky-400/10 to-transparent border-sky-400/20 text-sky-100 hover:border-sky-400/50 hover:bg-sky-400/20',
    'D': 'bg-gradient-to-r from-sky-500/10 to-transparent border-sky-500/20 text-sky-100 hover:border-sky-500/50 hover:bg-sky-500/20',
    'E': 'bg-gradient-to-r from-violet-500/10 to-transparent border-violet-500/20 text-violet-100 hover:border-violet-500/50 hover:bg-violet-500/20',
    'F': 'bg-gradient-to-r from-violet-400/10 to-transparent border-violet-400/20 text-violet-100 hover:border-violet-400/50 hover:bg-violet-400/20',
    'G': 'bg-gradient-to-r from-amber-400/10 to-transparent border-amber-400/20 text-amber-100 hover:border-amber-400/50 hover:bg-amber-400/20',
  };
  
  return colors[root] || "bg-gradient-to-r from-sky-500/10 to-transparent border-sky-500/20 text-sky-100 hover:border-sky-500/50 hover:bg-sky-500/20";
};

export default function ChordTimeline({ chords }) {
  const containerRef = useRef(null);
  const [scrollPos, setScrollPos] = useState(0);

  // Parallax Effect: Update scroll state for transform calculations
  const handleScroll = () => {
    if (containerRef.current) {
        requestAnimationFrame(() => {
            setScrollPos(containerRef.current.scrollTop);
        });
    }
  };

  if (!chords || chords.length === 0) {
    return (
      <div className="w-full h-96 flex items-center justify-center text-slate-500 text-sm italic glass-panel rounded-[2rem]">
        No chord data available.
      </div>
    );
  }

  return (
    <div className="relative w-full h-[500px] rounded-[2rem] glass-panel p-1 border-white/5 bg-surface/30 overflow-hidden scroll-section">
      
      {/* Depth Blur Background Layer */}
      <div className="absolute inset-0 z-0 bg-ink/50 backdrop-blur-md pointer-events-none"></div>

      {/* Main scrolling container */}
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="scroll-content timeline-mask-vertical relative z-10 h-full w-full overflow-y-auto px-6 py-12 space-y-3 no-scrollbar scroll-smooth"
      >
        {chords.map((segment, idx) => {
          const duration = segment.end - segment.start;
          const colorClass = getChordColor(segment.chord);
          
          // Parallax calculation: elements move slightly differently based on index vs scroll
          // This is a subtle logical parallax for list items
          const offset = (idx * 50) - scrollPos; 
          const parallaxY = offset * 0.05; // 5% speed difference

          return (
            <div
              key={idx}
              className={`relative group flex items-center justify-between p-4 rounded-xl border transition-all duration-300 transform-gpu hover:scale-[1.02] hover:-translate-y-[2px] cursor-default ${colorClass} hover:shadow-lg`}
              style={{ 
                willChange: "transform",
                // Subtle parallax shift on Y axis based on scroll position - simplified for 60fps
                // Combining parallax with hover lift via CSS classes
                transform: `translate3d(0, ${Math.min(10, Math.max(-10, parallaxY))}px, 0)` 
              }}
            >
              {/* Time Marker */}
              <div className="flex flex-col">
                <span className="text-xs font-mono opacity-50 mb-1 tracking-widest uppercase group-hover:opacity-80 transition-opacity">Start</span>
                <span className="text-sm font-medium font-mono opacity-80 mix-blend-plus-lighter group-hover:text-white transition-colors">
                    {formatTime(segment.start)}
                </span>
              </div>

              {/* Center Chord Display */}
              <div className="flex-grow flex justify-center">
                 <span className="font-display font-bold text-4xl tracking-tight drop-shadow-lg scale-95 group-hover:scale-110 transition-transform duration-300 ease-out">
                   {segment.chord}
                 </span>
              </div>

              {/* Duration / Confidence */}
              <div className="flex flex-col items-end w-24">
                <span className="text-xs font-mono opacity-50 mb-1 tracking-widest uppercase group-hover:opacity-80 transition-opacity">Duration</span>
                <div className="flex items-center space-x-2">
                    <span className="text-sm font-mono opacity-80 group-hover:text-white transition-colors">{duration.toFixed(1)}s</span>
                    {/* Mini visualizer bar */}
                    <div className="w-1 h-8 bg-white/10 rounded-full overflow-hidden group-hover:bg-white/20 transition-colors">
                        <div 
                            className="w-full bg-current opacity-50 group-hover:opacity-100 transition-opacity"
                            style={{ height: `${Math.min(100, duration * 20)}%` }}
                        ></div>
                    </div>
                </div>
              </div>
              
            </div>
          );
        })}
        
        {/* Bottom padding spacer for mask */}
        <div className="h-24"></div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-4 right-6 text-[10px] text-slate-500 uppercase tracking-widest pointer-events-none writing-vertical-rl opacity-50 animate-pulse z-30">
        Scroll Vertical
      </div>

      <GradualBlur
        target="parent"
        position="top"
        height="6rem"
        strength={2}
        divCount={6}
        curve="bezier"
        exponential={true}
        opacity={1}
      />
      <GradualBlur
        target="parent"
        position="bottom"
        height="6rem"
        strength={2}
        divCount={6}
        curve="bezier"
        exponential={true}
        opacity={1}
      />
    </div>
  );
}
