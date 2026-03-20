import React, { useState, useEffect, useRef } from 'react';
import ShinyText from './ShinyText';

const DemoPreview = ({ onUpload }) => {
  const chords = ['G', 'D', 'Em', 'C'];
  const [activeChordIndex, setActiveChordIndex] = useState(0);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveChordIndex((prev) => (prev + 1) % chords.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && onUpload) {
      onUpload(file);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* 
         Removed the outer 'relative group perspective-1000' and 'border/shadow' container wrappers 
         because SpotlightCard now handles the container styling and effects.
         Kept the inner content structure intact.
      */}
      <div className="relative w-full p-6">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h3 className="text-3xl font-poppins text-white/95 font-semibold tracking-tight">Live Preview</h3>
        <div className="flex gap-1 items-end h-6 opacity-80">
          {/* Fake Waveform */}
          {[...Array(5)].map((_, i) => (
            <div 
                key={i} 
                className="w-1 bg-amber-400 rounded-t animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.5)]"
                style={{ 
                    height: `${[40, 75, 100, 65, 40][i]}%`,
                    animationDuration: '1s',
                    animationDelay: `${i * 0.15}s` 
                }}
            />
          ))}
        </div>
      </div>

      {/* Upload Button Area */}
      <div className="flex justify-center mb-10">
         <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="audio/*" 
          />
          <button 
            onClick={handleUploadClick}
            className="btn-primary group/btn flex items-center gap-3 !rounded-full !px-8 !py-4 transition-transform duration-300 hover:scale-105"
          >
            <ShinyText 
                text="Upload musical piece" 
                disabled={false}
                speed={3}
                className="font-poppins font-semibold text-lg"
                color="#ffffff"
                shineColor="#ffe4b5"
            />
          </button>
      </div>

      {/* Timeline */}
      <div className="relative pt-4 pb-2 px-2">
         {/* Removed Progress Bar Base line */}

        <div className="flex justify-between items-center gap-2">
          {chords.map((chord, index) => (
            <div
              key={index}
              className={`
                relative px-6 py-2 md:px-8 md:py-3 rounded-full text-sm md:text-base font-semibold tracking-wide transition-all duration-300 ease-out cursor-default select-none font-poppins
                ${
                  index === activeChordIndex
                    ? 'scale-110 bg-gradient-to-br from-amber-400 to-orange-500 text-black shadow-[0_0_25px_rgba(245,158,11,0.5)] z-10'
                    : 'bg-white/5 text-white/30 border border-white/5 blur-[0.5px]'
                }
              `}
            >
              {chord}
            </div>
          ))}
        </div>
      </div>
     </div>
    </div>
  );
};

export default DemoPreview;
