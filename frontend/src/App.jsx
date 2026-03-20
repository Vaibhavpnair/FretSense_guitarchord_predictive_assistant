import { useState } from "react";
import axios from "axios";
import Upload from "./Upload";
import Results from "./Results";
import LiquidEther from "./components/LiquidEther";
import ClickSpark from "./components/ClickSpark";
import BlurText from "./components/BlurText";
import FloatingChordVisualizer from "./components/FloatingChordVisualizer";
import DemoPreview from "./components/DemoPreview";
import SpotlightCard from "./components/SpotlightCard";

const API_BASE = "http://127.0.0.1:8001";

function normalizeAnalysisResponse(payload) {
  const analysis = payload?.analysis || payload || {};

  const timeline = Array.isArray(analysis.chord_timeline)
    ? analysis.chord_timeline
    : (analysis.chords || []).map((chord, idx) => ({
        start: idx * 2,
        end: idx * 2 + 2,
        chord,
        confidence: 1.0,
      }));

  return {
    song_key: {
      name: analysis.key || "Unknown",
      confidence: 1,
    },
    tempo_bpm: analysis.tempo_bpm || 0,
    chord_timeline: timeline,
    guitar_version: {
      capo: analysis.capo ? Number(analysis.capo) : 0,
      open_chords: analysis.open_chords || analysis.chords || [],
    },
    strumming_pattern: {
      notation: analysis.strumming_notation || "Unknown",
      rhythmic_feel: analysis.rhythmic_feel || "Standard",
      complexity: "Normal",
    },
    progression: analysis.progression || [],
  };
}

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUpload = async (file) => {
    setLoading(true);
    setError(null);
    setData(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(`${API_BASE}/upload`, formData);
      const normalizedData = normalizeAnalysisResponse(res.data);
      setData(normalizedData);
    } catch (err) {
      setError("Analysis failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-ink text-slate-200 antialiased selection:bg-highlight/30 selection:text-highlight">
      
      {/* 1. Liquid Ether Background */}
      <div className="fixed inset-0 z-0 opacity-60">
          <LiquidEther 
            /* Updated palette: Red, Orange, Yellow */
            colors={[ '#DA2C38', '#F28C28', '#F2D45C' ]}
            mouseForce={100} /* Higher force for sensitivity */
            cursorSize={120} /* Slightly larger impact */
            isViscous
            viscous={50} /* Damping to slow movement */
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            dt={0.008} /* Slower time step */
            isBounce={false}
            autoDemo
            autoSpeed={0.2} /* Slower auto movement */
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}
          />
      </div>

      {/* 2. Frosted Overlay: Reduced opacity to let colors shine through better */}
      <div className="fixed inset-0 z-0 bg-ink/70 backdrop-blur-[20px] pointer-events-none"></div>

      {/* 2.5 Floating Chord Visualizer (Ambient Layer) */}
      <FloatingChordVisualizer />

      {/* 3. Global Click Spark */}
      <ClickSpark
        sparkColor='#F2D45C'
        sparkSize={10}
        sparkRadius={15}
        sparkCount={8}
        duration={400}
      >
        {/* 4. Main Content */}
        <main className="relative z-10 container mx-auto px-6 py-12 min-h-screen flex flex-col justify-center">
        
        {/* Header */}
        <header className="absolute top-8 left-6 md:left-12 flex items-center space-x-3">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-primary to-secondary animate-pulse"></div>
          <h1 className="font-display text-xl tracking-tight text-white/90">
            Fret<span className="font-light text-white/50">Sense</span>
          </h1>
        </header>

        {/* Main Interface */}
        <div className="w-full max-w-5xl mx-auto transition-all duration-700 ease-out">
          {!data && !loading && (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-12">
              <div className="text-center space-y-6 max-w-2xl">
                
                <div className="flex flex-col items-center gap-2">
                  <BlurText
                    text="Hear it."
                    className="text-6xl md:text-8xl font-display font-medium leading-none tracking-tighter text-white drop-shadow-2xl justify-center mb-0"
                    delay={150}
                    animateBy="words"
                    direction="top"
                  />
                  <div className="flex flex-wrap justify-center gap-x-4"> {/* Container for second line to ensure flow */}
                    <BlurText
                        text="See it."
                        className="text-6xl md:text-8xl font-display font-medium leading-none tracking-tighter text-secondary drop-shadow-2xl justify-center"
                        delay={300} // slight delay offset
                        animateBy="words"
                        direction="top"
                    />
                     <BlurText
                        text="Play it."
                        className="text-6xl md:text-8xl font-display font-medium leading-none tracking-tighter text-accent drop-shadow-2xl justify-center"
                        delay={450} // slight delay offset
                        animateBy="words"
                        direction="top"
                    />
                  </div>
                </div>
                
                <h3 className="hidden">Hear it. See it. Play it.</h3> {/* Semantic fallback if needed */}
                
                <BlurText
                  text="Unveil the soul of your music. See harmony, rhythm, and emotion come alive."
                  className="text-lg md:text-xl text-white/80 font-light max-w-lg mx-auto leading-relaxed justify-center text-center mt-4"
                  delay={50}
                  animateBy="words"
                  direction="top"
                />
              </div>

              <SpotlightCard className="w-full max-w-3xl rounded-[2.5rem] border border-white/10 bg-black/40 backdrop-blur-md shadow-2xl" spotlightColor="rgba(242, 140, 40, 0.4)">
                <DemoPreview onUpload={handleUpload} />
              </SpotlightCard>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-8 animate-in fade-in zoom-in duration-700">
              <div className="relative w-24 h-24">
                <div className="absolute inset-0 rounded-full border-2 border-secondary/30 animate-ping"></div>
                <div className="absolute inset-2 rounded-full border-2 border-accent/50 animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]"></div>
                </div>
              </div>
              <h3 className="text-2xl font-display font-light tracking-wide animate-pulse">
                Analysing frequencies...
              </h3>
            </div>
          )}

          {data && (
            <Results data={data} onReset={reset} />
          )}

          {error && (
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-4 rounded-full bg-highlight/10 border border-highlight/20 backdrop-blur-xl flex items-center space-x-3 shadow-2xl animate-in slide-in-from-bottom-5">
              <svg className="w-5 h-5 text-highlight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span className="text-orange-100 font-medium">{error}</span>
              <button onClick={() => setError(null)} className="ml-4 text-orange-300 hover:text-white transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </main>
      </ClickSpark>
    </div>
  );
}
