import { useRef, useState } from "react";

export default function Upload({ onUpload }) {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="relative group perspective-1000">
      {/* Glow Effect */}
      <div className={`absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur transition-all duration-500 group-hover:blur-xl opacity-75 group-hover:opacity-100 ${isDragOver ? 'blur-xl opacity-100' : ''}`}></div>
      
      <div 
        className={`relative flex items-center justify-between p-2 pr-8 bg-surface rounded-full border border-white/10 transition-all duration-300 transform interaction-lift hover:border-white/20 ${isDragOver ? 'scale-105 border-secondary/50' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="btn-primary interaction-press flex items-center space-x-3 group/btn"
        >
          <div className="relative">
            <svg className="w-5 h-5 transition-transform duration-300 group-hover/btn:-translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
          </div>
          <span className="text-white font-medium tracking-wide">Choose File</span>
        </button>

        <span className="text-sm text-slate-400 font-medium ml-4 hidden sm:block">
            {isDragOver ? "Drop file now!" : "Use .mp3 or .wav"}
        </span>

        <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="audio/*"
        />
      </div>
    </div>
  );
}
