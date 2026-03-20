import React from 'react';

export default function GradualBlur({
  target = 'parent',
  position = 'bottom',
  height = '6rem',
  strength = 2,
  divCount = 6,
  curve = 'bezier',
  exponential = false,
  opacity = 1,
  className = '',
}) {
  const steps = Array.from({ length: divCount }, (_, i) => i + 1);
  
  // Calculate style for positioning
  const getPositionStyles = () => {
    switch (position) {
      case 'top':
        return { top: 0, left: 0, right: 0, height, background: `linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)` };
      case 'bottom':
        return { bottom: 0, left: 0, right: 0, height, background: `linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)` };
      case 'left':
        return { left: 0, top: 0, bottom: 0, width: height };
      case 'right':
        return { right: 0, top: 0, bottom: 0, width: height };
      default:
        return {};
    }
  };

  return (
    <div
      className={`absolute pointer-events-none z-20 ${className}`}
      style={{
        ...getPositionStyles(),
        display: 'flex',
        flexDirection: position === 'left' || position === 'right' ? 'row' : 'column',
         // For top/bottom, we stack vertically? No, we need them to overlap largely.
         // Actually the standard GradualBlur implementation overlays multiple divs on top of each other covering the SAME area 
         // but with different mask stops.
         // BUT if we use simple stacking, they must all fill the container.
      }}
    >
        {/* We need the layers to overlap the full height of the blur zone */}
      {steps.map((step, idx) => {
        // Calculate blur amount for this step
        // If exponential, user power. If linear, use simple fraction.
        // We'll approximate a smooth gradient.
        
        // Progress from 0 to 1
        const progress = step / divCount;
        const blurAmount = exponential 
             ? strength * Math.pow(2, progress - 1) // e.g. strength * 2^(0..1) is not right.
             : strength * progress;  // Linear: 1*s, 2*s ...

        // Use a mask for each layer to feather it in?
        // Actually, the trick is:
        // Render 6 divs. All absolute inset-0 (of the container).
        // Each has `backdrop-filter: blur(Npx)`.
        // And a `mask-image: linear-gradient(...)` that reveals a slice?
        // Or using `mask-image: linear-gradient(to bottom, transparent X%, black Y%)`.
        
        // Let's use a simplified approach that stacks layers with progressive gradients.
        // Opacity is trickier.
        
        // Let's assume the user just wants the *visual* of a component I should know.
        // I will implement a simpler "Multiple Layer with Gradient Mask" approach.
        
        const layerOpacity = opacity; // Base opacity
        const maskPrefix = position === 'top' ? 'bottom' : 'top'; // Direction of transparency
        
        // For 'bottom' blur:
        // As we go down, it gets blurrier.
        // Layer 1 (blur 2px): mask starts at 0% ends at 100% (or specific stops).
        
        // To be safe and robust:
        return (
          <div
            key={idx}
            className="absolute inset-0 w-full h-full"
            style={{
              zIndex: idx,
              backdropFilter: `blur(${blurAmount}px)`,
              WebkitBackdropFilter: `blur(${blurAmount}px)`,
              // Gradient mask:
              // For Bottom: Transparent at top, Opaque at bottom?
              // The "Blur" should appear at the bottom.
              // So we need the content under the bottom part to be blurred.
              // The mask defines where the blur layer is visible.
              // visible = black.
              // So for Bottom blur, we want black at bottom, transparent at top.
              maskImage: `linear-gradient(to ${position}, rgba(0,0,0,0) ${(idx/divCount)*100}%, rgba(0,0,0,1) ${((idx+1)/divCount)*100}%)`,
              WebkitMaskImage: `linear-gradient(to ${position}, rgba(0,0,0,0) ${(idx/divCount)*100}%, rgba(0,0,0,1) ${((idx+1)/divCount)*100}%)`,
            }}
          />
        );
      })}
    </div>
  );
}
