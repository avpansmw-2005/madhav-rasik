import React from 'react';

// Sacred Ambient Background Glow Canvas (Flute removed as requested)
export const ThreeCanvas: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(243,202,107,0.1)_0%,transparent_70%)]" />
    </div>
  );
};
