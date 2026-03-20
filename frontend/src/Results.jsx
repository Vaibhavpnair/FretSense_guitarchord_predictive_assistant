import ChordTimeline from "./components/ChordTimeline";

export default function Results({ data, onReset }) {
  if (!data) return null;

  const { song_key, tempo_bpm, guitar_version, chord_timeline, strumming_pattern } = data;

  return (
    <div className="w-full animate-in slide-in-from-bottom-10 fade-in duration-1000">
      
      {/* Top Bar: Key & Tempo (Floating Pills) */}
      <div className="flex flex-wrap items-center justify-between gap-6 mb-12">
        
        <div className="flex flex-wrap gap-4">
          <div className="glass-pill px-8 py-3 flex items-center space-x-3 interaction-lift interaction-press hover:border-secondary/30">
            <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(242,140,40,0.8)] animate-pulse"></div>
            <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">Key</span>
            <span className="text-xl font-display font-bold text-white transition-colors hover:text-secondary">{song_key.name}</span>
          </div>

          <div className="glass-pill px-8 py-3 flex items-center space-x-3 interaction-lift interaction-press hover:border-accent/30 delay-75">
            <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">BPM</span>
            <span className="text-xl font-display font-bold text-white transition-colors hover:text-accent">{Math.round(tempo_bpm)}</span>
          </div>
        </div>

        <button 
          onClick={onReset}
          className="group flex items-center space-x-2 text-slate-400 hover:text-white transition-colors px-4 py-2 cursor-hover"
        >
          <span className="text-sm font-medium uppercase tracking-widest group-hover:-translate-x-1 transition-transform">New Analysis</span>
          <svg className="w-4 h-4 transform group-hover:rotate-180 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {/* Main Grid Layout - Asymmetric */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Chord Timeline (Spans 8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-end justify-between px-2">
            <h3 className="text-2xl font-display font-medium text-white">Generative Timeline</h3>
          </div>
          <div className="glass-panel p-1 rounded-[2rem] overflow-hidden relative group interaction-lift">
             {/* Timeline Glow on Hover */}
             <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
             <ChordTimeline chords={chord_timeline} />
          </div>
        </div>

        {/* Side Panel: Capo & Strumming (Spans 4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Capo Card - Tilted & Floating */}
          <div className="glass-panel p-6 rounded-[2rem] relative overflow-hidden group interaction-lift hover:border-secondary/20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 blur-3xl rounded-full -mr-10 -mt-10 transition-all duration-700 group-hover:bg-secondary/20 group-hover:scale-125"></div>
            
            <h4 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2 group-hover:text-secondary transition-colors">Guitar Setup</h4>
            <div className="flex items-baseline space-x-4">
              <span className="text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 group-hover:from-white group-hover:to-secondary transition-all duration-300">
                {guitar_version.capo > 0 ? `Capo ${guitar_version.capo}` : "No Capo"}
              </span>
            </div>
            {guitar_version.capo > 0 && (
               <p className="mt-2 text-sm text-slate-400 group-hover:text-slate-300 transition-colors">Place capo on fret {guitar_version.capo} to play open shapes.</p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
               {(guitar_version.open_chords || []).slice(0, 5).map((chord, i) => (
                 <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs font-mono text-secondary hover:bg-secondary/10 hover:border-secondary/30 transition-all cursor-default">
                   {chord}
                 </span>
               ))}
            </div>
          </div>

          {/* Strumming - Darker card */}
          <div className="glass-panel p-6 rounded-[2rem] flex-grow bg-surface/40 border-white/5 interaction-lift hover:border-accent/20 transition-colors duration-500">
            <h4 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-4 group-hover:text-accent transition-colors">Rhythmic Feel</h4>
            
            <div className="space-y-6">
              <div className="group/strum">
                <div className="text-xs text-slate-500 mb-1 group-hover/strum:text-accent/70 transition-colors">Pattern Notation</div>
                <div className="font-mono text-lg text-accent tracking-wider group-hover/strum:scale-105 transition-transform origin-left">
                  {strumming_pattern.notation || "D-DU-UD-"}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-slate-500 mb-1">Feel</div>
                  <div className="text-white font-medium hover:text-accent/80 transition-colors">{strumming_pattern.rhythmic_feel}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">Complexity</div>
                   <div className="flex items-center space-x-1 group/complex">
                     <div className={`h-1.5 w-8 rounded-full transition-all duration-300 group-hover/complex:scale-x-110 ${strumming_pattern.complexity === 'High' ? 'bg-amber-500' : 'bg-slate-700'}`}></div>
                     <div className={`h-1.5 w-8 rounded-full transition-all duration-300 group-hover/complex:scale-x-110 delay-75 ${['Normal', 'High'].includes(strumming_pattern.complexity) ? 'bg-sky-500' : 'bg-slate-700'}`}></div>
                     <div className="h-1.5 w-8 rounded-full bg-emerald-500 transition-all duration-300 group-hover/complex:scale-x-110 delay-150"></div>
                   </div>
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>

    </div>
  );
}
