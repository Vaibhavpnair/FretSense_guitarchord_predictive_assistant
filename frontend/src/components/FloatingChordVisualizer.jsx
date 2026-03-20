import { useMemo } from 'react';

// Common guitar chords for diversity
const CHORDS = ['G', 'D', 'Em', 'C', 'Am', 'F', 'Bm', 'A', 'E', 'Dm', 'G7', 'Cmaj7'];

export default function FloatingChordVisualizer() {
  // Generate random chords with memoized properties
  const floatingChords = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      text: CHORDS[Math.floor(Math.random() * CHORDS.length)],
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      fontSize: `${Math.random() * 2 + 1.5}rem`, // 1.5rem to 3.5rem
      animationDuration: `${Math.random() * 10 + 15}s`, // 15s to 25s
      animationDelay: `-${Math.random() * 20}s`, // Negative delay for immediate start
      opacity: Math.random() * 0.07 + 0.05, // 0.05 to 0.12
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
      <style>
        {`
          @keyframes float-chord {
            0% {
              transform: translateY(0) translateX(0) rotate(0deg);
              opacity: 0;
            }
            10% {
              opacity: var(--target-opacity);
            }
            50% {
              transform: translateY(-40px) translateX(20px) rotate(5deg);
              opacity: var(--target-opacity);
            }
            90% {
              opacity: var(--target-opacity);
            }
            100% {
              transform: translateY(-80px) translateX(0) rotate(-5deg);
              opacity: 0;
            }
          }
        `}
      </style>
      
      {floatingChords.map((chord) => (
        <div
          key={chord.id}
          className="absolute font-semibold tracking-wide"
          style={{
            left: chord.left,
            top: chord.top,
            fontSize: chord.fontSize,
            filter: 'blur(0.5px)',
            color: 'rgba(255,255,255,0.08)',
            animationName: 'float-chord',
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationDuration: chord.animationDuration,
            animationDelay: chord.animationDelay,
            '--target-opacity': chord.opacity, // CSS Variable for opacity
          }}
        >
          {chord.text}
        </div>
      ))}
    </div>
  );
}
